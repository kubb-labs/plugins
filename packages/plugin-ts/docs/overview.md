# TypeScript

The TypeScript plugin generates a type for every schema in your OpenAPI spec and the request, response, and parameter types of each operation. Other Kubb plugins import these types, so Kubb runs this plugin before them, whatever the order of `plugins`.

## Setup

No other plugins or packages are needed.

## Options worth knowing

| Option                                                                                 | Default           | What it does                                                                   |
| -------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------ |
| [`enum.type`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#enumtype)        | `'asConst'`       | Writes enums as an `as const` object, an `enum`, or a literal union.           |
| [`syntaxType`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#syntaxtype)     | `'type'`          | Writes object schemas as `type` or `interface`.                                |
| [`optionalType`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#optionaltype) | `'questionToken'` | Writes `a?: T`, `a: T \| undefined`, or both.                                  |
| [`arrayType`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#arraytype)       | `'array'`         | Writes arrays as `T[]` or `Array<T>`.                                          |
| [`operations`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#operations)     | `'inline'`        | `'export'` writes a types file per operation.                                  |
| [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group)                    | None              | Splits the output into folders by tag or path. Not with `output.mode: 'file'`. |

> [!TIP]
> `int64` and `uint64` print as `bigint` by default. Kubb does not convert the values at runtime, so your JSON parser must turn those values into `bigint`. For most JSON APIs, set [`integerType: 'number'`](https://kubb.dev/extensions/kubb-labs/adapter-oas/options#integertype) on `adapterOas` to print them as `number`.

## Webhooks and callbacks

Each OpenAPI webhook and each operation callback gets a types file, named after its `operationId` like an operation: a `newPet` webhook sent with `POST` writes `PostNewPet.ts` with `PostNewPetBody`, `PostNewPetHeaders`, and `PostNewPetStatus200`. Without an `operationId`, a webhook is named `<method>_<name>` and a callback `<operationId>_<name>_<method>`. These files are written whatever [`operations`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#operations) says, since no client prints their types inline.

## Example

For a `Pet` schema with a `status` enum, this config writes `src/gen/types/Pet.ts`:

::code-group

```typescript [kubb.config.ts]
import { defineConfig } from 'kubb/config'
import { pluginTs } from '@kubb/plugin-ts'

export default defineConfig({
  input: './petStore.yaml',
  output: { path: './src/gen' },
  plugins: [pluginTs()],
})
```

```typescript [src/gen/types/Pet.ts]
// excerpt, without JSDoc
export const petStatusEnum = {
  available: 'available',
  pending: 'pending',
  sold: 'sold',
} as const

export type PetStatusEnumKey = (typeof petStatusEnum)[keyof typeof petStatusEnum]

export type Pet = {
  id?: bigint
  name: string
  photoUrls: string[]
  status?: PetStatusEnumKey
}
```

::

Next, [customize the generated types](https://kubb.dev/extensions/kubb-labs/plugin-ts/guides/customization).
