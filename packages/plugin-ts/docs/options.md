# Options

Pass these options to `pluginTs()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                    | Purpose                                                                              | Default                                        |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------- |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                                                             | `{ path: 'types', barrel: { type: 'named' } }` |
| [`enum.type`](#enumtype)                                                  | Representation of each enum.                                                         | `'asConst'`                                    |
| [`enum.constCasing`](#enumconstcasing)                                    | Casing of the `as const` object.                                                     | `'camelCase'`                                  |
| [`enum.typeSuffix`](#enumtypesuffix)                                      | Suffix of the companion type.                                                        | `'Key'`                                        |
| [`enum.keyCasing`](#enumkeycasing)                                        | Casing of enum keys.                                                                 | `'none'`                                       |
| [`syntaxType`](#syntaxtype)                                               | Type aliases or interfaces for object schemas.                                       | `'type'`                                       |
| [`optionalType`](#optionaltype)                                           | How optional properties are written.                                                 | `'questionToken'`                              |
| [`arrayType`](#arraytype)                                                 | `Type[]` or `Array<Type>`.                                                           | `'array'`                                      |
| [`operations`](#operations)                                               | Per-operation type files, or inline types in consumers.                              | `'inline'`                                     |
| [`printer`](#printer)                                                     | Replace the handler for a schema type.                                               | None                                           |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Customize generated names and file paths. See [resolver members](#resolver-members). | `resolverTs`                                   |

## Option details

### enum

How enums are generated and named. `constCasing` and `typeSuffix` apply only to `'asConst'`. `keyCasing` also applies to `'enum'` and `'constEnum'`.

An `enum` in an [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override) entry replaces the plugin's `enum` whole. A field you leave out there gets its default from this page, not the plugin's value.

|          |                                                                                       |
| -------- | ------------------------------------------------------------------------------------- |
| Type     | `{ type?, constCasing?, typeSuffix?, keyCasing? }`                                    |
| Required | `false`                                                                               |
| Default  | `{ type: 'asConst', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'none' }` |

#### enum.type

How enums are written.

|          |                                                                      |
| -------- | -------------------------------------------------------------------- |
| Type     | `'asConst' \| 'enum' \| 'constEnum' \| 'literal' \| 'inlineLiteral'` |
| Required | `false`                                                              |
| Default  | `'asConst'`                                                          |

::field-group

:::field{name="'asConst'"}
Writes an `as const` object and a union type of its values. Bundlers drop the object when nothing uses it.
:::

:::field{name="'enum'"}
Writes a TypeScript `enum`, which emits runtime code.
:::

:::field{name="'constEnum'"}
Writes a `const enum`, inlined at compile time. With `--isolatedModules`, code cannot use it through a `.d.ts` file, such as a published package's types.
:::

:::field{name="'literal'"}
Writes a named union type with no runtime value, such as `export type PetStatus = 'available' | 'pending' | 'sold'`.
:::

:::field{name="'inlineLiteral'"}
Inlines the `'literal'` union of an enum declared on a property. A component enum reached through a `$ref` keeps its named type.
:::

::

```typescript ['asConst' (default)]
export const petStatus = {
  available: 'available',
  // ...
} as const

