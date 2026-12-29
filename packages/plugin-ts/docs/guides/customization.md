# Customize generated types

Prefix TypeScript names, change how a schema type prints, and remove descriptions through `pluginTs()` in your [TypeScript plugin configuration](https://kubb.dev/extensions/kubb-labs/plugin-ts#example).

## Prefix type names

Call `resolverTs.name` inside `resolver.name` to keep the PascalCase rule.

```typescript [kubb.config.ts]
import { pluginTs, resolverTs } from '@kubb/plugin-ts'

pluginTs({
  resolver: {
    name(name) {
      return 'Api' + resolverTs.name(name)
    },
  },
})
```

`Pet` becomes `ApiPet`. File names change only with a `resolver.file` override. See every [resolver member](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#resolver-members).

## Map schema types

Each [printer handler](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#printer) returns the TypeScript type as a string.

```typescript [kubb.config.ts]
pluginTs({
  printer: {
    nodes: {
      date: () => 'Date',
      integer: () => 'bigint',
    },
  },
})
```

`birthday?: string` becomes `birthday?: Date`, and `age?: number` becomes `age?: bigint`. Each schema has its own handler:

| Schema                                  | Handler                               |
| --------------------------------------- | ------------------------------------- |
| `format: date`                          | `date`                                |
| `format: date-time`                     | `datetime`                            |
| `integer`, `format: int32` or no format | `integer`                             |
| `integer`, `format: int64`              | `bigint`, already `bigint` by default |

> [!WARNING]
> A handler that returns a TypeScript compiler node is deprecated and is removed in the next major. On Kubb v6, the build stops and asks for a string. On Kubb v5, it needs `@kubb/parser-ts` and `typescript` 5 or 6, or `@typescript/typescript6` next to TypeScript 7.

## Remove descriptions

Clear schema descriptions with a [macro](https://kubb.dev/docs/5.x/reference/plugin-options#macros).

```typescript [kubb.config.ts]
import { defineMacro } from 'kubb/kit'

const dropDescriptions = defineMacro({
  name: 'drop-descriptions',
  schema(node) {
    return 'description' in node && node.description
      ? { ...node, description: undefined }
      : undefined
  },
})

pluginTs({ macros: [dropDescriptions] })
```

The `@description` JSDoc disappears, and the OpenAPI document stays unchanged. The macro also works with `pluginZod`, with [one exception](https://kubb.dev/extensions/kubb-labs/plugin-zod/guides/customization#remove-descriptions).
