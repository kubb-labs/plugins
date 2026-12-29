import { ast } from '@internals/ast'
import { createRequire } from 'node:module'
import { getEnumNames, hasCustomImports } from '@internals/shared'
import { definePrinter, Diagnostics, type From, type PrinterFactory } from 'kubb/kit'
import * as factory from '../factory.ts'
import type { GetEnumOptions, PluginTs, ResolvedEnumOptions, ResolverTs } from '../types.ts'
import { buildPropertyJSDocComments, enumTypeName, findDiscriminantEnum, isInlineConstEnum } from '../utils.ts'

const { isNonNullable } = factory

const requireModule = createRequire(import.meta.url)

/**
 * Loads `@kubb/parser-ts` on first use. It is an optional peer dependency: only a deprecated `printer.nodes`
 * handler that returns a TypeScript compiler node needs it. Loads synchronously because node handlers are synchronous.
 */
export function loadParserTs(load = () => requireModule('@kubb/parser-ts') as typeof import('@kubb/parser-ts')): typeof import('@kubb/parser-ts') {
  try {
    return load()
  } catch (error) {
    // Node says "Cannot find module '@kubb/parser-ts'" and Yarn PnP "... tried to access @kubb/parser-ts ..."; later lines hold the require stack
    if ((error as NodeJS.ErrnoException).code !== 'MODULE_NOT_FOUND' || !(error as Error).message.split('\n')[0]!.includes('@kubb/parser-ts')) throw error
    throw new Diagnostics.Error({
      code: Diagnostics.code.missingDependency,
      severity: 'error',
      message: 'Missing dependency: @kubb/parser-ts. A `printer.nodes` handler returned a TypeScript compiler node, and printing it needs @kubb/parser-ts.',
      help: 'Return a string from the handler. On Kubb v5, you can also run `npm i -D @kubb/parser-ts` in the project.',
      plugin: 'plugin-ts',
    })
  }
}

/** Prints a compiler node from a deprecated `printer.nodes` handler. Only the `@kubb/parser-ts` of Kubb v5 has the `print` it needs. */
export function printTsNode(node: DeprecatedTsNode, { parserTs }: Pick<typeof import('@kubb/parser-ts'), 'parserTs'> = loadParserTs()): string {
  const parser: { parse: unknown; print?: (node: never) => string } = parserTs()
  if (!parser.print) {
    throw new Diagnostics.Error({
      code: Diagnostics.code.invalidPluginOptions,
      severity: 'error',
      message: 'A `printer.nodes` handler returned a TypeScript compiler node, which Kubb v6 cannot print.',
      help: "Return the type as a string from the handler, such as `'Date'`.",
      plugin: 'plugin-ts',
    })
  }
  return parser.print(node as never).trimEnd()
}

/**
 * Partial map of node-type overrides for the TypeScript printer.
 *
 * Each key is a `SchemaType` string (e.g. `'date'`, `'string'`). The function
 * replaces the built-in handler for that node type and returns the TypeScript type as a string.
 * Use `this.transform` to recurse into nested schema nodes, and `this.options` to read printer options.
 *
 * @example Override the `date` handler
 * ```ts
 * pluginTs({
 *   printer: {
 *     nodes: {
 *       date(node) {
 *         return 'Date'
 *       },
 *     },
 *   },
 * })
 * ```
 */
export type PrinterTsNodes = ast.PrinterPartial<string | DeprecatedTsNode, PrinterTsOptions>

/** @deprecated A TypeScript compiler node returned by an override. Return a string; removed in the next major. */
export type DeprecatedTsNode = { readonly kind: number }

