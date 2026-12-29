import { containsCircular } from '@internals/ast'
import { type NumericBounds, defaultLiteral, formatDefault, hasInputChecks, NOT_OBJECT, numericLiteral } from '@internals/shared'
import { buildObject, jsDocEscape, toRegExpString } from '@internals/utils'
import { ast, text } from '@kubb/kit'
import type { MetaField, MetaOptions, MetaPlacement, MetaTarget, PluginZod, ResolvedMetaOptions } from './types.ts'
import type { Direction } from '@internals/shared/types'

/**
 * Build the Zod schema for a set of literal enum values.
 * `z.enum()` only accepts string members in Zod v4, so a numeric, boolean, or
 * mixed set is emitted as a single `z.literal(…)` or a `z.union([z.literal(…), …])`.
 * An all-string set keeps the more compact `z.enum([…])`.
 */
export function buildEnum(values: Array<unknown>): string {
  const allStrings = values.every((v) => typeof v === 'string')
  if (allStrings) return `z.enum([${values.map((v) => formatDefault(v)).join(', ')}])`

  const literals = values.map((value) => buildLiteral(value))
  if (literals.length === 1) return literals[0]!

  return `z.union([${literals.join(', ')}])`
}

/**
 * Preserves the structure of JSON const values in both Zod APIs.
 */
export function buildLiteral(value: unknown): string {
  if (value === null) return 'z.null()'
  if (Array.isArray(value)) return `z.tuple([${value.map((item) => buildLiteral(item)).join(', ')}])`
  if (typeof value === 'object') {
    const properties = Object.entries(value).map(([name, item]) => `${JSON.stringify(name)}: ${buildLiteral(item)}`)
    return `z.strictObject({${properties.join(', ')}})`
  }
  return `z.literal(${formatDefault(value)})`
}

/**
 * Length constraint limits for string and array schemas (min, max, and regex pattern).
 */
export type LengthConstraints = {
  min?: number
  max?: number
  pattern?: string
  /**
   * Output form for the `pattern` regex. `'literal'` emits a regex literal,
   * `'constructor'` emits `new RegExp(...)`.
   *
   * @default 'literal'
   */
  regexType?: PluginZod['resolvedOptions']['regexType']
}

/**
 * Renders a `pattern` as a regex literal, or as `new RegExp(...)` when `regexType` is `'constructor'`.
 */
function regexSource(pattern: string, regexType: PluginZod['resolvedOptions']['regexType'] | undefined): string {
  return toRegExpString(pattern, regexType === 'constructor' ? 'RegExp' : null)
}

function joinPatterns(patterns: Array<string>): string {
  return patterns.length === 1 ? patterns[0]! : patterns.map((pattern) => `(${pattern})`).join('|')
}

/**
 * Builds a Zod record key schema that enforces the `patternProperties` regexes a plain
 * `.catchall()` would drop.
 */
export function patternKeySchema({ patterns, regexType }: { patterns: Array<string>; regexType?: PluginZod['resolvedOptions']['regexType'] }): string {
  return `z.string().regex(${regexSource(joinPatterns(patterns), regexType)})`
}

/**
 * `zod/mini` variant of {@link patternKeySchema}, wrapping the regex in `.check(z.regex(...))`.
 */
export function patternKeySchemaMini({ patterns, regexType }: { patterns: Array<string>; regexType?: PluginZod['resolvedOptions']['regexType'] }): string {
  return `z.string().check(z.regex(${regexSource(joinPatterns(patterns), regexType)}))`
}

/**
 * Modifier options for applying chainable methods to Zod schema values.
 */
export type ApplyModifiersOptions = {
  value: string
  schema?: ast.SchemaNode
  nullable?: boolean
  optional?: boolean
  nullish?: boolean
  defaultValue?: unknown
  meta?: SchemaMeta
}

/**
 * The metadata fields of a schema node that the `meta` option places.
 */
export type SchemaMeta = Pick<ast.SchemaNode, MetaField>

