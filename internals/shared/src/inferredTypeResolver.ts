import type { ast } from '@internals/ast'
import type { Resolver } from '@kubb/kit'

export type InferredSchemaResolver = Resolver & {
  schema: { type(name: string): string }
  param: Record<'name' | 'path' | 'query' | 'headers' | 'cookies', (node: ast.OperationNode, param: ast.ParameterNode) => string>
  response: Record<'body' | 'response' | 'responses' | 'options', (node: ast.OperationNode) => string> &
    Record<'status' | 'headers', (node: ast.OperationNode, statusCode: ast.StatusCode) => string>
}

/**
 * A `plugin-ts` shaped resolver over the types a validator plugin exports next to each schema with `inferred`, so
 * `@kubb/plugin-zod` and `@kubb/plugin-valibot` can provide `types` to clients when `@kubb/plugin-ts` is missing.
 * `TResolver` is the `ResolverTs` type, passed by the caller so this package does not depend on `@kubb/plugin-ts`.
 */
export function createInferredTypeResolver<TResolver>(resolver: InferredSchemaResolver): TResolver {
  const type = (name: string) => resolver.schema.type(name)

  return {
    ...resolver,
    name: (name: string) => type(resolver.name(name)),
    // A spread drops class methods, and these two read private fields. `memo` gets its own key space, apart from the schema names.
    file: resolver.file.bind(resolver),
    resolveName: resolver.resolveName.bind(resolver),
    memo: (key: string, compute: () => unknown) => resolver.memo(`shared:inferredTypes:${key}`, compute),
    param: {
      name: (node: ast.OperationNode, p: ast.ParameterNode) => type(resolver.param.name(node, p)),
      path: (node: ast.OperationNode, p: ast.ParameterNode) => type(resolver.param.path(node, p)),
      query: (node: ast.OperationNode, p: ast.ParameterNode) => type(resolver.param.query(node, p)),
      headers: (node: ast.OperationNode, p: ast.ParameterNode) => type(resolver.param.headers(node, p)),
      cookies: (node: ast.OperationNode, p: ast.ParameterNode) => type(resolver.param.cookies(node, p)),
    },
    response: {
      body: (node: ast.OperationNode) => type(resolver.response.body(node)),
      status: (node: ast.OperationNode, statusCode: ast.StatusCode) => type(resolver.response.status(node, statusCode)),
      response: (node: ast.OperationNode) => type(resolver.response.response(node)),
      responses: (node: ast.OperationNode) => type(resolver.response.responses(node)),
      headers: (node: ast.OperationNode, statusCode: ast.StatusCode) => type(resolver.response.headers(node, statusCode)),
      options: (node: ast.OperationNode) => resolver.response.options(node),
    },
    enum: {
      keyName: (node: { name?: string | null }) => type(resolver.name(node.name ?? '')),
    },
    // `Resolver` is a class with private fields, which an object literal cannot satisfy.
  } as unknown as TResolver
}

declare global {
  namespace Kubb {
    interface MemoRegistry {
      /** Every key the inferred-types resolver memoizes. */
      'shared:inferredTypes': unknown
    }
  }
}