export type PrinterTsOptions = {
  /**
   * Mark parameters as optional with `?` or `| undefined`.
   * - `'questionToken'` adds `?` to properties
   * - `'undefined'` adds `| undefined` to types
   *
   * @default `'questionToken'`
   */
  optionalType: PluginTs['resolvedOptions']['optionalType']
  /**
   * Array representation style.
   * - `'array'` uses bracket notation (`T[]`)
   * - `'generic'` uses generic syntax (`Array<T>`)
   *
   * @default `'array'`
   */
  arrayType: PluginTs['resolvedOptions']['arrayType']
  /**
   * Grouped enum settings. The printer emits references to enums, not the enum declarations, so only
   * `type` (the output format) and `typeSuffix` (the enum key reference suffix) matter here.
   * `constCasing` and `keyCasing` are ignored.
   */
  enum: ResolvedEnumOptions
  /**
   * Syntax for generated declarations.
   * - `'type'` generates type aliases
   * - `'interface'` generates interface declarations
   *
   * @default `'type'`
   */
  syntaxType?: PluginTs['resolvedOptions']['syntaxType']
  /**
   * Exported name for the type declaration.
   * When omitted, returns only the raw type node.
   */
  name?: string

  /**
   * JSDoc comment to attach to the generated type.
   */
  description?: string
  /**
   * JSDoc lines put before the schema's own, such as a response's `@summary`.
   */
  comments?: Array<string>
  /**
   * Properties to exclude using `Omit<Type, Keys>`.
   * Forces type alias syntax regardless of `syntaxType` setting.
   */
  keysToOmit?: Array<string> | null
  /**
   * Transforms raw schema names into valid TypeScript identifiers.
   */
  resolver: ResolverTs
  /**
   * Names a schema with its import, for the `ref` handler. Pass `ctx.from()` in the plugin's `printer` factory. Without it, the printer adds no imports.
   */
  from?: From<ResolverTs>
  /**
   * Schema names that represent enums for suffixed key references.
   */
  enumSchemaNames?: ReadonlySet<string>
  /**
   * The `enum` options of a referenced schema, so a reference to an enum that an `override` changes uses the name its file
   * exports. Without it, every reference uses `enum`.
   */
  getEnumOptions?: GetEnumOptions
  /**
   * Custom handler map for node type overrides.
   */
  nodes?: PrinterTsNodes
}

// A user's `object` or `enum` handler prints the member itself, so the discriminant is only found without one.
function findPrintableDiscriminant({
  member,
  siblings,
  options,
}: {
  member: ast.SchemaNode
  siblings: ReadonlyArray<ast.SchemaNode>
  options: PrinterTsOptions
}) {
  if (options.nodes?.object || options.nodes?.enum) return undefined
  const found = findDiscriminantEnum({
    member,
    siblings,
    enumOptions: options.enum,
    enumSchemaNames: options.enumSchemaNames,
    getEnumOptions: options.getEnumOptions,
  })
  const refName = found && ast.ref.getName(found.enumRef)

  return found && refName ? { ...found, refName } : undefined
}

/**
 * The import of the type that `schemaName` is referenced by. A schema's file can export it under another name, such as `StatusKey`.
 */
function toTypeImport({ schemaName, typeName, from }: { schemaName: string; typeName: string; from: From<ResolverTs> | undefined }): ast.ImportNode | null {
  const path = from?.resolver.name(schemaName).import?.path

  return path ? ast.factory.createImport({ names: [{ name: typeName, space: 'type' }], path }) : null
}

/**
 * Prints the discriminant member of a discriminated union intersection, such as `Cat & { petType: 'cat' }`, with enum
 * members (`{ petType: PetType.cat }`) when a sibling declares that property as a TypeScript `enum`. A string literal
 * intersected with an enum is `never`, an enum member is not.
 *
 * Returns `null` when {@link findDiscriminantEnum} finds no such discriminant.
 */
function printDiscriminantAsEnumMember({
  member,
  siblings,
  options,
  addImport,
}: {
  member: ast.SchemaNode
  siblings: ReadonlyArray<ast.SchemaNode>
  options: PrinterTsOptions
  addImport: (node: ast.ImportNode) => void
}): factory.TsNode | null {
  const found = findPrintableDiscriminant({ member, siblings, options })
  if (!found) return null

  const typeName = enumTypeName({ resolver: options.resolver, name: found.refName, enumOptions: found.enumOptions, isEnum: true })
  const type = factory.createUnionDeclaration({
    nodes: found.keys.map((key) =>
      factory.createEnumMemberTypeNode({ typeName, memberName: factory.enumMemberName({ key, typeName, keyCasing: found.enumOptions.keyCasing }) }),
    ),
  })
  if (!type) return null
  const typeImport = toTypeImport({ schemaName: found.refName, typeName, from: options.from })
  if (typeImport) addImport(typeImport)

  const propertyNode = factory.createPropertySignature({
    questionToken: false,
    name: found.property.name,
    type,
    readOnly: ast.ref.mergeSchema(found.property.schema)?.readOnly,
  })

  return factory.createTypeLiteralNode([factory.appendJSDocToNode({ node: propertyNode, comments: buildPropertyJSDocComments(found.property.schema) })])
}

/**
 * TypeScript printer factory options: maps `SchemaNode` → a TS-ESTree node, printed to a type string or a full declaration string.
 */
export type PrinterTsFactory = ast.PrinterFactoryOptions<'typescript', PrinterTsOptions, factory.TsNode, string>