const metaFields: ReadonlyArray<MetaField> = ['title', 'description', 'deprecated', 'examples']

/**
 * The default `meta` option: every field as JSDoc, which editors show on hover and which adds nothing at runtime.
 * Runtime metadata (`'schema'`) is opt-in.
 */
export const defaultMetaOptions: ResolvedMetaOptions = {
  title: ['jsdoc'],
  description: ['jsdoc'],
  deprecated: ['jsdoc'],
  examples: ['jsdoc'],
}

function toTargets(placement: MetaPlacement): Array<MetaTarget> {
  if (placement === false) return []
  return [...new Set(Array.isArray(placement) ? placement : [placement])]
}

/**
 * Resolves the `meta` option to the targets of each field. A single placement applies to every field; an object
 * keeps the default for each field it omits.
 */
export function resolveMetaOptions(option?: MetaPlacement | MetaOptions): ResolvedMetaOptions {
  const placementOf = (field: MetaField): Array<MetaTarget> => {
    if (option === undefined) return [...defaultMetaOptions[field]]
    if (option === false || typeof option === 'string' || Array.isArray(option)) return toTargets(option)
    const placement = option[field]
    return placement === undefined ? [...defaultMetaOptions[field]] : toTargets(placement)
  }

  return Object.fromEntries(metaFields.map((field) => [field, placementOf(field)])) as ResolvedMetaOptions
}

/**
 * The metadata of `schema` that `options` places in `target`. Empty values are dropped.
 */
export function pickMeta(schema: SchemaMeta, options: ResolvedMetaOptions, target: MetaTarget): SchemaMeta {
  const has = (field: MetaField) => options[field].includes(target)

  return {
    title: has('title') && schema.title ? schema.title : undefined,
    description: has('description') && schema.description ? schema.description : undefined,
    deprecated: has('deprecated') && schema.deprecated ? true : undefined,
    examples: has('examples') && schema.examples?.length ? schema.examples : undefined,
  }
}

function formatExample(example: unknown): string {
  return example === null ? 'null' : formatDefault(example)
}

/**
 * The `{ title, description, deprecated, examples }` literal for a `.meta()` call, or `null` without metadata.
 */
function metaLiteral(meta: SchemaMeta | undefined): string | null {
  if (!meta) return null
  const entries = [
    meta.title && `title: ${text.quote(meta.title)}`,
    meta.description && `description: ${text.quote(meta.description)}`,
    meta.deprecated && 'deprecated: true',
    meta.examples?.length && `examples: [${meta.examples.map(formatExample).join(', ')}]`,
  ].filter(Boolean)

  return entries.length ? `{ ${entries.join(', ')} }` : null
}

/**
 * The call that adds `meta` to a schema: `.describe('…')` when the description is the only field, the shorter and
 * usual form, otherwise one `.meta({ … })`. With `mini`, the same as a check: `.check(z.describe('…'))` or
 * `.check(z.meta({ … }))`, which need Zod 4.1.13 or later. Both store the metadata in `z.globalRegistry` on a copy
 * of the schema. Returns `''` without metadata.
 */
function metaCall(meta: SchemaMeta | undefined, mini = false): string {
  const literal = metaLiteral(meta)
  if (!literal) return ''
  const onlyDescription = meta?.description && !meta.title && !meta.deprecated && !meta.examples?.length
  const [name, argument] = onlyDescription ? ['describe', text.quote(meta.description!)] : ['meta', literal]
  return mini ? `.check(z.${name}(${argument}))` : `.${name}(${argument})`
}

/**
 * The JSDoc lines for the `'jsdoc'` fields of `schema`: title, description, `@deprecated`, then one `@example` each.
 */
