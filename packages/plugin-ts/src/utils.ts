import { ast } from '@internals/ast'
import { jsDocEscape } from '@internals/utils'
import { text } from '@kubb/kit'
import { resolveEnumNames } from './components/Enum.tsx'
import type { ResolvedEnumOptions, ResolverTs, SchemaOptions } from './types.ts'

/**
 * Renames inline enum declarations and their uses together.
 */
export function resolveInlineEnumNames({
  node,
  owner,
  resolver,
  enumOptions,
}: {
  node: ast.SchemaNode
  owner: string
  resolver: ResolverTs
  enumOptions: ResolvedEnumOptions
}): ast.SchemaNode {
  return ast.node.transform(node, {
    schema(child) {
      if (child === node || child.type !== 'enum' || !child.name) return
      const name = resolver.resolveName({
        key: ['enum', owner, child.pointer ?? child.name],
        name: child.name,
        normalize: (value) => {
          // An `asConst` enum emits a value and a type alias, and the name has to be free as both.
          const { enumName, typeName } = resolveEnumNames({ node: { ...child, name: value }, enum: enumOptions, resolver })
          return enumOptions.type === 'literal' ? [typeName] : [enumName, typeName]
        },
      })
      return name === child.name ? undefined : { ...child, name }
    },
  })
}

/**
 * Resolves the type name an enum schema is referenced by. An enum emitted as a `const` object
 * with a `typeSuffix` uses its suffixed key alias (e.g. `StatusKey`); every other schema uses its
 * plain resolved name.
 */
export type EnumTypeNameOptions = {
  resolver: ResolverTs
  name: string
  enumOptions: { type?: string; typeSuffix?: string } | undefined
  isEnum: boolean
  /**
   * The options each schema is written with, by schema name. The `enum` a schema has there replaces `enumOptions`.
   */
  schemaOptions?: ReadonlyMap<string, { enum?: { type?: string; typeSuffix?: string } }>
}

export function enumTypeName({ resolver, name, enumOptions, isEnum, schemaOptions }: EnumTypeNameOptions): string {
  const { type, typeSuffix } = schemaOptions?.get(name)?.enum ?? enumOptions ?? {}

  return isEnum && type === 'asConst' && typeSuffix ? resolver.enum.keyName({ name }, typeSuffix) : resolver.name(name)
}

/**
 * Tells whether a `const` (single-value enum) should render as a bare literal type (`'active'`)
 * rather than a named enum reference or a runtime enum declaration.
 *
 * The parser folds `const` into a single-value enum node. The adapter decides which schemas are
 * named enums and lists them in `enumSchemaNames`, and references to those names get suffixed (for
 * example `StatusKey`). A const renders as a literal only when the adapter has not registered it as
 * a named enum, which keeps the declaration and its references in sync across adapter versions.
 */
export function isInlineConstEnum(node: ast.EnumSchemaNode, enumSchemaNames?: ReadonlySet<string>): boolean {
  return ast.schema.is(node, 'const') && !(node.name && enumSchemaNames?.has(node.name))
}

function formatExample(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return String(value)
  }

  const rendered = JSON.stringify(value) ?? String(value)
  return rendered.replaceAll('*/', '*\\/')
}

function describeContentSchema(schema: ast.SchemaNode): string {
  if (schema.type === 'ref') return jsDocEscape(ast.ref.getName(schema) ?? 'unknown')

  return jsDocEscape(schema.description ?? `${schema.type} schema`)
}

function getFormatComments({ meta, hasDescription }: { meta: ast.SchemaNode | undefined; hasDescription: boolean }): Array<string> {
  if (!meta || !('format' in meta) || !meta.format) return []

  const format = `Format: \`${meta.format}\``

  return hasDescription ? [' ', format] : [format]
}

function getContentSchemaComment(meta: ast.SchemaNode | undefined): string | null {
  const content = meta?.type === 'string' ? meta.content : undefined
  if (!content?.schema || !content.mediaType || !ast.mediaType.isJson(content.mediaType)) return null

  return `@contentSchema ${describeContentSchema(content.schema)}`
}

/**
 * Collects JSDoc annotation strings for a schema node.
 *
 * Uses the JSDoc tags from https://jsdoc.app/: `@description`, `@deprecated`, `@minimum`, `@maximum`, `@minLength`,
 * `@maxLength`, `@pattern`, `@default`, `@example` and `@see`. `@contentSchema` is a non-standard tag that names the schema
 * a string holds. No `@type`: it would repeat the TypeScript type next to it.
 */
