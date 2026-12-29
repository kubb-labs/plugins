# Options

Pass these options to `pluginReactQuery()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                | Purpose                                    | Default                                        |
| --------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------- |
| [`client`](#client)                                                   | Client plugin the hooks call.              | Auto-detected                                  |
| [`returnType`](#returntype)                                           | What the hooks resolve to.                 | `'data'`                                       |
| [`hooks`](#hooks)                                                     | Emit `use*` hooks on top of the factories. | `false`                                        |
| [`query`](#query)                                                     | Query settings.                            | `{ methods, importPath }`                      |
| [`query.methods`](#querymethods)                                      | Methods that become queries.               | `['GET', 'QUERY']`                             |
| [`query.importPath`](#queryimportpath)                                | Import path of the query helpers.          | `'@tanstack/react-query'`                      |
| [`queryKey`](#querykey)                                               | Build the `queryKey` of each query.        | `queryKeyTransformer`                          |
| [`mutation`](#mutation)                                               | Mutation settings.                         | `{ methods, importPath }`                      |
| [`mutation.methods`](#mutationmethods)                                | Methods that become mutations.             | `['POST', 'PUT', 'PATCH', 'DELETE']`           |
| [`mutation.importPath`](#mutationimportpath)                          | Import path of the mutation helpers.       | `'@tanstack/react-query'`                      |
| [`mutationKey`](#mutationkey)                                         | Build the `mutationKey` of each mutation.  | `mutationKeyTransformer`                       |
| [`infinite`](#infinite)                                               | Generate infinite queries for pagination.  | `false`                                        |
| [`infinite.queryParam`](#infinitequeryparam)                          | Query parameter for the page cursor.       | `'id'`                                         |
| [`infinite.initialPageParam`](#infiniteinitialpageparam)              | First `pageParam`.                         | `0`                                            |
| [`infinite.nextParam`](#infinitenextparam)                            | Path to the next cursor.                   | `null`                                         |
| [`infinite.previousParam`](#infinitepreviousparam)                    | Path to the previous cursor.               | `null`                                         |
| [`infinite.getNextPageParam`](#infinitegetnextpageparam)              | Compute the next page param.               | `null`                                         |
| [`infinite.getPreviousPageParam`](#infinitegetpreviouspageparam)      | Compute the previous page param.           | `null`                                         |
| [`infinite.cursorParam`](#infinitecursorparam)                        | Deprecated cursor field.                   | `null`                                         |
| [`suspense`](#suspense)                                               | Generate `useSuspenseQuery` hooks.         | `false`                                        |
| [`customOptions`](#customoptions)                                     | Your options function for every hook.      | None                                           |
| [`customOptions.importPath`](#customoptionsimportpath)                | Module of your function.                   | None, required                                 |
| [`customOptions.name`](#customoptionsname)                            | Name of your function.                     | `'useCustomHookOptions'`                       |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output) | Where files are written.                   | `{ path: 'hooks', barrel: { type: 'named' } }` |
| [`resolver`](#resolver)                                               | Customize generated names and file paths.  | `resolverReactQuery`                           |

## Option details

### client

The client plugin the hooks call. Set it only with several client plugins. Kubb detects a lone one and fails with none.

|          |                                          |
| -------- | ---------------------------------------- |
| Type     | `'fetch' \| 'axios' \| 'ky' \| 'client'` |
| Required | `false`                                  |

::field-group

:::field{name="'fetch'"}
Calls [`@kubb/plugin-fetch`](https://kubb.dev/extensions/kubb-labs/plugin-fetch).
:::

:::field{name="'axios'"}
Calls [`@kubb/plugin-axios`](https://kubb.dev/extensions/kubb-labs/plugin-axios).
:::

:::field{name="'ky'"}
Calls [`@kubb/plugin-ky`](https://kubb.dev/extensions/kubb-labs/plugin-ky).
:::

:::field{name="'client'"}
Calls [`@kubb/plugin-client`](https://kubb.dev/extensions/kubb-labs/plugin-client). Your client module must also export `RequestConfig` and `ResponseErrorConfig`.
:::

::

### returnType

What the hooks resolve to.

|          |                    |
| -------- | ------------------ |
| Type     | `'data' \| 'full'` |
| Required | `false`            |
| Default  | `'data'`           |

::field-group

:::field{name="'data'"}
Resolves to the success body.
:::

:::field{name="'full'"}
Resolves to the client's whole `RequestResult`, so a hook can read the status and headers. Needs a client plugin with `returnType` `'full'` or `'plain'`, or generation fails.
:::

::

```typescript
// with integerType: 'number' on the adapter
const { data: result } = useGetPetById({ path: { petId: 1 } })
const etag = result?.response.headers.get('ETag')
```

### hooks

Adds `useQuery` and `useMutation` hooks on top of the `queryOptions`, `mutationOptions`, and key helpers. [Call operations](https://kubb.dev/extensions/kubb-labs/plugin-react-query/guides/calling-operations#what-each-plugin-generates) lists every export.

|          |           |
| -------- | --------- |
| Type     | `boolean` |
| Required | `false`   |
| Default  | `false`   |

### query

`false` skips query output.

|          |                                                                      |
| -------- | -------------------------------------------------------------------- |
| Type     | `Partial<QueryConfig> \| false`                                      |
| Required | `false`                                                              |
| Default  | `{ methods: ['GET', 'QUERY'], importPath: '@tanstack/react-query' }` |

#### query.methods

A method in neither this list nor `mutation.methods` gets no helper, so keep `'QUERY'` in a custom list.

|          |                    |
| -------- | ------------------ |
| Type     | `Array<string>`    |
| Required | `false`            |
| Default  | `['GET', 'QUERY']` |

#### query.importPath

Module for `queryOptions`, `useQuery`, and their variants, such as a wrapper that sets a default `QueryClient`.

|          |                           |
| -------- | ------------------------- |
| Type     | `string`                  |
| Required | `false`                   |
| Default  | `'@tanstack/react-query'` |

### queryKey

Builds each query's `queryKey` from the operation `node` and the `variant`: `'query'`, `'suspenseQuery'`, `'infiniteQuery'`, or `'suspenseInfiniteQuery'`. The default key is `[{ url, params }, query, body]`.

|          |                                                        |
| -------- | ------------------------------------------------------ |
| Type     | `(props: { node, casing, variant }) => Array<unknown>` |
| Required | `false`                                                |
| Default  | `queryKeyTransformer`                                  |

> [!WARNING]
> Returned strings are copied into the generated code as written, so wrap a string literal in `JSON.stringify(...)`.

[TanStack Query keys](https://kubb.dev/extensions/kubb-labs/plugin-react-query/guides/query-keys) shows how to extend the default.

To key on an operation's optional `headers`, reference the `headers` binding:

```typescript
queryKey: (props) => [
  ...queryKeyTransformer(props),
  ...(props.node.parameters?.some((param) => param.in === 'header') ? ['...(headers ? [headers] : [])'] : []),
]
```

Include only headers that change the response and are safe to keep in caches and devtools.

### mutation

`false` skips mutation output.

|          |                                                                                        |
| -------- | -------------------------------------------------------------------------------------- |
| Type     | `Partial<MutationConfig> \| false`                                                     |
| Required | `false`                                                                                |
| Default  | `{ methods: ['POST', 'PUT', 'PATCH', 'DELETE'], importPath: '@tanstack/react-query' }` |

#### mutation.methods

A method also in `query.methods` stays a query.

|          |                                      |
| -------- | ------------------------------------ |
| Type     | `Array<string>`                      |
| Required | `false`                              |
| Default  | `['POST', 'PUT', 'PATCH', 'DELETE']` |

#### mutation.importPath

Module for `mutationOptions` and `useMutation`.

|          |                           |
| -------- | ------------------------- |
| Type     | `string`                  |
| Required | `false`                   |
| Default  | `'@tanstack/react-query'` |

### mutationKey

Builds each mutation's `mutationKey`, for batched invalidations or `useMutationState`. The builder works like [`queryKey`](#querykey), with `mutationKeyTransformer` and `variant: 'mutation'`. The default key is `[{ url }]`.

|          |                                                        |
| -------- | ------------------------------------------------------ |
| Type     | `(props: { node, casing, variant }) => Array<unknown>` |
| Required | `false`                                                |
| Default  | `mutationKeyTransformer`                               |

### infinite

Adds `infiniteQueryOptions` and `useInfiniteQuery` to each query operation that takes the [`infinite.queryParam`](#infinitequeryparam) parameter. Needs [`hooks: true`](#hooks).

|          |                                    |
| -------- | ---------------------------------- |
| Type     | `Partial<InfiniteConfig> \| false` |
| Required | `false`                            |
| Default  | `false`                            |

> [!WARNING]
> Set `nextParam` or `getNextPageParam`. Otherwise `hasNextPage` never turns false for a non-array response. See [Infinite queries](https://kubb.dev/extensions/kubb-labs/plugin-react-query/guides/infinite-queries#hasnextpage-never-turns-false).

#### infinite.queryParam

Query parameter that carries the page cursor.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |
| Default  | `'id'`   |

#### infinite.initialPageParam

`pageParam` of the first fetch, of the query parameter's type.

|          |           |
| -------- | --------- |
| Type     | `unknown` |
| Required | `false`   |
| Default  | `0`       |

#### infinite.nextParam

Path to the next cursor on the response, such as `'pagination.next.id'` or `['pagination', 'next', 'id']`.

|          |                                   |
| -------- | --------------------------------- |
| Type     | `string \| Array<string> \| null` |
| Required | `false`                           |
| Default  | `null`                            |

#### infinite.previousParam

Path to the previous cursor, in the same forms as `nextParam`.

|          |                                   |
| -------- | --------------------------------- |
| Type     | `string \| Array<string> \| null` |
| Required | `false`                           |
| Default  | `null`                            |

#### infinite.getNextPageParam

Source of TanStack Query's `getNextPageParam`. Pass a string, a function, or `definePageParam`, which types the page and the page parameter.

|          |                                 |
| -------- | ------------------------------- |
| Type     | `string \| PageParamFn \| null` |
| Required | `false`                         |
| Default  | `null`                          |

> [!NOTE]
> Only the function's source is copied, so it cannot use variables from the config file.

```typescript [kubb.config.ts]
import { definePageParam } from '@kubb/plugin-react-query'

