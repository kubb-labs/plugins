import { http } from '@internals/ast'
import { posix } from 'node:path'
import { toResponseContent } from '@internals/shared'
import { ensureValidVarName, getRelativePath } from '@internals/utils'
import { ast, casing, text } from '@kubb/kit'
import type { ResolverFaker } from './types.ts'

/** The identifier a `dateParser` module is imported and called under: `my-date-lib` becomes `myDateLib`. */
export function dateParserName(dateParser: string): string {
  return ensureValidVarName(casing.camel(dateParser))
}

/**
 * Returns the `@faker-js/faker` named export for a locale code.
 *
 * Without a locale, returns `'faker'` for the default English instance.
 * With a locale, the language code is converted to upper case and joined with any region suffix.
 *
 * @example Default
 * `localeToFakerImport() // 'faker'`
 *
 * @example Simple locale
 * `localeToFakerImport('de') // 'fakerDE'`
 *
 * @example Compound locale
 * `localeToFakerImport('de_AT') // 'fakerDE_AT'`
 */
export function localeToFakerImport(locale?: string): string {
  if (!locale) {
    return 'faker'
  }

  const parts = locale.split('_')
  parts[0] = parts[0]!.toUpperCase()
  return `faker${parts.join('_')}`
}

/**
 * Schema types a factory cannot override with `data`: they print a constant or have no faker value.
 */
const NON_OVERRIDABLE_TYPES = new Set<ast.SchemaNode['type']>(['any', 'unknown', 'void', 'null', 'never', 'ipv4', 'ipv6'])

/**
 * Schema types a single response cannot inline: they reference or compose other schemas.
 */
const NON_INLINABLE_RESPONSE_TYPES = new Set<ast.SchemaNode['type']>(['object', 'intersection', 'ref', 'never', 'ipv4', 'ipv6'])

/**
 * Determines if a schema node can be overridden during faker generation.
 */
export function canOverrideSchema(node: ast.SchemaNode): boolean {
  return !NON_OVERRIDABLE_TYPES.has(node.type)
}

/**
 * Whether a schema can supply object properties when merging faker values.
 */
export function isObjectSchema(node: ast.SchemaNode, seen = new Set<ast.SchemaNode>()): boolean {
  const resolved = ast.ref.getSchema(node)
  if (seen.has(resolved)) return false
  seen.add(resolved)

  if (ast.schema.narrow(resolved, ast.schema.types.object) || ast.schema.narrow(resolved, ast.schema.types.ref)) return true
  const composition = ast.schema.narrow(resolved, ast.schema.types.intersection) ?? ast.schema.narrow(resolved, ast.schema.types.union)
  if (!composition) return false

  return (
    (composition.type === ast.schema.types.intersection && !composition.members?.length) ||
    (composition.members ?? []).some((member) => isObjectSchema(member, seen))
  )
}

function shouldInlineSingleResponseSchema(schema: ast.SchemaNode): boolean {
  return !NON_INLINABLE_RESPONSE_TYPES.has(schema.type)
}

/**
 * Builds a response schema as a union of the success response statuses, like the `<Operation>Response` type of
 * `@kubb/plugin-ts`, so the mock never is an error body. Falls back to every response when no success response has a schema.
 * Returns null if no responses are provided, or embeds single simple responses inline.
 */
export function buildResponseMockSchema(node: ast.OperationNode, resolver: ResolverFaker): ast.SchemaNode | null {
  const withSchema = node.responses
    .map((response) => ({ ...response, content: response.content?.map((entry, _, content) => toResponseContent(entry, content)) }))
    .filter((response) => response.content?.[0]?.schema)
  const success = withSchema.filter((response) => http.status.isSuccess(response))
  const responses = success.length > 0 ? success : withSchema

  if (!responses.length) {
    return null
  }

  if (responses.length === 1) {
    const schemas = responses[0]!.content?.flatMap((content) => (content.schema ? [content.schema] : [])) ?? []
    const schema = schemas.length > 1 ? ast.factory.createSchema({ type: 'union', members: schemas }) : schemas[0]
    // Several content types call the status factory, which merges `data` into the variant it picks.
    if (schema && schemas.length === 1 && shouldInlineSingleResponseSchema(schema)) {
      return schema
    }

    return ast.factory.createSchema({
      type: 'ref',
      name: resolver.response.status(node, responses[0]!.statusCode),
      schema: responses[0]!.content?.length === 1 ? schema : undefined,
    })
  }

  return ast.factory.createSchema({
    type: 'union',
    members: responses.map((response) => {
      const schema = (response.content?.length ?? 0) === 1 ? response.content?.[0]?.schema : undefined
      return ast.factory.createSchema({ type: 'ref', name: resolver.response.status(node, response.statusCode), schema })
    }),
  })
}

/**
 * Resolves how a faker names its type: through the type's import, or inline as `import('…').Type` when the
 * faker has the same name as the type. Takes into account whether the type can be overridden.
 */
export function resolveTypeReference({
  node,
  canOverride,
  name,
  type,
  filePath,
}: {
  node: ast.SchemaNode
  canOverride: boolean
  name: string
  // Kubb v5 has `null` for a type without an import, and v6 has `undefined`.
  type: { name: string; import?: ast.ImportNode | null | undefined }
  filePath: string
}): { import: ast.ImportNode | null; typeName: string } {
  const typeName = type.name
  const { usesTypeName } = resolveFakerTypeUsage(node, typeName, canOverride)

  if (!usesTypeName) {
    return { import: null, typeName }
  }

  if (name === typeName) {
    return {
      import: null,
      typeName: type.import ? `import(${text.quote(getRelativePath(posix.dirname(filePath), type.import.path))}).${typeName}` : typeName,
    }
  }

  return { import: type.import ?? null, typeName }
}

/**
 * Maps a schema node type to its corresponding scalar type representation.
 * Returns the type name for enums or the base type (string, number, etc.) for primitives.
 */
function getScalarType(node: ast.SchemaNode, typeName: string): string {
  switch (node.type) {
    case 'string':
    case 'email':
    case 'url':
    case 'uuid':
      return 'string'
    case 'number':
    case 'integer':
      return 'number'
    case 'bigint':
      return 'bigint'
    case 'boolean':
      return 'boolean'
    case 'date':
    case 'time':
      return node.representation === 'date' ? 'Date' : 'string'
    case 'datetime':
      return 'string'
    case 'blob':
      return 'Blob'
    default:
      return typeName
  }
}

/**
 * Resolves faker type usage information for a schema.
 * Determines the data type, return type, and whether it uses the type name.
 */
export function resolveFakerTypeUsage(
  node: ast.SchemaNode,
  typeName: string,
  canOverride: boolean,
): {
  dataType: string
  returnType: string | null
  usesTypeName: boolean
} {
  // A nullable scalar inlines its primitive, so reapply the nullability the type plugin emitted.
  const resolvedNode = ast.ref.getSchema(node)
  const scalarType = ast.schema.is(resolvedNode, 'scalar')
    ? `${getScalarType(resolvedNode, typeName)}${node.nullable || resolvedNode.nullable ? ' | null' : ''}`
    : undefined

  // Reference factories must accept the same overrides as the referenced factory.
  const dataType = scalarType ?? `Partial<${typeName}>`
  const returnType = scalarType ?? (canOverride ? typeName : null)

  return {
    dataType,
    returnType,
    // A non-overridable factory has no `data` param, so `dataType` never reaches the output.
    usesTypeName: (canOverride && dataType.includes(typeName)) || Boolean(returnType?.includes(typeName)),
  }
}
