# Ky

Generates one typed function per OpenAPI operation that sends the request with [Ky](https://github.com/sindresorhus/ky) and returns a result keyed by status code.

Each call also takes Ky options, such as `timeout` and `hooks`. Kubb copies the runtime into `.kubb/`, so the generated code imports no Kubb package.

## Setup

- Add `@kubb/plugin-ts`, or `@kubb/plugin-zod` with `inferred: true`, for the types.
- With `validator`, add `@kubb/plugin-zod` (`zod` v4) or `@kubb/plugin-valibot` (`valibot` 1.2 or later), or generation fails.
- Install `ky` 2.x.

## Webhooks and callbacks

Each OpenAPI webhook and each operation callback gets a `parse<Name>` function. It reads a request your server received into the typed body and headers:

```ts
// In your webhook route, with any framework that gives you a web `Request`.
const { body, headers, rawBody } = await parsePostNewPet(request)
```

- `body` is parsed from JSON, form-urlencoded, or text. Any other media type, such as a file upload, gets no `body`.
- `headers` holds the headers the spec declares.
- `rawBody` is the request text, which a signature check needs.
- With `validator` set, the function validates the body and headers and throws a `ValidationError` when they do not match.

The function is named after the `operationId`. Without one, a webhook is named `<method>_<name>` and a callback `<operationId>_<name>_<method>`. Change the name with the resolver's `webhookName`.

## Options worth knowing

| Option                | Set it to                                                                               |
| --------------------- | --------------------------------------------------------------------------------------- |
| `baseURL`             | The starting host, since the spec's top-level `servers` URL is not used.                |
| `validator`           | `'zod'` or `'valibot'` to check response bodies.                                        |
| `throwOnErrorDefault` | `false` to return non-2xx responses as values.                                          |
| `returnType`          | `'data'` to resolve to the success body.                                                |
| `sdk`                 | Classes instead of functions. Leave unset for the query plugins and `@kubb/plugin-mcp`. |

[Options](https://kubb.dev/extensions/kubb-labs/plugin-ky/options) lists every option.

## Example

::code-group

```typescript [kubb.config.ts]
import { defineConfig } from 'kubb/config'
import { adapterOas } from '@kubb/adapter-oas'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginKy } from '@kubb/plugin-ky'

export default defineConfig({
  input: './petStore.yaml',
  output: { path: './src/gen' },
  adapter: adapterOas({ integerType: 'number' }), // else an int64 petId is a bigint
  plugins: [pluginTs(), pluginKy({ baseURL: 'https://petstore.swagger.io/v2' })],
})
```

```typescript [src/app.ts]
import { getPetById } from './gen/clients/getPetById'

const { data } = await getPetById({ path: { petId: 1 } })
```

::