export function metaComments(schema: SchemaMeta, options: ResolvedMetaOptions = defaultMetaOptions): Array<string> {
  const meta = pickMeta(schema, options, 'jsdoc')

  return [
    meta.title && jsDocEscape(meta.title),
    meta.description && jsDocEscape(meta.description),
    meta.deprecated && '@deprecated',
    ...(meta.examples ?? []).map((example) => `@example ${formatExample(example)}`),
  ].filter((comment): comment is string => Boolean(comment))
}

/**
 * The JSDoc comments above a schema const. A ref prints only the metadata set on the ref itself, such as a request
 * body's description beside the `$ref`, not what it would inherit from the referenced schema, which carries its own.
 */
export function schemaMetaComments(node: ast.SchemaNode, options: ResolvedMetaOptions = defaultMetaOptions): Array<string> {
  // A ref node holds only its own fields; `ast.ref.mergeSchema` is what adds the target's.
  return metaComments(node, options)
}

/**
 * A JSDoc block, ending in a newline, to put above an object property, or `''` without comments.
 */
export function propertyJSDoc(comments: Array<string>): string {
  if (!comments.length) return ''
  // A `*/` in a comment line would close the block and turn the rest into code.
  const lines = comments.flatMap((comment) => comment.split(/\r?\n/)).map((line) => ` * ${line.replaceAll('*/', '* /')}`.trimEnd())
  return `/**\n${lines.join('\n')}\n */\n`
}

/**
 * Build `.min()` / `.max()` / `.gt()` / `.lt()` constraint chains for numbers
 * using the standard chainable Zod v4 API.
 */
export function numberConstraints({ min, max, exclusive, multipleOf }: NumericBounds, isBigint = false): string {
  const literal = (value: number | string) => numericLiteral(value, isBigint)

  return [
    min !== undefined ? `.min(${literal(min)})` : '',
    max !== undefined ? `.max(${literal(max)})` : '',
    exclusive?.min !== undefined ? `.gt(${literal(exclusive.min)})` : '',
    exclusive?.max !== undefined ? `.lt(${literal(exclusive.max)})` : '',
    multipleOf !== undefined ? `.multipleOf(${literal(multipleOf)})` : '',
  ].join('')
}

/**
 * Build `.min()` / `.max()` / `.regex()` chains for strings/arrays
 * using the standard chainable Zod v4 API.
 */
export function lengthConstraints({ min, max, pattern, regexType }: LengthConstraints): string {
  return [
    min !== undefined ? `.min(${min})` : '',
    max !== undefined ? `.max(${max})` : '',
    pattern !== undefined ? `.regex(${regexSource(pattern, regexType)})` : '',
  ].join('')
}

/**
 * Build `.check(z.minimum(), z.maximum())` for `zod/mini` numeric constraints.
 */
export function numberChecksMini({ min, max, exclusive, multipleOf }: NumericBounds, isBigint = false): string {
  const literal = (value: number | string) => numericLiteral(value, isBigint)
  const checks = [
    min !== undefined && `z.minimum(${literal(min)})`,
    max !== undefined && `z.maximum(${literal(max)})`,
    exclusive?.min !== undefined && `z.gt(${literal(exclusive.min)})`,
    exclusive?.max !== undefined && `z.lt(${literal(exclusive.max)})`,
    multipleOf !== undefined && `z.multipleOf(${literal(multipleOf)})`,
  ].filter(Boolean)
  return checks.length ? `.check(${checks.join(', ')})` : ''
}

/**
 * Build `.check(z.minLength(), z.maxLength(), z.regex())` for `zod/mini` length constraints.
 */
export function lengthChecksMini({ min, max, pattern, regexType }: LengthConstraints): string {
  const checks = [
    min !== undefined && `z.minLength(${min})`,
    max !== undefined && `z.maxLength(${max})`,
    pattern !== undefined && `z.regex(${regexSource(pattern, regexType)})`,
  ].filter(Boolean)
  return checks.length ? `.check(${checks.join(', ')})` : ''
}

/**
 * Checks the raw input, before parsing strips unknown keys or inserts defaults: property counts, key names, then the
 * printed `conditionals`.
 */
