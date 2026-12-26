# Axios

Generates one typed function per OpenAPI operation that sends the request with axios and returns a result keyed by status code.

Kubb copies the runtime into `.kubb/`, so the generated code imports no Kubb package.

## Setup

- Add `@kubb/plugin-ts`, or `@kubb/plugin-zod` with `inferred: true`, for the types.
- With `validator`, add `@kubb/plugin-zod` (`zod` v4) or `@kubb/plugin-valibot` (`valibot` 1.2 or later), or generation fails.
- Install `axios` 1.20 or a later 1.x release in your app.

## Options worth knowing

| Option                | Set it to                                                                               |
| --------------------- | --------------------------------------------------------------------------------------- |
| `baseURL`             | The starting host, since the spec's top-level `servers` URL is not used.                |
| `validator`           | `'zod'` or `'valibot'` to check response bodies.                                        |
| `throwOnErrorDefault` | `false` to return non-2xx responses as values.                                          |
| `returnType`          | `'data'` to resolve to the success body.                                                |
| `sdk`                 | Classes instead of functions. Leave unset for the query plugins and `@kubb/plugin-mcp`. |

[Options](https://kubb.dev/extensions/kubb-labs/plugin-axios/options) lists every option.

## Example

::code-group

```typescript [kubb.config.ts]
import { defineConfig } from 'kubb/config'
import { adapterOas } from '@kubb/adapter-oas'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginAxios } from '@kubb/plugin-axios'

export default defineConfig({
  input: './petStore.yaml',
  output: { path: './src/gen' },
  adapter: adapterOas({ integerType: 'number' }), // else an int64 petId is a bigint
  plugins: [pluginTs(), pluginAxios({ baseURL: 'https://petstore.swagger.io/v2' })],
})
```

```typescript [src/app.ts]
import { getPetById } from './gen/clients/getPetById'

const { data } = await getPetById({ path: { petId: 1 } })
```

::
