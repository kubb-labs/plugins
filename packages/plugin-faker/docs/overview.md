# Faker

The Faker plugin generates one factory per schema. Each factory returns Faker.js mock data, overridden by any partial data you pass. Use them in tests, Storybook, and local development without a backend.

Each OpenAPI webhook and each operation callback gets factories too, such as `createPostNewPetBody`, to test the code that handles those requests.

## Setup

- Add `@kubb/plugin-ts` for the factory types. Generation fails without it.
- Install `@faker-js/faker` v10 in the app.
- Install `dayjs`, `moment`, or `randexp` when you pick it in `dateParser` or `regexGenerator`.

## Options worth knowing

| Option                                                                                        | Default      | What it does                                                                           |
| --------------------------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------- |
| [`seed`](https://kubb.dev/extensions/kubb-labs/plugin-faker/options#seed)                     | None         | Makes every run return the same data.                                                  |
| [`typeMode`](https://kubb.dev/extensions/kubb-labs/plugin-faker/options#typemode)             | `'inferred'` | Types factories from the generated values, or from the declared model with `'schema'`. |
| [`dateParser`](https://kubb.dev/extensions/kubb-labs/plugin-faker/options#dateparser)         | `'faker'`    | Formats date and time strings with `faker`, `dayjs`, or `moment`.                      |
| [`locale`](https://kubb.dev/extensions/kubb-labs/plugin-faker/options#locale)                 | `'en'`       | Sets the Faker locale, such as `'de'`.                                                 |
| [`regexGenerator`](https://kubb.dev/extensions/kubb-labs/plugin-faker/options#regexgenerator) | `'faker'`    | Turns a `pattern` into a string with `faker` or `randexp`.                             |

## Example

This config writes `src/gen/mocks/createPet.ts` with a fixed seed:

::code-group

```typescript [kubb.config.ts]
import { defineConfig } from 'kubb/config'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginFaker } from '@kubb/plugin-faker'

export default defineConfig({
  input: './petStore.yaml',
  output: { path: './src/gen' },
  plugins: [pluginTs(), pluginFaker({ seed: [100] })],
})
```

```typescript [src/gen/mocks/createPet.ts]
faker.seed([100])

export function createPet<TData extends Partial<Pet> = object>(data?: TData) {
  const defaultFakeData = { id: faker.number.bigInt(), name: faker.string.alpha() }
  return { ...defaultFakeData, ...(data || {}) } // typed as the defaults merged with TData
}
```

::

`createPet({ name: 'Rex' })` overrides one field. To serve these mocks from MSW handlers, see [`@kubb/plugin-msw`](https://kubb.dev/extensions/kubb-labs/plugin-msw).