export function buildPropertyJSDocComments(schema: ast.SchemaNode): Array<string | undefined> {
  const meta = ast.ref.mergeSchema(schema)

  const isArray = meta?.primitive === 'array'
  // An object's `min`/`max` count properties, which no JSDoc tag describes.
  const isObject = meta?.type === 'object'
  const isNumeric = meta?.primitive === 'number' || meta?.primitive === 'integer' || meta?.primitive === 'bigint'

  const hasDescription = meta && 'description' in meta && meta.description

  // OAS 3.1 carries schema examples as an `examples` array, one `@example` line each.
  const exampleValues = meta?.examples ?? []

  const comments = [
    hasDescription ? `@description ${jsDocEscape(meta.description)}` : null,
    ...getFormatComments({ meta, hasDescription: !!hasDescription }),
    getContentSchemaComment(meta),
    meta && 'deprecated' in meta && meta.deprecated ? '@deprecated' : null,
    // minItems/maxItems on arrays should not be emitted as @minLength/@maxLength
    !isArray && !isObject && meta && 'min' in meta && meta.min !== undefined ? `@${isNumeric ? 'minimum' : 'minLength'} ${meta.min}` : null,
    !isArray && !isObject && meta && 'max' in meta && meta.max !== undefined ? `@${isNumeric ? 'maximum' : 'maxLength'} ${meta.max}` : null,
    meta && 'pattern' in meta && meta.pattern ? `@pattern ${meta.pattern}` : null,
    meta && 'default' in meta && meta.default !== undefined
      ? `@default ${'primitive' in meta && meta.primitive === 'string' && typeof meta.default === 'string' ? text.quote(meta.default) : formatExample(meta.default)}`
      : null,
    ...exampleValues.map((example) => `@example ${formatExample(example)}`),
    meta?.externalDocs ? `@see ${jsDocEscape([meta.externalDocs.url, meta.externalDocs.description].filter(Boolean).join(' '))}` : null,
  ].filter(Boolean)

  return comments
}

/**
 * The example values. With `serialized`, each `serializedValue` is added as a `<caption>Serialized</caption>` example.
 */
export function getExampleValues(examples: Array<ast.ExampleNode> | undefined, serialized = false): Array<unknown> | undefined {
  const values = (examples ?? []).flatMap((example) => [
    ...(example.value !== undefined ? [example.value] : []),
    ...(serialized && example.serializedValue !== undefined ? [`<caption>Serialized</caption> ${jsDocEscape(example.serializedValue)}`] : []),
  ])
  return values.length > 0 ? values : undefined
}

/**
 * The JSDoc lines of a response type: `@summary`, and one `@see` per link, such as `@see getPet: getPet({ petId: $response.body#/id })`.
 */
export function buildResponseComments(response: ast.ResponseNode): Array<string> {
  const links = Object.entries(response.links ?? {}).map(([name, link]) => {
    const values = { ...link.parameters, ...(link.requestBody !== undefined ? { body: link.requestBody } : {}) }
    const args = Object.entries(values).map(([key, value]) => `${key}: ${formatExample(value)}`)
    return `@see ${jsDocEscape(`${name}: ${link.operationId ?? link.operationRef ?? ''}(${args.length ? `{ ${args.join(', ')} }` : ''})`)}`
  })
  return [...(response.summary ? [`@summary ${jsDocEscape(response.summary)}`] : []), ...links]
}

export type BuildParamsOptions = {
  params: Array<ast.ParameterNode>
  /**
   * Adds each serialized example to `examples` as a `<caption>Serialized</caption>` JSDoc line.
   * Leave it off when `examples` must hold values, such as for mocks.
   */
  serializedExamples?: boolean
}

/**
 * Builds the object schema for one parameter group or a response's headers. Each entry embeds its own schema and JSDoc,
 * so the group is the only type these entries are exported as.
 */
export function buildParams({ params, serializedExamples }: BuildParamsOptions): ast.SchemaNode {
  const pointer = params[0]?.pointer
  return ast.factory.createSchema({
    type: 'object',
    // The group points at the `parameters` list or `headers` map that declares its first parameter.
    pointer: pointer?.slice(0, pointer.lastIndexOf('/')),
    properties: params.map((param) =>
      ast.factory.createProperty({
        name: param.name,
        required: param.required,
        schema: ast.factory.createSchema({
          ...param.schema,
          optional: !param.required,
          deprecated: param.deprecated || param.schema.deprecated,
          examples: getExampleValues(param.examples, serializedExamples) ?? param.schema.examples,
        }),
      }),
    ),
  })
}

/**
 * A discriminant of a discriminated union member, such as the `{ petType: 'cat' }` in `Cat & { petType: 'cat' }`,
 * whose property a sibling declares as a referenced enum.
 */
export type DiscriminantEnum = {
  property: ast.PropertyNode
  enumRef: ast.RefSchemaNode
  /** The enum key of each discriminant value, in order. */
  keys: Array<string>
  /** The settings the referenced enum is written with. */
  enumOptions: ResolvedEnumOptions
}

/**
 * Finds the enum ref that `propertyName` points to in `schema`, following refs and intersection members.
 */
function findEnumPropertyRef({
  schema,
  propertyName,
  enumSchemaNames,
  seen = new Set(),
}: {
  schema: ast.SchemaNode
  propertyName: string
  enumSchemaNames?: ReadonlySet<string>
  seen?: Set<ast.SchemaNode>
}): { enumRef: ast.RefSchemaNode; enumNode: ast.EnumSchemaNode } | undefined {
  const target = ast.ref.getSchema(schema)
  if (seen.has(target)) return undefined
  seen.add(target)

  const intersectionNode = ast.schema.narrow(target, 'intersection')
  if (intersectionNode) {
    return (intersectionNode.members ?? []).map((member) => findEnumPropertyRef({ schema: member, propertyName, enumSchemaNames, seen })).find(Boolean)
  }

  const property = ast.schema.narrow(target, 'object')?.properties.find((prop) => prop.name === propertyName)

  return property && toEnumRef(property.schema, enumSchemaNames)
}