export function inputChecks({
  value,
  node,
  keySchema,
  conditionals,
}: {
  value: string
  node: ast.SchemaNode
  keySchema?: string | null
  conditionals: Array<string>
}): string {
  const { min, max } = node.type === 'object' ? node : {}
  const checks = [
    min !== undefined && `z.refine(value => ${NOT_OBJECT} || Object.keys(value).length >= ${min}, { message: "Object must have at least ${min} properties" })`,
    max !== undefined && `z.refine(value => ${NOT_OBJECT} || Object.keys(value).length <= ${max}, { message: "Object must have at most ${max} properties" })`,
    keySchema &&
      `z.refine(value => ${NOT_OBJECT} || Object.keys(value).every((key) => ${keySchema}.safeParse(key).success), { message: "Object keys must match the property names schema" })`,
    ...conditionals,
  ].filter(Boolean)
  return checks.length ? `z.pipe(z.unknown().check(${checks.join(', ')}), ${value})` : value
}

/**
 * Apply nullable / optional / nullish modifiers, a default, and an optional `.describe()` or `.meta({ … })` call to a
 * schema value string using the chainable Zod v4 API.
 */
export function applyModifiers({ value, schema, nullable, optional, nullish, defaultValue, meta }: ApplyModifiersOptions): string {
  const withModifier = (() => {
    if (nullish || (nullable && optional)) return `${value}.nullish()`
    if (optional) return `${value}.optional()`
    if (nullable) return `${value}.nullable()`
    return value
  })()
  const defaultValueLiteral = defaultValue !== undefined ? defaultLiteral(schema, defaultValue) : null
  const withDefault = defaultValueLiteral !== null ? `${withModifier}.default(${defaultValueLiteral})` : withModifier
  return `${withDefault}${metaCall(meta)}`
}

function modifierDepth(schema: ast.SchemaNode): number {
  if (schema.nullish || (schema.nullable && schema.optional)) return 2
  if (schema.nullable || schema.optional) return 1
  return 0
}

/**
 * Build the `.unwrap()` chain to insert before `.omit()` when the schema is a `$ref`.
 *
 * A `$ref` resolves to a named schema variable that already carries its own `.nullable()` /
 * `.optional()` / `.nullish()` / `.default()` wrappers. `.omit()` lives on the inner `ZodObject`,
 * not on those `ZodNullable` / `ZodOptional` / `ZodDefault` wrappers, so the omit has to unwrap
 * down to the object first. This mirrors plugin-ts emitting `Omit<NonNullable<T>, …>`. Inline
 * objects need no unwrap because the printer adds their modifiers after `.omit()`. Zod Mini has no
 * `.unwrap()`, so its printer passes `._zod.def.innerType` as the `step`.
 */
export function omitUnwrapChain(node: ast.SchemaNode, step = '.unwrap()'): string {
  const ref = ast.schema.narrow(node, 'ref')
  if (!ref) return ''

  const target = ast.ref.getTarget(ref) ?? ref
  const depth = modifierDepth(target) + (target.default !== undefined ? 1 : 0)
  return step.repeat(depth)
}

/**
 * Apply nullable / optional / nullish modifiers using the functional `zod/mini` API
 * (`z.nullable()`, `z.optional()`, `z.nullish()`), a default, and an optional `.check(z.describe())` or `.check(z.meta({ … }))`.
 */
export function applyMiniModifiers({ value, schema, nullable, optional, nullish, defaultValue, meta }: ApplyModifiersOptions): string {
  const withModifier = (() => {
    if (nullish) return `z.nullish(${value})`
    const withNullable = nullable ? `z.nullable(${value})` : value
    return optional ? `z.optional(${withNullable})` : withNullable
  })()
  const defaultValueLiteral = defaultValue !== undefined ? defaultLiteral(schema, defaultValue) : null
  const withDefault = defaultValueLiteral !== null ? `z._default(${withModifier}, ${defaultValueLiteral})` : withModifier
  return `${withDefault}${metaCall(meta, true)}`
}

