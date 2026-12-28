# Options

Pass these options to `pluginValibot()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                    | Purpose                                                                              | Default                                          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------ |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                                                             | `{ path: 'valibot', barrel: { type: 'named' } }` |
| [`importPath`](#importpath)                                               | Module the generated files import `v` from.                                          | `'valibot'`                                      |
| [`inferred`](#inferred)                                                   | Export a type next to each schema.                                                   | `false`                                          |
| [`coercion`](#coercion)                                                   | Convert input before validation.                                                     | `false`                                          |
| [`coercion.strings`](#coercion)                                           | Convert a `string` with `v.toString()`.                                              | `false`                                          |
| [`coercion.numbers`](#coercion)                                           | Convert a `number` and an `integer` with `v.toNumber()`.                             | `false`                                          |
| [`coercion.dates`](#coercion)                                             | Convert a `Date` field of a response with `v.toDate()`.                              | `false`                                          |
| [`regexType`](#regextype)                                                 | How an OpenAPI `pattern` is written.                                                 | `'literal'`                                      |
| [`oneOfType`](#oneoftype)                                                 | How a `oneOf` without a discriminator is validated.                                  | `'union'`                                        |
| [`typeGuards`](#typeguards)                                               | Generate `is*` type guards and `assert*` assertions.                                 | `false`                                          |
| [`typeGuards.is`](#typeguards)                                            | Generate the `is*` type guard.                                                       | `true`                                           |
| [`typeGuards.assert`](#typeguards)                                        | Generate the `assert*` function.                                                     | `true`                                           |
| [`printer`](#printer)                                                     | Replace the handler for a schema type.                                               | None                                             |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Customize generated names and file paths. See [resolver members](#resolver-members). | `resolverValibot`                                |

## Option details

### importPath

Module the generated files import `v` from, such as your own module that re-exports Valibot. The module is imported as `import * as v`, so it must export every Valibot function the schemas call.

|          |             |
| -------- | ----------- |
| Type     | `string`    |
| Required | `false`     |
| Default  | `'valibot'` |

### inferred

Exports a type next to each schema, such as `export type PetSchemaType = v.InferOutput<typeof petSchema>`, so you can skip `@kubb/plugin-ts`. Request schemas, such as body or query schemas, get `v.InferInput`. A schema in a circular reference infers `unknown`. See [Infer TypeScript types from Valibot schemas](https://kubb.dev/extensions/kubb-labs/plugin-valibot/guides/inferred-types).

|          |           |
| -------- | --------- |
| Type     | `boolean` |
| Required | `false`   |
| Default  | `false`   |

### coercion

Converts input before validation, so a query string such as `'5'` passes an integer schema. `true` turns on all three keys. An `integer` with `format: int64` always converts. See [Coerce input with Valibot](https://kubb.dev/extensions/kubb-labs/plugin-valibot/guides/coercion).

|          |                                                                        |
| -------- | ---------------------------------------------------------------------- |
| Type     | `boolean \| { dates?: boolean; strings?: boolean; numbers?: boolean }` |
| Required | `false`                                                                |
| Default  | `false`                                                                |

::field-group

:::field{name="strings"}
Writes `v.pipe(v.unknown(), v.toString())` for a `string`.
:::

:::field{name="numbers"}
Writes `v.pipe(v.unknown(), v.toNumber())` for a `number` and an `integer`.
:::

:::field{name="dates"}
Writes `v.pipe(v.unknown(), v.toDate())` for a response field typed as `Date`, which needs `dateType: 'date'` on the adapter.
:::

::

### regexType

How an OpenAPI `pattern` is written inside `v.regex(...)`. Use `'constructor'` when a regex literal breaks your build or you need a string pattern.

|          |                              |
| -------- | ---------------------------- |
| Type     | `'literal' \| 'constructor'` |
| Required | `false`                      |
| Default  | `'literal'`                  |

::field-group

:::field{name="'literal'"}
Writes `v.regex(/^[a-z]+$/)`.
:::

:::field{name="'constructor'"}
Writes `v.regex(new RegExp("^[a-z]+$"))`.
:::

::

### oneOfType

How a `oneOf` without a discriminator is validated.

|          |                    |
| -------- | ------------------ |
| Type     | `'union' \| 'xor'` |
| Required | `false`            |
| Default  | `'union'`          |

::field-group

:::field{name="'union'"}
Writes `v.union([...])` with strict object members, so extra keys fail, even keys the spec allows. When every member only lists `required` keys, such as `oneOf: [{ required: [a] }, { required: [b] }]`, the members stay open and a `v.check` on the raw input requires the keys of exactly one. Next to inline properties, in the same schema or an `allOf`, the members stay open without that check.
:::

:::field{name="'xor'"}
Writes `v.union([...])` behind a `v.check` that passes only when exactly one member matches, so values may carry extra keys.
:::

::

### typeGuards

Generates an `is<Schema>` type guard and an `assert<Schema>` function for every component schema. Both narrow to `v.InferInput`, the value before the schema converts anything.

|          |                                                 |
| -------- | ----------------------------------------------- |
| Type     | `boolean \| { is?: boolean; assert?: boolean }` |
| Required | `false`                                         |
| Default  | `false`                                         |

```typescript
export const isPet = (data: unknown): data is v.InferInput<typeof petSchema> => v.is(petSchema, data)
```

### printer

Replaces the handler for a schema type such as `'date'`. Each handler returns the Valibot expression as a string. `this.base(node)` returns the built-in output, and `this.transform(node)` recurses into nested nodes. See the [printer guide](https://kubb.dev/docs/5.x/how-to/customize#printers).

|          |                                   |
| -------- | --------------------------------- |
| Type     | `{ nodes?: PrinterValibotNodes }` |
| Required | `false`                           |

## Resolver members

`resolver` takes one patch, merged over `resolverValibot`. Besides the shared members of [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver), `resolverValibot` has these:

```text
type ResolverValibotPatch = {
  // (name: string) => string
  schema?: { typeName?, type?, inputName?, inputTypeName?, isName?, assertName? }
  // (node: OperationNode, param: ParameterNode) => string
  param?: { name?, path?, query?, headers?, cookies? }
  // (node: OperationNode, statusCode: StatusCode) => string for status and headers,
  // (node: OperationNode) => string for the rest
  response?: { status?, headers?, body?, responses?, response?, error?, options? }
}
```

## Format and type mappings

Each OpenAPI format maps to a Valibot call, such as `format: email` to `v.pipe(v.string(), v.email())`. See [Valibot schemas for OpenAPI formats](https://kubb.dev/extensions/kubb-labs/plugin-valibot/guides/format-mappings).
