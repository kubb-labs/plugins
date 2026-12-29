import { ast } from '@kubb/kit'

/** Whether a schema, or anything inside it, refers to one of `circularSchemas`, other than `excludeName`. */
export function containsCircular(
  node: ast.SchemaNode | undefined,
  { circularSchemas, excludeName }: { circularSchemas: ReadonlySet<string>; excludeName?: string },
): boolean {
  if (!node || circularSchemas.size === 0) return false
  for (const name of ast.graph.getRefNames(node)) if (name !== excludeName && circularSchemas.has(name)) return true
  return false
}