/**
 * Calls for string `format`s with a dedicated Zod constructor; a `Map` so `constructor` cannot hit `Object.prototype`.
 */
export const stringFormatCalls = new Map<string | undefined, string>([
  ['byte', 'z.base64()'],
  ['base64', 'z.base64()'],
  ['base64url', 'z.base64url()'],
  ['jwt', 'z.jwt()'],
  ['ulid', 'z.ulid()'],
  ['iban', 'z.iban()'],
  ['duration', 'z.iso.duration()'],
  ['hostname', 'z.hostname()'],
])

/**
 * Calls for a string's `contentEncoding` with a dedicated Zod constructor.
 */
export const contentEncodingCalls = new Map<string | undefined, string>([
  ['base64', 'z.base64()'],
  ['base64url', 'z.base64url()'],
])

/**
 * The check for a string that holds a JSON document: it must parse, and the parsed value must pass `schema`.
 */
export function jsonContentCheck(schema: string): string {
  return `(value) => { try { return ${schema}.safeParse(JSON.parse(value)).success } catch { return false } }, { message: "String must hold JSON that matches its content schema" }`
}

/**
 * The constraint chain an `allOf` member adds to a bare string, number or array; each printer passes its own renderers.
 */
export function getMemberConstraint({
  member,
  regexType,
  lengths,
  numbers,
}: {
  member: ast.SchemaNode
  regexType?: LengthConstraints['regexType']
  lengths: (constraints: LengthConstraints) => string
  numbers: (constraints: NumericBounds) => string
}): string | undefined {
  // Checks a suffix cannot carry stay on the member's own schema.
  if (hasInputChecks(member) || ast.schema.narrow(member, 'array')?.contains) return undefined
  if (member.primitive === 'string') return lengths({ ...(ast.schema.narrow(member, 'string') ?? {}), regexType }) || undefined
  if (member.primitive === 'number' || member.primitive === 'integer')
    return numbers(ast.schema.narrow(member, 'number') ?? ast.schema.narrow(member, 'integer') ?? {}) || undefined
  if (member.primitive === 'array') return lengths({ ...(ast.schema.narrow(member, 'array') ?? {}), regexType }) || undefined
}

export type ObjectShapeContext = {
  transform: (node: ast.SchemaNode) => string | null
  options: { cyclicSchemas?: ReadonlySet<string>; nodes?: Partial<Record<ast.SchemaType, unknown>>; meta?: ResolvedMetaOptions }
}

/**
 * The metadata a schema adds at runtime (`'schema'`). A ref adds only the fields set on the ref itself, such as a
 * `description` beside the `$ref`, not the ones `merged` takes from the referenced schema, which carries those already.
 */
export function runtimeMetaSource(schema: ast.SchemaNode, merged: SchemaMeta): SchemaMeta {
  return schema.type === ast.schema.types.ref ? schema : merged
}

/**
 * The metadata of an object property: the `'schema'` fields for its `.meta({ … })` and the JSDoc block for its
 * `'jsdoc'` fields. The JSDoc of a ref property also describes the referenced schema, so it shows on hover.
 */
export function propertyMeta({
  schema,
  meta,
  options = defaultMetaOptions,
}: {
  schema: ast.SchemaNode
  meta: ReturnType<typeof ast.ref.mergeSchema>
  options?: ResolvedMetaOptions
}): { schemaMeta: SchemaMeta; jsDoc: string } {
  return {
    schemaMeta: pickMeta(runtimeMetaSource(schema, meta), options, 'schema'),
    jsDoc: propertyJSDoc(metaComments(meta, options)),
  }
}

/**
 * Builds the `{ key: value, … }` shape shared by the `z.object(...)` and `.extend(...)` renderings.
 */