export type PetStatusKey = (typeof petStatus)[keyof typeof petStatus]
```

#### enum.constCasing

Casing of the const object when `type` is `'asConst'`.

|          |                               |
| -------- | ----------------------------- |
| Type     | `'camelCase' \| 'pascalCase'` |
| Required | `false`                       |
| Default  | `'camelCase'`                 |

::field-group

:::field{name="'camelCase'"}
Names the const `petStatus`.
:::

:::field{name="'pascalCase'"}
Names the const `PetStatus`, the same as the schema.
:::

::

#### enum.typeSuffix

Suffix of the companion type, such as `PetStatusValue` with `'Value'`. The const name never changes. Set `''` with `constCasing: 'pascalCase'` to name both `PetStatus`.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |
| Default  | `'Key'`  |

#### enum.keyCasing

Casing of enum key names.

|          |                                                                                |
| -------- | ------------------------------------------------------------------------------ |
| Type     | `'none' \| 'camelCase' \| 'pascalCase' \| 'snakeCase' \| 'screamingSnakeCase'` |
| Required | `false`                                                                        |
| Default  | `'none'`                                                                       |

::field-group

:::field{name="'none'"}
Keeps the raw value from the spec.
:::

:::field{name="'camelCase'"}
Writes `enumValue`.
:::

:::field{name="'pascalCase'"}
Writes `EnumValue`.
:::

:::field{name="'snakeCase'"}
Writes `enum_value`.
:::

:::field{name="'screamingSnakeCase'"}
Writes `ENUM_VALUE`.
:::

::

### syntaxType

How object schemas are declared.

|          |                         |
| -------- | ----------------------- |
| Type     | `'type' \| 'interface'` |
| Required | `false`                 |
| Default  | `'type'`                |

::field-group

:::field{name="'type'"}
Writes `export type Pet = { name: string }`.
:::

:::field{name="'interface'"}
Writes `export interface Pet { name: string }`, for consumers that need [declaration merging](https://www.totaltypescript.com/type-vs-interface-which-should-you-use).
:::

::

### optionalType

How optional properties are written.

|          |                                                                 |
| -------- | --------------------------------------------------------------- |
| Type     | `'questionToken' \| 'undefined' \| 'questionTokenAndUndefined'` |
| Required | `false`                                                         |
| Default  | `'questionToken'`                                               |

::field-group

:::field{name="'questionToken'"}
Writes `type?: string`. The property may be missing.
:::

:::field{name="'undefined'"}
Writes `type: string | undefined`. The property must exist but may be `undefined`.
:::

:::field{name="'questionTokenAndUndefined'"}
Writes `type?: string | undefined`. The property may be missing or `undefined`. Use it with `"exactOptionalPropertyTypes": true`.
:::

::

### arrayType

Syntax for array types.

|          |                        |
| -------- | ---------------------- |
| Type     | `'array' \| 'generic'` |
| Required | `false`                |
| Default  | `'array'`              |

::field-group

:::field{name="'array'"}
Writes `tags: string[]`.
:::

:::field{name="'generic'"}
Writes `tags: Array<string>`, which reads better for complex elements.
:::

::

### operations

Whether each operation gets a types file, with types such as `AddPetOptions` and `AddPetStatus200`.

|          |                        |
| -------- | ---------------------- |
| Type     | `'export' \| 'inline'` |
| Required | `false`                |
| Default  | `'inline'`             |

::field-group

:::field{name="'export'"}
Writes one file per operation with its aliases and aggregates, such as `export type AddPetStatus200 = Pet`.
:::

:::field{name="'inline'"}
Writes only the schema types. Consumers such as clients and MSW handlers print operation types inline, such as `Options<{ body: Order; path?: never; query?: never; headers?: never }>`. An enum declared inside an operation becomes a literal union. A single output file (`output: { path: 'types.ts' }`) still exports operation types, because it also holds the schemas.
:::

::

### printer

Replaces the handler for a schema type such as `'integer'` or `'date'`. Each handler returns the TypeScript type as a string. `this.transform(node)` prints a nested node, and `this.options` holds the printer options. See the [printer guide](https://kubb.dev/docs/5.x/how-to/customize#printers).

|          |                              |
| -------- | ---------------------------- |
| Type     | `{ nodes?: PrinterTsNodes }` |
| Required | `false`                      |

> [!WARNING]
> Returning a TypeScript compiler node is deprecated. [Map schema types](https://kubb.dev/extensions/kubb-labs/plugin-ts/guides/customization#map-schema-types) shows a string handler.

## Resolver members

`resolver` takes one patch or an array of patches, merged over `resolverTs` from left to right. Next to the shared `name`, `file`, and `imports` [members](https://kubb.dev/docs/5.x/reference/plugin-options#resolver), `resolverTs` has these members. Each returns the name as a string. `node` is the `OperationNode`, `param` the `ParameterNode`, and `statusCode` the `StatusCode`. For `enum.keyName`, `node` is `{ name?: string | null }`.

| Member               | Arguments                 | Example name                 |
| -------------------- | ------------------------- | ---------------------------- |
| `param.name`         | `(node, param)`           | `'DeletePetPathPetId'`       |
| `param.path`         | `(node, param)`           | `'GetPetByIdPath'`           |
| `param.query`        | `(node, param)`           | `'FindPetsByStatusQuery'`    |
| `param.headers`      | `(node, param)`           | `'DeletePetHeaders'`         |
| `param.cookies`      | `(node, param)`           | `'GetCookiesCookies'`        |
| `response.status`    | `(node, statusCode)`      | `'ListPetsStatus200'`        |
| `response.headers`   | `(node, statusCode)`      | `'ListPetsStatus200Headers'` |
| `response.options`   | `(node)`                  | `'ListPetsOptions'`          |
| `response.responses` | `(node)`                  | `'ListPetsResponses'`        |
| `response.response`  | `(node)`                  | `'ListPetsResponse'`         |
| `response.body`      | `(node)`                  | `'CreatePetBody'`            |
| `enum.keyName`       | `(node, enumTypeSuffix?)` | `'PetStatusKey'`             |