getNextPageParam: definePageParam<{ next?: number }, number>((lastPage) => lastPage.next)
```

#### infinite.getPreviousPageParam

Same as `getNextPageParam`, for TanStack Query's `getPreviousPageParam`.

|          |                                 |
| -------- | ------------------------------- |
| Type     | `string \| PageParamFn \| null` |
| Required | `false`                         |
| Default  | `null`                          |

#### infinite.cursorParam

Deprecated: use `nextParam` and `previousParam`. A top-level response field (not a dot path) with both cursors.

|          |                  |
| -------- | ---------------- |
| Type     | `string \| null` |
| Required | `false`          |
| Default  | `null`           |

### suspense

Pass `{}` to add `useSuspenseQuery` hooks, plus `useSuspenseInfiniteQuery` when [`infinite`](#infinite) is set. Needs [`hooks: true`](#hooks).

|          |                   |
| -------- | ----------------- |
| Type     | `object \| false` |
| Required | `false`           |
| Default  | `false`           |

### customOptions

Every hook calls your function with `{ hookName, operationId }` to share options such as `staleTime`. Per-call options win over its result. Kubb also writes a `HookOptions` type keyed by hook name. Needs [`hooks: true`](#hooks).

|          |                                         |
| -------- | --------------------------------------- |
| Type     | `{ importPath: string; name?: string }` |
| Required | `false`                                 |

```typescript [src/gen/hooks/useCustomHookOptions.ts]
import type { HookOptions } from './HookOptions'

