# Zod

The Zod plugin generates a Zod v4 schema for every schema in your OpenAPI spec, plus the parameter, request, and response schemas of each operation. Client plugins such as `@kubb/plugin-fetch` validate with these schemas when you set their `validator` option to `'zod'`.

Each OpenAPI webhook and each operation callback gets the same schemas, such as `postNewPetBodySchema`, to validate the requests your API sends you.

## Setup

- No other plugins are needed.
- Install `zod` v4 in the app that uses the generated code. Some options need a later minor:

| Option                       | Needs               |
| ---------------------------- | ------------------- |
| `meta: 'schema'` with `mini` | Zod 4.1.13 or later |
| `oneOfType: 'xor'`           | Zod 4.2 or later    |
| `compile`                    | Zod 4.5 or later    |
| `typeGuards`                 | Zod 4.6 or later    |

## Options worth knowing

| Option                                                                              | Default   | What it does                                                                  |
| ----------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------- |
| [`inferred`](https://kubb.dev/extensions/kubb-labs/plugin-zod/options#inferred)     | `false`   | Adds a `z.infer` type next to each schema, so you can skip `@kubb/plugin-ts`. |
| [`mini`](https://kubb.dev/extensions/kubb-labs/plugin-zod/options#mini)             | `false`   | Beta. Generates Zod Mini schemas for smaller bundles.                         |
| [`coercion`](https://kubb.dev/extensions/kubb-labs/plugin-zod/options#coercion)     | `false`   | Coerces input, such as query strings, before validation.                      |
| [`oneOfType`](https://kubb.dev/extensions/kubb-labs/plugin-zod/options#oneoftype)   | `'union'` | Validates a `oneOf` with `z.union` or `z.xor`.                                |
| [`typeGuards`](https://kubb.dev/extensions/kubb-labs/plugin-zod/options#typeguards) | `false`   | Adds `is*` type guards and `assert*` assertions.                              |
| [`compile`](https://kubb.dev/extensions/kubb-labs/plugin-zod/options#compile)       | `false`   | Wraps schemas in `z.compile` for faster validation.                           |

## Example

This config writes `src/gen/zod/petSchema.ts` for the `Pet` schema:

::code-group

```typescript [kubb.config.ts]
import { defineConfig } from 'kubb/config'
import { pluginZod } from '@kubb/plugin-zod'

export default defineConfig({
  input: './petStore.yaml',
  output: { path: './src/gen' },
  plugins: [pluginZod({ inferred: true })],
})
```

```typescript [src/gen/zod/petSchema.ts]
export const petSchema = z.object({
  id: z.int(),
  name: z.string(),
  // ...
})

export type PetSchemaType = z.infer<typeof petSchema>
```

::

Next, [customize the generated schemas](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/customization).
