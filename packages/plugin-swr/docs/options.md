# Options

Pass these options to `pluginSwr()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                | Purpose                                     | Default                                        |
| --------------------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------- |
| [`client`](#client)                                                   | Client plugin the hooks call.               | Auto-detected                                  |
| [`returnType`](#returntype)                                           | What the hooks resolve to.                  | `'data'`                                       |
| [`query`](#query)                                                     | Query settings.                             | `{ methods, importPath }`                      |
| [`query.methods`](#querymethods)                                      | Methods that become `useSWR` hooks.         | `['GET', 'QUERY']`                             |
| [`query.importPath`](#queryimportpath)                                | Import path of `useSWR`.                    | `'swr'`                                        |
| [`queryKey`](#querykey)                                               | Build the SWR key of each query.            | `queryKeyTransformer`                          |
| [`mutation`](#mutation)                                               | Mutation settings.                          | `{ methods, importPath }`                      |
| [`mutation.methods`](#mutationmethods)                                | Methods that become `useSWRMutation` hooks. | `['POST', 'PUT', 'PATCH', 'DELETE']`           |
| [`mutation.importPath`](#mutationimportpath)                          | Import path of `useSWRMutation`.            | `'swr/mutation'`                               |
| [`mutationKey`](#mutationkey)                                         | Build the SWR key of each mutation.         | `mutationKeyTransformer`                       |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output) | Where files are written.                    | `{ path: 'hooks', barrel: { type: 'named' } }` |
| [`resolver`](#resolver)                                               | Customize generated names and file paths.   | `resolverSwr`                                  |

> [!NOTE]
> The plugin always generates hooks, so it has no `hooks` option. It does not generate `useSWRInfinite` or suspense hooks.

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

### query

`false` skips query output.

|          |                                                    |
| -------- | -------------------------------------------------- |
| Type     | `Partial<QueryConfig> \| false`                    |
| Required | `false`                                            |
| Default  | `{ methods: ['GET', 'QUERY'], importPath: 'swr' }` |

#### query.methods

A method in neither this list nor `mutation.methods` gets no hook, so keep `'QUERY'` when you replace it.

|          |                    |
| -------- | ------------------ |
| Type     | `Array<string>`    |
| Required | `false`            |
| Default  | `['GET', 'QUERY']` |

#### query.importPath

Module of the default `useSWR` import: `import useSWR from '<importPath>'`. Kubb writes the path as given, so a relative path resolves from the generated file.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |
| Default  | `'swr'`  |

### queryKey

Builds each query's SWR key from the operation `node` and `variant: 'query'`. The default key is `[{ url, params }, query, body]`, with only the parts the operation has.

|          |                                                        |
| -------- | ------------------------------------------------------ |
| Type     | `(props: { node, casing, variant }) => Array<unknown>` |
| Required | `false`                                                |
| Default  | `queryKeyTransformer`                                  |

> [!WARNING]
> Returned strings are copied into the generated code as written, so wrap a string literal in `JSON.stringify(...)`.

[SWR keys](https://kubb.dev/extensions/kubb-labs/plugin-swr/guides/query-keys) shows how to extend the default.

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

|          |                                                                               |
| -------- | ----------------------------------------------------------------------------- |
| Type     | `Partial<MutationConfig> \| false`                                            |
| Required | `false`                                                                       |
| Default  | `{ methods: ['POST', 'PUT', 'PATCH', 'DELETE'], importPath: 'swr/mutation' }` |

#### mutation.methods

A method also in `query.methods` stays a query.

|          |                                      |
| -------- | ------------------------------------ |
| Type     | `Array<string>`                      |
| Required | `false`                              |
| Default  | `['POST', 'PUT', 'PATCH', 'DELETE']` |

#### mutation.importPath

Module of the default `useSWRMutation` import: `import useSWRMutation from '<importPath>'`. Kubb writes the path as given, so a relative path resolves from the generated file.

|          |                  |
| -------- | ---------------- |
| Type     | `string`         |
| Required | `false`          |
| Default  | `'swr/mutation'` |

### mutationKey

Builds each mutation's SWR key, for matching keys in SWR's global `mutate`. The builder works like [`queryKey`](#querykey), with `mutationKeyTransformer` and `variant: 'mutation'`. The default key is `[{ url }]`.

|          |                                                        |
| -------- | ------------------------------------------------------ |
| Type     | `(props: { node, casing, variant }) => Array<unknown>` |
| Required | `false`                                                |
| Default  | `mutationKeyTransformer`                               |

### resolver

Members you leave out keep `resolverSwr`. [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) lists the shared members.

|          |                              |
| -------- | ---------------------------- |
| Type     | `ResolverInput<ResolverSwr>` |
| Required | `false`                      |

::code-collapse{name="Resolver patch members"}

```typescript
type ResolverSwrPatch = {
  query?: {
    name?(node: OperationNode): string // 'useGetPetById'
    optionsName?(node: OperationNode): string // 'getPetByIdQueryOptions'
    keyName?(node: OperationNode): string // 'getPetByIdQueryKey'
    keyTypeName?(node: OperationNode): string // 'GetPetByIdQueryKey'
  }
  mutation?: {
    name?(node: OperationNode): string // 'useUpdatePet'
    keyName?(node: OperationNode): string // 'updatePetMutationKey'
    keyTypeName?(node: OperationNode): string // 'UpdatePetMutationKey'
    argTypeName?(node: OperationNode): string // 'UpdatePetMutationArg'
  }
}
```

::