type HandlerContext = { transform: (node: ast.SchemaNode) => factory.TsNode | null; base: (node: ast.SchemaNode) => factory.TsNode | null }

// Adds the `| null` of an OpenAPI 3.0 `nullable: true` set on an array item or union member itself.
// A `null` member already prints `null`, so it gets no second one.
function printNullable(node: ast.SchemaNode, print: (node: ast.SchemaNode) => factory.TsNode | null | undefined): factory.TsNode | null | undefined {
  const type = print(node)
  return type && node.nullable && node.type !== 'null' ? factory.createUnionDeclaration({ nodes: [type, factory.keywordTypeNodes.null] }) : type
}

/**
 * Adapts user overrides, which work in strings, to the node-based printer: `this.transform` hands them printed
 * strings and their result is wrapped back into a node.
 */
function toNodeHandlers(nodes: PrinterTsNodes | undefined): ast.PrinterPartial<factory.TsNode, PrinterTsOptions> {
  return Object.fromEntries(
    Object.entries(nodes ?? {}).map(([type, handler]) => [
      type,
      function (this: HandlerContext, node: ast.SchemaNode) {
        const transform = (child: ast.SchemaNode) => {
          const output = this.transform(child)
          return output ? factory.print(output) : null
        }
        const base = (child: ast.SchemaNode) => {
          const output = this.base(child)
          return output ? factory.print(output) : null
        }
        const result = (handler as (this: unknown, node: ast.SchemaNode) => string | DeprecatedTsNode | null | undefined).call(
          { ...this, transform, base },
          node,
        )
        if (result === null || result === undefined) return result
        return factory.createRaw(typeof result === 'string' ? result : printTsNode(result))
      },
    ]),
  )
}

/**
 * Returns the parts of a named declaration: alias or interface, the type, and its JSDoc lines.
 * `print` joins them into one declaration, and the `Type` component passes them to `<Type>`.
 */
export function getDeclarationParts(
  printer: { options: PrinterTsOptions; transform: (node: ast.SchemaNode) => factory.TsNode | null },
  node: ast.SchemaNode,
): { syntax: 'type' | 'interface'; type: factory.TsNode; comments: Array<string | undefined> } | null {
  const { syntaxType = 'type', description, comments = [], keysToOmit } = printer.options

  const transformed = printer.transform(node)
  if (!transformed) return null

  // For ref nodes, structural metadata lives on node.schema rather than the ref node itself.
  const meta = ast.ref.mergeSchema(node)

  // Wrap with Omit first, then apply nullable/optional so NonNullable inside createOmitDeclaration does not swallow them.
  const omitted = keysToOmit?.length ? factory.createOmitDeclaration({ keys: keysToOmit, type: transformed, nonNullable: true }) : transformed
  // A named declaration always adds `| undefined` for optional or nullish; the `?` token only applies to properties.
  const type = factory.wrapNullableOptional(omitted, !!meta.nullable, !!(meta.nullish || meta.optional))

  // An interface needs an object literal, so anything else stays a type alias.
  const isInterface = syntaxType === 'interface' && !keysToOmit?.length && type.type === 'TSTypeLiteral'

  return {
    syntax: isInterface ? 'interface' : 'type',
    type,
    // A whole-type `@example` is a full payload on one line, unreadable in a hover. Property examples stay.
    comments: [...comments, ...buildPropertyJSDocComments({ ...meta, description, examples: undefined })],
  }
}

/**
 * TypeScript type printer built with `definePrinter`.
 *
 * Converts a `SchemaNode` AST node into TypeScript source:
 * - **`printer.print(node)`** — when `options.name` is set, returns a full
 *   `type Name = …` or `interface Name { … }` declaration.
 *   Without `name`, returns the type for the schema, such as `string | null`.
 *
 * Dispatches on `node.type` to the appropriate handler in `nodes`. Options are closed
 * over per printer instance, so each call to `printerTs(options)` produces an independent printer.
 *
 * @example Raw type node (no `typeName`)
 * ```ts
 * const printer = printerTs({ optionalType: 'questionToken', arrayType: 'array', enum: { type: 'inlineLiteral' } })
 * const type = printer.print(schemaNode) // 'string | null'
 * ```
 *
 * @example Full declaration (with `typeName`)
 * ```ts
 * const printer = printerTs({ optionalType: 'questionToken', arrayType: 'array', enum: { type: 'inlineLiteral' }, typeName: 'MyType' })
 * const declaration = printer.print(schemaNode) // 'export type MyType = …'
 * ```
 */
