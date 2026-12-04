import { ast } from '@internals/ast'
import { buildList } from '@internals/utils'
import { text } from '@kubb/kit'
import type { PluginZod, ResolverZod } from '../types.ts'
import {
  conditionExpression,
  getChecks,
  getContainsCount,
  getObjectKind,
  isComposedObject,
  isPresenceOnly,
  hasInputChecks,
  integerFormatPattern,
  memberPresenceExpression,
  presenceExpression,
  preserveRequiredProperties,
  shouldCoerce,
  strictOneOfNode,
  withFormatRange,
} from '@internals/shared'
import {
  buildEnum,
  buildLiteral,
  type ObjectShapeContext,
  contentEncodingCalls,
  getMemberConstraint,
  inputChecks,
  jsonContentCheck,
  type lengthConstraints,
  type numberConstraints,
  type patternKeySchema,
  stringFormatCalls,
} from '../utils.ts'
import type { Direction } from '@internals/shared/types'

/**
 * The options both Zod printers read in the shared handlers.
 */
export type ZodNodeOptions = {
  coercion?: PluginZod['resolvedOptions']['coercion']
  guidType?: PluginZod['resolvedOptions']['guidType']
  regexType?: PluginZod['resolvedOptions']['regexType']
  oneOfType?: PluginZod['resolvedOptions']['oneOfType']
  resolver?: ResolverZod
  cyclicSchemas?: ReadonlySet<string>
  direction?: Direction
  nodes?: Partial<Record<ast.SchemaType, unknown>>
}

/**
 * The strings that differ between the chainable `zod` API and the functional `zod/mini` API.
 */
export type ZodDialect<TOptions extends ZodNodeOptions = ZodNodeOptions> = {
  lengths: typeof lengthConstraints
  numbers: typeof numberConstraints
  patternKey: typeof patternKeySchema
  objectShape: (ctx: ObjectShapeContext, node: ast.SchemaNode) => string
  /**
   * The coerced integer base, without its numeric checks.
   */
  coercedInt: string
  /**
   * Wraps a schema so its input is coerced to a number before the schema checks it.
   */
  coercedNumber: (schema: string) => string
  catchall: (object: string, value: string) => string
  nullable: (value: string) => string
  unique: (array: string) => string
  /**
   * Adds a `refine` to a schema. `check` is the callback with its params, as `jsonContentCheck` builds it.
   */
  refine: (value: string, check: string) => string
  extend: (base: string, shape: string) => string
  intersection: (left: string, right: string) => string
  pipe: (left: string, right: string) => string
  /**
   * Post-processes a member of a strict `oneOf`. `zod/mini` has no chainable `.strict()`, so it leaves this unset.
   */
  strictMember?: (member: string, schema: ast.SchemaNode, cyclicSchemas?: ReadonlySet<string>) => string
  /**
   * Whether a `$ref` resolves to its `${name}InputSchema` variant.
   */
  useInputVariant?: (node: ast.SchemaNode, options: TOptions) => boolean
}

/**
 * Reads a union of bare single-value enums as one enum, except under `xor` or an enum override, which need each member.
 * Only a numeric union with a `format` coerces, because it printed as `z.coerce.number()` before the adapter kept its values.
 */
function getLiteralUnion({
  node,
  options,
}: {
  node: ast.UnionSchemaNode
  options: ZodNodeOptions
}): { values: Array<string | number | boolean>; coerce: boolean } | undefined {
  if ((node.strategy === 'one' && options.oneOfType === 'xor') || options.nodes?.enum) return undefined
  const values = (node.members ?? []).map((member) => {
    const enumNode = ast.schema.narrow(member, ast.schema.types.enum)
    return enumNode && !enumNode.name && !enumNode.nullable && !enumNode.namedEnumValues && enumNode.enumValues?.length === 1
      ? enumNode.enumValues[0]
      : undefined
  })
  if (!values.length || !values.every((value): value is string | number | boolean => value !== undefined && value !== null)) return undefined

  return { values, coerce: !!node.format && values.every((value) => typeof value === 'number') && shouldCoerce(options.coercion, 'numbers') }
}

/**
 * Whether a discriminated union member's discriminator property prints as a coerced literal union.
 */
function hasCoercedDiscriminator({ member, propertyName, options }: { member: ast.SchemaNode; propertyName: string; options: ZodNodeOptions }): boolean {
  return ast.schema.findProperties({ node: member, propertyName }).some(({ schema }) => {
    const resolved = ast.ref.mergeSchema(schema)
    return resolved.type === 'union' && !!getLiteralUnion({ node: resolved, options })?.coerce
  })
}