export function buildObjectShape(
  ctx: ObjectShapeContext,
  node: ast.SchemaNode,
  renderProperty: (args: {
    name: string
    value: string
    schema: ast.SchemaNode
    required?: boolean
    meta: ReturnType<typeof ast.ref.mergeSchema>
    cyclic: boolean
  }) => string,
): string {
  const objectNode = ast.schema.narrow(node, 'object')
  if (!objectNode) return '{}'

  const isCyclic = (schema: ast.SchemaNode): boolean =>
    ctx.options.cyclicSchemas != null && containsCircular(schema, { circularSchemas: ctx.options.cyclicSchemas })

  const cyclic = objectNode.properties.map(({ schema }) => isCyclic(schema))
  const transformed = objectNode.properties.map(({ schema }, index) => {
    // A getter defers evaluation, so clear cyclicSchemas to skip z.lazy() on nested refs.
    const hasSelfRef = cyclic[index]
    const savedCyclicSchemas = ctx.options.cyclicSchemas
    if (hasSelfRef) ctx.options.cyclicSchemas = undefined
    const baseOutput = ctx.transform(schema) ?? ctx.transform(ast.factory.createSchema({ type: 'unknown' }))!
    if (hasSelfRef) ctx.options.cyclicSchemas = savedCyclicSchemas
    return baseOutput
  })
  const entries = objectNode.properties.map((property, index) => {
    const { name, schema } = property
    const value = transformed[index]!
    return renderProperty({ name, value, schema, required: property.required, meta: ast.ref.mergeSchema(schema), cyclic: cyclic[index]! })
  })

  return buildObject(entries)
}

/**
 * Shared `print` body: transforms the node, applies `keysToOmit` as `.omit(...)` (or `z.omit(...)` when `mini`), then `modify` adds the modifiers.
 */
export function printWithOmit(
  ctx: { transform: (node: ast.SchemaNode) => string | null; options: { keysToOmit?: Array<string> | null } },
  node: ast.SchemaNode,
  modify: (value: string, meta: ReturnType<typeof ast.ref.mergeSchema>) => string,
  mini = false,
): string | null {
  const { keysToOmit } = ctx.options

  const transformed = ctx.transform(node)
  if (!transformed) return null

  const meta = ast.ref.mergeSchema(node)

  const base = (() => {
    if (!keysToOmit?.length || meta.primitive !== 'object' || (meta.type === 'union' && meta.discriminatorPropertyName)) return transformed

    // A ref resolves to a wrapper variable; unwrap to the inner object before omitting.
    // Zod Mini schemas have no `.unwrap()` / `.omit()`, so walk `_zod.def.innerType` and call `z.omit()`.
    const unwrap = omitUnwrapChain(node, mini ? '._zod.def.innerType' : '.unwrap()')
    const mask = `{ ${keysToOmit.map((k: string) => `${JSON.stringify(k)}: true`).join(', ')} }`
    const omit = (target: string) => {
      const inner = `${target}${unwrap}`
      const hasObjectConstraints = hasInputChecks(meta)
      const pipe = mini ? `${inner}._zod.def` : inner
      const object = hasObjectConstraints ? `${pipe}.out` : inner
      const omitted = mini ? `z.omit(${object}, ${mask})` : `${object}.omit(${mask})`
      return hasObjectConstraints ? `z.pipe(${pipe}.in, ${omitted})` : omitted
    }

    const lazyMatch = transformed.match(/^z\.lazy\(\(\)\s*=>\s*(.+)\)$/)
    if (lazyMatch) return `z.lazy(() => ${omit(lazyMatch[1]!)})`
    return omit(transformed)
  })()

  return modify(base, meta)
}

/**
 * The helper an inferred alias is printed with. `'codec'` reads a request (encode) schema from its
 * input and a response (decode) schema from its output; `true` keeps `z.infer` for both.
 */
export function aliasKind(inferred: PluginZod['resolvedOptions']['inferred'], direction: Direction): 'infer' | 'input' | 'output' {
  if (inferred !== 'codec') return 'infer'
  return direction === 'encode' ? 'input' : 'output'
}
