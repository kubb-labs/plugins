# Options

Pass these options to `pluginFaker()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                    | Purpose                                                                              | Default                                        |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------- |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                                                             | `{ path: 'mocks', barrel: { type: 'named' } }` |
| [`typeMode`](#typemode)                                                   | Factory types from the generated values or the declared model.                       | `'inferred'`                                   |
| [`dateParser`](#dateparser)                                               | Library that formats string date and time fields.                                    | `'faker'`                                      |
| [`regexGenerator`](#regexgenerator)                                       | Library that turns a regex `pattern` into a string.                                  | `'faker'`                                      |
| [`locale`](#locale)                                                       | Faker locale of the generated values.                                                | `'en'`                                         |
| [`seed`](#seed)                                                           | Value passed to `faker.seed(...)` for repeatable output.                             | None                                           |
| [`printer`](#printer)                                                     | Replace the handler for a schema type.                                               | None                                           |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Customize generated names and file paths. See [resolver members](#resolver-members). | `resolverFaker`                                |

## Option details

### typeMode

Sets the input and return types of object and intersection factories. Both modes generate the same values and shallow-merge overrides.

|          |                          |
| -------- | ------------------------ |
| Type     | `'inferred' \| 'schema'` |
| Required | `false`                  |
| Default  | `'inferred'`             |

::field-group

:::field{name="'inferred'"}
Takes any `Partial<Model>` and keeps its literal types. Returns the generated value types merged with the override types, so optional and nullable fields keep concrete types.
:::

:::field{name="'schema'"}
Takes a `Partial<Model>` and returns the declared model type, with its optional and nullable fields. Use it for fixtures you change after creation.
:::

::

```typescript
const order = createOrder({ quantity: 2, complete: true })

// 'inferred' only: TypeScript error, false is not assignable to true.
order.complete = false

// 'schema': TypeScript error, foo does not exist in Partial<Order>.
createOrder({ quantity: 2, foo: '' })
```

To set a mode for some schemas only, use [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override). A string `pattern` is a regular expression, so `'Order'` also matches `OrderItem`. This sets `typeMode` for `Order` alone:

```typescript [kubb.config.ts]
pluginFaker({
  override: [{ type: 'schemaName', pattern: '^Order$', options: { typeMode: 'schema' } }],
})
```

### dateParser

Library that formats `date`, `time`, and `date-time` fields typed as strings. Install it in the app.

|          |                                            |
| -------- | ------------------------------------------ |
| Type     | `'faker' \| 'dayjs' \| 'moment' \| string` |
| Required | `false`                                    |
| Default  | `'faker'`                                  |

::field-group

:::field{name="'faker'"}
Renders a `date` field as `faker.date.anytime().toISOString().substring(0, 10)`.
:::

:::field{name="'dayjs'"}
Renders a `date` field as `dayjs(faker.date.anytime()).format("YYYY-MM-DD")`.
:::

:::field{name="'moment'"}
Renders a `date` field as `moment(faker.date.anytime()).format("YYYY-MM-DD")`.
:::

::

Any other module works when its default export has the dayjs API. Kubb imports it under its camelCased name, so `'my-date-lib'` becomes `myDateLib`.

> [!WARNING]
> A value other than `'faker'` fails generation when the adapter types dates as `Date`, such as with `dateType: 'date'`.

### regexGenerator

Library that generates strings matching a regex `pattern` in the spec.

|          |                        |
| -------- | ---------------------- |
| Type     | `'faker' \| 'randexp'` |
| Required | `false`                |
| Default  | `'faker'`              |

::field-group

:::field{name="'faker'"}
Writes `faker.helpers.fromRegExp(/pattern/)`, with no extra dependency. Faker does not support groups, alternation (`a|b`), or `\s`.
:::

:::field{name="'randexp'"}
Writes `new RandExp(pattern).gen()`, which supports more regex syntax. Install `randexp` in the app.
:::

::

### locale

[Faker locale code](https://fakerjs.dev/api/localization.html). Kubb imports the matching export as `faker`, such as `import { fakerDE_AT as faker } from '@faker-js/faker'` for `'de_AT'`.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |
| Default  | `'en'`   |

### seed

Each generated file starts with `faker.seed(...)` with this value, so every run returns the same data for snapshot tests. A second call to the same factory returns the next values in the sequence.

|          |                      |
| -------- | -------------------- |
| Type     | `number \| number[]` |
| Required | `false`              |

### printer

Replaces the handler for a schema type, such as `'integer'`. Each handler returns the Faker expression as a string. `this.transform` recurses into nested nodes, and `this.options` holds the printer options. See the [printer guide](https://kubb.dev/docs/5.x/how-to/customize#printers).

|          |                                 |
| -------- | ------------------------------- |
| Type     | `{ nodes?: PrinterFakerNodes }` |
| Required | `false`                         |

## Resolver members

`resolver` takes one patch, merged over `resolverFaker`. A patch can add a `Mock` suffix so factories do not clash with imported types. Next to the shared `name`, `file`, and `imports` [members](https://kubb.dev/docs/5.x/reference/plugin-options#resolver), `resolverFaker` has these members. Each returns the name as a string. `node` is the `OperationNode`, `param` the `ParameterNode`, and `statusCode` the `StatusCode`.

| Member               | Arguments            | Example name                   |
| -------------------- | -------------------- | ------------------------------ |
| `param.name`         | `(node, param)`      | `'createShowPetByIdPathPetId'` |
| `param.path`         | `(node, param)`      | `'createShowPetByIdPath'`      |
| `param.query`        | `(node, param)`      | `'createListPetsQuery'`        |
| `param.headers`      | `(node, param)`      | `'createDeletePetHeaders'`     |
| `param.cookies`      | `(node, param)`      | `'createGetSessionCookies'`    |
| `response.status`    | `(node, statusCode)` | `'createListPetsStatus200'`    |
| `response.body`      | `(node)`             | `'createCreatePetsBody'`       |
| `response.response`  | `(node)`             | `'createListPetsResponse'`     |
| `response.responses` | `(node)`             | `'createListPetsResponses'`    |