export const printerTs = definePrinter<PrinterTsFactory>((options) => {
  const addsUndefined = options.optionalType === 'undefined' || options.optionalType === 'questionTokenAndUndefined'

  return {
    name: 'typescript',
    options,
    nodes: {
      any: () => factory.keywordTypeNodes.any,
      unknown: () => factory.keywordTypeNodes.unknown,
      void: () => factory.keywordTypeNodes.void,
      never: () => factory.keywordTypeNodes.never,
      boolean: () => factory.keywordTypeNodes.boolean,
      null: () => factory.keywordTypeNodes.null,
      blob: () => factory.createTypeReferenceNode('Blob'),
      string: () => factory.keywordTypeNodes.string,
      uuid: () => factory.keywordTypeNodes.string,
      email: () => factory.keywordTypeNodes.string,
      url: (node) => {
        if (node.path) {
          return factory.createUrlTemplateType(node.path)
        }
        return factory.keywordTypeNodes.string
      },
      ipv4: () => factory.keywordTypeNodes.string,
      ipv6: () => factory.keywordTypeNodes.string,
      datetime: () => factory.keywordTypeNodes.string,
      number: () => factory.keywordTypeNodes.number,
      integer: () => factory.keywordTypeNodes.number,
      bigint: () => factory.keywordTypeNodes.bigint,
      date: factory.dateOrStringNode,
      time: factory.dateOrStringNode,
      ref(node) {
        // `node.name` may be overridden (e.g. by the single-member allOf flatten using the
        // property-derived child name) or missing (e.g. an `additionalProperties` schema), so
        // resolve the target through `ast.ref.getName`, which reads the `$ref` path first.
        const refName = ast.ref.getName(node)
        if (!refName) {
          return null
        }

        // When a Key suffix is configured, enum refs must use the suffixed name (e.g. `StatusKey`)
        // so the reference matches what the enum file actually exports.
        const name = node.ref
          ? enumTypeName({
              resolver: this.options.resolver,
              name: refName,
              enumOptions: this.options.getEnumOptions?.(refName) ?? this.options.enum,
              isEnum: !!this.options.enumSchemaNames?.has(refName),
            })
          : refName
        const typeImport = node.ref ? toTypeImport({ schemaName: refName, typeName: name, from: this.options.from }) : null
        if (typeImport) this.import(typeImport)

        return factory.createTypeReferenceNode(name)
      },
      enum(node) {
        const values = ast.schema.getLiterals(node)

        if (values.some((value) => value !== null && typeof value === 'object')) {
          return factory.createUnionDeclaration({ nodes: values.map((value) => factory.constToTypeNode(value)) })
        }

        // A `const` (single-value enum) the adapter did not register as a named enum emits the bare
        // literal regardless of `enum.type`, matching how its references resolve.
        if (this.options.enum.type === 'inlineLiteral' || !node.name || isInlineConstEnum(node, this.options.enumSchemaNames)) {
          const literalNodes = values
            .filter((v): v is string | number | boolean => v !== null && v !== undefined)
            .map((value) => factory.constToTypeNode(value, typeof value as 'string' | 'number' | 'boolean'))
            .filter(isNonNullable)

          return factory.createUnionDeclaration({ nodes: literalNodes })
        }

        const resolvedName = enumTypeName({ resolver: this.options.resolver, name: node.name, enumOptions: this.options.enum, isEnum: true })

        return factory.createTypeReferenceNode(resolvedName)
      },
      union(node) {
        const members = node.members ?? []

        const hasStringLiteral = members.some((m) => {
          const enumNode = ast.schema.narrow(m, ast.schema.types.enum)
          return enumNode?.primitive === 'string'
        })
        const hasPlainString = members.some((m) => ast.schema.is(m, 'string'))

        if (hasStringLiteral && hasPlainString) {
          const memberNodes = members
            .map((m) => {
              const print = (node: ast.SchemaNode) =>
                ast.schema.is(node, 'string')
                  ? factory.createIntersectionDeclaration({ nodes: [factory.keywordTypeNodes.string, factory.createTypeLiteralNode([])] })
                  : this.transform(node)

              return printNullable(m, print)
            })
            .filter(isNonNullable)

          return factory.createUnionDeclaration({ nodes: memberNodes })
        }

        return factory.createUnionDeclaration({ nodes: factory.buildMemberNodes(members, (member) => printNullable(member, this.transform)) })
      },
      intersection(node) {
        const members = node.members ?? []
        const print = (member: ast.SchemaNode) =>
          printDiscriminantAsEnumMember({ member, siblings: members, options: this.options, addImport: this.import }) ?? this.transform(member)

        return factory.createIntersectionDeclaration({ nodes: factory.buildMemberNodes(members, print) })
      },
      array(node) {
        const itemNodes = (node.items ?? []).map((item) => printNullable(item, this.transform)).filter(isNonNullable)

        return factory.createArrayDeclaration({ nodes: itemNodes, arrayType: this.options.arrayType })
      },
      tuple(node) {
        return factory.buildTupleNode(node, (item) => printNullable(item, this.transform))
      },
      object(node) {
        const { transform, options } = this

        const keySchema = node.propertyNames && ast.ref.mergeSchema(node.propertyNames)
        if (
          !node.properties.length &&
          !Object.keys(node.patternProperties ?? {}).length &&
          node.propertyNames &&
          keySchema?.type === 'enum' &&
          node.additionalProperties !== false
        ) {
          const keyType = transform(node.propertyNames) ?? factory.keywordTypeNodes.string
          const valueSchema = typeof node.additionalProperties === 'object' ? node.additionalProperties : ast.factory.createSchema({ type: 'unknown' })
          const valueType = factory.buildPropertyType(valueSchema, transform(valueSchema) ?? factory.keywordTypeNodes.unknown, options.optionalType, false)

          return factory.createTypeReferenceNode('Partial', [factory.createTypeReferenceNode('Record', [keyType, valueType])])
        }

        const addsQuestionToken = options.optionalType === 'questionToken' || options.optionalType === 'questionTokenAndUndefined'

        const propertyNodes: Array<factory.TsNode> = node.properties.map((property) => {
          const { name } = property
          const output = transform(property.schema)
          const baseType = output ?? factory.keywordTypeNodes.unknown
          const optional = !property.required || !!property.schema.optional || !!property.schema.nullish
          const type = factory.buildPropertyType(property.schema, baseType, options.optionalType, optional)
          const propMeta = ast.ref.mergeSchema(property.schema)

          const propertyNode = factory.createPropertySignature({
            questionToken: optional ? addsQuestionToken : false,
            name,
            type,
            readOnly: propMeta?.readOnly,
          })

          // A binary property is a file part of a form upload, where only a `File` carries a filename.
          const binaryRemark = ast.schema.is(property.schema, 'binary', { follow: ['ref', 'array'] })
            ? '@remarks Pass a `File` to send its filename. A plain `Blob` is sent with the filename `blob`.'
            : undefined
          const comments = [...buildPropertyJSDocComments(property.schema), binaryRemark]

          return factory.appendJSDocToNode({ node: propertyNode, comments })
        })

        const allElements = [...propertyNodes, ...factory.buildIndexSignatures(node, propertyNodes.length, transform)]

        if (!allElements.length) {
          return factory.keywordTypeNodes.object
        }

        return factory.createTypeLiteralNode(allElements)
      },
    },
    // Passed as `overrides`, not spread into `nodes`, so `this.base(node)` reaches the handler it replaces.
    overrides: toNodeHandlers(options.nodes),
    print(node) {
      const { name, keysToOmit } = this.options

      // Without name, apply modifiers inline and return.
      if (!name) {
        const transformed = this.transform(node)
        if (!transformed) return null
        const meta = ast.ref.mergeSchema(node)
        const omitted = keysToOmit?.length ? factory.createOmitDeclaration({ keys: keysToOmit, type: transformed, nonNullable: true }) : transformed
        return factory.print(factory.wrapNullableOptional(omitted, !!meta.nullable, !!(meta.nullish || meta.optional) && addsUndefined))
      }

      const parts = getDeclarationParts(this, node)
      if (!parts) return null

      return factory.createTypeDeclaration({ name, isExportable: true, ...parts })
    },
  }
})

/**
 * The `printer` factory of `@kubb/plugin-ts`. Generators get its printer as `ctx.printer` and pass
 * per-node options, such as `name` and `keysToOmit`, through `printer.with(...)`.
 */
export const createPrinterTs: PrinterFactory<PluginTs> = (ctx) => {
  const { optionalType, arrayType, enum: enumOptions, syntaxType, printer } = ctx.options
  return printerTs({
    optionalType,
    arrayType,
    enum: enumOptions,
    syntaxType,
    resolver: ctx.resolver,
    from: hasCustomImports(ctx.resolver) ? undefined : ctx.from(),
    enumSchemaNames: getEnumNames({ ctx, macros: ctx.options.macros }),
    nodes: printer?.nodes,
  })
}
