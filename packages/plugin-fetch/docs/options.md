# Options

Options of `pluginFetch()`. Shared options link to [Shared plugin options](https://kubb.dev/docs/5.x/reference/plugin-options).

## Options overview

| Option                                                                    | Purpose                                            | Default                                          |
| ------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------ |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                           | `{ path: 'clients', barrel: { type: 'named' } }` |
| [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group)       | Split output by tag or path.                       | None                                             |
| [`baseURL`](#baseurl)                                                     | Base URL the client starts with.                   | None                                             |
| [`importPath`](#importpath)                                               | Module the operations import the client from.      | `.kubb/client.ts`                                |
| [`throwOnErrorDefault`](#throwonerrordefault)                             | Throw on a non-2xx response by default.            | `true`                                           |
| [`validator`](#validator)                                                 | Validate with Zod or Valibot.                      | `false`                                          |
| [`auth`](#auth)                                                           | How generated functions take `auth`.               | `{ mode: 'optional' }`                           |
| [`returnType`](#returntype)                                               | What a call resolves to.                           | `'full'`                                         |
| [`sdk`](#sdk)                                                             | Generate classes.                                  | None, `mode: 'tag'` when set                     |
| [`sdk.name`](#sdk)                                                        | Root or flat class name.                           | None, or `'sdk'` with `mode: 'flat'`             |
| [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include)   | Keep only operations that match.                   | None                                             |
| [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude)   | Skip operations that match.                        | `[]`                                             |
| [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override) | Options per pattern, except `throwOnErrorDefault`. | `[]`                                             |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Names and paths, plus [SDK names](#resolver).      | `resolverClient`                                 |
| [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros)     | Rewrite AST nodes.                                 | `[]`, run after the built-in client macros       |

## Option details

### baseURL

The base URL the client starts with. `client.setConfig({ baseURL })` replaces it at runtime, and the spec's top-level `servers` URL is never used. See [Set the base URL](https://kubb.dev/extensions/kubb-labs/plugin-fetch/guides/configure-requests#set-the-base-url).

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |

A `${...}` interpolation becomes a template literal, so it reads the environment at runtime:

```typescript
pluginFetch({ baseURL: '${process.env.API_URL}' })
```

### importPath

The module the generated operations import the client from, used verbatim. It must resolve from each generated file, such as `'../../client'` from `src/gen/clients/` to `src/client.ts`, a package name, or an alias.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |

With `importPath`, Kubb writes no `.kubb/` runtime for that config, so point it at one that another config writes, or at a module that re-exports it. Your module must export everything `.kubb/client.ts` exports, so start from `export *` and replace only what you need. This one configures the client, narrows `throwOnError` to `true`, and uses its own error type:

::code-collapse{name="Custom client module with its own error type"}

```typescript [src/client.ts]
import { createClient as createKubbClient } from './gen/.kubb/client.ts'
import type { DataShape, NativeRequest, NativeResponse, Options as KubbOptions } from './gen/.kubb/client.ts'

export * from './gen/.kubb/client.ts'

export class MyHttpError<TError = unknown> extends Error {
  constructor(readonly data: TError) {
    super('Request failed')
  }
}

export const client = createKubbClient({ baseURL: 'https://api.example.com' })
client.interceptors.error.use((error) => new MyHttpError(error))

// SDK classes call `createClient`
export const createClient: typeof createKubbClient = (config) => client.extend(config)

export type Options<TData extends DataShape, ThrowOnError extends boolean = true, TRequest = NativeRequest, TResponse = NativeResponse> = Omit<
  KubbOptions<TData, ThrowOnError, TRequest, TResponse>,
  'throwOnError'
> & { throwOnError?: ThrowOnError & true }

export type ResponseErrorConfig<TError = unknown> = MyHttpError<TError>
```

::

- Keep the type parameters of `Options`, and write the narrowed field as `ThrowOnError & true`. A plain `throwOnError?: true` does not compile in the generated functions.
- `ResponseErrorConfig` and `RequestConfig` reach the query hooks only, and the error interceptor converts only thrown errors.

To share one client across several configs, leave `importPath` off one config so it writes `.kubb/`, and point the others at it. Each spec's `servers` and `securitySchemes` go to `spec.ts` in its output folder, so the operations still import their own `securitySchemes`. The `baseURL` option, serializers, and media types of a config with `importPath` do not apply, because they live in the runtime that the other config writes.

```typescript [kubb.config.ts]
export default defineConfig([
  { input: './specs/pets.yaml', output: { path: './src/gen/pets' }, plugins: [pluginTs(), pluginFetch()] },
  { input: './specs/store.yaml', output: { path: './src/gen/store' }, plugins: [pluginTs(), pluginFetch({ importPath: '../../pets/.kubb/client' })] },
])
```

To write the whole client yourself, with no `.kubb/` runtime, use [`@kubb/plugin-client`](https://kubb.dev/extensions/kubb-labs/plugin-client).

### throwOnErrorDefault

The `throwOnError` of a call that leaves it out. `override` and `client.setConfig({ throwOnError })` do not change it, and query hooks always pass `true`. See [Set the generated default](https://kubb.dev/extensions/kubb-labs/plugin-fetch/guides/error-handling#set-the-generated-default).

|          |           |
| -------- | --------- |
| Type     | `boolean` |
| Required | `false`   |
| Default  | `true`    |

### validator

Checks requests and responses against the schemas of `@kubb/plugin-zod` or `@kubb/plugin-valibot`, so add `pluginZod()` or `pluginValibot()`.

|          |                                                                   |
| -------- | ----------------------------------------------------------------- |
| Type     | `false \| 'zod' \| 'valibot' \| { request?; params?; response? }` |
| Required | `false`                                                           |
| Default  | `false`                                                           |

::field-group

:::field{name="false"}
Default. No validation. The response is cast to the generated type.
:::

:::field{name="'zod'"}
Validates the success body, and an error body against the schema of its status.
:::

:::field{name="'valibot'"}
Works as `'zod'`, with the schemas of `@kubb/plugin-valibot`.
:::

:::field{name="{ request?, params?, response? }"}
Opts in per part, with one library for every part. `request` checks the body and `params` the path, query, header, and cookie params before the send.
:::

::

```typescript
plugins: [pluginTs(), pluginZod(), pluginFetch({ validator: { request: 'zod', params: 'zod', response: 'zod' } })]
```

See [Validation failures](https://kubb.dev/extensions/kubb-labs/plugin-fetch/guides/error-handling#validation-failures) and [Turn validation off at runtime](https://kubb.dev/extensions/kubb-labs/plugin-fetch/guides/error-handling#turn-validation-off-at-runtime).

### auth

How generated functions take `auth`. SDK classes take it in their constructor instead.

|          |                                       |
| -------- | ------------------------------------- |
| Type     | `{ mode?: 'optional' \| 'required' }` |
| Required | `false`                               |

::field-group

:::field{name="mode: 'optional'"}
Default. Every function takes an optional `auth`, for when `client.setConfig({ auth })` supplies the token, and for the query plugins.
:::

:::field{name="mode: 'required'"}
A function whose operation needs a security scheme requires `auth`, so leaving it out fails at compile time. An operation without `security`, or that allows `{}`, keeps it optional.
:::

::

### returnType

What a generated function or SDK method resolves to. The query plugins and `@kubb/plugin-mcp` read it too.

|          |                    |
| -------- | ------------------ |
| Type     | `'full' \| 'data'` |
| Required | `false`            |
| Default  | `'full'`           |

::field-group

:::field{name="'full'"}
Default. The full result: `{ status, data, error, contentType, headers, request, response }`.
:::

:::field{name="'data'"}
The success body. With `throwOnError: false`, the full result, so the caller can tell an error from a success.
:::

::

See [Read headers with `returnType: 'data'`](https://kubb.dev/extensions/kubb-labs/plugin-fetch/guides/error-handling#read-headers-with-returntype-data).

### sdk

Generates classes whose methods work as the standalone functions. Each instance builds its own client.

|          |                                             |
| -------- | ------------------------------------------- |
| Type     | `{ mode?: 'tag' \| 'flat'; name?: string }` |
| Required | `false`                                     |

::field-group

:::field{name="mode: 'tag'"}
Default. One class per tag, such as `PetClient`. With `name`, a root class shares one client with every tag. Throws [`KUBB_INVALID_PLUGIN_OPTIONS`](https://kubb.dev/docs/5.x/reference/diagnostics#kubb-invalid-plugin-options) with single-file output.
:::

:::field{name="mode: 'flat'"}
One class named by `name`, with every operation as a method. Without `name`, the class is `Sdk` in `sdk.ts`. Works with single-file output.
:::

::

With `const api = new PetStore(config)`, call `api.pet.getPetById(...)`. Interceptors on `api.client` reach every tag, and `new PetClient(api.client)` reuses that client.

> [!WARNING]
> The query plugins and `@kubb/plugin-mcp` call the standalone functions, so leave `sdk` unset for them.

### resolver

Adds three members to the shared [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver). Members you leave out keep `resolverClient`.

|          |                                 |
| -------- | ------------------------------- |
| Type     | `ResolverInput<ResolverClient>` |
| Required | `false`                         |

| Member               | Names                                                                 | Example                              |
| -------------------- | --------------------------------------------------------------------- | ------------------------------------ |
| `className(name)`    | The root class, the flat class, and the class of untagged operations. | `className('petStore')` → `PetStore` |
| `groupName(name)`    | A tag class.                                                          | `groupName('pet')` → `PetClient`     |
| `propertyName(name)` | The field a tag class has on the root class.                          | `propertyName('pet')` → `pet`        |
