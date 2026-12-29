import type { ast } from '@kubb/kit'

/** The schema of the first request body entry, else `undefined` when the operation takes no body. */
export function getSchema(node: Pick<ast.OperationNode, 'requestBody'>): ast.SchemaNode | undefined {
  return node.requestBody?.content?.[0]?.schema
}