// Unwraps a nullable `anyOf` or an `allOf` wrapper to the single schema inside it.
function unwrapSchema(schema: ast.SchemaNode): ast.SchemaNode {
  const members = ast.schema.narrow(schema, 'union')?.members?.filter((member) => member.type !== 'null') ?? ast.schema.narrow(schema, 'intersection')?.members
  return members?.length === 1 ? unwrapSchema(members[0]!) : schema
}

function toEnumRef(schema: ast.SchemaNode, enumSchemaNames?: ReadonlySet<string>): { enumRef: ast.RefSchemaNode; enumNode: ast.EnumSchemaNode } | undefined {
  const enumRef = ast.schema.narrow(unwrapSchema(schema), 'ref')
  const enumNode = ast.schema.narrow(ast.ref.getTarget(enumRef), 'enum')
  const name = enumRef && ast.ref.getName(enumRef)
  // A `const` the adapter did not register as a named enum prints as a literal, which intersects fine.
  if (!enumRef || !enumNode || !name || isInlineConstEnum({ ...enumNode, name }, enumSchemaNames)) return undefined

  return { enumRef, enumNode }
}

function isTypeScriptEnum({ type }: ResolvedEnumOptions): boolean {
  return type === 'enum' || type === 'constEnum'
}

/**
 * Finds the discriminant in `member`, one member of an intersection, when a sibling declares the discriminant's property
 * as a referenced enum that TypeScript prints as an `enum`. A string literal intersected with such an enum is `never`,
 * so the discriminant has to name the enum members instead.
 *
 * Returns `undefined` when `member` is not a single required property with an unnamed enum, when no sibling declares
 * that property as a referenced enum, or when the enum lacks one of the discriminant's values.
 */
export function findDiscriminantEnum({
  member,
  siblings,
  enumOptions,
  enumSchemaNames,
  schemaOptions,
}: {
  member: ast.SchemaNode
  siblings: ReadonlyArray<ast.SchemaNode>
  enumOptions: ResolvedEnumOptions
  enumSchemaNames?: ReadonlySet<string>
  schemaOptions?: SchemaOptions
}): DiscriminantEnum | undefined {
  if (!schemaOptions && !isTypeScriptEnum(enumOptions)) return undefined

  const objectNode = ast.schema.narrow(member, 'object')
  const property = objectNode?.properties.length === 1 ? objectNode.properties[0] : undefined
  const discriminant = property && ast.schema.narrow(property.schema, 'enum')
  // The adapter emits the discriminant as an unnamed enum, a named enum is a regular property.
  if (!property?.required || !discriminant || discriminant.name) return undefined

  const found = siblings
    .filter((sibling) => sibling !== member)
    .map((sibling) => findEnumPropertyRef({ schema: sibling, propertyName: property.name, enumSchemaNames }))
    .filter((ref) => !!ref)
    .map((ref) => ({ ...ref, enumOptions: schemaOptions?.get(ast.ref.getName(ref.enumRef) ?? '')?.enum ?? enumOptions }))
    .find((ref) => isTypeScriptEnum(ref.enumOptions))
  if (!found) return undefined

  const namedValues = found.enumNode.namedEnumValues?.map((value) => ({ key: value.name, value: value.value }))
  const entries = namedValues ?? found.enumNode.enumValues?.map((value) => ({ key: value, value })) ?? []
  const keys = ast.schema.getLiterals(discriminant).map((value) => {
    const key = entries.find((entry) => entry.value === value)?.key
    return typeof key === 'string' || typeof key === 'number' ? text.unquote(key.toString()) : undefined
  })
  if (!keys.length || !keys.every((key): key is string => key !== undefined)) return undefined

  return { property, enumRef: found.enumRef, keys, enumOptions: found.enumOptions }
}

/**
 * Collects the enum refs that discriminants in `node` print as enum members, so the file imports those enums.
 */
export function collectDiscriminantEnumRefs({
  node,
  enumOptions,
  enumSchemaNames,
  schemaOptions,
}: {
  node: ast.SchemaNode
  enumOptions: ResolvedEnumOptions
  enumSchemaNames?: ReadonlySet<string>
  schemaOptions?: SchemaOptions
}): Array<ast.RefSchemaNode> {
  if (!schemaOptions && !isTypeScriptEnum(enumOptions)) return []

  return ast.node
    .collect<Array<ast.RefSchemaNode>>(node, {
      schema(child) {
        const members = ast.schema.narrow(child, 'intersection')?.members ?? []
        const refs = members
          .map((member) => findDiscriminantEnum({ member, siblings: members, enumOptions, enumSchemaNames, schemaOptions })?.enumRef)
          .filter((ref) => !!ref)

        return refs.length ? refs : undefined
      },
    })
    .flat()
}