/**
 * Whether `z.compile(schema, { strict: true })` throws for the node. Zod runs an unsupported schema below an object
 * property or an array, tuple or record item on its runtime parser, so only a coerced scalar or a `z.xor` that compiles
 * inline with the root throws: the node itself, or one reached through refs and union or intersection members.
 * `siblings` resolves a generated ref, which names another schema of the same file and carries no target.
 *
 * Mirrors the built-in handlers, so a type with a `printer.nodes` override is judged as if it printed the built-in output.
 */
export function throwsOnStrictCompile({
  node,
  options,
  siblings,
  seen = new Set(),
}: {
  node: ast.SchemaNode | undefined
  options: ZodNodeOptions
  siblings?: ReadonlyMap<string, ast.SchemaNode>
  seen?: Set<ast.SchemaNode>
}): boolean {
  if (!node || seen.has(node)) return false
  seen.add(node)
  const throws = (child: ast.SchemaNode | undefined) => throwsOnStrictCompile({ node: child, options, siblings, seen })

  switch (node.type) {
    case ast.schema.types.ref:
      return throws(node.schema ?? (node.ref || !node.name ? undefined : siblings?.get(node.name)))
    case ast.schema.types.union:
      // Every `oneOf` counts under `xor`, also the ones that print as `z.discriminatedUnion`.
      if (node.strategy === 'one' && options.oneOfType === 'xor') return true
      return !!getLiteralUnion({ node, options })?.coerce || (node.members ?? []).some(throws)
    case ast.schema.types.intersection:
      return (node.members ?? []).some(throws)
    case ast.schema.types.bigint:
      return true
    case ast.schema.types.string:
      return shouldCoerce(options.coercion, 'strings')
    case ast.schema.types.number:
    case ast.schema.types.integer:
      return shouldCoerce(options.coercion, 'numbers')
    case ast.schema.types.date:
      return node.representation === 'date' && options.direction !== 'encode' && shouldCoerce(options.coercion, 'dates')
    default:
      return false
  }
}

// The `refine` callback of a `not` schema: the value must fail the schema it holds.
function notCheck(ctx: { transform: (node: ast.SchemaNode) => string | null | undefined }, node: ast.SchemaNode): string | null {
  const [member] = ast.schema.narrow(node, ast.schema.types.not)?.members ?? []
  const schema = member ? ctx.transform(member) : null
  return schema ? `(value) => !${schema}.safeParse(value).success, { message: "Value must not match the schema" }` : null
}

// `.extend()` replaces a key, while `allOf` keeps only the values every member allows. Drops the enum values an earlier
// member's enum for the same property rules out, such as a discriminator mapping key missing from the member's own enum.
function narrowEnums(object: ast.ObjectSchemaNode | null, earlier: ReadonlyArray<ast.SchemaNode>): ast.ObjectSchemaNode | null {
  if (!object) return object
  const properties = object.properties.map((property) => {
    const node = ast.schema.narrow(property.schema, ast.schema.types.enum)
    if (!node || ast.schema.getLiterals(node).length === 0) return property
    const allowed = earlier
      .flatMap((member) => ast.schema.findProperties({ node: member, propertyName: property.name }))
      .map(({ schema }) => ast.schema.getLiterals(ast.ref.mergeSchema(schema)))
      .filter((values) => values.length > 0)
    const isAllowed = (value: string | number | boolean | null) => allowed.every((values) => values.includes(value))
    const enumValues = node.enumValues?.filter(isAllowed)
    const namedEnumValues = node.namedEnumValues?.filter(({ value }) => isAllowed(value))
    // No shared value means no value satisfies every member, like `never` in the TypeScript intersection.
    if (!(namedEnumValues ?? enumValues)?.length) return { ...property, schema: ast.factory.createSchema({ type: 'never' }) }
    return { ...property, schema: { ...node, enumValues, namedEnumValues } }
  })
  return { ...object, properties }
}

// `z.discriminatedUnion` rejects a member without literal discriminator values, such as an OpenAPI 3.2 `defaultMapping`.
// Prints as a plain object schema, which a discriminated union can take as a member.
function printsAsObject(node: ast.SchemaNode, circularSchemas?: ReadonlySet<string>): boolean {
  const kind = getObjectKind(node, { circularSchemas })
  return kind !== null && kind !== 'record'
}

