# Options

Pass these options to `pluginZod()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                    | Purpose                                                                              | Default                                      |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------- |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                                                             | `{ path: 'zod', barrel: { type: 'named' } }` |
| [`importPath`](#importpath)                                               | Module the generated files import `z` from.                                          | `'zod'`, or `'zod/mini'` with `mini`         |
| [`inferred`](#inferred)                                                   | Export a type next to each schema.                                                   | `false`                                      |
| [`coercion`](#coercion)                                                   | Coerce input before validation.                                                      | `false`                                      |
| [`guidType`](#guidtype)                                                   | Validator for `format: uuid`.                                                        | `'uuid'`                                     |
| [`regexType`](#regextype)                                                 | How an OpenAPI `pattern` is written.                                                 | `'literal'`                                  |
| [`oneOfType`](#oneoftype)                                                 | How a `oneOf` is validated.                                                          | `'union'`                                    |
| [`compile`](#compile)                                                     | Wrap schemas in `z.compile` for fast-path validation.                                | `false`                                      |
| [`meta`](#meta)                                                           | Print `title`, `description`, `deprecated`, `examples` as JSDoc, `.meta()`, or both. | `'jsdoc'`                                    |
| [`mini`](#mini)                                                           | Generate Zod Mini schemas.                                                           | `false`                                      |
| [`typeGuards`](#typeguards)                                               | Generate `is*` type guards and `assert*` assertions.                                 | `false`                                      |
| [`printer`](#printer)                                                     | Replace the handler for a schema type.                                               | None                                         |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Customize generated names and file paths. See [resolver members](#resolver-members). | `resolverZod`                                |

## Option details

### importPath

Module the generated files import `z` from, such as your own module that re-exports Zod. `'zod'` and `'zod/mini'` are imported as `import * as z`. Any other module is imported as `import { z }`, so export `z` by name.

|          |                                 |
| -------- | ------------------------------- |
| Type     | `'zod' \| 'zod/mini' \| string` |
| Required | `false`                         |
| Default  | `mini ? 'zod/mini' : 'zod'`     |

### inferred

Exports a type next to each schema, so you can skip `@kubb/plugin-ts`.

|          |                                     |
| -------- | ----------------------------------- |
| Type     | `boolean \| 'codec' \| 'direction'` |
| Required | `false`                             |
| Default  | `false`                             |

::field-group

:::field{name="true"}
Writes `z.infer<typeof schema>` for every schema.
:::

:::field{name="'codec'"}
Writes `z.input` for request schemas and `z.output` for response schemas, for codecs. See [Type codecs on each side](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/inferred-types#type-codecs-on-each-side).
:::

:::field{name="'direction'"}
Deprecated name for `'codec'`.
:::

::

> [!WARNING]
> With `'codec'`, set `validator: { request: 'zod', params: 'zod' }` in [`@kubb/plugin-fetch`](https://kubb.dev/extensions/kubb-labs/plugin-fetch/options#validator) or [`@kubb/plugin-axios`](https://kubb.dev/extensions/kubb-labs/plugin-axios/options#validator), or the client sends the domain value unencoded.

### coercion

Wraps schemas in `z.coerce` to convert input, such as form data and query params, before validation. Coerced fields lose some format checks, such as `jwt`. See [Coerce input with Zod](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/coercion).

|          |                                                                        |
| -------- | ---------------------------------------------------------------------- |
| Type     | `boolean \| { dates?: boolean, strings?: boolean, numbers?: boolean }` |
| Required | `false`                                                                |
| Default  | `false`                                                                |

::field-group

:::field{name="false"}
No coercion, except `format: int64` fields, which use `z.coerce.bigint().pipe(z.int64())` with the adapter's default `integerType: 'bigint'`.
:::

:::field{name="true"}
Coerces strings, numbers, and dates.
:::

:::field{name="{ dates?, strings?, numbers? }"}
Coerces only the primitives you pick.
:::

::

### guidType

Validator for `format: uuid`.

|          |                    |
| -------- | ------------------ |
| Type     | `'uuid' \| 'guid'` |
| Required | `false`            |
| Default  | `'uuid'`           |

::field-group

:::field{name="'uuid'"}
Writes `z.uuid()`, for an RFC 4122 UUID.
:::

:::field{name="'guid'"}
Writes `z.guid()`, which also accepts Microsoft-style GUIDs.
:::

::

### regexType

How an OpenAPI `pattern` is written inside `.regex(...)`. Use `'constructor'` when a regex literal breaks your build or you need a string pattern.

|          |                              |
| -------- | ---------------------------- |
| Type     | `'literal' \| 'constructor'` |
| Required | `false`                      |
| Default  | `'literal'`                  |

::field-group

:::field{name="'literal'"}
Writes `.regex(/^[a-z]+$/)`.
:::

:::field{name="'constructor'"}
Writes `.regex(new RegExp("^[a-z]+$"))`.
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
Writes `z.union([...])` with strict object members, so extra keys fail, even keys the spec allows. When every member only lists `required` keys, such as `oneOf: [{ required: [a] }, { required: [b] }]`, the members stay open and a `refine` on the raw input requires the keys of exactly one. Next to inline properties, in the same schema or an `allOf`, the members stay open without that check.
:::

:::field{name="'xor'"}
Writes `z.xor([...])`, which passes only when exactly one member matches, so values may carry extra keys. Needs Zod 4.2 or later.
:::

::

### compile

Wraps schemas in `z.compile(...)`, which generates validation code instead of interpreting the schema on each call. Needs Zod 4.5 or later. Circular schemas and coerced fields, `int64` included, stay on the interpreter. See [Compile Zod schemas](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/compiled-schemas).

|          |                                   |
| -------- | --------------------------------- |
| Type     | `boolean \| { strict?: boolean }` |
| Required | `false`                           |
| Default  | `false`                           |

::field-group

:::field{name="true"}
Compiles schemas. Parts that cannot compile fall back to the interpreter.
:::

:::field{name="{ strict: true }"}
Zod throws when a part cannot be compiled, except in schemas Kubb leaves uncompiled.
:::

::

### meta

Where a schema's `title`, `description`, `deprecated` and `examples` are printed. Pass one placement for every field, or an object such as `{ description: ['jsdoc', 'schema'] }` with a placement per field. A field the object leaves out keeps its default.

|          |                                                                                    |
| -------- | ---------------------------------------------------------------------------------- |
| Type     | `MetaPlacement \| { title?, description?, deprecated?, examples?: MetaPlacement }` |
| Required | `false`                                                                            |
| Default  | `'jsdoc'`                                                                          |

::field-group

:::field{name="'schema'"}
Zod metadata, `.meta({ … })`, which `z.toJSONSchema()` and `schema.description` read at runtime. All `'schema'` fields of a schema share one `.meta()` call, and a description on its own prints as the shorter `.describe('…')`. With `mini`, it prints `.check(z.meta({ … }))` or `.check(z.describe('…'))`, which need Zod 4.1.13 or later.
:::

:::field{name="'jsdoc'"}
A JSDoc comment above the schema const and above each object property, which editors show on hover. `title` and `description` print as text lines, `deprecated` as `@deprecated`, and each example as an `@example` line.
:::

:::field{name="['jsdoc', 'schema']"}
Both.
:::

:::field{name="false"}
Neither. `meta: false` leaves out all metadata.
:::

::

| Placement             | Prints                                                                                                                                                                                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `'jsdoc'`             | A JSDoc comment above the schema const and each object property, which editors show on hover: text lines, `@deprecated`, and one `@example` per example.                                                                                                                       |
| `'schema'`            | Zod metadata that `z.toJSONSchema()` and `schema.description` read at runtime, in one `.meta({ … })` call per schema, or `.describe('…')` for a lone description. With `mini`, it prints `.check(z.meta({ … }))` or `.check(z.describe('…'))`, which need Zod 4.1.13 or later. |
| `['jsdoc', 'schema']` | Both.                                                                                                                                                                                                                                                                          |
| `false`               | Nothing.                                                                                                                                                                                                                                                                       |

A `$ref` schema const prints only the metadata set beside the `$ref`, such as a request body's description. The referenced schema keeps its own metadata.

### mini

Beta. Generates [Zod Mini](https://zod.dev/packages/mini) schemas, which use functions instead of method chains so bundlers can drop unused validators: `z.string().optional()` becomes `z.optional(z.string())`. Sets the `importPath` default to `'zod/mini'`.

|          |           |
| -------- | --------- |
| Type     | `boolean` |
| Required | `false`   |
| Default  | `false`   |

### typeGuards

Generates `is<Schema>` type guards and `assert<Schema>` assertions with Zod's `validate` API. Needs Zod 4.6 or later. Both narrow to `z.input`, the value before defaults and transforms run, so call `parse` for the output type.

|          |                                                 |
| -------- | ----------------------------------------------- |
| Type     | `boolean \| { is?: boolean, assert?: boolean }` |
| Required | `false`                                         |
| Default  | `false`                                         |

::field-group

:::field{name="true"}
Writes both `is<Schema>` and `assert<Schema>`.
:::

:::field{name="{ is?, assert? }"}
Both default to `true`, so `{ assert: false }` writes only the `is*` guards.
:::

::

```typescript
export const isPet = (data: unknown): data is z.input<typeof petSchema> => petSchema.validate(data)
```

### printer

Replaces the handler for a schema type such as `'integer'`. Each handler returns the Zod expression as a string, in Zod Mini syntax when `mini` is `true`. `this.base(node)` returns the built-in output, and `this.transform(node)` recurses into nested nodes. See the [printer guide](https://kubb.dev/docs/5.x/how-to/customize#printers).

|          |                                                      |
| -------- | ---------------------------------------------------- |
| Type     | `{ nodes?: PrinterZodNodes \| PrinterZodMiniNodes }` |
| Required | `false`                                              |

To convert requests and responses differently, branch on `this.options.direction`, as in [Encode custom types](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/customization#encode-custom-types).

## Resolver members

`resolver` takes one patch, merged over `resolverZod`. Besides the shared members of [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver), `resolverZod` has these:

```text
type ResolverZodPatch = {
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

Each OpenAPI format maps to a Zod v4 call, such as `format: email` to `z.email()`. See [Zod validators for OpenAPI formats](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/format-mappings).