export function useCustomHookOptions({ hookName }: { hookName: keyof HookOptions }) {
  return hookName === 'useGetPetById' ? { staleTime: 60_000 } : {}
}
```

#### customOptions.importPath

Module of the function, resolved from the generated hooks folder. If it is inside the output folder and missing, Kubb writes a starter file.

With [`group`](#group), the first folder gets the starter file and the other folders re-export it.

> [!WARNING]
> `output.clean` removes your edits to the starter file. With `clean: true`, keep your module outside the output folder.

|          |                                    |
| -------- | ---------------------------------- |
| Type     | `string`                           |
| Required | `true` when `customOptions` is set |

#### customOptions.name

Exported name of your function.

|          |                          |
| -------- | ------------------------ |
| Type     | `string`                 |
| Required | `false`                  |
| Default  | `'useCustomHookOptions'` |

### resolver

Members you leave out keep `resolverReactQuery`. [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) lists the shared members.

|          |                                     |
| -------- | ----------------------------------- |
| Type     | `ResolverInput<ResolverReactQuery>` |
| Required | `false`                             |

::code-collapse{name="Resolver patch members"}

```typescript
type ResolverReactQueryPatch = {
  query?: {
    name?(node: OperationNode): string // 'useGetPetById'
    optionsName?(node: OperationNode): string // 'getPetByIdQueryOptions'
    keyName?(node: OperationNode): string // 'getPetByIdQueryKey'
    keyTypeName?(node: OperationNode): string // 'GetPetByIdQueryKey'
  }
  // same members, with a Suspense, Infinite, or SuspenseInfinite suffix
  suspenseQuery?: ResolverReactQueryPatch['query']
  infiniteQuery?: ResolverReactQueryPatch['query']
  suspenseInfiniteQuery?: ResolverReactQueryPatch['query']
  mutation?: {
    name?(node: OperationNode): string // 'useUpdatePet'
    optionsName?(node: OperationNode): string // 'updatePetMutationOptions'
    keyName?(node: OperationNode): string // 'updatePetMutationKey'
  }
  hook?: {
    optionsName?(): string // 'HookOptions'
    customOptionsName?(): string // 'getCustomHookOptions'
  }
}
```

::