function hasPlainDiscriminator({ member, propertyName }: { member: ast.SchemaNode; propertyName: string }): boolean {
  const schemas = ast.schema.findProperties({ node: member, propertyName })
  return schemas.length > 0 && !schemas.some(({ schema }) => ast.schema.getLiterals(ast.ref.mergeSchema(schema)).length > 0)
}

/**
 * Builds the scalar handlers both dialects share. Only a string with a `contentSchema` recurses into a child. The temporal
 * scalars and `bigint` differ per dialect, so each printer adds its own.
 */
export function buildScalarNodes<TOptions extends ZodNodeOptions>(dialect: ZodDialect<TOptions>): ast.PrinterPartial<string, TOptions> {
  return {
    any: () => 'z.any()',
    unknown: () => 'z.unknown()',
    void: () => 'z.void()',
    never: () => 'z.never()',
    boolean: () => 'z.boolean()',
    null: () => 'z.null()',
    string(node) {
      const coerce = shouldCoerce(this.options.coercion, 'strings')
      const call = coerce ? undefined : (stringFormatCalls.get(node.format) ?? contentEncodingCalls.get(node.content?.encoding?.toLowerCase()))
      const base = call ?? (coerce ? 'z.coerce.string()' : 'z.string()')
      const pattern = node.pattern ?? integerFormatPattern(node.format)
      const value = `${base}${dialect.lengths({ ...node, pattern, regexType: this.options.regexType })}`

      const contentNode = ast.schema.getEmbeddedJson(node)
      if (!contentNode) return value
      // The string holds wire JSON whichever way the string itself travels, so its schema always decodes.
      const contentSchema = this.transform(contentNode, { ...this.options, direction: 'decode' })

      return contentSchema ? dialect.refine(value, jsonContentCheck(contentSchema)) : value
    },
    number(node) {
      const base = shouldCoerce(this.options.coercion, 'numbers') ? 'z.coerce.number()' : 'z.number()'

      return `${base}${dialect.numbers(node)}`
    },
    integer(node) {
      if (shouldCoerce(this.options.coercion, 'numbers')) return `${dialect.coercedInt}${dialect.numbers(withFormatRange(node, 'integer'))}`
      if (node.format === 'int32') return `z.int32()${dialect.numbers(node)}`
      if (node.format === 'uint32') return `z.uint32()${dialect.numbers(node)}`

      // Zod has no schema for the 8-bit and 16-bit formats, so their range prints as bounds.
      return `z.int()${dialect.numbers(withFormatRange(node, 'integer'))}`
    },
    uuid(node) {
      const base = this.options.guidType === 'guid' ? 'z.guid()' : 'z.uuid()'

      return `${base}${dialect.lengths({ ...node, regexType: this.options.regexType })}`
    },
    email(node) {
      return `z.email()${dialect.lengths({ ...node, regexType: this.options.regexType })}`
    },
    url(node) {
      return `z.url()${dialect.lengths({ ...node, regexType: this.options.regexType })}`
    },
    ipv4: () => 'z.ipv4()',
    ipv6: () => 'z.ipv6()',
    blob: () => 'z.instanceof(Blob)',
    enum(node) {
      const values = ast.schema.getLiterals(node)
      const nonNullValues = values.filter((v): v is string | number | boolean => v !== null)

      // asConst-style enum: use z.union([z.literal(…), …])
      if (node.namedEnumValues?.length) {
        const literals = nonNullValues.map((v) => buildLiteral(v))

        if (literals.length === 1) return literals[0]!
        return `z.union([${literals.join(', ')}])`
      }

      // Regular enum: z.enum for all-string sets, z.literal/z.union otherwise
      return buildEnum(nonNullValues)
    },
  }
}

/**
 * Builds the node handlers of one Zod printer instance from its dialect: the shared scalars plus
 * the `ref` and container handlers.
 *
 * `cyclicSchemas` is captured once because the object handler clears `options.cyclicSchemas` while
 * it renders a getter body, and the `.strict()` and discriminability decisions must still see it.
 */
