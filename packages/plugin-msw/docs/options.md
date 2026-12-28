# Options

Pass these options to `pluginMsw()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                    | Purpose                                                                              | Default                                           |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------- |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                                                             | `{ path: 'handlers', barrel: { type: 'named' } }` |
| [`baseURL`](#baseurl)                                                     | Base URL prepended to every handler's path.                                          | None                                              |
| [`handlers`](#handlers)                                                   | Write a `handlers.ts` that exports every handler.                                    | `false`                                           |
| [`parser`](#parser)                                                       | Source of the response body each handler returns.                                    | `'data'`                                          |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Customize generated names and file paths. See [resolver members](#resolver-members). | `resolverMsw`                                     |

## Option details

### baseURL

Base URL prepended to the path each handler matches. Leave off the trailing slash, because operation paths start with `/`.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |

| Value                      | Handler matches                                    |
| -------------------------- | -------------------------------------------------- |
| None (default)             | `/pets/:petId`                                     |
| `'https://petstore.dev'`   | `https://petstore.dev/pets/:petId`                 |
| `'${process.env.API_URL}'` | The value of `API_URL` when the handler is created |

To set it at runtime, pass `{ baseURL }` as a handler's second argument or to [`createHandlers`](#handlers).

### handlers

Writes a `handlers.ts` with every handler in operation order. It exports `handlers`, every handler with the configured `baseURL`, for `setupServer(...handlers)` or `setupWorker(...handlers)`. It also exports `createHandlers(options?)`, which builds the same list with a runtime `baseURL`, such as `createHandlers({ baseURL })`.

|          |           |
| -------- | --------- |
| Type     | `boolean` |
| Required | `false`   |
| Default  | `false`   |

### parser

Source of the response body each handler returns.

|          |                     |
| -------- | ------------------- |
| Type     | `'data' \| 'faker'` |
| Required | `false`             |
| Default  | `'data'`            |

::field-group

:::field{name="'data'"}
Returns the data you pass, typed with the `@kubb/plugin-ts` types. Without `data`, the handler sends the success response's first [example](https://kubb.dev/extensions/kubb-labs/plugin-msw/guides/mock-api#examples-from-the-spec), if the spec has one. Pass `null` to send a `null` body.
:::

:::field{name="'faker'"}
Falls back to a `@kubb/plugin-faker` value when `data` is `undefined` or `null` and the success response has a schema. Other falsy values, such as `0`, are sent as the body. Register `pluginFaker()` next to this plugin.
:::

::

Each handler file also exports a response helper per documented status code except `default` and `1xx`. Return one to mock that status: `getPetHandler(() => getPetHandlerResponse404())`.

## Resolver members

`resolver` takes one patch, merged over `resolverMsw`. Next to the shared `name`, `file`, and `imports` [members](https://kubb.dev/docs/5.x/reference/plugin-options#resolver), `resolverMsw` has these:

```typescript [Partial override]
type ResolverMswPatch = {
  handler?: {
    name?(node: OperationNode): string                                // → 'getPetHandler'
    responseName?(node: OperationNode, statusCode: StatusCode): string // → 'getPetHandlerResponse200'
    listName?(): string                                               // → 'handlers'
  }
}
```