export function buildZodNodes<TOptions extends ZodNodeOptions>(
  dialect: ZodDialect<TOptions>,
  cyclicSchemas: ReadonlySet<string> | undefined,
): ast.PrinterPartial<string, TOptions> {
  const unionsWithSiblings = new WeakSet<ast.SchemaNode>()
  // An OpenAPI 3.0 `nullable: true` set on an array item or union member itself, which only a property or a root applies.
  const printNullable = (schema: ast.SchemaNode, output: string | null | undefined) => (output && schema.nullable ? dialect.nullable(output) : output)

  return {
    ...buildScalarNodes(dialect),
    ref(node) {
      const refName = ast.ref.getName(node)
      if (!refName) return null

      // In the input direction, a component whose fields print differently by direction resolves
      // to its `${name}InputSchema` variant so request bodies encode instead of decoding.
      const useInputVariant = node.ref != null && (dialect.useInputVariant?.(node, this.options) ?? false)
      const resolvedName = node.ref
        ? useInputVariant
          ? (this.options.resolver?.schema.inputName(refName) ?? refName)
          : (this.options.resolver?.name(refName) ?? refName)
        : (node.name ?? refName)

      if (node.ref && this.options.cyclicSchemas?.has(refName)) {
        return `z.lazy(() => ${resolvedName})`
      }

      return resolvedName
    },
    object(node) {
      const entries = node.properties ?? []
      const patterns = node.patternProperties ? Object.entries(node.patternProperties) : []
      const propertyNamesNode = node.propertyNames
      const propertyNamesKeySchema = propertyNamesNode ? this.transform(propertyNamesNode) : null

      // `additionalProperties: false` still permits patternProperties keys, so only a pattern-free object is strict.
      // `z.strictObject(...)` rather than `z.object(...).strict()`: `.strict()` reads `.shape` eagerly, which runs a
      // self-reference's deferred getter while its own `const` is still in the temporal dead zone.
      const isStrict = node.additionalProperties === false && patterns.length === 0
      const isLoose = node.additionalProperties === true
      const ctor = isStrict ? 'z.strictObject' : isLoose ? 'z.looseObject' : 'z.object'
      const shape = dialect.objectShape(this, node)
      const objectBase = `${ctor}(${shape})`

      const result = (() => {
        // Closed key schemas (enums, literals) use z.partialRecord() so missing keys do not fail exhaustiveness.
        const recordFn = propertyNamesNode && ast.schema.is(propertyNamesNode, 'enumLike', { follow: ['ref'] }) ? 'z.partialRecord' : 'z.record'

        if (node.additionalProperties && node.additionalProperties !== true) {
          const catchallType = this.transform(node.additionalProperties)
          if (entries.length === 0) {
            return catchallType ? `${recordFn}(${propertyNamesKeySchema || 'z.string()'}, ${catchallType})` : objectBase
          }
          return catchallType ? dialect.catchall(objectBase, catchallType) : objectBase
        }
        if (entries.length === 0 && patterns.length === 0 && propertyNamesKeySchema && !isStrict) {
          const unknownType = this.transform(ast.factory.createSchema({ type: ast.schema.types.unknown }))!
          return `${recordFn}(${propertyNamesKeySchema}, ${unknownType})`
        }
        if (node.additionalProperties === true) return objectBase
        if (isStrict) return objectBase

        // No fixed properties: z.record enforces the key pattern. With fixed properties a record would
        // reject the declared keys, so fall back to a catchall (value validated, key pattern not).
        if (patterns.length > 0) {
          const values = patterns.map(([, valueSchema]) => {
            const valueType = this.transform(valueSchema) ?? this.transform(ast.factory.createSchema({ type: ast.schema.types.unknown }))!
            return valueSchema.nullable ? dialect.nullable(valueType) : valueType
          })
          const distinct = [...new Set(values)]
          const value = distinct.length === 1 ? distinct[0]! : `z.union([${distinct.join(', ')}])`

          if (entries.length > 0) return dialect.catchall(objectBase, value)
          return `z.record(${dialect.patternKey({ patterns: patterns.map(([pattern]) => pattern), regexType: this.options.regexType })}, ${value})`
        }

        return objectBase
      })()

      return result
    },
    array(node) {
      const items = (node.items ?? []).map((item) => printNullable(item, this.transform(item))).filter(Boolean)
      const inner = items.join(', ') || this.transform(ast.factory.createSchema({ type: ast.schema.types.unknown }))!
      const base = `z.array(${inner})${dialect.lengths({ ...node, regexType: this.options.regexType })}`
      const unique = node.unique ? dialect.unique(base) : base
      const contains = node.contains && containsCheck(this, node.contains)

      return contains ? dialect.refine(unique, contains) : unique
    },
    tuple(node) {
      const items = (node.items ?? []).map((item) => printNullable(item, this.transform(item))).filter(Boolean)

      // OpenAPI 3.1 `items` next to `prefixItems` types the elements after the positional ones.
      const rest = node.rest ? this.transform(node.rest) : undefined

      const tuple = `z.tuple(${buildList(items)}${rest ? `, ${rest}` : ''})`
      const contains = node.contains && containsCheck(this, node.contains)

      return contains ? dialect.refine(tuple, contains) : tuple
    },
    union(node) {
      const literalUnion = getLiteralUnion({ node, options: this.options })
      if (literalUnion) {
        const schema = buildEnum(literalUnion.values)
        return literalUnion.coerce ? dialect.coercedNumber(schema) : schema
      }

      const nodeMembers = node.members ?? []
      const { discriminatorPropertyName } = node
      // z.discriminatedUnion needs every option to be a Zod object. Object variants (refs or
      // extend-composed `allOf`) qualify; intersections, cyclic `z.lazy(…)` refs, and
      // non-objects fall back to z.union. A coerced discriminator hides its values behind
      // `z.coerce.number()`, which z.discriminatedUnion cannot read, so it falls back too.
      const isDiscriminated =
        !!discriminatorPropertyName &&
        nodeMembers.every((m) => printsAsObject(m, cyclicSchemas) && !hasPlainDiscriminator({ member: m, propertyName: discriminatorPropertyName })) &&
        !nodeMembers.some((m) => hasCoercedDiscriminator({ member: m, propertyName: discriminatorPropertyName, options: this.options }))
      const isXor = node.strategy === 'one' && !isDiscriminated && this.options.oneOfType === 'xor'
      // `z.xor` already rejects a value matching several members, and the discriminator already picks one
      // member of a `z.discriminatedUnion`, so their members stay as declared.
      const isStrictOneOf = node.strategy === 'one' && !isXor && !isDiscriminated && !unionsWithSiblings.has(node)
      // Members that only require keys must allow the other keys, so they stay as declared and a check on the raw input
      // counts the members whose keys are present.
      const presenceMembers = isStrictOneOf && nodeMembers.every(isPresenceOnly) ? nodeMembers : undefined
      const isStrict = isStrictOneOf && !presenceMembers
      // Several members each check their own keys too, so the union picks the member whose keys are present. A single
      // member stays a bare object, which an `allOf` can extend.
      const guardedMembers = presenceMembers && presenceMembers.length > 1 ? presenceMembers : undefined
      const members = (node.members ?? [])
        .map((memberNode, index) => {
          const output = this.transform(isStrict ? strictOneOfNode(memberNode) : memberNode)
          const presenceMember = guardedMembers?.[index]
          if (output && presenceMember) return dialect.pipe(dialect.refine('z.unknown()', `(value) => ${memberPresenceExpression(presenceMember)}`), output)
          return output && isStrict && dialect.strictMember ? dialect.strictMember(output, memberNode, cyclicSchemas) : output
        })
        .map((output, index) => printNullable(nodeMembers[index]!, output))
        .filter(Boolean)
      if (members.length === 0) return ''
      if (members.length === 1) return members[0]!
      if (isDiscriminated) {
        return `z.discriminatedUnion(${text.quote(node.discriminatorPropertyName)}, ${buildList(members)})`
      }
      if (isXor) return `z.xor(${buildList(members)})`

      const union = `z.union(${buildList(members)})`
      if (!presenceMembers) return union
      // `abort`, because an intersection still merges the value of a side whose check failed, and the raw input would
      // clash with the value a sibling coerced.
      const presenceCheck = `(value) => ${presenceExpression(presenceMembers)}, { message: "Value must match exactly one schema", abort: true }`
      return dialect.pipe(dialect.refine('z.unknown()', presenceCheck), union)
    },
    intersection(node) {
      const members = node.members ?? []
      if (members.length === 0) return ''
      const hasSiblingProperties = members.some((member) => member.type === ast.schema.types.object && member.properties.length > 0)
      const transform = (member: ast.SchemaNode) => {
        if (!hasSiblingProperties) return this.transform(member)
        unionsWithSiblings.add(member)
        try {
          return this.transform(member)
        } finally {
          unionsWithSiblings.delete(member)
        }
      }

      const [first, ...rest] = members
      if (!first) return ''

      const firstBase = transform(first)
      if (!firstBase) return ''
      const isBigintBase = ast.ref.mergeSchema(first).type === ast.schema.types.bigint

      // An object `allOf` is a merge, not a runtime intersection: extending keeps it a Zod object
      // (usable in z.discriminatedUnion) instead of a non-discriminable intersection.
      if (rest.length > 0 && isComposedObject(node, { circularSchemas: cyclicSchemas })) {
        // A discriminated `oneOf` base already pins its discriminator to a literal; a sibling
        // `type: string` extended after it would widen that literal back to any string.
        const discriminator = ast.schema.narrow(first, ast.schema.types.union)?.discriminatorPropertyName
        const composed = preserveRequiredProperties(members)
        return composed.slice(1).reduce((acc, member, index) => {
          const object = narrowEnums(ast.schema.narrow(member, ast.schema.types.object), composed.slice(0, index + 1))
          if (!discriminator || !object?.properties.some((property) => property.name === discriminator)) {
            return dialect.extend(acc, dialect.objectShape(this, object ?? member))
          }
          const properties = object.properties.filter((property) => property.name !== discriminator)
          return properties.length ? dialect.extend(acc, dialect.objectShape(this, { ...object, properties })) : acc
        }, firstBase)
      }

      return rest.reduce((acc, member) => {
        // A `not` beside other keywords narrows the schema it sits on, so it refines that schema.
        if (member.type === ast.schema.types.not) {
          const check = notCheck(this, member)
          return check ? dialect.refine(acc, check) : acc
        }
        const constraint = getMemberConstraint({ member, regexType: this.options.regexType, lengths: dialect.lengths, numbers: dialect.numbers })
        const numeric = ast.schema.narrow(member, 'number') ?? ast.schema.narrow(member, 'integer')
        // A bigint base can be a pipe, which has no `.min()`, and its bounds are bigints. The member's bounds run as a bigint schema after it.
        if (constraint && numeric && isBigintBase)
          return dialect.pipe(acc, `z.bigint()${dialect.numbers(ast.schema.getNumberBounds({ ...numeric, format: undefined, integer: true }), true)}`)
        if (constraint) return acc + constraint
        const transformed = transform(member)
        return transformed ? dialect.intersection(acc, transformed) : acc
      }, firstBase)
    },
    not(node) {
      const check = notCheck(this, node)
      return check ? dialect.refine('z.unknown()', check) : null
    },
  }
}

type ZodCheckContext = { transform: (node: ast.SchemaNode) => string | null }

function containsCheck(ctx: ZodCheckContext, { schema, min, max }: NonNullable<ast.ArraySchemaNode['contains']>): string | null {
  const count = getContainsCount({ min, max })
  if (!count) return null
  const itemSchema = ctx.transform(schema) ?? 'z.unknown()'

  return `(items) => { const count = items.filter((item) => ${itemSchema}.safeParse(item).success).length; return ${count.bounds} }, { message: ${text.quote(count.message)} }`
}

function zodCondition(ctx: ZodCheckContext, schema: ast.SchemaNode | undefined): string {
  return conditionExpression({ schema, matches: (rest) => `${ctx.transform(rest) ?? 'z.unknown()'}.safeParse(value).success` })
}

type Handler<TOptions extends ZodNodeOptions, K extends ast.SchemaType> = (
  this: ThisParameterType<NonNullable<ast.PrinterPartial<string, TOptions>['any']>>,
  node: ast.SchemaNodeByType[K],
) => string | null

/**
 * Wraps each handler so its output first checks the raw input, see {@link inputChecks}.
 */
export function withInputChecks<TOptions extends ZodNodeOptions>(nodes: ast.PrinterPartial<string, TOptions>): ast.PrinterPartial<string, TOptions> {
  const wrapHandler = <K extends ast.SchemaType>(type: K): Array<[K, Handler<TOptions, K>]> => {
    const handler: Handler<TOptions, K> | undefined = nodes[type]
    if (!handler) return []
    const checkedHandler: Handler<TOptions, K> = function (node) {
      const output = handler.call(this, node)
      if (!output || !hasInputChecks(node)) return output
      const keyCheck = getChecks(node).find((check) => check.kind === 'propertyNames')
      return inputChecks({
        value: output,
        node,
        keySchema: keyCheck ? this.transform(keyCheck.schema) : undefined,
        conditionals: (node.conditionals ?? []).map(
          (entry) =>
            `z.refine((value) => (${zodCondition(this, entry.if)} ? ${zodCondition(this, entry.then)} : ${zodCondition(this, entry.else)}), { message: "Value does not meet a conditional schema" })`,
        ),
      })
    }
    return [[type, checkedHandler]]
  }

  return Object.fromEntries(Object.values(ast.schema.types).flatMap(wrapHandler))
}
