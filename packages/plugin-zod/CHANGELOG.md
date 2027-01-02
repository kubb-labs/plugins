# @kubb/plugin-zod

## 5.14.9

### Patch Changes

- [#1838](https://github.com/kubb-labs/plugins/pull/1838) [`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the lowest supported Kubb versions to 5.46.0 and 6.0.0-beta.4. The plugins now report warnings with `Diagnostics.warn`, which those versions add, because Kubb v6 removes `ctx.warn`. The warnings and the generated code stay the same.

- [#1829](https://github.com/kubb-labs/plugins/pull/1829) [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The optional peers and `compatibility.kubb` now accept Kubb v6 from `6.0.0-beta.4` on. Earlier v6 betas are no longer accepted.

## 5.14.8

### Patch Changes

- [#1811](https://github.com/kubb-labs/plugins/pull/1811) [`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `provides` and `requires` from `kubb-extension.json`, which Kubb v6 no longer reads.
  
  On v5, `kubb init` and `kubb add` no longer warn when no plugin provides types. `kubb generate` still fails without one, and names the plugins to add.

- [#1814](https://github.com/kubb-labs/plugins/pull/1814) [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Show an example value in the empty option fields of Kubb Studio, and accept several lines in Banner and Footer.

## 5.14.7

### Patch Changes

- [#1806](https://github.com/kubb-labs/plugins/pull/1806) [`f4eb6c1`](https://github.com/kubb-labs/plugins/commit/f4eb6c18d5c87428347d395ffca22e1354421f82) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Run the same release on Kubb v5 and on the v6 beta, from `6.0.0-beta.1`.
  
  - The generated code is the same.
  - A plugin now uses the Kubb version of your project instead of installing its own. With npm, pnpm, Yarn, and Bun you install nothing extra.
  - A project that only uses `@kubb/core` still does not install `kubb`.
  - With Yarn Plug'n'Play, add `@kubb/ast`, `@kubb/kit`, and `@kubb/renderer-jsx` to your project, in the same version as Kubb.
  - In a pnpm monorepo that has both Kubb v5 and v6, add `@kubb/kit` and `@kubb/renderer-jsx` to each package that uses Kubb. Without them, the v5 packages generate no files.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@latest
  ```

## 5.14.6

### Patch Changes

- [#1799](https://github.com/kubb-labs/plugins/pull/1799) [`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.2, and try the plugins on Kubb v6 with the npm tag `beta`.
  
  - The generated code is the same.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@beta
  ```

## 5.14.5

### Patch Changes

- [#1791](https://github.com/kubb-labs/plugins/pull/1791) [`d6b7df5`](https://github.com/kubb-labs/plugins/commit/d6b7df57ab7902aac4b32d8bf319f3e49c3a2fcc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate clients from `inferred` types without `pluginTs` when an operation has response headers.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.0, which every plugin now requires.
  
  - Return everything a plugin registers from `setup`, so none of them warns about an API that v6 removes.
  - Print Faker, TypeScript, Valibot and Zod output with Kubb's `definePrinter`.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin crashes, the error now links to where to report it.

- [#1793](https://github.com/kubb-labs/plugins/pull/1793) [`d9aa1d2`](https://github.com/kubb-labs/plugins/commit/d9aa1d2905267f52c4605d72c89b73f3a4ef4913) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import each schema in the printer that prints its name, so Kubb 5.45.0 no longer warns about `resolver.imports`.
  
  - A `printer.nodes` handler that prints a schema name without its import works until v6 and shows how to add it.

## 5.14.4

### Patch Changes

- [#1753](https://github.com/kubb-labs/plugins/pull/1753) [`3af2241`](https://github.com/kubb-labs/plugins/commit/3af22417df08ce430c480dabba1eee1f0ae19c4f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginValibot({ inferred: true })` now provides operation types, so `pluginFetch`, `pluginAxios`, `pluginKy`, and the query plugins work without `pluginTs()`. Before, the build failed with `Plugin "plugin-fetch" has no source for operation types.` When `pluginTs()` is in the pipeline, its types still win.

## 5.14.3

### Patch Changes

- [#1748](https://github.com/kubb-labs/plugins/pull/1748) [`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.42.0.

## 5.14.2

### Patch Changes

- [#1729](https://github.com/kubb-labs/plugins/pull/1729) [`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.2. In `preserve` mode, a discriminated union member that already pins the discriminator is no longer intersected with the same literal, such as `export type OrderEvent = OrderPlacedEvent | OrderShippedEvent | PingEvent`.

- [#1733](https://github.com/kubb-labs/plugins/pull/1733) [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.5.

## 5.14.1

### Patch Changes

- [#1720](https://github.com/kubb-labs/plugins/pull/1720) [`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev now match the code: examples type-check and use Petstore operations, the claims about generated imports and response bodies are corrected, and the axios `credentials` behavior and Ky's default transport are documented.

- [#1722](https://github.com/kubb-labs/plugins/pull/1722) [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev are about a quarter shorter and share one layout: the fetch, ky, and axios guides use the same sections, and content every client shares now lives once in the `@kubb/plugin-client` docs.

- [#1717](https://github.com/kubb-labs/plugins/pull/1717) [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifests say who provides operation types and who needs them. `kubb-extension.json` of `@kubb/plugin-ts` lists `provides: [{ "name": "types" }]`, and `@kubb/plugin-zod` provides `types` when `inferred` is on. The client, query, and MCP plugins list `requires: ["types"]`, so Kubb Studio can warn before a run fails with `KUBB_MISSING_DEPENDENCY`.

- [#1723](https://github.com/kubb-labs/plugins/pull/1723) [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifest now declares Kubb `>=5.27.1`, the version the plugins already require. It said `>=5.19.0`, so an older Kubb passed the compatibility check and failed later.

## 5.14.0

### Minor Changes

- [#1701](https://github.com/kubb-labs/plugins/pull/1701) [`6adcd90`](https://github.com/kubb-labs/plugins/commit/6adcd90e256b7618be297eea62fc04daed2fa16c) Thanks [@KingSora](https://github.com/KingSora)! - Add the `meta` option to choose where a schema's `title`, `description`, `deprecated` and `examples` print: as JSDoc (`'jsdoc'`), as Zod metadata (`'schema'`), both (`['jsdoc', 'schema']`) or not at all (`false`). Pass one placement for every field or an object per field.
  
  The default is `'jsdoc'`: metadata prints once, as a JSDoc comment above the schema const and above each object property, instead of both a JSDoc comment and a `.describe()` call. `title` is now printed, and examples move from `.meta({ examples })` to `@example` lines.
  
  With `'schema'`, a description on its own prints as `.describe('…')` and anything more as one `.meta({ title, description, deprecated, examples })` call. With `mini: true`, it prints `.check(z.describe(…))` or `.check(z.meta({ … }))`, which need Zod 4.1.13 or later. A `$ref` no longer repeats the referenced schema's title and description where it is used.
  
  **Generated schemas no longer carry a description at runtime by default.** `schema.description`, `z.toJSONSchema()` and the tool input schemas of `@kubb/plugin-mcp` no longer see it. To keep runtime descriptions, set `meta: { description: ['jsdoc', 'schema'] }`, or `meta: ['jsdoc', 'schema']` for all metadata.

### Patch Changes

- [#1714](https://github.com/kubb-labs/plugins/pull/1714) [`441f5a1`](https://github.com/kubb-labs/plugins/commit/441f5a1369244eb136cb3d162ea3d84ffa876cd8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Check the keys of a key-only `oneOf` member or `if`, `then` and `else` as own keys. An inherited key such as `toString` made `oneOf: [{ required: [toString] }]` accept `{}`.

- [#1671](https://github.com/kubb-labs/plugins/pull/1671) [`3d367b0`](https://github.com/kubb-labs/plugins/commit/3d367b0aaaa8bf9d1fa70aa7f09e19e9ae791068) Thanks [@george-oakling](https://github.com/george-oakling)! - When every member of a `oneOf` only lists `required` keys, keep the members open. Such a member checks which keys are present, not the shape of the value, so the strict member rejected every other key. A `not` over "some field set, but not exactly one", which protobuf converters write for a oneof of more than four fields, then rejected valid values such as `{ id: 'x', a: 'y' }`. A value must still have the keys of exactly one member, which both plugins check on the raw input, except next to inline sibling properties, where the `oneOf` prints as before.
  
  ```yaml
  oneOf:
    - required: [a]
    - required: [b]
  ```
  
  ```diff
  - z.union([z.strictObject({ a: z.unknown() }), z.strictObject({ b: z.unknown() })])
  + z.unknown().refine((value) => …, { message: "Value must match exactly one schema", abort: true }).pipe(z.union([z.unknown().refine((value) => …).pipe(z.object({ a: z.unknown() })), z.unknown().refine((value) => …).pipe(z.object({ b: z.unknown() }))]))
  ```

## 5.13.12

### Patch Changes

- [#1705](https://github.com/kubb-labs/plugins/pull/1705) [`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.0. The generated code is the same.

- [#1710](https://github.com/kubb-labs/plugins/pull/1710) [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.1. The generated code is the same.

- [#1711](https://github.com/kubb-labs/plugins/pull/1711) [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.40.0. The generated code is the same.

## 5.13.11

### Patch Changes

- [#1699](https://github.com/kubb-labs/plugins/pull/1699) [`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.34.0. The generated code is the same.

## 5.13.10

### Patch Changes

- [#1697](https://github.com/kubb-labs/plugins/pull/1697) [`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.33.0. The generated code is the same.

- [#1690](https://github.com/kubb-labs/plugins/pull/1690) [`789027f`](https://github.com/kubb-labs/plugins/commit/789027f1799dcdea07ff067629f47c7adbd1446c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `kubb add`, `kubb init`, and `kubb update` install the library the generated code imports, such as `zod` for `@kubb/plugin-zod`, when the project's `package.json` lacks it.
  
  - Update `kubb` to get this. Older releases install nothing extra.
  
  ```diff
    "dependencies": {
  +   "zod": "^4.0.0"
    }
  ```

- [#1693](https://github.com/kubb-labs/plugins/pull/1693) [`e42a07b`](https://github.com/kubb-labs/plugins/commit/e42a07b5f23a9e9fefef311de8906b50ebaec17e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Speed up naming on large specs. The generated output does not change.

## 5.13.9

### Patch Changes

- [#1685](https://github.com/kubb-labs/plugins/pull/1685) [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Shorter docs pages, with corrected format mappings and coercion notes.
  
  - Map `format: byte` to `z.base64()` in the format table. Only `binary` maps to `z.instanceof(Blob)`.
  - Say that only `format: int64` fields typed as `bigint` always coerce.

## 5.13.8

### Patch Changes

- [#1684](https://github.com/kubb-labs/plugins/pull/1684) [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.32.0. The generated code is the same.

## 5.13.7

### Patch Changes

- [#1679](https://github.com/kubb-labs/plugins/pull/1679) [`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.30.1. The generated code is the same.

- [#1672](https://github.com/kubb-labs/plugins/pull/1672) [`ac77e95`](https://github.com/kubb-labs/plugins/commit/ac77e95a912c0374279ee720d25530ab33f50e87) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.30.1` instead of the `0.0.0-canary-20261202080329` canary. The previous release pinned `@kubb/ast`, `@kubb/kit`, `@kubb/renderer-jsx`, and `@kubb/parser-ts` to that canary, so installing it pulled canary builds next to a stable `kubb`.

## 5.13.6

### Patch Changes

- [#1662](https://github.com/kubb-labs/plugins/pull/1662) [`780c4cf`](https://github.com/kubb-labs/plugins/commit/780c4cf1165e5fe14e73120105f6a6d3b960a196) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Print the referenced schema for an `additionalProperties` value that is a single-member `allOf`, instead of `unknown`.
  
  ```yaml
  FlattenedMapSource:
    type: object
    additionalProperties:
      allOf:
        - $ref: '#/components/schemas/TargetOne'
  ```
  
  now generates `{ [key: string]: TargetOne }` and `z.record(z.string(), targetOneSchema)`.

- [#1661](https://github.com/kubb-labs/plugins/pull/1661) [`622abb1`](https://github.com/kubb-labs/plugins/commit/622abb1f15f1e230632e1145256b6e3fbf6debb3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Narrow the `is*` and `assert*` type guards to `z.input<typeof schema>` instead of the output type. `validate` checks the value before defaults and transforms run, so a guard that passed could promise a field the value does not have. Call `parse` to get the output type.

- [#1666](https://github.com/kubb-labs/plugins/pull/1666) [`680712b`](https://github.com/kubb-labs/plugins/commit/680712b22df569441879ed0bd40d94bb3e323256) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Close a `prefixItems` tuple when `maxItems` matches its length, so the schema infers a closed tuple like the TypeScript type. Zod rejects extra items. Valibot removes them during parsing. The fix comes from `@kubb/adapter-oas`.
  
  ```diff
  - export const coordinateSchema = z.tuple([z.number(), z.number()], z.unknown())
  + export const coordinateSchema = z.tuple([z.number(), z.number()])
  ```

## 5.13.5

### Patch Changes

- [#1637](https://github.com/kubb-labs/plugins/pull/1637) [`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.29.0. The generated code is the same.

- [#1639](https://github.com/kubb-labs/plugins/pull/1639) [`50730b6`](https://github.com/kubb-labs/plugins/commit/50730b66377d7f47b31aa4ed6113a0827a97d1dc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin has no printer, its templates now throw an error that names the plugin. The generated code is the same.

## 5.13.4

### Patch Changes

- [#1635](https://github.com/kubb-labs/plugins/pull/1635) [`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.2. An `allOf` with more than one `pattern` now keeps all of them, so a value must match every pattern.

## 5.13.3

### Patch Changes

- [#1628](https://github.com/kubb-labs/plugins/pull/1628) [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.0. With `operations: 'inline'`, a type a generated file uses more than once is now declared once in that file instead of being repeated at each use.

## 5.13.2

### Patch Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.1`, which aliases an inlined import that clashes with a name the file already uses.

## 5.13.1

### Patch Changes

- [#1613](https://github.com/kubb-labs/plugins/pull/1613) [`9d42761`](https://github.com/kubb-labs/plugins/commit/9d42761deac1eb840523ae201db7b4eb4649fcdd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.25.1`, which gives an `operationId` that is already taken a `_2`, `_3`, … suffix.

- [#1623](https://github.com/kubb-labs/plugins/pull/1623) [`e7b74b9`](https://github.com/kubb-labs/plugins/commit/e7b74b9137da6c8a42e44ab0a08a93d0e0958f6b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.0`. Inline enums on parameters and response headers now get the `enumSuffix`, so `FindPetsByStatusStatus` becomes `FindPetsByStatusStatusEnum` with the defaults.

- [#1617](https://github.com/kubb-labs/plugins/pull/1617) [`3e41f0d`](https://github.com/kubb-labs/plugins/commit/3e41f0d892098a391a8471971926a642b0ba7f3d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Name each plugin's options types after the plugin, such as `PluginFetchOptions` and `PluginZodResolvedOptions`. The old names keep working until v6:
  
  | Package | Deprecated | Use instead |
  | --- | --- | --- |
  | `@kubb/plugin-client` | `Options`, `ResolvedOptions` | `PluginClientOptions`, `PluginClientResolvedOptions` |
  | `@kubb/plugin-axios`, `@kubb/plugin-fetch`, `@kubb/plugin-ky` | `Options` | `PluginAxiosOptions`, `PluginFetchOptions`, `PluginKyOptions` |
  | `@kubb/plugin-axios`, `@kubb/plugin-fetch`, `@kubb/plugin-ky` | `ResolvedOptions` | `ClientResolvedOptions` |
  | `@kubb/plugin-react-query`, `@kubb/plugin-swr`, `@kubb/plugin-vue-query` | `Transformer` | `KeyTransformer` |

## 5.13.0

### Minor Changes

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Validate the `not` keyword. A schema with `not` was printed without it, so the validator accepted values the document forbids.
  
  - `@kubb/plugin-zod` adds a `refine` that fails when the value matches the `not` schema. `zod/mini` gets the same check through `z.refine`.
  - `@kubb/plugin-valibot` adds a `v.check` that fails when the value matches the `not` schema.
  - `@kubb/plugin-zod` with `mini: true` prints `z.iso.datetime()` for a `date-time` string, with the `offset` and `local` flags, like the standard printer. It printed `z.string()`.
  - A `pattern` that JavaScript cannot compile reports a `KUBB_INVALID_SPEC` diagnostic that names the pattern. It was a bare `SyntaxError`.

### Patch Changes

- [#1606](https://github.com/kubb-labs/plugins/pull/1606) [`c817344`](https://github.com/kubb-labs/plugins/commit/c81734467bbe122f17ff642a8639c8d5aa1a4f61) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix generated code that did not compile for some real-world specs.
  
  - An operation named after a local binding, such as `query` or `body`, no longer shadows its own client function in a hook or an MCP handler. The client is imported under an alias, such as `import { query as queryRequest }`.
  - A Cypress request keeps a `{placeholder}` in the URL as written when the spec declares no path parameter for it. Before, it read a key that does not exist on `path`.
  - An `allOf` Zod schema keeps only the enum values every member allows, like the TypeScript type. Before, a discriminator mapping key missing from the member's own enum made the Zod schema wider than the type.

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Escape text from the OpenAPI document before it reaches generated code.
  
  - A description or summary with `*/` no longer closes the JSDoc block of an SDK class method, and a line that starts with `@` no longer becomes a JSDoc tag.
  - A path with a backtick, a backslash or `$` stays text in the MSW handler URL and the Cypress request URL.
  - A property name with a quote is quoted in the `.omit()` mask of a zod schema.
  - A parameter `style`, a response status key and the `nextParam`, `cursorParam` and `queryParam` keys are quoted. An `explode` or `allowReserved` that is not a boolean is left out.
  - A faker enum whose values are objects lists them as JSON, not as `[object Object]`.
  - A faker import that is renamed after a name collision only renames its calls, so a property key of the same name stays.

- [#1593](https://github.com/kubb-labs/plugins/pull/1593) [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove stale package metadata: `typesVersions` entries for files that are not built, a `files` entry for a folder that does not exist, and unused dependencies. `@kubb/*` dependencies now read their range from the workspace catalog. The published range is unchanged.

- [#1608](https://github.com/kubb-labs/plugins/pull/1608) [`4b025c5`](https://github.com/kubb-labs/plugins/commit/4b025c56dc5495d7fec2eb1f27f8127a377bbb8e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - An `allOf` Zod schema whose members share no enum value for a property now prints `z.never()` for it, like `never` in the TypeScript type. Before, it kept the later member's enum and accepted values the type rejects.

## 5.12.0

### Minor Changes

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write zod files with kit templates. `zodSchema` writes the file for each schema and `zodOperation` the file for each operation. Both are exported, so another plugin can register them with `addTemplate` or call their `render`.
  
  - `zodGenerator` is removed. Register `zodSchema` and `zodOperation` with `addTemplate` instead.
  - `createPrinterZod` moved to `src/printers/createPrinterZod.ts`.
  - The user's `macros` option now goes to `addMacro`, which replaces the deprecated `setMacros`.
  - Generated output does not change.

### Patch Changes

- [#1561](https://github.com/kubb-labs/plugins/pull/1561) [`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write each module's imports as one `File.Import` with `names`, in place of the deprecated `name`, `isTypeOnly` and `isNameSpace`. The generated code is unchanged.

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import a schema's `Input` variant when a macro renamed that schema. A schema with a read-only, write-only or codec field gets an `...InputSchema` variant. A schema that refers to it now imports that variant, even when the document only knows the schema by its old name.

## 5.11.2

### Patch Changes

- [#1566](https://github.com/kubb-labs/plugins/pull/1566) [`dfdc37e`](https://github.com/kubb-labs/plugins/commit/dfdc37ef039f84c684cfb2a436446c4268783ec9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Allow custom adapters with `@kubb/plugin-zod` and `@kubb/plugin-valibot`. Generation no longer fails with `KUBB_ADAPTER_REQUIRED` when the adapter is not `adapterOas`.
  
  Both printers now read offset and local date-times only from the `offset` and `local` flags on the `datetime` node, which `adapterOas` already sets from `dateType`. The `dateType` option of `printerZod` and `printerValibot` is removed. If you call a printer directly, set `offset: true` or `local: true` on the node instead.

## 5.11.1

### Patch Changes

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins find their files with kit's `ctx.file` and import each other's names with `from`, `provide` and `code`, instead of looking up each other's paths.
  
  - A resolver `name` override renames TanStack hooks (react-query, vue-query, swr) and msw handlers, but no longer their files. Those files are named from the `operationId`.
  - Named imports list their names in alphabetical order.
  - A query or MCP plugin without its client plugin in the config reports `KUBB_PLUGIN_NOT_FOUND`.
  - Operation types come from plugin-ts, or from `pluginZod({ inferred })`, in the same order as before: codec types first, then plugin-ts, then plain inferred types.

- [#1560](https://github.com/kubb-labs/plugins/pull/1560) [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.23.3`, which adds `Code`, `Raw`, `Origin`, `<File inline>` and `ctx.getFile`. These plugins use them.

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Build each plugin's printer once per build with kit's `setPrinter`, instead of once per schema. Generated output is unchanged.
  
  - Generators read the printer as `ctx.printer` and pass per-node options with `printer.with(...)`.
  - Remove the `buildMemo` printer option from zod and valibot. Each printer keeps its own cache.
  - Prefix the zod and valibot memo keys with the plugin name, such as `plugin-zod:typeName`.

- [#1546](https://github.com/kubb-labs/plugins/pull/1546) [`2f23021`](https://github.com/kubb-labs/plugins/commit/2f23021e5c6671acf03833569b455e79a17bec35) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - With `mini: true`, `printer.nodes` handlers receive `this.options.direction`, so request bodies, parameters and `${name}InputSchema` variants match the classic printer.

## 5.11.0

### Minor Changes

- [#1540](https://github.com/kubb-labs/plugins/pull/1540) [`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `resolver` option now takes an array of resolver parts as well as one patch. The parts merge left to right over the plugin's default resolver.
  
  ```ts
  import { casing, resolverCasedFile } from '@kubb/kit'
  
  pluginTs({ resolver: [resolverCasedFile(casing.camel), { name: (name) => `Api${name}` }] })
  ```

## 5.10.1

### Patch Changes

- [#1537](https://github.com/kubb-labs/plugins/pull/1537) [`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on `@kubb/ast` directly, at the same version as `@kubb/kit`. Generated code does not change.

- [#1535](https://github.com/kubb-labs/plugins/pull/1535) [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-msw` handlers import `MswBody` from a shared `.kubb/mswBody.ts` instead of declaring it in each file.

## 5.10.0

### Minor Changes

- [#1497](https://github.com/kubb-labs/plugins/pull/1497) [`9cc713f`](https://github.com/kubb-labs/plugins/commit/9cc713f66aac9a216570c2e31d6019980f670d93) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write each schema's `description` as a JSDoc comment above its const, so an editor shows it on hover, and mark a deprecated schema with `@deprecated`.
  
  The grouped `path`, `query`, `headers`, and `cookies` schemas of an operation now reference the single-parameter schemas instead of repeating them, which makes the generated files smaller:
  
  ```ts
  export const getPetByIdPathPetIdSchema = z.int()
  
  export const getPetByIdPathSchema = z.object({
    petId: getPetByIdPathPetIdSchema,
  })
  ```

### Patch Changes

- [#1506](https://github.com/kubb-labs/plugins/pull/1506) [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.21.2.

- [#1497](https://github.com/kubb-labs/plugins/pull/1497) [`9cc713f`](https://github.com/kubb-labs/plugins/commit/9cc713f66aac9a216570c2e31d6019980f670d93) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Check the range of 64-bit integer formats. A `format: int64` or `uint64` field now prints `z.coerce.bigint().pipe(z.int64())` or `.pipe(z.uint64())`, so a value such as `9223372036854775808` no longer passes as an `int64`. The schema is a `ZodPipe` instead of a `ZodBigInt`, so chain extra checks inside the pipe. With `coercion` on, `format: int32` and `uint32` fields keep their range too, which the coerced call used to drop.
  
  A `minimum` or `maximum` on a bigint field now prints as `BigInt('…')` instead of a literal such as `1n`, so the generated code also compiles with a TypeScript `target` below ES2020.
  
  `format: int8`, `int16`, `uint8`, and `uint16` fields now check their range too. A bigint `default` prints as `BigInt('10')` instead of `BigInt(10)`, so a default above the safe integer range stays exact.

## 5.9.5

### Patch Changes

- [#1481](https://github.com/kubb-labs/plugins/pull/1481) [`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.2.

## 5.9.4

### Patch Changes

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite the docs each plugin ships for kubb.dev to lead with tables, steps, and examples instead of long prose. The axios and fetch plugins merge their base URL, authentication, and interceptor guides into one `configure-requests` guide, and the client plugin's authentication guide moves into `write-your-client`. Option types and defaults are checked against the code.

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare Kubb 5.19.0 or later in `kubb-extension.json`. The plugins have needed 5.19.0 since they started using the store form of `memo`, but the manifest still allowed 5.18.4, so `kubb add` and the compatibility check accepted a Kubb version the plugins fail on.

## 5.9.3

### Patch Changes

- [#1467](https://github.com/kubb-labs/plugins/pull/1467) [`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.1.

## 5.9.2

### Patch Changes

- [#1463](https://github.com/kubb-labs/plugins/pull/1463) [`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.19.0. Most plugins use the store form of `memo` from `@kubb/kit`, which 5.19.0 added.

## 5.9.1

### Patch Changes

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the docs each plugin ships for kubb.dev. Examples now run and typecheck against the generated output, and option types, defaults, and generated names match the code.

- [#1460](https://github.com/kubb-labs/plugins/pull/1460) [`96cd58f`](https://github.com/kubb-labs/plugins/commit/96cd58f40103c9ccbf2fef6e624efa2c1a3c1eed) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Speed up the encode/decode detection on large specs by caching `ast.schema.find` answers for each build.

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix `compile: { strict: true }` generating modules that throw `ZodCompileUnsupportedError` on import. A schema that Zod cannot compile, such as a coerced `int64` parameter, a `z.xor`, or one that reaches a circular schema through a `$ref`, is now left uncompiled.

## 5.9.0

### Minor Changes

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read the OpenAPI 3.1 and 3.2 fields that Kubb 5.18 adds, which needs Kubb 5.18.4 or later.
  
  - Treat a status range such as `2XX` as a success response.
  - Write a range in lower case: `ListPetsStatus2XX` becomes `ListPetsStatus2xx`, and the `'2XX'` key becomes `'2xx'`.
  - Add `@see` from an operation's `externalDocs` to its JSDoc.
  
  After you regenerate, rename imports of the `…Status2XX` names. An upper-case range key such as `'2XX'` or `'5XX'` in a hand-written responses record or `validator.error` map is no longer read, so write it in lower case.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a schema for response headers, check the JSON Schema 2020-12 keywords, and fix exclusive bounds in zod/mini.
  
  - Add a schema for a response's `headers`, such as `listPetsStatus200HeadersSchema`. It holds the spec's types, so it does not parse a fetch `Headers` object.
  - Move a `2XX` range from `<name>ErrorSchema` to `<name>ResponseSchema`.
  - Print `exclusiveMinimum` and `exclusiveMaximum` as `z.gt` and `z.lt` in zod/mini. The old output did not compile.
  - Check `if`/`then`/`else`, `dependentRequired` and `dependentSchemas` with one `z.refine` each. A `dependentRequired` key is checked for presence, so `{ creditCard: ['billingAddress'] }` fails when `creditCard` is set without `billingAddress`.
  - Count the items that match `contains`, within `minContains` and `maxContains`.
  - Check `propertyNames` on an object that also declares `properties` or `patternProperties`. It used to be checked only on a map.
  - Set `min`, `max` and `exclusive` on a custom node. The deprecated `minProperties`, `maxProperties`, `exclusiveMinimum` and `exclusiveMaximum` are no longer read.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Check and mock the document a string holds, from `contentMediaType`, `contentSchema` and `contentEncoding`.
  
  - Zod checks a string with a JSON `contentMediaType` and a `contentSchema`: it must parse as JSON that passes the schema. The value stays a string.
  - Zod prints `contentEncoding: base64` as `z.base64()` and `base64url` as `z.base64url()`.
  - Faker mocks such a string as `JSON.stringify(...)` of a mock of the `contentSchema`, and an encoded string as valid base64 or base64url.
  - A string with both an encoding and a `contentSchema` is checked and mocked for its encoding only.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Nest a tag group in the folders of its OpenAPI 3.2 `parent` tags.
  
  With `group: { type: 'tag' }`, a `payment` tag whose `parent` is `store` now writes to `store/payment/` instead of `payment/`. Tags without a `parent` keep their folder.
  
  ```diff
  - import { listPayments } from './gen/clients/payment/listPayments'
  + import { listPayments } from './gen/clients/store/payment/listPayments'
  ```
  
  Pass `group.name` to keep one folder per tag: `group: { type: 'tag', name: ({ group }) => group }`.

### Patch Changes

- [#1448](https://github.com/kubb-labs/plugins/pull/1448) [`65c6ba1`](https://github.com/kubb-labs/plugins/commit/65c6ba11a703783fd35f3511b0683a1391a47b43) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use the shared `ast`, `casing` and `text` helpers from `@kubb/kit`. Generated code stays the same, except:
  
  - `@kubb/plugin-msw` mocks a `text/json` response as JSON.
  - `@kubb/plugin-zod` prints bigint bounds as inclusive, such as `.min(1n)` for `exclusiveMinimum: 0`.
  - A `group: { type: 'path' }` folder is the camelCased first path segment, such as `petStore` for `/pet-store/{id}`.

- [#1350](https://github.com/kubb-labs/plugins/pull/1350) [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add an optional `cookies` option for `in: cookie` parameters to the types, Zod schemas, Faker mocks, clients, query hooks, MCP tools, and Cypress requests.
  
  - Query keys leave `cookies` out, as they do headers, since keys end up in SSR payloads and caches.
  - `validator: 'zod'` checks `cookies` when the call passes them.
  
  ```ts
  await getSession({ cookies: { session_id: 'abc' } })
  ```

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep operation names and files apart from each other and from schemas.
  
  - Give an operation file an `Operation` suffix when a schema file has the same name, ignoring case. Operation `point` goes to `types/PointOperation.ts`, next to schema `Point`. The exported names stay the same.
  - Name an operation the same in every plugin when a `macros` entry changes its `method` or `path`. The MSW handler no longer imports `FindPetsByStatusResponse2`.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix bugs found on real OpenAPI 3.0, 3.1 and 3.2 specs.
  
  - Escape a `'` in a path, media type, method or MCP server name, and JSDoc tags inside `@see` text.
  - Prefer an exact success code such as `200` over a `2XX` range listed before it.
  - Keep an OpenAPI 3.0 `nullable: true` on an array item or a `oneOf`/`anyOf` member in the types and Zod schemas.
  - Accept a custom OpenAPI 3.2 method such as `COPY`, and stop importing a `<operation>ResponseSchema` that does not exist.
  - Type a stream variant next to another content type as `ReadableStream` and keep string event `data` as text.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Make generated response types match what the client returns at runtime.
  
  - Type an XML, YAML or CSV response as `string`. An operation that returns JSON and XML has `data: Pet | string`, so narrow on `result.contentType`.
  - Type an image, audio, video, PDF or `application/octet-stream` response as `Blob`, even when its schema says `type: string`.
  - Type `result.contentType` as the bare media type, such as `'text/html'`, so a `switch` on it matches.
  - Match the new types in Zod schemas, Faker mocks, Cypress requests and MSW handlers.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix edge cases in the OpenAPI 3.1 and 3.2 support.
  
  - A `Date` header passed per call goes out as ISO text, also when the spec declares no header parameters.
  - An empty exploded cookie adds no empty `; ` segment.
  - `RequestResult` and `UnwrappedResult` from `.kubb/client.ts` take the headers type argument.
  - Faker keeps exclusive and filled-in bounds on the `multipleOf` grid, and leaves out bigint bounds past the safe integer range.
  - Zod leaves out bigint bounds past the safe integer range, which printed as `1e+21n` or a rounded literal.
  - MSW sends a serialized Server-Sent Events example once, without wrapping it in `data:` again.
  - The primary success response is one with a body, so a `204` next to a `2xx` range no longer hides the body from MCP.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix schemas that did not compile or were too strict.
  
  - Print a tuple with its rest items, so `prefixItems` with `items` gives `z.tuple([a], b)`, and keep a `null` example in `.meta({ examples })`.
  - Print `z.union` for a discriminated `oneOf` with a plain-string member, such as a `defaultMapping`, and keep the discriminator literal of one with sibling properties.
  - Stop making members of a `z.discriminatedUnion` strict, so a Server-Sent Events item accepts the standard `id` and `retry` fields.
  - Annotate a recursive schema as `z.ZodMiniType` with `mini: true`, and keep the bounds of an `int64`.
  - Drop a spec `default` on a binary schema, since a `Blob` has no literal.

## 5.8.3

### Patch Changes

- [#1368](https://github.com/kubb-labs/plugins/pull/1368) [`821265a`](https://github.com/kubb-labs/plugins/commit/821265a374d1431288b745f863c28d2dc5d9ac63) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - An operation whose `requestBody` is not `required: true` now types `body` as optional in its options, as OpenAPI defines. A call such as petstore's `updateUser({ path: { username } })` typechecks without a body. When the operation has no required parameter either, the generated client takes no argument at all, such as `createUser()`. A body marked `required: true` stays required.

- [#1367](https://github.com/kubb-labs/plugins/pull/1367) [`6fadb07`](https://github.com/kubb-labs/plugins/commit/6fadb07c0e99de2732115486c2139060bd82d5e5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A binary field's schema is now `z.instanceof(Blob)` instead of `z.instanceof(File)`, matching its `Blob` type from `@kubb/plugin-ts`. A plain `Blob` body, such as an `application/octet-stream` upload, no longer fails `validator: 'zod'`. A `File` still passes, since a `File` is a `Blob`.
  
  The inferred type of such a schema changes from `File` to `Blob`. If your code reads `.name` or another `File` property on a parsed value, check `value instanceof File` first.

## 5.8.2

### Patch Changes

- [#1338](https://github.com/kubb-labs/plugins/pull/1338) [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read an OpenAPI 3.2 `in: querystring` parameter as the operation's whole query string. A form-encoded object spreads into `query`, so its keys are typed and serialized like query parameters. A JSON one stays one value, sent as the whole query string without its name.

## 5.8.1

### Patch Changes

- [#1324](https://github.com/kubb-labs/plugins/pull/1324) [`136b780`](https://github.com/kubb-labs/plugins/commit/136b7807c91e22f312edd7b755e0612ffb72e55b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Print an enum that has a `format` like other enums. String values print as one `z.enum([...])` instead of a union of single-value enums, and numeric values keep accepting numeric strings under `coercion` through `z.coerce.number().pipe(...)`. A union whose discriminator is such a coerced enum prints as `z.union`, because `z.discriminatedUnion` cannot read coerced values.

## 5.8.0

### Minor Changes

- [#1314](https://github.com/kubb-labs/plugins/pull/1314) [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins no longer need the `kubb` package. They import `@kubb/kit` and `@kubb/renderer-jsx` directly and list them as dependencies instead of a peer on `kubb`. A project that runs Kubb from code with `createKubb` from `@kubb/core` no longer installs the CLI, MCP server, Studio, and bundler integrations that `kubb` brings. This works with npm, pnpm, Yarn (including Plug'n'Play), and Bun without extra installs. If you use the `kubb` CLI, nothing changes.
  
  `@kubb/plugin-ts` no longer installs `@kubb/parser-ts`. It is now an optional peer dependency, needed only when a `printer.nodes` handler returns a TypeScript compiler node, which is deprecated. If that happens and `@kubb/parser-ts` is missing, the build fails with `KUBB_MISSING_DEPENDENCY` and tells you to run `npm i -D @kubb/parser-ts`. Return a string from the handler instead to avoid the dependency.
  
  `@kubb/plugin-redoc` lists `@kubb/adapter-oas` as a peer dependency instead of a dependency, so it uses your project's copy.
  
  A project that pins an older Kubb version keeps one `@kubb/core` with npm and Bun. With pnpm or Yarn, pin `@kubb/kit` and `@kubb/renderer-jsx` to your Kubb version in `overrides` or `resolutions` to get the same.

### Patch Changes

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.15.2`: `@kubb/kit` and `@kubb/renderer-jsx` for every plugin, `@kubb/parser-ts` as the optional peer of `@kubb/plugin-ts`, and `@kubb/adapter-oas` as the peer of `@kubb/plugin-redoc`.

- [#1304](https://github.com/kubb-labs/plugins/pull/1304) [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Compute build-constant work once per build through `memo` instead of once per schema or operation node: the Zod printers, the operation type source a client or hook takes its types from, the `TData` and `TError` expressions of each hook, and the circular and enum name sets. Each key prefix is registered in `Kubb.MemoRegistry`.

- [#1310](https://github.com/kubb-labs/plugins/pull/1310) [`b4c30d3`](https://github.com/kubb-labs/plugins/commit/b4c30d3ae240548e0d5ab69f5f3a06fba8ebf49d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Build the enum and circular schema name sets from the parsed schemas with `ctx.memo`, instead of reading `ctx.meta.enumNames` and `ctx.meta.circularNames`. This keeps the plugins working once `@kubb/core` drops both fields from `InputMeta`. The `kubb` peer range is now `^5.15.1`.

- [#1307](https://github.com/kubb-labs/plugins/pull/1307) [`5d013e3`](https://github.com/kubb-labs/plugins/commit/5d013e3d8a747780f81b7eb67be603695ac9c0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A schema whose only `Date` field sits in a tuple's rest items now gets its `InputSchema` variant, so request bodies encode that field instead of decoding it.

## 5.7.4

### Patch Changes

- [#1299](https://github.com/kubb-labs/plugins/pull/1299) [`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `camelCase` and `pascalCase` from `kubb/kit` instead of a copy bundled into each plugin, and compute each resolved name once per build through `this.memo`, with the key prefixes registered in `Kubb.MemoRegistry`. A grouped SDK class whose tag starts with a digit now gets a valid class name. Needs kubb 5.15 or later.

## 5.7.3

### Patch Changes

- [#1288](https://github.com/kubb-labs/plugins/pull/1288) [`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Avoid duplicate exports when operations, components, or inline TypeScript enums produce the same name. Requires Kubb 5.14.6.

- [#1287](https://github.com/kubb-labs/plugins/pull/1287) [`758aec3`](https://github.com/kubb-labs/plugins/commit/758aec3d5b4044de9e1d2981c3c02ea1955cd143) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Preserve required properties when later `allOf` members narrow them without repeating `required`, in both Zod and Zod Mini schemas.

- [#1276](https://github.com/kubb-labs/plugins/pull/1276) [`11389cd`](https://github.com/kubb-labs/plugins/commit/11389cd80f2dae489ba7dfc6df2b4843f6e6ee69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Accept sibling properties in `oneOf` objects and preserve parent `required` keys with Kubb 5.14.3, including with Zod Mini.

- [#1254](https://github.com/kubb-labs/plugins/pull/1254) [`df86551`](https://github.com/kubb-labs/plugins/commit/df86551b33bac4aa83430cb4ff72c6f47bd090c2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A `pattern` that uses `\p{...}`, `\P{...}` or `\u{...}`, or holds a character outside the BMP, is now emitted with the `u` flag.

- [#1273](https://github.com/kubb-labs/plugins/pull/1273) [`44bee8e`](https://github.com/kubb-labs/plugins/commit/44bee8e50f4f46935957e9b53614a789e402c8d0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Preserve array and object `const` values as literal types, Zod schemas, and mock values, including nested arrays and objects.

- [#1278](https://github.com/kubb-labs/plugins/pull/1278) [`aa8b947`](https://github.com/kubb-labs/plugins/commit/aa8b947f15c459ff4d3068c5853e999b05fda7c9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix strict TypeScript errors in nullable recursive object schemas by annotating recursive reference and array getters.

- [#1270](https://github.com/kubb-labs/plugins/pull/1270) [`754fac6`](https://github.com/kubb-labs/plugins/commit/754fac619734a3edcaea3fbd7b7fd07c1b34243a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Enforce `minProperties` and `maxProperties` on input objects in Zod and Zod Mini schemas.

## 5.7.2

### Patch Changes

- [#1218](https://github.com/kubb-labs/plugins/pull/1218) [`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.13.1 or later.

- [#1217](https://github.com/kubb-labs/plugins/pull/1217) [`16a4fb8`](https://github.com/kubb-labs/plugins/commit/16a4fb8712c41a5b86324509a3da81171876f43e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use shared AST helpers to follow schema refs and read property-name schemas.

## 5.7.1

### Patch Changes

- [#1210](https://github.com/kubb-labs/plugins/pull/1210) [`0ecc416`](https://github.com/kubb-labs/plugins/commit/0ecc4169c2a5a5d36489c52e7c3d0daec12d6222) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type clients, query hooks, and MCP handlers from `pluginZod({ inferred: 'codec' })` when it is set, so a custom codec param takes its domain value.
  
  - Types a codec param such as a `URL` with the value the encode schema accepts, instead of the wire `string`, also next to `pluginTs()`.
  - Types the decoded response, such as a `URL` or `bigint`, in `data`.
  - Makes `pluginTs()` optional for React Query, SWR, Vue Query, and MCP when `pluginZod({ inferred })` supplies the types.
  - Renames `inferred: 'direction'` to `inferred: 'codec'`. `'direction'` still works as a deprecated alias.

## 5.7.0

### Minor Changes

- [#1208](https://github.com/kubb-labs/plugins/pull/1208) [`01c618d`](https://github.com/kubb-labs/plugins/commit/01c618d6f5b0a090abfb834952ec3d7833481bd6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `inferred: 'direction'`, which types request schemas with `z.input` and response schemas with `z.output`, so both use the domain value of a codec.
  
  - Keeps `z.infer` for every alias with `inferred: true`.
  - Emits the grouped `<operation>PathSchema`, `QuerySchema`, and `HeadersSchema` for every operation with params, not only with `inferred`.

## 5.6.0

### Minor Changes

- [#1201](https://github.com/kubb-labs/plugins/pull/1201) [`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.22 or newer, to match `kubb` and `@kubb/core`.

## 5.5.0

### Minor Changes

- [#1189](https://github.com/kubb-labs/plugins/pull/1189) [`1d40fdf`](https://github.com/kubb-labs/plugins/commit/1d40fdf183ada98abf02da0ad611a1c82e50fe69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the `oneOfType` option. Set it to `'xor'` to print a `oneOf` as `z.xor([...])`, which passes only when exactly one member matches. Members keep their own `additionalProperties`. The default `'union'` keeps the current output: `z.union([...])` with strict object members. A `oneOf` that prints as `z.discriminatedUnion(...)` is unchanged. `'xor'` needs Zod v4.2.0 or higher.

### Patch Changes

- [#1189](https://github.com/kubb-labs/plugins/pull/1189) [`1d40fdf`](https://github.com/kubb-labs/plugins/commit/1d40fdf183ada98abf02da0ad611a1c82e50fe69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the setup checks that threw `KUBB_INVALID_PLUGIN_OPTIONS` when an option such as `returnType`, `syntaxType`, or `parser` held a value outside its allowed list. The option types already reject those values. Checks that depend on another option, such as `sdk.mode: 'tag'` with single-file output, still throw.

- [#1195](https://github.com/kubb-labs/plugins/pull/1195) [`eb89e09`](https://github.com/kubb-labs/plugins/commit/eb89e0939f50d5cebc65a9b988a7f28baacf6324) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - With `mini: true`, emit `z.omit(schema, mask)` for `readOnly` / `writeOnly` keys instead of `.omit()`, and reach a nullable or optional `$ref` through `._zod.def.innerType` instead of `.unwrap()`. Zod Mini schemas have neither method, so the generated code failed to typecheck and threw at load.

## 5.4.14

### Patch Changes

- [#1178](https://github.com/kubb-labs/plugins/pull/1178) [`125999c`](https://github.com/kubb-labs/plugins/commit/125999c0dcd310d62e6cd05a361bff7a98f7358a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Print `z.hostname()` for `format: hostname`. It takes effect once `@kubb/adapter-oas` maps `hostname` to a `string` node (kubb-labs/kubb#4410), which keeps the format. Until then `hostname` prints `z.url()` as before.

## 5.4.13

### Patch Changes

- [#1165](https://github.com/kubb-labs/plugins/pull/1165) [`5d76f27`](https://github.com/kubb-labs/plugins/commit/5d76f2736eabb43ab72b5b7cc6880d54f09e5712) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Studio can now edit more plugin options, because each `kubb-extension.json` lists them:
  
  - Every plugin: `output.banner` and `output.footer` as text.
  - `@kubb/plugin-axios` and `@kubb/plugin-fetch`: `returnType` and `throwOnErrorDefault`.
  - `@kubb/plugin-client`: `throwOnErrorDefault`.
  - `@kubb/plugin-faker`: `typeMode`.
  - `@kubb/plugin-zod`: `compile` and `typeGuards` as on or off.
  - `@kubb/plugin-react-query`: `customOptions.importPath` and `customOptions.name`.

- [#1171](https://github.com/kubb-labs/plugins/pull/1171) [`60cc33e`](https://github.com/kubb-labs/plugins/commit/60cc33e99e72bcf5408738d207434d25ebb6dbdb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache the results of `camelCase` and `pascalCase`. A build resolves the same names many times, about 35,000 calls from `@kubb/plugin-ts` and `@kubb/plugin-zod` alone for a spec with 1,000 schemas, and each call ran four regular expressions. The cache holds up to 10,000 entries and then starts over.

## 5.4.12

### Patch Changes

- [#1139](https://github.com/kubb-labs/plugins/pull/1139) [`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.12 or higher.

## 5.4.11

### Patch Changes

- [#1135](https://github.com/kubb-labs/plugins/pull/1135) [`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship separate CommonJS type declarations, so `require` consumers get correct types under `moduleResolution: node16` and `nodenext`.
  
  - Points the `require` condition at new `.d.cts` files. It used to reuse the ESM `.d.ts`, which TypeScript then read as ESM.
  - Removes the untyped `rolldown-runtime` import from the published declarations, which failed under `skipLibCheck: false`.

## 5.4.10

### Patch Changes

- [#1131](https://github.com/kubb-labs/plugins/pull/1131) [`5c9ae77`](https://github.com/kubb-labs/plugins/commit/5c9ae772af531103fd2584cdac0475dbf9c7dea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Config mistakes now fail with a diagnostic code and a fix instead of a plugin crash. A client plugin without `pluginTs()` or `pluginZod({ inferred: true })` now fails instead of generating nothing.

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`be793ae`](https://github.com/kubb-labs/plugins/commit/be793ae1f9c73c3a3a6723733564c8f0cb2c0cf2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Internal cleanup. Generated output is unchanged.

- [#1133](https://github.com/kubb-labs/plugins/pull/1133) [`e69f6db`](https://github.com/kubb-labs/plugins/commit/e69f6db78c460f5cf1abe25acd560c3e00901485) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type the printer's `dateType` option with `ast.ParserOptions` from `kubb/kit`. The published types no longer import `@kubb/adapter-oas`, which this package doesn't depend on, so they resolve under pnpm and other strict installers.

## 5.4.9

### Patch Changes

- [#1098](https://github.com/kubb-labs/plugins/pull/1098) [`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type each plugin with `PluginType` from `kubb/kit`, the new name of `PluginFactoryOptions`.

## 5.4.8

### Patch Changes

- [#1086](https://github.com/kubb-labs/plugins/pull/1086) [`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give each extension page on kubb.dev the same sections (Setup, Options worth knowing, and Example), and fix claims that did not match the code.
  
  - List the peer versions the generated code needs, such as `@tanstack/react-query` 5.82, `swr` 2.2, `@faker-js/faker` v10, and `cypress` v15 or v16.
  - Say that `validator: 'zod'` validates response bodies only, and that `{ request: 'zod', response: 'zod' }` also validates request bodies.
  - Say which React Query and Vue Query options need `hooks: true`.
  - Say that the MCP server starts through `startServer()` and that the generated `.mcp.json` runs `npx tsx`.

## 5.4.7

### Patch Changes

- [#1077](https://github.com/kubb-labs/plugins/pull/1077) [`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define each plugin with `defineExtension` instead of the deprecated `definePlugin`. The plugins now require Kubb 5.8.3 or later.

- [#1081](https://github.com/kubb-labs/plugins/pull/1081) [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship the overview, options page, and how-to guides in a `docs/` folder instead of `OVERVIEW.md`.

## 5.4.6

### Patch Changes

- [#1071](https://github.com/kubb-labs/plugins/pull/1071) [`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship `kubb-extension.json` and `OVERVIEW.md`. The plugin reads its `meta` from the manifest, and Kubb Studio renders its options from it.

- [#1074](https://github.com/kubb-labs/plugins/pull/1074) [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Kubb to 5.8.1.

## 5.4.5

### Patch Changes

- [#1068](https://github.com/kubb-labs/plugins/pull/1068) [`7ffc2da`](https://github.com/kubb-labs/plugins/commit/7ffc2dae18a350de6cae382e53a26fbba4b2cd32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define every plugin with the object form of `definePlugin`. Each plugin now carries `meta` with its name and package version, and `setup` returns its resolved options.
  
  Required plugins move from `ctx.requirePlugin` to a `dependencies` record. A config without a required plugin now fails before any plugin runs, with `KUBB_MISSING_DEPENDENCY` instead of `KUBB_PLUGIN_NOT_FOUND`. The rules for which plugin needs which stay the same:
  
  - cypress, faker, mcp, msw, react-query, swr, and vue-query need `@kubb/plugin-ts`.
  - mcp needs `@kubb/plugin-zod`, and msw needs `@kubb/plugin-faker` when `parser: 'faker'` is set.
  - client needs `@kubb/plugin-zod` when `validator` is set. axios, fetch, and client only order themselves after plugin-ts and plugin-zod.
  
  Every plugin now requires Kubb 5.8.0 or newer. The object form of `definePlugin` ships in 5.7.0, and 5.8.0 makes the plugin context work in CommonJS configs. `meta.compatibility.kubb` is `>=5.8.0`, and the `kubb` and `@kubb/*` peer ranges move to `^5.8.0`.

- [#1067](https://github.com/kubb-labs/plugins/pull/1067) [`80b22f5`](https://github.com/kubb-labs/plugins/commit/80b22f5aac29f8ec295930219b7e4ca82966d890) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Set up each plugin with the `kubb/kit` composables, such as `addGenerator()`, `setResolver()`, and `injectFile()`, instead of the `kubb` argument. The generated code is unchanged. These plugins now need Kubb 5.8.0 or later, which shares the plugin context between ESM and CommonJS configs.

## 5.4.4

### Patch Changes

- [#1063](https://github.com/kubb-labs/plugins/pull/1063) [`3276489`](https://github.com/kubb-labs/plugins/commit/3276489fa7fe2023707221671ed822bd4403a1c9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fail with a clear error on a missing required plugin or an invalid option value, instead of silently generating different output.
  
  - Require `@kubb/plugin-zod` in `@kubb/plugin-mcp`, and `@kubb/plugin-faker` in `@kubb/plugin-msw` when `parser: 'faker'` is set.
  - Require `@kubb/plugin-ts` in cypress, faker, mcp, msw, react-query, swr, and vue-query. A config without it now fails at setup instead of generating nothing.
  - Reject unknown `enum.type`, `syntaxType`, `arrayType`, and `optionalType` values in `@kubb/plugin-ts`, and an unknown `client` in react-query, vue-query, swr, and mcp.
  - Apply `coercion` in `@kubb/plugin-zod` when `mini: true` is set.
  - Keep an object factory's signature and body together in `@kubb/plugin-faker` output.
  - Correct the `baseURL` docs in msw, cypress, fetch, and axios, which claimed a fallback to the adapter's server URL that no plugin implements.

- [#1065](https://github.com/kubb-labs/plugins/pull/1065) [`e0244ed`](https://github.com/kubb-labs/plugins/commit/e0244ed55ef48bb15e1fc6d356d9629355a7ac01) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep object defaults from the spec instead of dropping their contents.
  
  - `@kubb/plugin-zod` emits the full object in `.default(...)` and in `.meta({ examples })`, where it emitted `{}` before.
  - `@kubb/plugin-ts` writes object and array defaults as JSON in the `@default` tag, where it wrote `[object Object]` or nothing.
  
  ```typescript
  // Before
  output: outputSchema.optional().default({})
  
  // After
  output: outputSchema.optional().default({"path":"types"})
  ```

## 5.4.3

### Patch Changes

- [#1028](https://github.com/kubb-labs/plugins/pull/1028) [`c163489`](https://github.com/kubb-labs/plugins/commit/c1634894a264547489d41a57fd9b7078101536e6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update the supported Kubb version to 5.5.2.

## 5.4.2

### Patch Changes

- [#1011](https://github.com/kubb-labs/plugins/pull/1011) [`0621506`](https://github.com/kubb-labs/plugins/commit/0621506e03d13ff0b8112f5a089d2180a63f5ea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.4.2 or later in plugin peer dependencies.

## 5.4.1

### Patch Changes

- [#995](https://github.com/kubb-labs/plugins/pull/995) [`928ea0a`](https://github.com/kubb-labs/plugins/commit/928ea0a1efa3317f1e3d424c1f88d0142c70bcb3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the imports that `printer.nodes` handlers declare with `this.import(...)` to the generated file.

## 5.4.0

### Minor Changes

- [#925](https://github.com/kubb-labs/plugins/pull/925) [`adaf6c6`](https://github.com/kubb-labs/plugins/commit/adaf6c6674ba309224e01c4c9917ab847b9cc429) Thanks [@xeoneux](https://github.com/xeoneux)! - Support `z.record(keySchema, valueSchema)`, `z.partialRecord(...)`, and `z.looseObject(...)` for OpenAPI objects and dictionaries.
  
  - Objects with no declared properties and `additionalProperties: <schema>` now generate `z.record(z.string(), schema)` instead of `z.object({}).catchall(schema)`.
  - Support OpenAPI 3.1 `propertyNames` as the key schema argument in `z.record(keySchema, valueSchema)` (for both standard Zod and Zod Mini).
  - Closed key schemas (such as enums and literals) used with `propertyNames` generate `z.partialRecord(keySchema, valueSchema)` so that absent keys do not fail Zod v4 exhaustiveness checks, accurately modeling OpenAPI `propertyNames` semantics and inferring `Partial<Record<Keys, Value>>`.
  - Objects with `additionalProperties: true` now generate native `z.looseObject(...)` instead of catchall.
  - Objects with declared properties and typed `additionalProperties` continue using `.catchall(schema)`.

### Patch Changes

- [#997](https://github.com/kubb-labs/plugins/pull/997) [`20cc521`](https://github.com/kubb-labs/plugins/commit/20cc521cc019e9fc501103b0d240856197d9bf18) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Print `z.strictObject({})` for an object with `additionalProperties: false` and `propertyNames` but no properties. It used to print a permissive `z.record(keys, z.unknown())`.

## 5.3.0

### Minor Changes

- [#918](https://github.com/kubb-labs/plugins/pull/918) [`79a56d3`](https://github.com/kubb-labs/plugins/commit/79a56d38a1be217f8dd83ed5fccd41140edb0b1b) Thanks [@xeoneux](https://github.com/xeoneux)! - Add `compile` option to compile generated schemas with `z.compile(...)` for faster runtime validation.
  
  When `compile: true` or `compile: { strict: true }` is enabled, schemas are wrapped in `z.compile(...)`, leveraging Zod v4.5's hyperoptimized fast-path validation logic. Passing `{ strict: true }` enforces that schemas compile into flat JavaScript without silently falling back to the standard interpreter. Schemas with circular references or bare `$ref` aliases are automatically guarded and left uncompiled. Compatible with Zod v4.5.0 or above.

### Patch Changes

- [#804](https://github.com/kubb-labs/plugins/pull/804) [`26660b6`](https://github.com/kubb-labs/plugins/commit/26660b68c3f19744a72b5c0bb3010357f6a7d6eb) Thanks [@xeoneux](https://github.com/xeoneux)! - Resolve `$ref` schemas when computing `default` literals and keep array defaults as array literals.
  
  `defaultLiteral` now resolves `$ref` schema targets so that array, bigint, and enum default formatting guards apply to referenced schemas. In addition, `formatDefault` preserves array literals instead of collapsing them to `{}`.

## 5.2.2

### Patch Changes

- [#950](https://github.com/kubb-labs/plugins/pull/950) [`38f0616`](https://github.com/kubb-labs/plugins/commit/38f0616127d6bcd7d5af33fac2a4f97069c8cb66) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `format: time` fields with `dateType.time: 'date'` now decode a wire `HH:mm:ss` string into a `Date` on `1970-01-01` UTC and encode it back to `HH:mm:ss` on requests, instead of printing `z.date()` both ways and rejecting every real time value. A component whose only `Date` field is a `time` now gets its `InputSchema` variant, and `coercion.dates` no longer turns `time` into `z.coerce.date()`, which cannot parse a bare time.

## 5.2.1

### Patch Changes

- [#931](https://github.com/kubb-labs/plugins/pull/931) [`e0ffc2e`](https://github.com/kubb-labs/plugins/commit/e0ffc2e090a6702e14db9a73fbdda0c129e91310) Thanks [@mohammad-naji7](https://github.com/mohammad-naji7)! - Emit `z.strictObject({ ... })` instead of `z.object({ ... }).strict()` for `additionalProperties: false`. A schema that references itself defers the self-reference as a property getter, and `.strict()` reads `.shape` eagerly, so it ran that getter while the schema's own `const` was still in the temporal dead zone — the generated module threw `ReferenceError: Cannot access 'X' before initialization` on import, taking the barrel file with it. Same validation, no eager read, and it matches what the Zod Mini printer already emits.

## 5.2.0

### Minor Changes

- [#923](https://github.com/kubb-labs/plugins/pull/923) [`8c7d2d1`](https://github.com/kubb-labs/plugins/commit/8c7d2d1a7f12c156109fea43ac17d3fb16562728) Thanks [@xeoneux](https://github.com/xeoneux)! - Add `typeGuards` option to generate TypeScript type guards (`is*`) and assertion functions (`assert*`) using Zod v4's native `validate` API (requires Zod v4.6.0 or above).

- [#920](https://github.com/kubb-labs/plugins/pull/920) [`693c640`](https://github.com/kubb-labs/plugins/commit/693c640f7e744f0c6e77aed5192e24616ea708d7) Thanks [@xeoneux](https://github.com/xeoneux)! - Support Zod 4 fixed-width integers (`z.int32()`, `z.uint32()`) and top-level format helpers (`z.base64()`, `z.base64url()`, `z.jwt()`, `z.ulid()`, `z.iban()`, `z.iso.duration()`).

## 5.1.6

### Patch Changes

- [#891](https://github.com/kubb-labs/plugins/pull/891) [`8be0c24`](https://github.com/kubb-labs/plugins/commit/8be0c24172b2ec28a20c8df80460eafb1bde8ad8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare the generated code's runtime libraries as optional peer dependencies so package managers can report incompatible versions without installing unused libraries.

## 5.1.5

### Patch Changes

- [#869](https://github.com/kubb-labs/plugins/pull/869) [`7e936bc`](https://github.com/kubb-labs/plugins/commit/7e936bce055fa8f35de5d53e4354e7fd574b651d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `kubb.dev/sponsors` entry to each package's `funding` field, alongside the existing GitHub
  Sponsors and Open Collective links.

## 5.1.4

### Patch Changes

- [#852](https://github.com/kubb-labs/plugins/pull/852) [`3dcf220`](https://github.com/kubb-labs/plugins/commit/3dcf22017b5b0b83422ac0b2af90c817b64bd43b) Thanks [@ghettoDdOS](https://github.com/ghettoDdOS)! - Fix unique array case in printer zod/mini

## 5.1.3

### Patch Changes

- [#835](https://github.com/kubb-labs/plugins/pull/835) [`0e791e1`](https://github.com/kubb-labs/plugins/commit/0e791e1b7c27ee6f75e8ee303dbb86b968bad38d) Thanks [@julian99m](https://github.com/julian99m)! - Explicit `types` fields for each package.json `exports` entry, so that it works with tsconfig.json `moduleResulotion: 'bundler'`

## 5.1.2

### Patch Changes

- [#804](https://github.com/kubb-labs/plugins/pull/804) [`26660b6`](https://github.com/kubb-labs/plugins/commit/26660b68c3f19744a72b5c0bb3010357f6a7d6eb) Thanks [@xeoneux](https://github.com/xeoneux)! - Resolve `$ref` schemas when computing `default` literals and keep array defaults as array literals.
  
  `defaultLiteral` now resolves `$ref` schema targets so that array, bigint, and enum default formatting guards apply to referenced schemas. In addition, `formatDefault` preserves array literals instead of collapsing them to `{}`.

## 5.1.1

### Patch Changes

- [#793](https://github.com/kubb-labs/plugins/pull/793) [`bb127d6`](https://github.com/kubb-labs/plugins/commit/bb127d69e996aa9117062129ccae1910706514ad) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A `printer.nodes` handler that reads `this.options.direction` now generates an `${name}InputSchema` variant automatically, `$ref` request bodies included.
  
  Such a handler used to only change how a node printed. The generator never learned the schema carried a conversion, so no input variant was emitted and a `$ref` request body kept the decode direction. It now runs the handler for both directions and compares, so nothing extra needs registering.
  
  ```ts
  pluginZod({
    printer: {
      nodes: {
        time() {
          return this.options.direction === 'encode'
            ? 'z.instanceof(Temporal.PlainTime).transform((value) => value.toString())'
            : 'z.iso.time().transform((value) => Temporal.PlainTime.from(value))'
        },
      },
    },
  })
  ```
  
  The built-in `date` conversion (`dateType: 'date'`) is now an ordinary handler on that same map, so overriding `printer.nodes.date` replaces it like any other override.
  
  `direction` also changes values, from `'input' | 'output'` to `'encode' | 'decode'`. The old pair collided with Zod's own `z.input` and `z.output`, and read inverted against them: the schema built at `direction: 'output'` is the one whose `z.input` is the wire type. The new values name the conversion instead, matching `z.codec(a, b, { decode, encode })`. Replace `'input'` with `'encode'` and `'output'` with `'decode'` in any `printer.nodes` handler that reads it.

- [#797](https://github.com/kubb-labs/plugins/pull/797) [`4f97e63`](https://github.com/kubb-labs/plugins/commit/4f97e632b6d3bcb215b95d1c62a1ee9349d762f6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `format: int64` fields now print `z.coerce.bigint()` instead of `z.bigint()`. `JSON.parse` returns a `number` for those fields, so a plain `z.bigint()` failed at runtime for every response validated with `pluginFetch({ validator: 'zod' })`.

## 5.1.0

### Minor Changes

- [#789](https://github.com/kubb-labs/plugins/pull/789) [`86eb5b4`](https://github.com/kubb-labs/plugins/commit/86eb5b4289f8b8857850e76b00d698ef644f4015) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Source operation types from `pluginZod({ inferred: true })` when `pluginTs` is not in the pipeline. `pluginFetch` and `pluginAxios` previously generated nothing for an operation without `pluginTs`, since both generators looked up its `Options` and `Responses` types unconditionally. They now fall back to the zod plugin's inferred types, so a client built on zod codecs is typed by what the codecs decode to (a `Temporal` instance, a `Date`) instead of the raw wire type:
  
  ```ts
  export default defineConfig({
    input: './petStore.yaml',
    output: { path: './src/gen' },
    plugins: [
      pluginZod({ inferred: true, output: { path: 'schemas', mode: 'directory' } }),
      pluginFetch({ validator: 'zod', output: { path: 'fetcher.ts' } }),
    ],
  })
  ```
  
  `pluginTs` still wins whenever it is present, so existing configs generate the same types as before. To support this, `pluginZod({ inferred: true })` now also emits the per-status `<operation>ResponsesSchema` and its inferred type, alongside the `<operation>OptionsSchema` it already emitted. Both are built from the same shared schemas as the `plugin-ts` equivalents, so the two paths stay in lockstep.

## 5.0.0

### Major Changes

- Depend on `kubb` instead of `@kubb/core` and `@kubb/renderer-jsx` directly. Every plugin's `peerDependencies` now list a single `kubb` entry. This matches the `kubb-labs/kubb` `5.0.0-beta.81` release, which adds `kubb/kit` and `kubb/jsx` subpaths that re-export the plugin authoring API (`kubb/kit` includes the `ast` namespace, so there's no separate `kubb/ast` subpath).
  
  If you install a plugin directly (rather than only through `kubb`), update its peer to `kubb` and drop any standalone `@kubb/core` or `@kubb/renderer-jsx` install:
  
  ```diff
  - pnpm add @kubb/core @kubb/renderer-jsx
  + pnpm add kubb
  ```
  
  Custom generators and plugins that build on these packages' internals should follow the same
  `@kubb/core` → `kubb/kit` and `@kubb/renderer-jsx` → `kubb/jsx` mapping. The `ast` namespace
  (previously `@kubb/ast`) is reached as a named export off `kubb/kit` rather than its own subpath.
  `@kubb/parser-ts` (used by `plugin-ts`) and `@kubb/adapter-oas` (used by `plugin-redoc`, and for
  the `AdapterOas` type in `plugin-zod`) are unaffected and stay direct dependencies.

- Adopt the explicit `output.mode` option from `@kubb/core`.
  
  Kubb no longer infers a single file from an `output.path` ending in `.ts`. Set `output.mode: 'file'` to write everything into one file, `output.mode: 'group'` to write one file per group (which requires the `group` option), or leave it as the default `output.mode: 'directory'` for one file per operation or schema. A config that used a file-style `output.path` (e.g. `path: 'models.ts'`) now needs `output.mode: 'file'` to keep that layout.
  
  Each plugin's `Options` type now uses the `OutputOptions` union, so `output.mode: 'group'` statically requires the `group` option. The generators no longer gate imports on `ctx.getMode`, since `@kubb/ast` strips self-imports for the consolidated modes.

- Rewrite to v5 AST-based architecture. The plugin no longer depends on `@kubb/plugin-oas` or `@kubb/oas`.
  
  **Breaking changes:**
  - Remove `mapper`, `version`, `contentType` options
  - Remove `transformers.name` and `transformers.schema` callbacks
  - Move `integerType`, `emptySchemaType`, `unknownType` to `adapterOas(...)`
  - Remove the `wrapOutput` option. Use a `printer.nodes` override and call `this.base(node)` to wrap the built-in output instead
  - `coercion` accepts granular object `{ dates?, strings?, numbers? }` in addition to `boolean`
  
  **New options:**
  - `resolver`, `printer`, `macros`
  
  **New exports:** `resolverZod`, `printerZod`, `printerZodMini`

- Replace the `transformer` option with `macros`.
  
  Every plugin now takes `macros?: Array<ast.Macro>` instead of `transformer?: ast.Visitor`, and registers them with `ctx.setMacros` in `kubb:plugin:setup`. Macros are named and composable, so a list runs in order and a later macro sees the output of an earlier one. Move a single visitor into a macro by wrapping it: `macros: [{ name: 'my-macro', schema(node) { … } }]`.

- **Breaking:** Remove `pluginKey` in favor of `pluginName`. Each plugin can now only be used once. Duplicate plugins throw an error.

- **Breaking:** Rename `defineAdapter` to `createAdapter` and `PluginManager` to `KubbDriver`. `definePlugin`, `defineGenerator`, and `defineConfig` are unchanged.
  
  | Before | After |
  |---|---|
  | `defineAdapter` | `createAdapter` |
  | `PluginManager` | `KubbDriver` |
  | `pluginManager` (context property) | `driver` |

- **Breaking:** Minimum required Node.js version is now 22.

### Minor Changes

- Fix stack overflows on indirect circular schemas (e.g. `Dog → Pet → Dog`) reported in kubb-labs/kubb#3172.
  
  Both plugins now use shared helpers from `@kubb/ast`:
  - `findCircularSchemas(schemas)`: detects all schemas involved in a cycle (direct or indirect)
  - `containsCircularRef(node, { circularSchemas, excludeName? })`: checks whether a property transitively references a cyclic schema
  
  `plugin-faker` emits a lazy, memoizing getter for properties that reference an indirect cycle, preventing stack overflows at construction time. Direct self-references continue to emit `undefined as unknown as <Type>`.
  
  `plugin-zod` wraps cyclic `$ref`s in `z.lazy(() => …)` and emits object properties as getters when the property schema references a cyclic schema. The getter body is generated without redundant `z.lazy()` wrappers, using a closure-level flag instead of post-processing string replacement.

- Default tag group folders to the plain camelCased tag.
  
  With `group: { type: 'tag' }`, every plugin now writes to `pet/` instead of `petController/` (and the Cypress and MCP plugins drop the `Requests` suffix too). The suffixes were a leftover convention nothing in the output referenced. To keep the old layout, pass `group: { type: 'tag', name: ({ group }) => \`${group}Controller\` }`.

- Every client now takes one grouped `{ path, query, body, headers }` options object, matching `@kubb/plugin-fetch`. This replaces the old per-argument signatures, the `params`/`data` keys, and the three options that produced them.
  
  Removed `paramsType`, `pathParamsType`, and `paramsCasing` from `@kubb/plugin-client`, `@kubb/plugin-react-query`, `@kubb/plugin-vue-query`, `@kubb/plugin-swr`, and `@kubb/plugin-cypress`. Removed `paramsCasing` from `@kubb/plugin-ts`, `@kubb/plugin-zod`, `@kubb/plugin-faker`, and `@kubb/plugin-mcp`.
  
  Generated functions, class methods, SDK methods, and query hooks now take the grouped object typed from the operation's `XxxRequestConfig`. Each `path`, `query`, and `headers` group is required when the operation has a required parameter in that group, so callers get a compile-time error before sending an incomplete request.
  
  The axios and fetch runtimes rename their `RequestConfig` fields `data` to `body`, and add `query` alongside the existing `params` (`query` wins when both are set, and is mapped to axios's native `params` field internally). Update any custom client or low-level `client({ ... })` call to the new field names.
  
  Update call sites to the grouped object, for example `getPet({ path: { petId } })`, `addPet({ body })`, and `useFindPetsByStatus({ query: { status } })`.

- Negotiate and discriminate multiple response content types.
  
  A generated call now takes a `contentType: { request, response }` object. The `request` key picks the body format and the `response` key sets the `Accept` header. Both default to what the spec declares and stay overridable, and a bare `contentType: 'application/json'` string still selects the request type, so existing calls keep working.
  
  When a status documents more than one content type, the result reports the type the server returned on `result.contentType`, next to `status` and `data`, so a caller can narrow `data` by it.
  
  ```ts
  const result = await getPetById({ path: { petId: '1' }, contentType: { response: 'application/xml' } })
  
  if (result.status === 200) {
    const { data, contentType } = result
    switch (contentType) {
      case 'application/json':
        console.log('JSON pet:', data.name)
        break
      case 'application/xml':
        console.log('XML pet:', data.id)
        break
    }
  }
  ```
  
  - `plugin-ts` discriminates a status that documents several content types by content type in the `<Name>Responses` record, so `result.contentType` narrows `result.data`. The standalone `<Name>StatusNNN` alias stays the plain body union, and the individual per-content-type variant types (`GetPetByIdStatus200Json`, `GetPetByIdStatus200Xml`) are kept.
  - `plugin-fetch` and `plugin-axios` add a `codecs` map to `RequestConfig` and `ClientConfig`, keyed by content type and matched with the charset stripped, where each entry's `serialize` / `deserialize` handles a format the runtime does not decode itself, such as `application/xml`. The negotiated content type rides on `result.contentType` and on `ResponseError`.
  - `plugin-react-query`, `plugin-vue-query`, and `plugin-swr` thread the `contentType` option through as the `{ request?, response? }` object.
  - `plugin-zod` and `plugin-faker` emit one schema or mock per response content type plus a union alias, with variant names that line up across the plugins through the shared naming helpers.
  - `plugin-msw` prefers the `application/json` content type for the mocked response when a status declares several.
  
  Single-content-type operations generate the same output as before. The breaking change is that the result now carries `contentType`, and the per-status responses record shape changes for a status with several content types.

- Emit `z.discriminatedUnion` for `oneOf`/`anyOf` schemas with a `discriminator` (kubb-labs/plugins#335).
  
  Variants defined through `allOf` used to render as intersections (`base.and(…)`), which `z.discriminatedUnion` rejects, so the output fell back to a plain `z.union`. Object `allOf` variants now render with `.extend({ … })` (zod) or `z.extend(base, { … })` (zod/mini), so each stays a Zod object and the union discriminates on the property. Variants that can't flatten to an object, like a cyclic `z.lazy(…)` ref, keep the `z.union` fallback.

- Fix `<operation>ResponseSchema` validating the response body against a union of every status code. The schema now covers success (2xx) bodies only, matching the `request<…>` generic that already separates success from error. Multiple 2xx responses produce a union of just those success schemas, and an operation with no documented 2xx schema falls back to `z.unknown()`. Error (4xx/5xx/default) bodies are no longer folded into the success schema. They stay typed by plugin-ts and are surfaced unparsed.
  
  This is the response-validation half of the client plugins' `validator: 'zod'` contract (plugin-fetch, plugin-axios). Fixes [#369](https://github.com/kubb-labs/plugins/issues/369).

- Keep the OpenAPI document's exact parameter names for path, query, and header parameters, instead of forcing them to camelCase (kubb-labs/plugins#631).
  
  ```ts
  export type UpdatePetQuery = {
    include_deleted?: boolean
  }
  
  updatePet({ path: { pet_id: '1' }, query: { include_deleted: true } })
  ```
  
  There's no remapping step anymore, so a query or header name can't collide with a differently cased sibling, like `start_date` next to `startDate`.
  
  A path parameter still falls back to camelCase when its spec name isn't a valid identifier on its own (a hyphenated segment, say), since a few generators bind it directly as a variable. Query and header names are never touched.

### Patch Changes

- [#323](https://github.com/kubb-labs/plugins/pull/323) [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Consume the shared codegen helpers (`stringify`, `trimQuotes`, `jsStringEscape`, `toRegExpString`,
  `stringifyObject`, `getNestedAccessor`, `buildJSDoc`) from `@kubb/ast/utils` instead of keeping
  local copies. Generated output is unchanged.

- [#414](https://github.com/kubb-labs/plugins/pull/414) [`451f3b7`](https://github.com/kubb-labs/plugins/commit/451f3b7a24eb95fb4881bee8de59839e81686386) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Consume shared schema-traversal helpers (`mapSchemaProperties`, `mapSchemaMembers`,
  `mapSchemaItems`) in the zod, zod-mini, faker, and TypeScript printers,
  replacing the per-printer property, member, and item walks. Generated output is unchanged.

- [#241](https://github.com/kubb-labs/plugins/pull/241) [`7bf4c87`](https://github.com/kubb-labs/plugins/commit/7bf4c87304143708f7c7619b4af5013f40fb81cf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the per-plugin `group` naming block (duplicated verbatim across nine plugins) with a shared `createGroupConfig` helper. A user-provided `group.name` is still honored across every plugin. The default folder name is covered by the separate group-folder changeset.

## 4.36.1

### Patch Changes

- Updated dependencies [[`a4ac8d2`](https://github.com/kubb-labs/kubb/commit/a4ac8d28d4b17f5275c3fbe3dedfff0ac3bc3357)]:
  - @kubb/core@4.36.1
  - @kubb/oas@4.36.1
  - @kubb/plugin-oas@4.36.1
  - @kubb/plugin-ts@4.36.1

## 4.36.0

### Patch Changes

- Updated dependencies [[`4e06911`](https://github.com/kubb-labs/kubb/commit/4e0691160314ff3b9054fbba3efcaeb4c9b10008)]:
  - @kubb/core@4.36.0
  - @kubb/oas@4.36.0
  - @kubb/plugin-oas@4.36.0
  - @kubb/plugin-ts@4.36.0

## 4.35.1

### Patch Changes

- Updated dependencies [[`e24fe13`](https://github.com/kubb-labs/kubb/commit/e24fe135aba61f56d3ff218735cb616a627027b9)]:
  - @kubb/plugin-ts@4.35.1
  - @kubb/core@4.35.1
  - @kubb/oas@4.35.1
  - @kubb/plugin-oas@4.35.1

## 4.35.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.35.0
  - @kubb/oas@4.35.0
  - @kubb/plugin-oas@4.35.0
  - @kubb/plugin-ts@4.35.0

## 4.34.0

### Patch Changes

- Updated dependencies []:
  - @kubb/oas@4.34.0
  - @kubb/plugin-oas@4.34.0
  - @kubb/plugin-ts@4.34.0
  - @kubb/core@4.34.0

## 4.33.5

### Patch Changes

- Updated dependencies [[`45b7dc7`](https://github.com/kubb-labs/kubb/commit/45b7dc7939621a29a342af36db34c5f9bee3e155)]:
  - @kubb/oas@4.33.5
  - @kubb/plugin-oas@4.33.5
  - @kubb/plugin-ts@4.33.5
  - @kubb/core@4.33.5

## 4.33.4

### Patch Changes

- Updated dependencies [[`711e6a3`](https://github.com/kubb-labs/kubb/commit/711e6a3fe4373dba49c2dbdbfaa38e0c1bce0d8c)]:
  - @kubb/core@4.33.4
  - @kubb/oas@4.33.4
  - @kubb/plugin-oas@4.33.4
  - @kubb/plugin-ts@4.33.4

## 4.33.3

### Patch Changes

- Updated dependencies [[`b221f9a`](https://github.com/kubb-labs/kubb/commit/b221f9aac6b94a725b86349cf8e8009c337ed23b)]:
  - @kubb/oas@4.33.3
  - @kubb/plugin-oas@4.33.3
  - @kubb/plugin-ts@4.33.3
  - @kubb/core@4.33.3

## 4.33.2

### Patch Changes

- [#2700](https://github.com/kubb-labs/kubb/pull/2700) [`29f6d1b`](https://github.com/kubb-labs/kubb/commit/29f6d1b31e0bc922eb5b0ba8e5149241a3a37305) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix `$ref` schemas with sibling `default` values not generating `.default()` in Zod output.

  When an OpenAPI query parameter uses a `$ref` with a sibling `default` value (e.g. `{"$ref": "#/components/schemas/ProjectType", "default": "project"}`), the generated Zod schema now correctly includes the `.default()` modifier.

- Updated dependencies [[`29f6d1b`](https://github.com/kubb-labs/kubb/commit/29f6d1b31e0bc922eb5b0ba8e5149241a3a37305)]:
  - @kubb/plugin-oas@4.33.2
  - @kubb/plugin-ts@4.33.2
  - @kubb/core@4.33.2
  - @kubb/oas@4.33.2

## 4.33.1

### Patch Changes

- Updated dependencies [[`856fa78`](https://github.com/kubb-labs/kubb/commit/856fa78e5cc281ef3cd1b66a38e2deeca69f1b6e)]:
  - @kubb/core@4.33.1
  - @kubb/oas@4.33.1
  - @kubb/plugin-oas@4.33.1
  - @kubb/plugin-ts@4.33.1

## 4.33.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.33.0
  - @kubb/oas@4.33.0
  - @kubb/plugin-oas@4.33.0
  - @kubb/plugin-ts@4.33.0

## 4.32.4

### Patch Changes

- [#2672](https://github.com/kubb-labs/kubb/pull/2672) [`1f51e6e`](https://github.com/kubb-labs/kubb/commit/1f51e6e4cd8982653c4992929eae009cee1ec2db) Thanks [@rajp33](https://github.com/rajp33)! - Prevent `typed: true` Zod generation from emitting duplicate `ToZod` imports in generated files.

- Updated dependencies []:
  - @kubb/core@4.32.4
  - @kubb/oas@4.32.4
  - @kubb/plugin-oas@4.32.4
  - @kubb/plugin-ts@4.32.4

## 4.32.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.32.3
  - @kubb/oas@4.32.3
  - @kubb/plugin-oas@4.32.3
  - @kubb/plugin-ts@4.32.3

## 4.32.2

### Patch Changes

- Updated dependencies [[`7346e64`](https://github.com/kubb-labs/kubb/commit/7346e645de64892abe4fcd06310639333dbd1f9f)]:
  - @kubb/core@4.32.2
  - @kubb/oas@4.32.2
  - @kubb/plugin-oas@4.32.2
  - @kubb/plugin-ts@4.32.2

## 4.32.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.32.1
  - @kubb/oas@4.32.1
  - @kubb/plugin-oas@4.32.1
  - @kubb/plugin-ts@4.32.1

## 4.32.0

### Patch Changes

- Updated dependencies [[`95c4649`](https://github.com/kubb-labs/kubb/commit/95c4649eb01a0348424c779046d8312a6af09d51)]:
  - @kubb/plugin-oas@4.32.0
  - @kubb/plugin-ts@4.32.0
  - @kubb/core@4.32.0
  - @kubb/oas@4.32.0

## 4.31.6

### Patch Changes

- [`edfa8fe`](https://github.com/kubb-labs/kubb/commit/edfa8fe016c0ea5bbc4535c68e4cfaeb3a29217b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - ToZod import is not a type import

- Updated dependencies [[`4e151b7`](https://github.com/kubb-labs/kubb/commit/4e151b7182393d870d51fe5377610e05928ccf14)]:
  - @kubb/plugin-ts@4.31.6
  - @kubb/core@4.31.6
  - @kubb/oas@4.31.6
  - @kubb/plugin-oas@4.31.6

## 4.31.5

### Patch Changes

- Updated dependencies [[`b81718f`](https://github.com/kubb-labs/kubb/commit/b81718fa2410275227fe07345ffa41a4811e0459)]:
  - @kubb/plugin-oas@4.31.5
  - @kubb/plugin-ts@4.31.5
  - @kubb/core@4.31.5
  - @kubb/oas@4.31.5

## 4.31.4

### Patch Changes

- Updated dependencies [[`0a873dd`](https://github.com/kubb-labs/kubb/commit/0a873dd1b37d42167288970aa8f819e8ad5a78a5)]:
  - @kubb/plugin-oas@4.31.4
  - @kubb/plugin-ts@4.31.4
  - @kubb/core@4.31.4
  - @kubb/oas@4.31.4

## 4.31.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.31.3
  - @kubb/oas@4.31.3
  - @kubb/plugin-oas@4.31.3
  - @kubb/plugin-ts@4.31.3

## 4.31.2

### Patch Changes

- Updated dependencies [[`adadc15`](https://github.com/kubb-labs/kubb/commit/adadc1536f0fafdc15f095a8e42cc92977c2139a)]:
  - @kubb/oas@4.31.2
  - @kubb/plugin-oas@4.31.2
  - @kubb/plugin-ts@4.31.2
  - @kubb/core@4.31.2

## 4.31.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.31.1
  - @kubb/oas@4.31.1
  - @kubb/plugin-oas@4.31.1
  - @kubb/plugin-ts@4.31.1

## 4.31.0

### Patch Changes

- Updated dependencies [[`43626b4`](https://github.com/kubb-labs/kubb/commit/43626b4a7d5e8420bc441b90de06a804a5c9efe1)]:
  - @kubb/plugin-oas@4.31.0
  - @kubb/plugin-ts@4.31.0
  - @kubb/core@4.31.0
  - @kubb/oas@4.31.0

## 4.30.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.30.0
  - @kubb/oas@4.30.0
  - @kubb/plugin-oas@4.30.0
  - @kubb/plugin-ts@4.30.0

## 4.29.1

### Patch Changes

- Updated dependencies [[`d6fc5ad`](https://github.com/kubb-labs/kubb/commit/d6fc5ad851195330367ebecbc08e19ec1658ca40)]:
  - @kubb/plugin-ts@4.29.1
  - @kubb/core@4.29.1
  - @kubb/oas@4.29.1
  - @kubb/plugin-oas@4.29.1

## 4.29.0

### Patch Changes

- [#2577](https://github.com/kubb-labs/kubb/pull/2577) [`9529af1`](https://github.com/kubb-labs/kubb/commit/9529af145dca72991fe7d2a529c717cce0993ea3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Total size change: -6.7 MB

- Updated dependencies [[`bb6f915`](https://github.com/kubb-labs/kubb/commit/bb6f915e0c0d59a417b0891b8bcf7bbfe9db502e), [`9529af1`](https://github.com/kubb-labs/kubb/commit/9529af145dca72991fe7d2a529c717cce0993ea3)]:
  - @kubb/plugin-oas@4.29.0
  - @kubb/plugin-ts@4.29.0
  - @kubb/core@4.29.0
  - @kubb/oas@4.29.0

## 4.28.1

### Patch Changes

- Updated dependencies [[`e9ddbf0`](https://github.com/kubb-labs/kubb/commit/e9ddbf05d3c29ac293a0402e7678c6c02beef3f8)]:
  - @kubb/oas@4.28.1
  - @kubb/plugin-oas@4.28.1
  - @kubb/plugin-ts@4.28.1
  - @kubb/core@4.28.1

## 4.28.0

### Patch Changes

- Updated dependencies [[`d34236f`](https://github.com/kubb-labs/kubb/commit/d34236fae3f46f6f0a79b7792898421f5f5a4d9d)]:
  - @kubb/plugin-oas@4.28.0
  - @kubb/plugin-ts@4.28.0
  - @kubb/core@4.28.0
  - @kubb/oas@4.28.0

## 4.27.4

### Patch Changes

- [#2567](https://github.com/kubb-labs/kubb/pull/2567) [`3690d37`](https://github.com/kubb-labs/kubb/commit/3690d3778cb8e2c48841bf13b73c82c165242ef4) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - refactor: replace resolveModuleSource with static imports and build-time template inlining

  Removed `resolveModuleSource` from `@kubb/core/utils`. Template file contents for `@kubb/plugin-client` (config, axios, fetch) and `@kubb/plugin-zod` (ToZod) are now inlined as string constants at build time via the `importAttributeTextPlugin` rolldown/tsdown plugin, using `import ... with { type: 'text' }` import attributes as the build-time marker. This eliminates all runtime filesystem reads for template sources.

- Updated dependencies [[`3690d37`](https://github.com/kubb-labs/kubb/commit/3690d3778cb8e2c48841bf13b73c82c165242ef4)]:
  - @kubb/core@4.27.4
  - @kubb/oas@4.27.4
  - @kubb/plugin-oas@4.27.4
  - @kubb/plugin-ts@4.27.4

## 4.27.3

### Patch Changes

- Updated dependencies [[`669b07e`](https://github.com/kubb-labs/kubb/commit/669b07ed66f0dded0e028a3dfe1c5e669c53e53a)]:
  - @kubb/oas@4.27.3
  - @kubb/plugin-oas@4.27.3
  - @kubb/plugin-ts@4.27.3
  - @kubb/core@4.27.3

## 4.27.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.2
  - @kubb/oas@4.27.2
  - @kubb/plugin-oas@4.27.2
  - @kubb/plugin-ts@4.27.2

## 4.27.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.1
  - @kubb/oas@4.27.1
  - @kubb/plugin-oas@4.27.1
  - @kubb/plugin-ts@4.27.1

## 4.27.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.0
  - @kubb/oas@4.27.0
  - @kubb/plugin-oas@4.27.0
  - @kubb/plugin-ts@4.27.0

## 4.26.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.26.1
  - @kubb/oas@4.26.1
  - @kubb/plugin-oas@4.26.1
  - @kubb/plugin-ts@4.26.1

## 4.26.0

### Minor Changes

- [#2509](https://github.com/kubb-labs/kubb/pull/2509) [`af65cde`](https://github.com/kubb-labs/kubb/commit/af65cde624a74e68bfb5dede871e8d9324499114) Thanks [@skoropadas](https://github.com/skoropadas)! - Add a new `guidType` option to control how OpenAPI `format: uuid` is generated in Zod schemas.
  - `guidType` accepts `'uuid'` and `'guid'`
  - default is `'uuid'`
  - `'guid'` is only applied when `version: '4'` (v3 falls back to UUID generation)

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.26.0
  - @kubb/oas@4.26.0
  - @kubb/plugin-oas@4.26.0
  - @kubb/plugin-ts@4.26.0

## 4.25.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.2
  - @kubb/oas@4.25.2
  - @kubb/plugin-oas@4.25.2
  - @kubb/plugin-ts@4.25.2

## 4.25.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.1
  - @kubb/oas@4.25.1
  - @kubb/plugin-oas@4.25.1
  - @kubb/plugin-ts@4.25.1

## 4.25.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.0
  - @kubb/oas@4.25.0
  - @kubb/plugin-oas@4.25.0
  - @kubb/plugin-ts@4.25.0

## 4.24.1

### Patch Changes

- Updated dependencies [[`d260f9a`](https://github.com/kubb-labs/kubb/commit/d260f9a1f8a24ad2f1999fbdb918bb47cca078d0)]:
  - @kubb/plugin-ts@4.24.1
  - @kubb/core@4.24.1
  - @kubb/oas@4.24.1
  - @kubb/plugin-oas@4.24.1

## 4.24.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.24.0
  - @kubb/oas@4.24.0
  - @kubb/plugin-oas@4.24.0
  - @kubb/plugin-ts@4.24.0

## 4.23.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.23.0
  - @kubb/oas@4.23.0
  - @kubb/plugin-oas@4.23.0
  - @kubb/plugin-ts@4.23.0

## 4.22.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.22.3
  - @kubb/oas@4.22.3
  - @kubb/plugin-oas@4.22.3
  - @kubb/plugin-ts@4.22.3

## 4.22.2

### Patch Changes

- Updated dependencies [[`b8630dc`](https://github.com/kubb-labs/kubb/commit/b8630dcb3fa43665305ca8b782a43307325dfe34)]:
  - @kubb/plugin-ts@4.22.2
  - @kubb/core@4.22.2
  - @kubb/oas@4.22.2
  - @kubb/plugin-oas@4.22.2

## 4.22.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.22.1
  - @kubb/oas@4.22.1
  - @kubb/plugin-oas@4.22.1
  - @kubb/plugin-ts@4.22.1

## 4.22.0

### Patch Changes

- [#2450](https://github.com/kubb-labs/kubb/pull/2450) [`5e475f2`](https://github.com/kubb-labs/kubb/commit/5e475f222fdfcebf74a7c82c5adf84cf970dcb8c) Thanks [@icholy](https://github.com/icholy)! - Externalize all @kubb/\* packages in tsdown configs to prevent duplicate type declarations across packages, fixing TypeScript type incompatibility errors caused by inlined #private class fields.

- Updated dependencies [[`5e475f2`](https://github.com/kubb-labs/kubb/commit/5e475f222fdfcebf74a7c82c5adf84cf970dcb8c), [`4486916`](https://github.com/kubb-labs/kubb/commit/4486916b59257c0ca41a440b0d09f6f7742c1b5e)]:
  - @kubb/oas@4.22.0
  - @kubb/plugin-oas@4.22.0
  - @kubb/plugin-ts@4.22.0
  - @kubb/core@4.22.0

## 4.21.2

### Patch Changes

- Updated dependencies [[`99097c8`](https://github.com/kubb-labs/kubb/commit/99097c8d8401d2135dece43877223029137cf6a6)]:
  - @kubb/plugin-ts@4.21.2
  - @kubb/core@4.21.2
  - @kubb/oas@4.21.2
  - @kubb/plugin-oas@4.21.2

## 4.21.1

### Patch Changes

- Updated dependencies [[`9592063`](https://github.com/kubb-labs/kubb/commit/9592063f91bf9d3604b508774fb7d8f7a09e47f8)]:
  - @kubb/plugin-ts@4.21.1
  - @kubb/core@4.21.1
  - @kubb/oas@4.21.1
  - @kubb/plugin-oas@4.21.1

## 4.21.0

### Patch Changes

- Updated dependencies [[`f1dd5bf`](https://github.com/kubb-labs/kubb/commit/f1dd5bf3aebb73ba4c13ee48aea24284a62b2bd3)]:
  - @kubb/plugin-ts@4.21.0
  - @kubb/plugin-oas@4.21.0
  - @kubb/core@4.21.0
  - @kubb/oas@4.21.0

## 4.20.5

### Patch Changes

- [#2427](https://github.com/kubb-labs/kubb/pull/2427) [`f2bab83`](https://github.com/kubb-labs/kubb/commit/f2bab8381871b7c73e3b1bcdd29ddc5fd24fe2e6) Thanks [@icholy](https://github.com/icholy)! - Externalize @kubb/core in tsdown configs to prevent duplicate type declarations across packages, fixing TypeScript type incompatibility errors when using custom generators with pluginClient.

- Updated dependencies [[`f2bab83`](https://github.com/kubb-labs/kubb/commit/f2bab8381871b7c73e3b1bcdd29ddc5fd24fe2e6)]:
  - @kubb/oas@4.20.5
  - @kubb/plugin-oas@4.20.5
  - @kubb/plugin-ts@4.20.5
  - @kubb/core@4.20.5

## 4.20.4

### Patch Changes

- Updated dependencies [[`fb12978`](https://github.com/kubb-labs/kubb/commit/fb12978c20634f3f849e62fbcae409000a6f90de)]:
  - @kubb/plugin-ts@4.20.4
  - @kubb/core@4.20.4
  - @kubb/oas@4.20.4
  - @kubb/plugin-oas@4.20.4

## 4.20.3

### Patch Changes

- [#2419](https://github.com/kubb-labs/kubb/pull/2419) [`be8e4e6`](https://github.com/kubb-labs/kubb/commit/be8e4e68d57b161d592e646657dfddc52c2de133) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix zod import to use namespace import (`import * as z from 'zod'`) for better compatibility with different module systems and bundlers.

- Updated dependencies []:
  - @kubb/core@4.20.3
  - @kubb/oas@4.20.3
  - @kubb/plugin-oas@4.20.3
  - @kubb/plugin-ts@4.20.3

## 4.20.2

### Patch Changes

- Updated dependencies [[`6006dc3`](https://github.com/kubb-labs/kubb/commit/6006dc335d62dd9c1254bd31ecc90a5ccb70a116)]:
  - @kubb/core@4.20.2
  - @kubb/oas@4.20.2
  - @kubb/plugin-oas@4.20.2
  - @kubb/plugin-ts@4.20.2

## 4.20.1

### Patch Changes

- Updated dependencies [[`5c50613`](https://github.com/kubb-labs/kubb/commit/5c50613504f05d1f5484dea4969182ecc7961cfb)]:
  - @kubb/core@4.20.1
  - @kubb/plugin-oas@4.20.1
  - @kubb/oas@4.20.1
  - @kubb/plugin-ts@4.20.1

## 4.20.0

### Patch Changes

- [#2387](https://github.com/kubb-labs/kubb/pull/2387) [`d3acf9e`](https://github.com/kubb-labs/kubb/commit/d3acf9eb2b018595fadcc06380ef8419d8bbea8f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update fabric

- Updated dependencies [[`d3acf9e`](https://github.com/kubb-labs/kubb/commit/d3acf9eb2b018595fadcc06380ef8419d8bbea8f)]:
  - @kubb/plugin-oas@4.20.0
  - @kubb/plugin-ts@4.20.0
  - @kubb/core@4.20.0
  - @kubb/oas@4.20.0

## 4.19.2

### Patch Changes

- [#2383](https://github.com/kubb-labs/kubb/pull/2383) [`d91549b`](https://github.com/kubb-labs/kubb/commit/d91549b906e0c8e37e1e06795e13daeaa9562682) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix Zod Mini nullish modifier to use functional wrapper instead of method call

  When using `mini: true` option with Zod v4, object properties with nullish modifier now correctly generate `z.nullish(schema)` instead of `schema.nullish()`.

  **Issue:**
  Zod Mini doesn't support chainable methods like `.nullish()`. It only supports functional wrappers like `z.nullish()`.

  **Before** (v4.18.5):

  ```typescript
  export const postApiExampleMutationRequestSchema = z.object({
    email: z.string().nullish(), // ❌ Error: .nullish() doesn't exist in Zod Mini
  });
  ```

  **After** (this fix):

  ```typescript
  export const postApiExampleMutationRequestSchema = z.object({
    email: z.nullish(z.string()), // ✅ Correct functional wrapper
  });
  ```

  This fix ensures consistency with how `optional` and `nullable` modifiers were already being handled in mini mode.

- Updated dependencies []:
  - @kubb/core@4.19.2
  - @kubb/oas@4.19.2
  - @kubb/plugin-oas@4.19.2
  - @kubb/plugin-ts@4.19.2

## 4.19.1

### Patch Changes

- [#2381](https://github.com/kubb-labs/kubb/pull/2381) [`996f3b2`](https://github.com/kubb-labs/kubb/commit/996f3b26d8c2167c3e77b734275c204e6c1b159c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Enhanced `collisionDetection` to prevent nested enum name collisions across different schemas

  When `collisionDetection: true` is enabled, Kubb now prevents duplicate enum names that occur when multiple schemas define identical inline enums in nested properties.

  **New behavior:**
  - Tracks root schema name throughout parsing chain
  - Includes root schema name in enum naming for nested properties
  - Only applies when `collisionDetection: true` (backward compatible)

  **Example:**

  ```yaml
  components:
    schemas:
      NotificationTypeA:
        properties:
          params:
            properties:
              channel:
                type: string
                enum: [public, collaborators]

      NotificationTypeB:
        properties:
          params:
            properties:
              channel:
                type: string
                enum: [public, collaborators]
  ```

  **Before** (without this fix):

  ```typescript
  // Both files export the same enum name - collision!
  export const paramsChannelEnum = { ... }
  ```

  **After** (with `collisionDetection: true`):

  ```typescript
  // NotificationTypeA.ts
  export const notificationTypeAParamsChannelEnum = { ... }

  // NotificationTypeB.ts
  export const notificationTypeBParamsChannelEnum = { ... }
  ```

  **Deprecated:**
  - Marked `usedEnumNames` as deprecated - will be removed in v5 when `collisionDetection` defaults to `true`
  - The rootName-based approach eliminates the need for numeric suffix fallbacks

  **Migration:**
  Enable `collisionDetection: true` in your configuration to benefit from this enhancement and prepare for v5:

  ```typescript
  pluginOas({
    collisionDetection: true, // Recommended - prevents all collision types
  });
  ```

- Updated dependencies [[`996f3b2`](https://github.com/kubb-labs/kubb/commit/996f3b26d8c2167c3e77b734275c204e6c1b159c)]:
  - @kubb/plugin-oas@4.19.1
  - @kubb/plugin-ts@4.19.1
  - @kubb/core@4.19.1
  - @kubb/oas@4.19.1

## 4.19.0

### Patch Changes

- Updated dependencies [[`f5f2dc1`](https://github.com/kubb-labs/kubb/commit/f5f2dc162556c9c1c05d97e29cb28cf79830885a)]:
  - @kubb/oas@4.19.0
  - @kubb/plugin-oas@4.19.0
  - @kubb/plugin-ts@4.19.0
  - @kubb/core@4.19.0

## 4.18.5

### Patch Changes

- [#2362](https://github.com/kubb-labs/kubb/pull/2362) [`ea23bb4`](https://github.com/kubb-labs/kubb/commit/ea23bb4a2f5a121dd1192b05f0f4cf4207093dc5) Thanks [@ATholin](https://github.com/ATholin)! - Improves zod handling of nullable schemas in OpenAPI 3.1 by recognizing type: null variants that previously only worked in some cases.

- [#2368](https://github.com/kubb-labs/kubb/pull/2368) [`77ec2fd`](https://github.com/kubb-labs/kubb/commit/77ec2fd6a2e9346667b70f31dc714ea1925fa68d) Thanks [@hyoban](https://github.com/hyoban)! - avoid omit on z.union

- Updated dependencies [[`ea23bb4`](https://github.com/kubb-labs/kubb/commit/ea23bb4a2f5a121dd1192b05f0f4cf4207093dc5)]:
  - @kubb/plugin-oas@4.18.5
  - @kubb/oas@4.18.5
  - @kubb/plugin-ts@4.18.5
  - @kubb/core@4.18.5

## 4.18.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.4
  - @kubb/oas@4.18.4
  - @kubb/plugin-oas@4.18.4
  - @kubb/plugin-ts@4.18.4

## 4.18.3

### Patch Changes

- Updated dependencies [[`5bff082`](https://github.com/kubb-labs/kubb/commit/5bff08211fb72476a6b8ffc703430ae4c6603ba5)]:
  - @kubb/plugin-ts@4.18.3
  - @kubb/core@4.18.3
  - @kubb/oas@4.18.3
  - @kubb/plugin-oas@4.18.3

## 4.18.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.2
  - @kubb/oas@4.18.2
  - @kubb/plugin-oas@4.18.2
  - @kubb/plugin-ts@4.18.2

## 4.18.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.1
  - @kubb/oas@4.18.1
  - @kubb/plugin-oas@4.18.1
  - @kubb/plugin-ts@4.18.1

## 4.18.0

### Minor Changes

- [#2333](https://github.com/kubb-labs/kubb/pull/2333) [`ec5893e`](https://github.com/kubb-labs/kubb/commit/ec5893e056c67df2035f72492f54d1affc8f67b6) Thanks [@sebastianvitterso](https://github.com/sebastianvitterso)! - Add support for `staticClient` clients, with static methods (removing the need to instantiate the client before use)

### Patch Changes

- [#2330](https://github.com/kubb-labs/kubb/pull/2330) [`25f657a`](https://github.com/kubb-labs/kubb/commit/25f657a0076277a24932c2b977db252bd9108d77) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Updated tsdown from 0.18.4 to 0.19.0 and added `keepNames: true` in `outputOptions` for all packages. This preserves function and class names in bundled output, fixing React DevTools component inspection and improving debugging experience.

- Updated dependencies [[`ec5893e`](https://github.com/kubb-labs/kubb/commit/ec5893e056c67df2035f72492f54d1affc8f67b6), [`25f657a`](https://github.com/kubb-labs/kubb/commit/25f657a0076277a24932c2b977db252bd9108d77)]:
  - @kubb/plugin-oas@4.18.0
  - @kubb/plugin-ts@4.18.0
  - @kubb/core@4.18.0
  - @kubb/oas@4.18.0

## 4.17.2

### Patch Changes

- Updated dependencies [[`6e15459`](https://github.com/kubb-labs/kubb/commit/6e154590905c6f626abbab35aa506054cccdf5b9)]:
  - @kubb/oas@4.17.2
  - @kubb/plugin-oas@4.17.2
  - @kubb/plugin-ts@4.17.2
  - @kubb/core@4.17.2

## 4.17.1

### Patch Changes

- Updated dependencies [[`6d7c8c0`](https://github.com/kubb-labs/kubb/commit/6d7c8c0a21bb88ca4df8637bec5bb017350a8b68)]:
  - @kubb/plugin-oas@4.17.1
  - @kubb/plugin-ts@4.17.1
  - @kubb/core@4.17.1
  - @kubb/oas@4.17.1

## 4.17.0

### Patch Changes

- Updated dependencies [[`18d1a2b`](https://github.com/kubb-labs/kubb/commit/18d1a2b46eb519cdfe9eaa8ef9f4507688975f78), [`e6da3a1`](https://github.com/kubb-labs/kubb/commit/e6da3a18b75a1391b28637e10893d575782b8edb)]:
  - @kubb/core@4.17.0
  - @kubb/plugin-ts@4.17.0
  - @kubb/oas@4.17.0
  - @kubb/plugin-oas@4.17.0

## 4.16.0

### Patch Changes

- Updated dependencies [[`f263a20`](https://github.com/kubb-labs/kubb/commit/f263a20f1f31707092e2aca8058875e979b8517e)]:
  - @kubb/core@4.16.0
  - @kubb/oas@4.16.0
  - @kubb/plugin-oas@4.16.0
  - @kubb/plugin-ts@4.16.0

## 4.15.2

### Patch Changes

- Updated dependencies [[`dfcc4fc`](https://github.com/kubb-labs/kubb/commit/dfcc4fcaf80e31fad6e10d886fdf87b79fc2817d)]:
  - @kubb/oas@4.15.2
  - @kubb/plugin-oas@4.15.2
  - @kubb/plugin-ts@4.15.2
  - @kubb/core@4.15.2

## 4.15.1

### Patch Changes

- Updated dependencies [[`349a274`](https://github.com/kubb-labs/kubb/commit/349a274390adef38404be4fea5b54376f8d1dc40)]:
  - @kubb/plugin-ts@4.15.1
  - @kubb/core@4.15.1
  - @kubb/oas@4.15.1
  - @kubb/plugin-oas@4.15.1

## 4.15.0

### Patch Changes

- Updated dependencies [[`4990f00`](https://github.com/kubb-labs/kubb/commit/4990f00c90367a5f1550ad4d54e76343a9c4d625)]:
  - @kubb/core@4.15.0
  - @kubb/plugin-oas@4.15.0
  - @kubb/oas@4.15.0
  - @kubb/plugin-ts@4.15.0

## 4.14.1

### Patch Changes

- Updated dependencies [[`f66a49e`](https://github.com/kubb-labs/kubb/commit/f66a49e1a44726a1e8887df59ce531474deec7db)]:
  - @kubb/plugin-ts@4.14.1
  - @kubb/core@4.14.1
  - @kubb/oas@4.14.1
  - @kubb/plugin-oas@4.14.1

## 4.14.0

### Patch Changes

- Updated dependencies [[`092f78c`](https://github.com/kubb-labs/kubb/commit/092f78c7a8432468c57599b156e9b23337a38120)]:
  - @kubb/plugin-ts@4.14.0
  - @kubb/core@4.14.0
  - @kubb/oas@4.14.0
  - @kubb/plugin-oas@4.14.0

## 4.13.1

### Patch Changes

- Updated dependencies [[`77f931f`](https://github.com/kubb-labs/kubb/commit/77f931ff4cfa03fec479e8337b5913acf3c58384)]:
  - @kubb/plugin-ts@4.13.1
  - @kubb/core@4.13.1
  - @kubb/oas@4.13.1
  - @kubb/plugin-oas@4.13.1

## 4.13.0

### Patch Changes

- Updated dependencies [[`f5a38da`](https://github.com/kubb-labs/kubb/commit/f5a38da05b1bf0553ee523628f7bedcccda51d94)]:
  - @kubb/core@4.13.0
  - @kubb/oas@4.13.0
  - @kubb/plugin-oas@4.13.0
  - @kubb/plugin-ts@4.13.0

## 4.12.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.15
  - @kubb/oas@4.12.15
  - @kubb/plugin-oas@4.12.15
  - @kubb/plugin-ts@4.12.15

## 4.12.14

### Patch Changes

- [#2248](https://github.com/kubb-labs/kubb/pull/2248) [`be95612`](https://github.com/kubb-labs/kubb/commit/be95612729e185d2919f9bf36093a809acb28924) Thanks [@kamilzki](https://github.com/kamilzki)! - Fixes the issue where the `wrapOutput` function in the Zod generator did not receive the correct `schema` argument for all traversed nodes

- Updated dependencies []:
  - @kubb/core@4.12.14
  - @kubb/oas@4.12.14
  - @kubb/plugin-oas@4.12.14
  - @kubb/plugin-ts@4.12.14

## 4.12.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.13
  - @kubb/oas@4.12.13
  - @kubb/plugin-oas@4.12.13
  - @kubb/plugin-ts@4.12.13

## 4.12.12

### Patch Changes

- Updated dependencies [[`6e15732`](https://github.com/kubb-labs/kubb/commit/6e15732cc3fe4a5ae386d3dcff41527930755cb6)]:
  - @kubb/oas@4.12.12
  - @kubb/plugin-oas@4.12.12
  - @kubb/plugin-ts@4.12.12
  - @kubb/core@4.12.12

## 4.12.11

### Patch Changes

- Updated dependencies [[`5334e6e`](https://github.com/kubb-labs/kubb/commit/5334e6eca99856560c46a774e30f4ddc085edbb0)]:
  - @kubb/oas@4.12.11
  - @kubb/plugin-oas@4.12.11
  - @kubb/plugin-ts@4.12.11
  - @kubb/core@4.12.11

## 4.12.10

### Patch Changes

- Updated dependencies [[`028f5e8`](https://github.com/kubb-labs/kubb/commit/028f5e85109853b1d9a10a17ff0d2d269975b61f)]:
  - @kubb/plugin-ts@4.12.10
  - @kubb/core@4.12.10
  - @kubb/oas@4.12.10
  - @kubb/plugin-oas@4.12.10

## 4.12.9

### Patch Changes

- [#2232](https://github.com/kubb-labs/kubb/pull/2232) [`600053d`](https://github.com/kubb-labs/kubb/commit/600053db677dc6ba1b60c822d6dad23d6da60507) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - flatten allof to support better Zod schemas

- Updated dependencies [[`600053d`](https://github.com/kubb-labs/kubb/commit/600053db677dc6ba1b60c822d6dad23d6da60507)]:
  - @kubb/plugin-oas@4.12.9
  - @kubb/plugin-ts@4.12.9
  - @kubb/oas@4.12.9
  - @kubb/core@4.12.9

## 4.12.8

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.8
  - @kubb/oas@4.12.8
  - @kubb/plugin-oas@4.12.8
  - @kubb/plugin-ts@4.12.8

## 4.12.7

### Patch Changes

- Updated dependencies [[`03babc8`](https://github.com/kubb-labs/kubb/commit/03babc84964e3d5e8a294f8be55cdee55f106ecc), [`93b39af`](https://github.com/kubb-labs/kubb/commit/93b39aff5874c959ce1d3ee1203ea378a0cbe663)]:
  - @kubb/plugin-oas@4.12.7
  - @kubb/core@4.12.7
  - @kubb/plugin-ts@4.12.7
  - @kubb/oas@4.12.7

## 4.12.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.6
  - @kubb/oas@4.12.6
  - @kubb/plugin-oas@4.12.6
  - @kubb/plugin-ts@4.12.6

## 4.12.5

### Patch Changes

- Updated dependencies [[`f6e6ee4`](https://github.com/kubb-labs/kubb/commit/f6e6ee4402c4a0e5b130414ea45210432e20afcc)]:
  - @kubb/oas@4.12.5
  - @kubb/core@4.12.5
  - @kubb/plugin-oas@4.12.5
  - @kubb/plugin-ts@4.12.5

## 4.12.4

### Patch Changes

- Updated dependencies [[`329cf02`](https://github.com/kubb-labs/kubb/commit/329cf021783d3e0f00d2597eefbc20487bfb5e23)]:
  - @kubb/plugin-oas@4.12.4
  - @kubb/plugin-ts@4.12.4
  - @kubb/core@4.12.4
  - @kubb/oas@4.12.4

## 4.12.3

### Patch Changes

- [#2195](https://github.com/kubb-labs/kubb/pull/2195) [`a7608e0`](https://github.com/kubb-labs/kubb/commit/a7608e00af70dcc22e61eec80d931a94010cde5e) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix handling of query parameters with explode=true and style=form for objects with additionalProperties. When a query parameter has style: "form", explode: true, and a schema with type: "object" and additionalProperties but no defined properties, the parameter is now correctly flattened to have additionalProperties at the root level instead of being nested as a property. This matches the OpenAPI specification where explode: true causes object properties to be expanded as separate query parameters.

- Updated dependencies [[`a7608e0`](https://github.com/kubb-labs/kubb/commit/a7608e00af70dcc22e61eec80d931a94010cde5e)]:
  - @kubb/oas@4.12.3
  - @kubb/plugin-ts@4.12.3
  - @kubb/plugin-oas@4.12.3
  - @kubb/core@4.12.3

## 4.12.2

### Patch Changes

- Updated dependencies [[`ca14aff`](https://github.com/kubb-labs/kubb/commit/ca14affdd51c47eba4012c64ae0528e284012536)]:
  - @kubb/plugin-ts@4.12.2
  - @kubb/core@4.12.2
  - @kubb/oas@4.12.2
  - @kubb/plugin-oas@4.12.2

## 4.12.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.1
  - @kubb/oas@4.12.1
  - @kubb/plugin-oas@4.12.1
  - @kubb/plugin-ts@4.12.1

## 4.12.0

### Patch Changes

- Updated dependencies [[`d16354c`](https://github.com/kubb-labs/kubb/commit/d16354c4afc013e47b0ee935efdc526d908de617)]:
  - @kubb/core@4.12.0
  - @kubb/plugin-oas@4.12.0
  - @kubb/plugin-ts@4.12.0
  - @kubb/oas@4.12.0

## 4.11.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.11.3
  - @kubb/oas@4.11.3
  - @kubb/plugin-oas@4.11.3
  - @kubb/plugin-ts@4.11.3

## 4.11.2

### Patch Changes

- Updated dependencies [[`c71df32`](https://github.com/kubb-labs/kubb/commit/c71df32646b1f4dbfa0d94f2f411ae114e0afac4)]:
  - @kubb/oas@4.11.2
  - @kubb/plugin-oas@4.11.2
  - @kubb/plugin-ts@4.11.2
  - @kubb/core@4.11.2

## 4.11.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.11.1
  - @kubb/oas@4.11.1
  - @kubb/plugin-oas@4.11.1
  - @kubb/plugin-ts@4.11.1

## 4.11.0

### Minor Changes

- [#2149](https://github.com/kubb-labs/kubb/pull/2149) [`c3c210f`](https://github.com/kubb-labs/kubb/commit/c3c210f48c061a0612aec0a8f3f12cd9e50f4483) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Refactor parsers to use shared `createParser` helper

  Introduces `createParser` helper in `@kubb/plugin-oas` to eliminate parser duplication across Zod, TypeScript, and Faker plugins. Each parser previously reimplemented ~300 lines of schema traversal logic.

  **New Features:**
  - New `createParser` API in `@kubb/plugin-oas` that accepts keyword mapper + custom handlers
  - Exports `findSchemaKeyword` utility for constraint lookup in sibling schemas
  - Handlers can use `this.parse` for recursive parsing (enabled via Function.call())

  **Parser Changes:**
  - `@kubb/plugin-zod`: Converted to use handlers for mini-mode, object getters, coercion
  - `@kubb/plugin-ts`: Converted to use handlers for JSDoc generation, AST node construction
  - `@kubb/plugin-faker`: Converted to use handlers for dynamic type generation

  **Breaking Changes:**
  - None. No breaking type renames have been made in this PR.

  All existing tests pass. No functional changes to generated code.

### Patch Changes

- Updated dependencies [[`51dd885`](https://github.com/kubb-labs/kubb/commit/51dd88584f6f4f5c572808a62aaf4c197701dbf5), [`c3c210f`](https://github.com/kubb-labs/kubb/commit/c3c210f48c061a0612aec0a8f3f12cd9e50f4483)]:
  - @kubb/plugin-ts@4.11.0
  - @kubb/plugin-oas@4.11.0
  - @kubb/core@4.11.0
  - @kubb/oas@4.11.0

## 4.10.1

### Patch Changes

- Updated dependencies [[`6b6c13d`](https://github.com/kubb-labs/kubb/commit/6b6c13d2cf23ad056879cb66cd81995fd43def11)]:
  - @kubb/core@4.10.1
  - @kubb/plugin-oas@4.10.1
  - @kubb/plugin-ts@4.10.1
  - @kubb/oas@4.10.1

## 4.10.0

### Patch Changes

- Updated dependencies [[`b240890`](https://github.com/kubb-labs/kubb/commit/b240890fde6369293a076f031a826ed7455c73e8)]:
  - @kubb/plugin-ts@4.10.0
  - @kubb/core@4.10.0
  - @kubb/oas@4.10.0
  - @kubb/plugin-oas@4.10.0

## 4.9.4

### Patch Changes

- Updated dependencies [[`e71c931`](https://github.com/kubb-labs/kubb/commit/e71c93110ec19e830a068e8343aaf7cfcce5ef0c)]:
  - @kubb/plugin-oas@4.9.4
  - @kubb/plugin-ts@4.9.4
  - @kubb/core@4.9.4
  - @kubb/oas@4.9.4

## 4.9.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.3
  - @kubb/oas@4.9.3
  - @kubb/plugin-oas@4.9.3
  - @kubb/plugin-ts@4.9.3

## 4.9.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.2
  - @kubb/oas@4.9.2
  - @kubb/plugin-oas@4.9.2
  - @kubb/plugin-ts@4.9.2

## 4.9.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.1
  - @kubb/oas@4.9.1
  - @kubb/plugin-oas@4.9.1
  - @kubb/plugin-ts@4.9.1

## 4.9.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.0
  - @kubb/oas@4.9.0
  - @kubb/plugin-oas@4.9.0
  - @kubb/plugin-ts@4.9.0

## 4.8.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.8.1
  - @kubb/oas@4.8.1
  - @kubb/plugin-oas@4.8.1
  - @kubb/plugin-ts@4.8.1

## 4.8.0

### Minor Changes

- [#2082](https://github.com/kubb-labs/kubb/pull/2082) [`9753dfa`](https://github.com/kubb-labs/kubb/commit/9753dfafc8f468d1f865896ed50341a577dfefba) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add support for Zod Mini with the new `mini` option
  - Added `mini` option to enable Zod Mini's functional API for better tree-shaking
  - When `mini: true`, generates functional syntax (e.g., `z.optional(z.string())`) instead of chainable methods
  - Automatically sets `version` to `'4'` and `importPath` to `'zod/mini'` when mini mode is enabled
  - Updated parser to support `.check()` syntax for constraints in mini mode (e.g., `z.string().check(z.minLength(5))`)

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.8.0
  - @kubb/oas@4.8.0
  - @kubb/plugin-oas@4.8.0
  - @kubb/plugin-ts@4.8.0

## 4.7.4

### Patch Changes

- Updated dependencies [[`93e6d79`](https://github.com/kubb-labs/kubb/commit/93e6d797f96562c0eda33f2dd99183e861b40934)]:
  - @kubb/plugin-oas@4.7.4
  - @kubb/plugin-ts@4.7.4
  - @kubb/core@4.7.4
  - @kubb/oas@4.7.4

## 4.7.3

### Patch Changes

- Updated dependencies [[`187ae52`](https://github.com/kubb-labs/kubb/commit/187ae520791b14962712a23671952c3ca9c92f3f)]:
  - @kubb/plugin-oas@4.7.3
  - @kubb/plugin-ts@4.7.3
  - @kubb/core@4.7.3
  - @kubb/oas@4.7.3

## 4.7.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.2
  - @kubb/oas@4.7.2
  - @kubb/plugin-oas@4.7.2
  - @kubb/plugin-ts@4.7.2

## 4.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.1
  - @kubb/oas@4.7.1
  - @kubb/plugin-oas@4.7.1
  - @kubb/plugin-ts@4.7.1

## 4.7.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.0
  - @kubb/oas@4.7.0
  - @kubb/plugin-oas@4.7.0
  - @kubb/plugin-ts@4.7.0

## 4.6.4

### Patch Changes

- [#2065](https://github.com/kubb-labs/kubb/pull/2065) [`a4de0c4`](https://github.com/kubb-labs/kubb/commit/a4de0c4613fdaff3562e63ba591bc3de465b6e46) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Skip coercion for email, url, uuid with Zod 4. In Zod 4, coerce does not support `z.uuid()`, `z.email()` or `z.url()` and coercion does not make sense with these specific string subtypes. You could coerce a number to string, but you can't coerce a non-string to a valid uuid, url or email.

- Updated dependencies []:
  - @kubb/core@4.6.4
  - @kubb/oas@4.6.4
  - @kubb/plugin-oas@4.6.4
  - @kubb/plugin-ts@4.6.4

## 4.6.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.3
  - @kubb/oas@4.6.3
  - @kubb/plugin-oas@4.6.3
  - @kubb/plugin-ts@4.6.3

## 4.6.2

### Patch Changes

- [#2059](https://github.com/kubb-labs/kubb/pull/2059) [`7c8da51`](https://github.com/kubb-labs/kubb/commit/7c8da51bc7ecea48a839aeaff5d3a9848b5c568f) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix Zod v4 uuid/url/email generation with coercion enabled. When coercion is true and version is set to '4', the plugin now correctly generates v4 syntax (e.g., `z.coerce.uuid()`) instead of v3 syntax (e.g., `z.coerce.string().uuid()`).

- Updated dependencies []:
  - @kubb/core@4.6.2
  - @kubb/oas@4.6.2
  - @kubb/plugin-oas@4.6.2
  - @kubb/plugin-ts@4.6.2

## 4.6.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.1
  - @kubb/oas@4.6.1
  - @kubb/plugin-oas@4.6.1
  - @kubb/plugin-ts@4.6.1

## 4.6.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.0
  - @kubb/oas@4.6.0
  - @kubb/plugin-oas@4.6.0
  - @kubb/plugin-ts@4.6.0

## 4.5.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.15
  - @kubb/oas@4.5.15
  - @kubb/plugin-oas@4.5.15
  - @kubb/plugin-ts@4.5.15

## 4.5.14

### Patch Changes

- Updated dependencies [[`c09550b`](https://github.com/kubb-labs/kubb/commit/c09550bc68baf001a82df1b130f6144c665f238c)]:
  - @kubb/core@4.5.14
  - @kubb/plugin-oas@4.5.14
  - @kubb/plugin-ts@4.5.14
  - @kubb/oas@4.5.14

## 4.5.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.13
  - @kubb/oas@4.5.13
  - @kubb/plugin-oas@4.5.13
  - @kubb/plugin-ts@4.5.13

## 4.5.12

### Patch Changes

- [#2024](https://github.com/kubb-labs/kubb/pull/2024) [`4e54238`](https://github.com/kubb-labs/kubb/commit/4e54238868b2e44aa98e3f3ef495a130e7d259dc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add z.lazy() wrapper to all schema references to resolve circular dependency issues

  This change ensures that all schema references are wrapped in `z.lazy()`, deferring their evaluation until runtime. This prevents "used before declaration" errors that can occur with circular dependencies, particularly when using `oneOf`/`anyOf` constructs.

  For Zod v4, refs inside object property getters skip the z.lazy() wrapper since the getter itself provides lazy evaluation.

- Updated dependencies []:
  - @kubb/core@4.5.12
  - @kubb/oas@4.5.12
  - @kubb/plugin-oas@4.5.12
  - @kubb/plugin-ts@4.5.12

## 4.5.11

### Patch Changes

- Updated dependencies [[`8dd9b83`](https://github.com/kubb-labs/kubb/commit/8dd9b833a84c6984a8056f0f4170fe60360b9ca7)]:
  - @kubb/plugin-oas@4.5.11
  - @kubb/plugin-ts@4.5.11
  - @kubb/core@4.5.11
  - @kubb/oas@4.5.11

## 4.5.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.10
  - @kubb/oas@4.5.10
  - @kubb/plugin-oas@4.5.10
  - @kubb/plugin-ts@4.5.10

## 4.5.9

### Patch Changes

- Updated dependencies [[`b334be1`](https://github.com/kubb-labs/kubb/commit/b334be118a3e54f3e76713edc6bfe6a562b10084)]:
  - @kubb/plugin-oas@4.5.9
  - @kubb/plugin-ts@4.5.9
  - @kubb/oas@4.5.9
  - @kubb/core@4.5.9

## 4.5.8

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.8
  - @kubb/oas@4.5.8
  - @kubb/plugin-oas@4.5.8
  - @kubb/plugin-ts@4.5.8

## 4.5.7

### Patch Changes

- [`40e29ca`](https://github.com/kubb-labs/kubb/commit/40e29ca67ab79e15523cfda8ae648cb0aa2712f9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of fixed fabric version

- Updated dependencies [[`40e29ca`](https://github.com/kubb-labs/kubb/commit/40e29ca67ab79e15523cfda8ae648cb0aa2712f9)]:
  - @kubb/plugin-oas@4.5.7
  - @kubb/plugin-ts@4.5.7
  - @kubb/core@4.5.7
  - @kubb/oas@4.5.7

## 4.5.6

### Patch Changes

- Updated dependencies [[`613ad38`](https://github.com/kubb-labs/kubb/commit/613ad381a8d73dd3815eb72d7cd32da2290d3203)]:
  - @kubb/core@4.5.6
  - @kubb/plugin-oas@4.5.6
  - @kubb/plugin-ts@4.5.6
  - @kubb/oas@4.5.6

## 4.5.5

### Patch Changes

- Updated dependencies [[`ec21400`](https://github.com/kubb-labs/kubb/commit/ec21400d90c7e6cdf93485db30ca23624d652ec8)]:
  - @kubb/core@4.5.5
  - @kubb/plugin-oas@4.5.5
  - @kubb/plugin-ts@4.5.5
  - @kubb/oas@4.5.5

## 4.5.4

### Patch Changes

- Updated dependencies [[`f81d4f1`](https://github.com/kubb-labs/kubb/commit/f81d4f133b302e6fbc03787fa4be40806066acc7)]:
  - @kubb/core@4.5.4
  - @kubb/plugin-oas@4.5.4
  - @kubb/plugin-ts@4.5.4
  - @kubb/oas@4.5.4

## 4.5.3

### Patch Changes

- Updated dependencies [[`7c6235d`](https://github.com/kubb-labs/kubb/commit/7c6235da0bdd6a61091ef296f80f9bc136fcf7d2)]:
  - @kubb/plugin-oas@4.5.3
  - @kubb/plugin-ts@4.5.3
  - @kubb/core@4.5.3
  - @kubb/oas@4.5.3

## 4.5.2

### Patch Changes

- Updated dependencies [[`56207b9`](https://github.com/kubb-labs/kubb/commit/56207b9b36cad9ccef190fe68716c3d78bb257c8)]:
  - @kubb/core@4.5.2
  - @kubb/plugin-oas@4.5.2
  - @kubb/plugin-ts@4.5.2
  - @kubb/oas@4.5.2

## 4.5.1

### Patch Changes

- [#1978](https://github.com/kubb-labs/kubb/pull/1978) [`39b713a`](https://github.com/kubb-labs/kubb/commit/39b713aaa9917a5d9def277a0215f14e28f3c67f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Query parameter object with all parameters defaulting incorrectly marked as optional in Zod

- Updated dependencies []:
  - @kubb/core@4.5.1
  - @kubb/oas@4.5.1
  - @kubb/plugin-oas@4.5.1
  - @kubb/plugin-ts@4.5.1

## 4.5.0

### Minor Changes

- [#1970](https://github.com/kubb-labs/kubb/pull/1970) [`7152039`](https://github.com/kubb-labs/kubb/commit/71520392cde27ff58bcbead3930e8f3e38b3be86) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove @kubb dependencies

### Patch Changes

- [#1976](https://github.com/kubb-labs/kubb/pull/1976) [`2512b5f`](https://github.com/kubb-labs/kubb/commit/2512b5f8a8216e35886cf4aede9311150f6ba0e8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add z.lazy for every reference but use get(){} syntax when using Zod v4 in z.object

- [#1974](https://github.com/kubb-labs/kubb/pull/1974) [`4c964fa`](https://github.com/kubb-labs/kubb/commit/4c964fa89bf0b9dceae615895a6153d4fe777974) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - zod schema is not adding `.max` anymore

- Updated dependencies [[`2512b5f`](https://github.com/kubb-labs/kubb/commit/2512b5f8a8216e35886cf4aede9311150f6ba0e8), [`4c964fa`](https://github.com/kubb-labs/kubb/commit/4c964fa89bf0b9dceae615895a6153d4fe777974), [`2fc52bb`](https://github.com/kubb-labs/kubb/commit/2fc52bba8d537d8a50de1fd57656cdcf4aadbda1), [`7152039`](https://github.com/kubb-labs/kubb/commit/71520392cde27ff58bcbead3930e8f3e38b3be86)]:
  - @kubb/plugin-oas@4.5.0
  - @kubb/core@4.5.0
  - @kubb/plugin-ts@4.5.0
  - @kubb/oas@4.5.0

## 4.4.1

### Patch Changes

- [#1963](https://github.com/kubb-labs/kubb/pull/1963) [`75d0730`](https://github.com/kubb-labs/kubb/commit/75d0730ac261332442a70ee056a0b91acc56db6d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Fabric to get latest changes

- Updated dependencies [[`75d0730`](https://github.com/kubb-labs/kubb/commit/75d0730ac261332442a70ee056a0b91acc56db6d)]:
  - @kubb/plugin-oas@4.4.1
  - @kubb/plugin-ts@4.4.1
  - @kubb/core@4.4.1
  - @kubb/oas@4.4.1

## 4.4.0

### Minor Changes

- [#1961](https://github.com/kubb-labs/kubb/pull/1961) [`bed6f9c`](https://github.com/kubb-labs/kubb/commit/bed6f9cf482ad4bbd2119c9de38f1184227b82cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of Kubb react in favor of using `@kubb/react-fabric`

### Patch Changes

- Updated dependencies [[`25bf2e7`](https://github.com/kubb-labs/kubb/commit/25bf2e7f54feeaf2341701fee2a2a819ae8d143d), [`bed6f9c`](https://github.com/kubb-labs/kubb/commit/bed6f9cf482ad4bbd2119c9de38f1184227b82cc)]:
  - @kubb/core@4.4.0
  - @kubb/plugin-oas@4.4.0
  - @kubb/plugin-ts@4.4.0
  - @kubb/oas@4.4.0

## 4.3.1

### Patch Changes

- [#1953](https://github.com/kubb-labs/kubb/pull/1953) [`6b6f5b0`](https://github.com/kubb-labs/kubb/commit/6b6f5b0d20ddc7b42b2fd9daf8cb1483d2c3af92) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - update PeerDependencies @kubb/react

- Updated dependencies [[`6b6f5b0`](https://github.com/kubb-labs/kubb/commit/6b6f5b0d20ddc7b42b2fd9daf8cb1483d2c3af92)]:
  - @kubb/plugin-oas@4.3.1
  - @kubb/plugin-ts@4.3.1
  - @kubb/core@4.3.1
  - @kubb/oas@4.3.1
  - @kubb/react@4.3.1

## 4.3.0

### Minor Changes

- [#1946](https://github.com/kubb-labs/kubb/pull/1946) [`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c) Thanks [@blackravenx](https://github.com/blackravenx)! - add exclusive minimum and maximum support in schema generator and parser

### Patch Changes

- Updated dependencies [[`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c), [`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c)]:
  - @kubb/plugin-oas@4.3.0
  - @kubb/plugin-ts@4.3.0
  - @kubb/core@4.3.0
  - @kubb/oas@4.3.0
  - @kubb/react@4.3.0

## 4.2.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.2.2
  - @kubb/oas@4.2.2
  - @kubb/plugin-oas@4.2.2
  - @kubb/plugin-ts@4.2.2
  - @kubb/react@4.2.2

## 4.2.1

### Patch Changes

- Updated dependencies [[`945f689`](https://github.com/kubb-labs/kubb/commit/945f689c64371fa06aaa5772974420d712f17619)]:
  - @kubb/core@4.2.1
  - @kubb/plugin-oas@4.2.1
  - @kubb/plugin-ts@4.2.1
  - @kubb/oas@4.2.1
  - @kubb/react@4.2.1

## 4.2.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.2.0
  - @kubb/oas@4.2.0
  - @kubb/plugin-oas@4.2.0
  - @kubb/plugin-ts@4.2.0
  - @kubb/react@4.2.0

## 4.1.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.4
  - @kubb/oas@4.1.4
  - @kubb/parser-ts@4.1.4
  - @kubb/plugin-oas@4.1.4
  - @kubb/plugin-ts@4.1.4
  - @kubb/react@4.1.4

## 4.1.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.3
  - @kubb/oas@4.1.3
  - @kubb/parser-ts@4.1.3
  - @kubb/plugin-oas@4.1.3
  - @kubb/plugin-ts@4.1.3
  - @kubb/react@4.1.3

## 4.1.2

### Patch Changes

- [`0754cdb`](https://github.com/kubb-labs/kubb/commit/0754cdbcfba08b6de3940f26e265206a6597527a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - url should also set max and min

- Updated dependencies [[`acf033c`](https://github.com/kubb-labs/kubb/commit/acf033c7a2540741e57ab130c6ad94bcdbcf354c)]:
  - @kubb/core@4.1.2
  - @kubb/plugin-oas@4.1.2
  - @kubb/plugin-ts@4.1.2
  - @kubb/react@4.1.2
  - @kubb/oas@4.1.2
  - @kubb/parser-ts@4.1.2

## 4.1.1

### Patch Changes

- [#1901](https://github.com/kubb-labs/kubb/pull/1901) [`2c8882b`](https://github.com/kubb-labs/kubb/commit/2c8882ba3652dabc662660578072d9c0b9abd071) Thanks [@lambdank](https://github.com/lambdank)! - Recursive fields now use string literals

- Updated dependencies []:
  - @kubb/core@4.1.1
  - @kubb/oas@4.1.1
  - @kubb/parser-ts@4.1.1
  - @kubb/plugin-oas@4.1.1
  - @kubb/plugin-ts@4.1.1
  - @kubb/react@4.1.1

## 4.1.0

### Patch Changes

- [`c70ef78`](https://github.com/kubb-labs/kubb/commit/c70ef78d1dd9479f9459a5dcb710505515e2c7c6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of `z.ZodType` when using Zod v4

- Updated dependencies []:
  - @kubb/core@4.1.0
  - @kubb/oas@4.1.0
  - @kubb/parser-ts@4.1.0
  - @kubb/plugin-oas@4.1.0
  - @kubb/plugin-ts@4.1.0
  - @kubb/react@4.1.0

## 4.0.2

### Patch Changes

- [`fe675c6`](https://github.com/kubb-labs/kubb/commit/fe675c66ba624339bccfbba3ab75c8acadeca239) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Escape omit keys

- Updated dependencies []:
  - @kubb/core@4.0.2
  - @kubb/oas@4.0.2
  - @kubb/parser-ts@4.0.2
  - @kubb/plugin-oas@4.0.2
  - @kubb/plugin-ts@4.0.2
  - @kubb/react@4.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [[`c531bb9`](https://github.com/kubb-labs/kubb/commit/c531bb9c898c8974c74a80e3c65ac3ea7229538b)]:
  - @kubb/plugin-ts@4.0.1
  - @kubb/core@4.0.1
  - @kubb/oas@4.0.1
  - @kubb/parser-ts@4.0.1
  - @kubb/plugin-oas@4.0.1
  - @kubb/react@4.0.1

## 4.0.0

### Patch Changes

- Updated dependencies [[`1468999`](https://github.com/kubb-labs/kubb/commit/1468999cbf23df2d4e7ab6debcaa9a7421b88bbb)]:
  - @kubb/core@4.0.0
  - @kubb/plugin-ts@4.0.0
  - @kubb/plugin-oas@4.0.0
  - @kubb/react@4.0.0
  - @kubb/oas@4.0.0
  - @kubb/parser-ts@4.0.0

## 3.18.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.18.3
  - @kubb/oas@3.18.3
  - @kubb/parser-ts@3.18.3
  - @kubb/plugin-oas@3.18.3
  - @kubb/plugin-ts@3.18.3
  - @kubb/react@3.18.3

## 3.18.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.18.2
  - @kubb/oas@3.18.2
  - @kubb/parser-ts@3.18.2
  - @kubb/plugin-oas@3.18.2
  - @kubb/plugin-ts@3.18.2
  - @kubb/react@3.18.2

## 3.18.1

### Patch Changes

- Updated dependencies [[`7990392`](https://github.com/kubb-labs/kubb/commit/7990392d5174e3d1886ba77c7f7bf6c926943e1b)]:
  - @kubb/parser-ts@3.18.1
  - @kubb/core@3.18.1
  - @kubb/plugin-ts@3.18.1
  - @kubb/react@3.18.1
  - @kubb/plugin-oas@3.18.1
  - @kubb/oas@3.18.1

## 3.17.1

### Patch Changes

- [`5362b0f`](https://github.com/kubb-labs/kubb/commit/5362b0f93ee9fa2ca68d58de57c03d3573d2cdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Escaping regex correctly by using `new RegExp().source` behind the scenes

- Updated dependencies [[`5362b0f`](https://github.com/kubb-labs/kubb/commit/5362b0f93ee9fa2ca68d58de57c03d3573d2cdfb)]:
  - @kubb/core@3.17.1
  - @kubb/plugin-oas@3.17.1
  - @kubb/plugin-ts@3.17.1
  - @kubb/react@3.17.1
  - @kubb/oas@3.17.1
  - @kubb/parser-ts@3.17.1

## 3.17.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.17.0
  - @kubb/oas@3.17.0
  - @kubb/parser-ts@3.17.0
  - @kubb/plugin-oas@3.17.0
  - @kubb/plugin-ts@3.17.0
  - @kubb/react@3.17.0

## 3.16.4

### Patch Changes

- [#1782](https://github.com/kubb-labs/kubb/pull/1782) [`ce6ebfc`](https://github.com/kubb-labs/kubb/commit/ce6ebfc959229a92b9f779744d9f6556861a5ba1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - toZod support for Zod v4

- Updated dependencies []:
  - @kubb/core@3.16.4
  - @kubb/oas@3.16.4
  - @kubb/parser-ts@3.16.4
  - @kubb/plugin-oas@3.16.4
  - @kubb/plugin-ts@3.16.4
  - @kubb/react@3.16.4

## 3.16.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.16.3
  - @kubb/oas@3.16.3
  - @kubb/parser-ts@3.16.3
  - @kubb/plugin-oas@3.16.3
  - @kubb/plugin-ts@3.16.3
  - @kubb/react@3.16.3

## 3.16.2

### Patch Changes

- Updated dependencies [[`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7), [`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7)]:
  - @kubb/plugin-ts@3.16.2
  - @kubb/core@3.16.2
  - @kubb/oas@3.16.2
  - @kubb/parser-ts@3.16.2
  - @kubb/plugin-oas@3.16.2
  - @kubb/react@3.16.2

## 3.16.1

### Patch Changes

- Updated dependencies [[`e51db4c`](https://github.com/kubb-labs/kubb/commit/e51db4c77b3bb7e044382d2b19400262e927cd3a)]:
  - @kubb/plugin-oas@3.16.1
  - @kubb/plugin-ts@3.16.1
  - @kubb/core@3.16.1
  - @kubb/oas@3.16.1
  - @kubb/parser-ts@3.16.1
  - @kubb/react@3.16.1

## 3.16.0

### Patch Changes

- Updated dependencies [[`c7360e8`](https://github.com/kubb-labs/kubb/commit/c7360e879436d035229ade7afc2f2870e0538a89)]:
  - @kubb/core@3.16.0
  - @kubb/oas@3.16.0
  - @kubb/plugin-oas@3.16.0
  - @kubb/plugin-ts@3.16.0
  - @kubb/react@3.16.0
  - @kubb/parser-ts@3.16.0

## 3.15.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.15.1
  - @kubb/oas@3.15.1
  - @kubb/parser-ts@3.15.1
  - @kubb/plugin-oas@3.15.1
  - @kubb/plugin-ts@3.15.1
  - @kubb/react@3.15.1

## 3.15.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.15.0
  - @kubb/oas@3.15.0
  - @kubb/parser-ts@3.15.0
  - @kubb/plugin-oas@3.15.0
  - @kubb/plugin-ts@3.15.0
  - @kubb/react@3.15.0

## 3.14.4

### Patch Changes

- Updated dependencies [[`18572ff`](https://github.com/kubb-labs/kubb/commit/18572ff28378e8ac9bee5157a71ab2cc7d89d612)]:
  - @kubb/plugin-oas@3.14.4
  - @kubb/plugin-ts@3.14.4
  - @kubb/core@3.14.4
  - @kubb/oas@3.14.4
  - @kubb/parser-ts@3.14.4
  - @kubb/react@3.14.4

## 3.14.3

### Patch Changes

- Updated dependencies [[`2376899`](https://github.com/kubb-labs/kubb/commit/2376899898e92483945e48c7bbca2398d3b8ac9c), [`2376899`](https://github.com/kubb-labs/kubb/commit/2376899898e92483945e48c7bbca2398d3b8ac9c), [`991249c`](https://github.com/kubb-labs/kubb/commit/991249c18e86c6ebdfef3912de44cbfaa81b6891)]:
  - @kubb/plugin-oas@3.14.3
  - @kubb/core@3.14.3
  - @kubb/plugin-ts@3.14.3
  - @kubb/react@3.14.3
  - @kubb/oas@3.14.3
  - @kubb/parser-ts@3.14.3

## 3.14.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.14.2
  - @kubb/oas@3.14.2
  - @kubb/parser-ts@3.14.2
  - @kubb/plugin-oas@3.14.2
  - @kubb/plugin-ts@3.14.2
  - @kubb/react@3.14.2

## 3.14.1

### Patch Changes

- Updated dependencies [[`b48928e`](https://github.com/kubb-labs/kubb/commit/b48928e0256f6a5870e7f01e2b9a4419f37cf9bd)]:
  - @kubb/parser-ts@3.14.1
  - @kubb/core@3.14.1
  - @kubb/plugin-ts@3.14.1
  - @kubb/react@3.14.1
  - @kubb/plugin-oas@3.14.1
  - @kubb/oas@3.14.1

## 3.14.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.14.0
  - @kubb/oas@3.14.0
  - @kubb/parser-ts@3.14.0
  - @kubb/plugin-oas@3.14.0
  - @kubb/plugin-ts@3.14.0
  - @kubb/react@3.14.0

## 3.13.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.13.2
  - @kubb/plugin-oas@3.13.2
  - @kubb/plugin-ts@3.13.2
  - @kubb/react@3.13.2
  - @kubb/oas@3.13.2
  - @kubb/parser-ts@3.13.2

## 3.13.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.13.1
  - @kubb/oas@3.13.1
  - @kubb/parser-ts@3.13.1
  - @kubb/plugin-oas@3.13.1
  - @kubb/plugin-ts@3.13.1
  - @kubb/react@3.13.1

## 3.13.0

### Minor Changes

- [`d875cd8`](https://github.com/kubb-labs/kubb/commit/d875cd81d443cb6258011b7f5fd918e220deaf53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Adds `emptySchemaType`. It is used whenever schema is "empty" and defaults to the value of unknownType when not specified which maintains backwards compatibility.

### Patch Changes

- Updated dependencies [[`d875cd8`](https://github.com/kubb-labs/kubb/commit/d875cd81d443cb6258011b7f5fd918e220deaf53)]:
  - @kubb/plugin-ts@3.13.0
  - @kubb/core@3.13.0
  - @kubb/oas@3.13.0
  - @kubb/parser-ts@3.13.0
  - @kubb/plugin-oas@3.13.0
  - @kubb/react@3.13.0

## 3.12.2

### Patch Changes

- Updated dependencies [[`74e2203`](https://github.com/kubb-labs/kubb/commit/74e2203a91becf5728b18c979247075332dcb660)]:
  - @kubb/core@3.12.2
  - @kubb/plugin-oas@3.12.2
  - @kubb/plugin-ts@3.12.2
  - @kubb/react@3.12.2
  - @kubb/oas@3.12.2
  - @kubb/parser-ts@3.12.2

## 3.12.1

### Patch Changes

- [`517fedc`](https://github.com/kubb-labs/kubb/commit/517fedc6e1adc748ae1768072bc6823c243bcde5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct v4 imports when no importPath is defined

- Updated dependencies []:
  - @kubb/core@3.12.1
  - @kubb/oas@3.12.1
  - @kubb/parser-ts@3.12.1
  - @kubb/plugin-oas@3.12.1
  - @kubb/plugin-ts@3.12.1
  - @kubb/react@3.12.1

## 3.12.0

### Minor Changes

- [`2ba42c5`](https://github.com/kubb-labs/kubb/commit/2ba42c5603e037b0a324c3b720e7b6505daf9acf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - full support for Zod v4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.12.0
  - @kubb/oas@3.12.0
  - @kubb/parser-ts@3.12.0
  - @kubb/plugin-oas@3.12.0
  - @kubb/plugin-ts@3.12.0
  - @kubb/react@3.12.0

## 3.11.1

### Patch Changes

- [#1751](https://github.com/kubb-labs/kubb/pull/1751) [`5400e56`](https://github.com/kubb-labs/kubb/commit/5400e56fd866dbee721cd2dcbdb288088c58d990) Thanks [@rmachado-studocu](https://github.com/rmachado-studocu)! - fix(plugin-zod): avoids converting float values to integers

- Updated dependencies []:
  - @kubb/core@3.11.1
  - @kubb/oas@3.11.1
  - @kubb/parser-ts@3.11.1
  - @kubb/plugin-oas@3.11.1
  - @kubb/plugin-ts@3.11.1
  - @kubb/react@3.11.1

## 3.11.0

### Patch Changes

- [`13189ee`](https://github.com/kubb-labs/kubb/commit/13189ee0c7b297cc42cf9a7d476780ff7e357efe) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - enums of type "number" are parsed to integers

- Updated dependencies [[`55de3d2`](https://github.com/kubb-labs/kubb/commit/55de3d2758ce4957882243ad70d3168d3c41ff40)]:
  - @kubb/plugin-oas@3.11.0
  - @kubb/plugin-ts@3.11.0
  - @kubb/core@3.11.0
  - @kubb/oas@3.11.0
  - @kubb/parser-ts@3.11.0
  - @kubb/react@3.11.0

## 3.10.15

### Patch Changes

- Updated dependencies [[`db73926`](https://github.com/kubb-labs/kubb/commit/db73926f46739e598244bedc52f466591b2d7320)]:
  - @kubb/plugin-ts@3.10.15
  - @kubb/core@3.10.15
  - @kubb/oas@3.10.15
  - @kubb/parser-ts@3.10.15
  - @kubb/plugin-oas@3.10.15
  - @kubb/react@3.10.15

## 3.10.14

### Patch Changes

- Updated dependencies [[`17ebfce`](https://github.com/kubb-labs/kubb/commit/17ebfce849874784aa0625310eae17c8574528b3)]:
  - @kubb/plugin-ts@3.10.14
  - @kubb/core@3.10.14
  - @kubb/oas@3.10.14
  - @kubb/parser-ts@3.10.14
  - @kubb/plugin-oas@3.10.14
  - @kubb/react@3.10.14

## 3.10.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.13
  - @kubb/oas@3.10.13
  - @kubb/parser-ts@3.10.13
  - @kubb/plugin-oas@3.10.13
  - @kubb/plugin-ts@3.10.13
  - @kubb/react@3.10.13

## 3.10.12

### Patch Changes

- [#1724](https://github.com/kubb-labs/kubb/pull/1724) [`90f78c2`](https://github.com/kubb-labs/kubb/commit/90f78c2bfbc77ec8838e8e82bc521e7b24cecf65) Thanks [@SCdF](https://github.com/SCdF)! - query parameter objects are no longer optional if at least one parameter is defaulted

- Updated dependencies []:
  - @kubb/core@3.10.12
  - @kubb/oas@3.10.12
  - @kubb/parser-ts@3.10.12
  - @kubb/plugin-oas@3.10.12
  - @kubb/plugin-ts@3.10.12
  - @kubb/react@3.10.12

## 3.10.11

### Patch Changes

- [#1714](https://github.com/kubb-labs/kubb/pull/1714) [`bec329e`](https://github.com/kubb-labs/kubb/commit/bec329e79b7ff25f9b5289211e412b52b2a23492) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - update parser to include latest v4 of Zod

- Updated dependencies [[`e666e9a`](https://github.com/kubb-labs/kubb/commit/e666e9a4a038864f1d9e87a916108b291028b42b)]:
  - @kubb/plugin-oas@3.10.11
  - @kubb/plugin-ts@3.10.11
  - @kubb/core@3.10.11
  - @kubb/oas@3.10.11
  - @kubb/parser-ts@3.10.11
  - @kubb/react@3.10.11

## 3.10.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.10
  - @kubb/oas@3.10.10
  - @kubb/parser-ts@3.10.10
  - @kubb/plugin-oas@3.10.10
  - @kubb/plugin-ts@3.10.10
  - @kubb/react@3.10.10

## 3.10.9

### Patch Changes

- [#1709](https://github.com/kubb-labs/kubb/pull/1709) [`be0b8c2`](https://github.com/kubb-labs/kubb/commit/be0b8c27aee3f86bd29320fc008afe24f78856c4) Thanks [@SCdF](https://github.com/SCdF)! - always coerce numbers and dates in query and path parameters

- Updated dependencies []:
  - @kubb/core@3.10.9
  - @kubb/oas@3.10.9
  - @kubb/parser-ts@3.10.9
  - @kubb/plugin-oas@3.10.9
  - @kubb/plugin-ts@3.10.9
  - @kubb/react@3.10.9

## 3.10.8

### Patch Changes

- Updated dependencies [[`23a6e72`](https://github.com/kubb-labs/kubb/commit/23a6e72c7288bb8385707f98ef5da6d4b0339016)]:
  - @kubb/plugin-oas@3.10.8
  - @kubb/plugin-ts@3.10.8
  - @kubb/core@3.10.8
  - @kubb/oas@3.10.8
  - @kubb/parser-ts@3.10.8
  - @kubb/react@3.10.8

## 3.10.7

### Patch Changes

- Updated dependencies [[`f7d5447`](https://github.com/kubb-labs/kubb/commit/f7d54477b8d504a8f5237b70ff7978699556500f)]:
  - @kubb/core@3.10.7
  - @kubb/plugin-oas@3.10.7
  - @kubb/plugin-ts@3.10.7
  - @kubb/react@3.10.7
  - @kubb/oas@3.10.7
  - @kubb/parser-ts@3.10.7

## 3.10.6

### Patch Changes

- Updated dependencies [[`7be571a`](https://github.com/kubb-labs/kubb/commit/7be571aa4ceffb2e18dff1e81b81efa37fef0cc3)]:
  - @kubb/plugin-oas@3.10.6
  - @kubb/parser-ts@3.10.6
  - @kubb/plugin-ts@3.10.6
  - @kubb/core@3.10.6
  - @kubb/react@3.10.6
  - @kubb/fs@3.10.6
  - @kubb/oas@3.10.6

## 3.10.5

### Patch Changes

- Updated dependencies [[`4eba848`](https://github.com/kubb-labs/kubb/commit/4eba848da4ab06dbe6abd6f601a4963613db6339)]:
  - @kubb/plugin-oas@3.10.5
  - @kubb/plugin-ts@3.10.5
  - @kubb/core@3.10.5
  - @kubb/fs@3.10.5
  - @kubb/oas@3.10.5
  - @kubb/parser-ts@3.10.5
  - @kubb/react@3.10.5

## 3.10.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.4
  - @kubb/fs@3.10.4
  - @kubb/oas@3.10.4
  - @kubb/parser-ts@3.10.4
  - @kubb/plugin-oas@3.10.4
  - @kubb/plugin-ts@3.10.4
  - @kubb/react@3.10.4

## 3.10.3

### Patch Changes

- Updated dependencies [[`da564ab`](https://github.com/kubb-labs/kubb/commit/da564abbf8f8e830b42f3ea39f69bc3494e796c2)]:
  - @kubb/plugin-oas@3.10.3
  - @kubb/plugin-ts@3.10.3
  - @kubb/core@3.10.3
  - @kubb/fs@3.10.3
  - @kubb/oas@3.10.3
  - @kubb/parser-ts@3.10.3
  - @kubb/react@3.10.3

## 3.10.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.2
  - @kubb/fs@3.10.2
  - @kubb/oas@3.10.2
  - @kubb/parser-ts@3.10.2
  - @kubb/plugin-oas@3.10.2
  - @kubb/plugin-ts@3.10.2
  - @kubb/react@3.10.2

## 3.10.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.1
  - @kubb/fs@3.10.1
  - @kubb/oas@3.10.1
  - @kubb/parser-ts@3.10.1
  - @kubb/plugin-oas@3.10.1
  - @kubb/plugin-ts@3.10.1
  - @kubb/react@3.10.1

## 3.10.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.0
  - @kubb/fs@3.10.0
  - @kubb/oas@3.10.0
  - @kubb/parser-ts@3.10.0
  - @kubb/plugin-oas@3.10.0
  - @kubb/plugin-ts@3.10.0
  - @kubb/react@3.10.0

## 3.9.5

### Patch Changes

- Updated dependencies [[`cd36453`](https://github.com/kubb-labs/kubb/commit/cd364531aff4fa0956584234bf04ad105c27baa7)]:
  - @kubb/plugin-oas@3.9.5
  - @kubb/plugin-ts@3.9.5
  - @kubb/core@3.9.5
  - @kubb/fs@3.9.5
  - @kubb/oas@3.9.5
  - @kubb/parser-ts@3.9.5
  - @kubb/react@3.9.5

## 3.9.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.9.4
  - @kubb/fs@3.9.4
  - @kubb/oas@3.9.4
  - @kubb/parser-ts@3.9.4
  - @kubb/plugin-oas@3.9.4
  - @kubb/plugin-ts@3.9.4
  - @kubb/react@3.9.4

## 3.9.3

### Patch Changes

- Updated dependencies [[`208da32`](https://github.com/kubb-labs/kubb/commit/208da32045557dbb32a739ea0031d67848e59928)]:
  - @kubb/plugin-ts@3.9.3
  - @kubb/core@3.9.3
  - @kubb/fs@3.9.3
  - @kubb/oas@3.9.3
  - @kubb/parser-ts@3.9.3
  - @kubb/plugin-oas@3.9.3
  - @kubb/react@3.9.3

## 3.9.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.9.2
  - @kubb/fs@3.9.2
  - @kubb/oas@3.9.2
  - @kubb/parser-ts@3.9.2
  - @kubb/plugin-oas@3.9.2
  - @kubb/plugin-ts@3.9.2
  - @kubb/react@3.9.2

## 3.9.1

### Patch Changes

- [#1648](https://github.com/kubb-labs/kubb/pull/1648) [`ea3f531`](https://github.com/kubb-labs/kubb/commit/ea3f531f9abacbfb4f046c48f927fab67c882253) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - reduce any's being used

- Updated dependencies [[`ea3f531`](https://github.com/kubb-labs/kubb/commit/ea3f531f9abacbfb4f046c48f927fab67c882253)]:
  - @kubb/plugin-ts@3.9.1
  - @kubb/core@3.9.1
  - @kubb/fs@3.9.1
  - @kubb/oas@3.9.1
  - @kubb/parser-ts@3.9.1
  - @kubb/plugin-oas@3.9.1
  - @kubb/react@3.9.1

## 3.9.0

### Patch Changes

- Updated dependencies [[`f8cfede`](https://github.com/kubb-labs/kubb/commit/f8cfedee78bb3ff81ba0dcc8e68dc9172913dbe0)]:
  - @kubb/plugin-oas@3.9.0
  - @kubb/plugin-ts@3.9.0
  - @kubb/core@3.9.0
  - @kubb/react@3.9.0
  - @kubb/fs@3.9.0
  - @kubb/oas@3.9.0
  - @kubb/parser-ts@3.9.0

## 3.8.1

### Patch Changes

- [#1642](https://github.com/kubb-labs/kubb/pull/1642) [`b6df4d9`](https://github.com/kubb-labs/kubb/commit/b6df4d90d28e310755fd282495426f035470a7d3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support for Zod v4(beta)

- Updated dependencies []:
  - @kubb/core@3.8.1
  - @kubb/fs@3.8.1
  - @kubb/oas@3.8.1
  - @kubb/parser-ts@3.8.1
  - @kubb/plugin-oas@3.8.1
  - @kubb/plugin-ts@3.8.1
  - @kubb/react@3.8.1

## 3.8.0

### Patch Changes

- Updated dependencies [[`f7c5bb8`](https://github.com/kubb-labs/kubb/commit/f7c5bb8992c47333d8529e4494591c2029abd28a)]:
  - @kubb/react@3.8.0
  - @kubb/plugin-oas@3.8.0
  - @kubb/plugin-ts@3.8.0
  - @kubb/core@3.8.0
  - @kubb/fs@3.8.0
  - @kubb/oas@3.8.0
  - @kubb/parser-ts@3.8.0

## 3.7.7

### Patch Changes

- Updated dependencies [[`1d415d7`](https://github.com/kubb-labs/kubb/commit/1d415d77370125c9110ea478850c7e8f4e36c13f)]:
  - @kubb/plugin-oas@3.7.7
  - @kubb/plugin-ts@3.7.7
  - @kubb/core@3.7.7
  - @kubb/fs@3.7.7
  - @kubb/oas@3.7.7
  - @kubb/parser-ts@3.7.7
  - @kubb/react@3.7.7

## 3.7.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.6
  - @kubb/fs@3.7.6
  - @kubb/oas@3.7.6
  - @kubb/parser-ts@3.7.6
  - @kubb/plugin-oas@3.7.6
  - @kubb/plugin-ts@3.7.6
  - @kubb/react@3.7.6

## 3.7.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.5
  - @kubb/fs@3.7.5
  - @kubb/oas@3.7.5
  - @kubb/parser-ts@3.7.5
  - @kubb/plugin-oas@3.7.5
  - @kubb/plugin-ts@3.7.5
  - @kubb/react@3.7.5

## 3.7.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.4
  - @kubb/fs@3.7.4
  - @kubb/oas@3.7.4
  - @kubb/parser-ts@3.7.4
  - @kubb/plugin-oas@3.7.4
  - @kubb/plugin-ts@3.7.4
  - @kubb/react@3.7.4

## 3.7.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.3
  - @kubb/fs@3.7.3
  - @kubb/oas@3.7.3
  - @kubb/parser-ts@3.7.3
  - @kubb/plugin-oas@3.7.3
  - @kubb/plugin-ts@3.7.3
  - @kubb/react@3.7.3

## 3.7.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.2
  - @kubb/fs@3.7.2
  - @kubb/oas@3.7.2
  - @kubb/parser-ts@3.7.2
  - @kubb/plugin-oas@3.7.2
  - @kubb/plugin-ts@3.7.2
  - @kubb/react@3.7.2

## 3.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.1
  - @kubb/fs@3.7.1
  - @kubb/oas@3.7.1
  - @kubb/parser-ts@3.7.1
  - @kubb/plugin-oas@3.7.1
  - @kubb/plugin-ts@3.7.1
  - @kubb/react@3.7.1

## 3.7.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.0
  - @kubb/fs@3.7.0
  - @kubb/oas@3.7.0
  - @kubb/parser-ts@3.7.0
  - @kubb/plugin-oas@3.7.0
  - @kubb/plugin-ts@3.7.0
  - @kubb/react@3.7.0

## 3.6.5

### Patch Changes

- [`27739c3`](https://github.com/kubb-labs/kubb/commit/27739c350cd9406cb86fbe58e308ccd628e5635c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - zod omit instead of z.never

- Updated dependencies []:
  - @kubb/core@3.6.5
  - @kubb/fs@3.6.5
  - @kubb/oas@3.6.5
  - @kubb/parser-ts@3.6.5
  - @kubb/plugin-oas@3.6.5
  - @kubb/plugin-ts@3.6.5
  - @kubb/react@3.6.5

## 3.6.4

### Patch Changes

- Updated dependencies [[`114716a`](https://github.com/kubb-labs/kubb/commit/114716ae2a4e93f8e41f8c7c03cd6b5d71620cec)]:
  - @kubb/oas@3.6.4
  - @kubb/plugin-oas@3.6.4
  - @kubb/plugin-ts@3.6.4
  - @kubb/core@3.6.4
  - @kubb/fs@3.6.4
  - @kubb/parser-ts@3.6.4
  - @kubb/react@3.6.4

## 3.6.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.6.3
  - @kubb/fs@3.6.3
  - @kubb/oas@3.6.3
  - @kubb/parser-ts@3.6.3
  - @kubb/plugin-oas@3.6.3
  - @kubb/plugin-ts@3.6.3
  - @kubb/react@3.6.3

## 3.6.2

### Patch Changes

- [`3069971`](https://github.com/kubb-labs/kubb/commit/3069971677df4c07da161e94eececf697e4f39d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - handling circular dependency properly when using `ToZod` helper

- Updated dependencies []:
  - @kubb/core@3.6.2
  - @kubb/fs@3.6.2
  - @kubb/oas@3.6.2
  - @kubb/parser-ts@3.6.2
  - @kubb/plugin-oas@3.6.2
  - @kubb/plugin-ts@3.6.2
  - @kubb/react@3.6.2

## 3.6.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.6.1
  - @kubb/fs@3.6.1
  - @kubb/oas@3.6.1
  - @kubb/parser-ts@3.6.1
  - @kubb/plugin-oas@3.6.1
  - @kubb/plugin-ts@3.6.1
  - @kubb/react@3.6.1

## 3.6.0

### Minor Changes

- [#1563](https://github.com/kubb-labs/kubb/pull/1563) [`a528a46`](https://github.com/kubb-labs/kubb/commit/a528a460dfaecba6b24f9411826942f1cb813e8b) Thanks [@msutkowski](https://github.com/msutkowski)! - Adds wrapOutput option to allow for further customizing the generated zod schemas

### Patch Changes

- Updated dependencies [[`e48aa64`](https://github.com/kubb-labs/kubb/commit/e48aa6483c023ac988f71a6642a797b09f67d177)]:
  - @kubb/oas@3.6.0
  - @kubb/plugin-oas@3.6.0
  - @kubb/plugin-ts@3.6.0
  - @kubb/core@3.6.0
  - @kubb/fs@3.6.0
  - @kubb/parser-ts@3.6.0
  - @kubb/react@3.6.0

## 3.5.13

### Patch Changes

- Updated dependencies [[`09ed7ba`](https://github.com/kubb-labs/kubb/commit/09ed7ba9d585dabca249a0cddd18c8a0dce6f5e1)]:
  - @kubb/parser-ts@3.5.13
  - @kubb/plugin-ts@3.5.13
  - @kubb/oas@3.5.13
  - @kubb/core@3.5.13
  - @kubb/react@3.5.13
  - @kubb/plugin-oas@3.5.13
  - @kubb/fs@3.5.13

## 3.5.12

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.12
  - @kubb/fs@3.5.12
  - @kubb/oas@3.5.12
  - @kubb/parser-ts@3.5.12
  - @kubb/plugin-oas@3.5.12
  - @kubb/plugin-ts@3.5.12
  - @kubb/react@3.5.12

## 3.5.11

### Patch Changes

- [#1557](https://github.com/kubb-labs/kubb/pull/1557) [`860aeae`](https://github.com/kubb-labs/kubb/commit/860aeae0ed57d05a03d08560292bbddc26b83ba5) Thanks [@nicholaschiang](https://github.com/nicholaschiang)! - Including and excluding tags now matches any tag, instead of just the first one.

- Updated dependencies [[`860aeae`](https://github.com/kubb-labs/kubb/commit/860aeae0ed57d05a03d08560292bbddc26b83ba5)]:
  - @kubb/core@3.5.11
  - @kubb/fs@3.5.11
  - @kubb/oas@3.5.11
  - @kubb/parser-ts@3.5.11
  - @kubb/plugin-oas@3.5.11
  - @kubb/plugin-ts@3.5.11
  - @kubb/react@3.5.11

## 3.5.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.10
  - @kubb/fs@3.5.10
  - @kubb/oas@3.5.10
  - @kubb/parser-ts@3.5.10
  - @kubb/plugin-oas@3.5.10
  - @kubb/plugin-ts@3.5.10
  - @kubb/react@3.5.10

## 3.5.9

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.9
  - @kubb/fs@3.5.9
  - @kubb/oas@3.5.9
  - @kubb/parser-ts@3.5.9
  - @kubb/plugin-oas@3.5.9
  - @kubb/plugin-ts@3.5.9
  - @kubb/react@3.5.9

## 3.5.8

### Patch Changes

- [`24d9e13`](https://github.com/kubb-labs/kubb/commit/24d9e131e360dcb31e16f8978f0c0cc226002288) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support custom `contentType` per plugin

- Updated dependencies [[`24d9e13`](https://github.com/kubb-labs/kubb/commit/24d9e131e360dcb31e16f8978f0c0cc226002288)]:
  - @kubb/plugin-oas@3.5.8
  - @kubb/plugin-ts@3.5.8
  - @kubb/core@3.5.8
  - @kubb/fs@3.5.8
  - @kubb/oas@3.5.8
  - @kubb/parser-ts@3.5.8
  - @kubb/react@3.5.8

## 3.5.7

### Patch Changes

- Updated dependencies [[`3dec170`](https://github.com/kubb-labs/kubb/commit/3dec170dc38013bbcff625eff9de0a75da05f80e)]:
  - @kubb/react@3.5.7
  - @kubb/core@3.5.7
  - @kubb/fs@3.5.7
  - @kubb/oas@3.5.7
  - @kubb/parser-ts@3.5.7
  - @kubb/plugin-oas@3.5.7
  - @kubb/plugin-ts@3.5.7

## 3.5.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.6
  - @kubb/fs@3.5.6
  - @kubb/oas@3.5.6
  - @kubb/parser-ts@3.5.6
  - @kubb/plugin-oas@3.5.6
  - @kubb/plugin-ts@3.5.6
  - @kubb/react@3.5.6

## 3.5.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.5
  - @kubb/fs@3.5.5
  - @kubb/oas@3.5.5
  - @kubb/parser-ts@3.5.5
  - @kubb/plugin-oas@3.5.5
  - @kubb/plugin-ts@3.5.5
  - @kubb/react@3.5.5

## 3.5.4

### Patch Changes

- [`ce201f0`](https://github.com/kubb-labs/kubb/commit/ce201f0e4cac2236ba10dc020c29741ea62b28a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support uniqueItems in Zod

- Updated dependencies []:
  - @kubb/core@3.5.4
  - @kubb/fs@3.5.4
  - @kubb/oas@3.5.4
  - @kubb/parser-ts@3.5.4
  - @kubb/plugin-oas@3.5.4
  - @kubb/plugin-ts@3.5.4
  - @kubb/react@3.5.4

## 3.5.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.3
  - @kubb/fs@3.5.3
  - @kubb/oas@3.5.3
  - @kubb/parser-ts@3.5.3
  - @kubb/plugin-oas@3.5.3
  - @kubb/plugin-ts@3.5.3
  - @kubb/react@3.5.3

## 3.5.2

### Patch Changes

- Updated dependencies [[`f5bae0d`](https://github.com/kubb-labs/kubb/commit/f5bae0db77f50fc11c504ab81bd077883346fd7e)]:
  - @kubb/plugin-oas@3.5.2
  - @kubb/plugin-ts@3.5.2
  - @kubb/core@3.5.2
  - @kubb/fs@3.5.2
  - @kubb/oas@3.5.2
  - @kubb/parser-ts@3.5.2
  - @kubb/react@3.5.2

## 3.5.1

### Patch Changes

- Updated dependencies [[`967efeb`](https://github.com/kubb-labs/kubb/commit/967efeb16ced9eac0d2b1fb493b39d9b25afbafa), [`cd539c4`](https://github.com/kubb-labs/kubb/commit/cd539c403d8de72502ab49d51a63a58a76a5c2a2)]:
  - @kubb/core@3.5.1
  - @kubb/plugin-oas@3.5.1
  - @kubb/plugin-ts@3.5.1
  - @kubb/react@3.5.1
  - @kubb/fs@3.5.1
  - @kubb/oas@3.5.1
  - @kubb/parser-ts@3.5.1

## 3.5.0

### Minor Changes

- [#1510](https://github.com/kubb-labs/kubb/pull/1510) [`d2b9643`](https://github.com/kubb-labs/kubb/commit/d2b96434da7b168f085d774f839c4ae32ab93977) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support banner with context for Oas

### Patch Changes

- Updated dependencies [[`d2b9643`](https://github.com/kubb-labs/kubb/commit/d2b96434da7b168f085d774f839c4ae32ab93977)]:
  - @kubb/plugin-oas@3.5.0
  - @kubb/plugin-ts@3.5.0
  - @kubb/core@3.5.0
  - @kubb/react@3.5.0
  - @kubb/fs@3.5.0
  - @kubb/oas@3.5.0
  - @kubb/parser-ts@3.5.0

## 3.4.5

### Patch Changes

- Updated dependencies [[`b678aba`](https://github.com/kubb-labs/kubb/commit/b678abae84d0e0e17af1eaa818c47e15341cf67b)]:
  - @kubb/core@3.4.5
  - @kubb/plugin-oas@3.4.5
  - @kubb/plugin-ts@3.4.5
  - @kubb/react@3.4.5
  - @kubb/fs@3.4.5
  - @kubb/oas@3.4.5
  - @kubb/parser-ts@3.4.5

## 3.4.4

### Patch Changes

- [#1505](https://github.com/kubb-labs/kubb/pull/1505) [`4f571fa`](https://github.com/kubb-labs/kubb/commit/4f571fa94b1dc39dbffd4c27496585843e2bbb7f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of `as ToZod` instead of `satisfies ToZod`

- Updated dependencies []:
  - @kubb/core@3.4.4
  - @kubb/fs@3.4.4
  - @kubb/oas@3.4.4
  - @kubb/parser-ts@3.4.4
  - @kubb/plugin-oas@3.4.4
  - @kubb/plugin-ts@3.4.4
  - @kubb/react@3.4.4

## 3.4.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.3
  - @kubb/fs@3.4.3
  - @kubb/oas@3.4.3
  - @kubb/parser-ts@3.4.3
  - @kubb/plugin-oas@3.4.3
  - @kubb/plugin-ts@3.4.3
  - @kubb/react@3.4.3

## 3.4.2

### Patch Changes

- [`c98130b`](https://github.com/kubb-labs/kubb/commit/c98130b1d79c9f38b214785f9950ee34376d18c5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - correct use of grouping for path and tags

- Updated dependencies [[`c98130b`](https://github.com/kubb-labs/kubb/commit/c98130b1d79c9f38b214785f9950ee34376d18c5), [`5febbe5`](https://github.com/kubb-labs/kubb/commit/5febbe5e6cd6e03b43ad2ef5da35ba25a7eb7559)]:
  - @kubb/plugin-oas@3.4.2
  - @kubb/plugin-ts@3.4.2
  - @kubb/core@3.4.2
  - @kubb/react@3.4.2
  - @kubb/fs@3.4.2
  - @kubb/oas@3.4.2
  - @kubb/parser-ts@3.4.2

## 3.4.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.1
  - @kubb/fs@3.4.1
  - @kubb/oas@3.4.1
  - @kubb/parser-ts@3.4.1
  - @kubb/plugin-oas@3.4.1
  - @kubb/plugin-ts@3.4.1
  - @kubb/react@3.4.1

## 3.4.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.0
  - @kubb/fs@3.4.0
  - @kubb/oas@3.4.0
  - @kubb/parser-ts@3.4.0
  - @kubb/plugin-oas@3.4.0
  - @kubb/plugin-ts@3.4.0
  - @kubb/react@3.4.0

## 3.3.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.3.5
  - @kubb/fs@3.3.5
  - @kubb/oas@3.3.5
  - @kubb/parser-ts@3.3.5
  - @kubb/plugin-oas@3.3.5
  - @kubb/plugin-ts@3.3.5
  - @kubb/react@3.3.5

## 3.3.4

### Patch Changes

- Updated dependencies [[`d8ffbfd`](https://github.com/kubb-labs/kubb/commit/d8ffbfdef7edf5ae7b4d3fd57e0a9388757d6c63)]:
  - @kubb/plugin-ts@3.3.4
  - @kubb/core@3.3.4
  - @kubb/fs@3.3.4
  - @kubb/oas@3.3.4
  - @kubb/parser-ts@3.3.4
  - @kubb/plugin-oas@3.3.4
  - @kubb/react@3.3.4

## 3.3.3

### Patch Changes

- Updated dependencies [[`17011c8`](https://github.com/kubb-labs/kubb/commit/17011c80c60fd79c5b00b4f260fde27acb93f97f)]:
  - @kubb/react@3.3.3
  - @kubb/plugin-oas@3.3.3
  - @kubb/plugin-ts@3.3.3
  - @kubb/core@3.3.3
  - @kubb/fs@3.3.3
  - @kubb/oas@3.3.3
  - @kubb/parser-ts@3.3.3

## 3.3.2

### Patch Changes

- Updated dependencies [[`fd3831e`](https://github.com/kubb-labs/kubb/commit/fd3831e090c0356280a3c17e9e1878e843705e60)]:
  - @kubb/react@3.3.2
  - @kubb/plugin-oas@3.3.2
  - @kubb/plugin-ts@3.3.2
  - @kubb/core@3.3.2
  - @kubb/fs@3.3.2
  - @kubb/oas@3.3.2
  - @kubb/parser-ts@3.3.2

## 3.3.1

### Patch Changes

- [#1462](https://github.com/kubb-labs/kubb/pull/1462) [`9399093`](https://github.com/kubb-labs/kubb/commit/939909354c4413a4ac7ba9b68963e31230992006) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of `toZod` util to create schema based on a type

- Updated dependencies []:
  - @kubb/core@3.3.1
  - @kubb/fs@3.3.1
  - @kubb/oas@3.3.1
  - @kubb/parser-ts@3.3.1
  - @kubb/plugin-oas@3.3.1
  - @kubb/plugin-ts@3.3.1
  - @kubb/react@3.3.1

## 3.3.0

### Minor Changes

- [`7de9eeb`](https://github.com/kubb-labs/kubb/commit/7de9eeb59a69a9cff6377ce3c7887d5641300749) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use Regular expression literal instead of RegExp-contructor

### Patch Changes

- Updated dependencies [[`ed08de3`](https://github.com/kubb-labs/kubb/commit/ed08de333ffc4a6de61707b3a0c2c9d647cd16fd)]:
  - @kubb/plugin-ts@3.3.0
  - @kubb/core@3.3.0
  - @kubb/fs@3.3.0
  - @kubb/oas@3.3.0
  - @kubb/parser-ts@3.3.0
  - @kubb/plugin-oas@3.3.0
  - @kubb/react@3.3.0

## 3.2.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.2.0
  - @kubb/fs@3.2.0
  - @kubb/oas@3.2.0
  - @kubb/parser-ts@3.2.0
  - @kubb/plugin-oas@3.2.0
  - @kubb/plugin-ts@3.2.0
  - @kubb/react@3.2.0

## 3.1.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.1.0
  - @kubb/fs@3.1.0
  - @kubb/oas@3.1.0
  - @kubb/parser-ts@3.1.0
  - @kubb/plugin-oas@3.1.0
  - @kubb/plugin-ts@3.1.0
  - @kubb/react@3.1.0

## 3.0.14

### Patch Changes

- Updated dependencies [[`c94ebdc`](https://github.com/kubb-labs/kubb/commit/c94ebdc08587eea345ae17e545168e4497999f4e)]:
  - @kubb/plugin-oas@3.0.14
  - @kubb/plugin-ts@3.0.14
  - @kubb/core@3.0.14
  - @kubb/fs@3.0.14
  - @kubb/oas@3.0.14
  - @kubb/parser-ts@3.0.14
  - @kubb/react@3.0.14

## 3.0.13

### Patch Changes

- Updated dependencies [[`d2a69a3`](https://github.com/kubb-labs/kubb/commit/d2a69a3b11c02d2836081202c07954f8e49aef83)]:
  - @kubb/plugin-oas@3.0.13
  - @kubb/parser-ts@3.0.13
  - @kubb/core@3.0.13
  - @kubb/oas@3.0.13
  - @kubb/fs@3.0.13
  - @kubb/plugin-ts@3.0.13
  - @kubb/react@3.0.13

## 3.0.12

### Patch Changes

- [`9f6de42`](https://github.com/kubb-labs/kubb/commit/9f6de4201b503f060a8c856be26918f8e07a84a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - 2xx as part of `operations.ts`

- Updated dependencies []:
  - @kubb/core@3.0.12
  - @kubb/fs@3.0.12
  - @kubb/oas@3.0.12
  - @kubb/parser-ts@3.0.12
  - @kubb/plugin-oas@3.0.12
  - @kubb/plugin-ts@3.0.12
  - @kubb/react@3.0.12

## 3.0.11

### Patch Changes

- Updated dependencies [[`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2), [`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2), [`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2)]:
  - @kubb/core@3.0.11
  - @kubb/plugin-oas@3.0.11
  - @kubb/plugin-ts@3.0.11
  - @kubb/react@3.0.11
  - @kubb/fs@3.0.11
  - @kubb/oas@3.0.11
  - @kubb/parser-ts@3.0.11

## 3.0.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.10
  - @kubb/fs@3.0.10
  - @kubb/oas@3.0.10
  - @kubb/parser-ts@3.0.10
  - @kubb/plugin-oas@3.0.10
  - @kubb/plugin-ts@3.0.10
  - @kubb/react@3.0.10

## 3.0.9

### Patch Changes

- Updated dependencies [[`260801e`](https://github.com/kubb-labs/kubb/commit/260801eb69155e25c28e7166e8f820d16e93ca96), [`260801e`](https://github.com/kubb-labs/kubb/commit/260801eb69155e25c28e7166e8f820d16e93ca96)]:
  - @kubb/core@3.0.9
  - @kubb/oas@3.0.9
  - @kubb/plugin-oas@3.0.9
  - @kubb/plugin-ts@3.0.9
  - @kubb/react@3.0.9
  - @kubb/fs@3.0.9
  - @kubb/parser-ts@3.0.9

## 3.0.8

### Patch Changes

- [#1400](https://github.com/kubb-labs/kubb/pull/1400) [`569cff0`](https://github.com/kubb-labs/kubb/commit/569cff0a6402830870c3aab7210acdb123b17c48) Thanks [@ekaradon](https://github.com/ekaradon)! - Fix generated zod schema for type file

- Updated dependencies []:
  - @kubb/core@3.0.8
  - @kubb/fs@3.0.8
  - @kubb/oas@3.0.8
  - @kubb/parser-ts@3.0.8
  - @kubb/plugin-oas@3.0.8
  - @kubb/plugin-ts@3.0.8
  - @kubb/react@3.0.8

## 3.0.7

### Patch Changes

- Updated dependencies [[`ca3b862`](https://github.com/kubb-labs/kubb/commit/ca3b8624acd5a58b2a206362c943f549d7d778b3)]:
  - @kubb/core@3.0.7
  - @kubb/plugin-oas@3.0.7
  - @kubb/plugin-ts@3.0.7
  - @kubb/react@3.0.7
  - @kubb/fs@3.0.7
  - @kubb/oas@3.0.7
  - @kubb/parser-ts@3.0.7

## 3.0.6

### Patch Changes

- Updated dependencies [[`fa04933`](https://github.com/kubb-labs/kubb/commit/fa049330f3c41fd148169b6483ca1bdaa223c715), [`b634bc9`](https://github.com/kubb-labs/kubb/commit/b634bc905fc660e270908d6ee09b01b7f3811bf5), [`a12aa73`](https://github.com/kubb-labs/kubb/commit/a12aa737cf9e5fe63f1b5347cde151de2a6e405e), [`a12aa73`](https://github.com/kubb-labs/kubb/commit/a12aa737cf9e5fe63f1b5347cde151de2a6e405e)]:
  - @kubb/react@3.0.6
  - @kubb/oas@3.0.6
  - @kubb/core@3.0.6
  - @kubb/plugin-oas@3.0.6
  - @kubb/plugin-ts@3.0.6
  - @kubb/fs@3.0.6
  - @kubb/parser-ts@3.0.6

## 3.0.5

### Patch Changes

- Updated dependencies [[`23b8137`](https://github.com/kubb-labs/kubb/commit/23b8137bd69cbc896046a497dc4cbf7bf23d70ec)]:
  - @kubb/react@3.0.5
  - @kubb/plugin-oas@3.0.5
  - @kubb/plugin-ts@3.0.5
  - @kubb/core@3.0.5
  - @kubb/fs@3.0.5
  - @kubb/oas@3.0.5
  - @kubb/parser-ts@3.0.5

## 3.0.4

### Patch Changes

- [#1390](https://github.com/kubb-labs/kubb/pull/1390) [`87f83c1`](https://github.com/kubb-labs/kubb/commit/87f83c191aed01ae4f46da797ba94090778f37a9) Thanks [@aburgel](https://github.com/aburgel)! - fix: Use zod z.coerce instead of z.coercion

- Updated dependencies []:
  - @kubb/core@3.0.4
  - @kubb/fs@3.0.4
  - @kubb/oas@3.0.4
  - @kubb/parser-ts@3.0.4
  - @kubb/plugin-oas@3.0.4
  - @kubb/plugin-ts@3.0.4
  - @kubb/react@3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [[`b3540fe`](https://github.com/kubb-labs/kubb/commit/b3540fe67e682bc367c2f39ca7595decab94a6aa)]:
  - @kubb/plugin-oas@3.0.3
  - @kubb/plugin-ts@3.0.3
  - @kubb/core@3.0.3
  - @kubb/fs@3.0.3
  - @kubb/oas@3.0.3
  - @kubb/parser-ts@3.0.3
  - @kubb/react@3.0.3

## 3.0.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.2
  - @kubb/fs@3.0.2
  - @kubb/oas@3.0.2
  - @kubb/parser-ts@3.0.2
  - @kubb/plugin-oas@3.0.2
  - @kubb/plugin-ts@3.0.2
  - @kubb/react@3.0.2

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.1
  - @kubb/fs@3.0.1
  - @kubb/oas@3.0.1
  - @kubb/parser-ts@3.0.1
  - @kubb/plugin-oas@3.0.1
  - @kubb/plugin-ts@3.0.1
  - @kubb/react@3.0.1

## 3.0.0

### Major Changes

- [#1118](https://github.com/kubb-labs/kubb/pull/1118) [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Minimal support of node 20

- [#1274](https://github.com/kubb-labs/kubb/pull/1274) [`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of `extName` in every plugin in favour of one `output.extension`

- [#1276](https://github.com/kubb-labs/kubb/pull/1276) [`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of `group.output` in favour of `group.name`(no need to specify the output/root)

- [#1118](https://github.com/kubb-labs/kubb/pull/1118) [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of swagger prefix packages in favour of @kubb/plugin-x

### Minor Changes

- [#1251](https://github.com/kubb-labs/kubb/pull/1251) [`c8cb50d`](https://github.com/kubb-labs/kubb/commit/c8cb50d1e4a13669a05ca11a18352b86a558bce1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support for discriminator

- [`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - banner and footer for every file

- [#1259](https://github.com/kubb-labs/kubb/pull/1259) [`2c860f2`](https://github.com/kubb-labs/kubb/commit/2c860f2b8c49cda8ad08540cd3cbfbdd7c12632a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - 'generators' option for all plugins

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - output option for all plugins(KubbPlugin) to track the barrel exportType or the output root of every plugin

- [#1282](https://github.com/kubb-labs/kubb/pull/1282) [`4b02d38`](https://github.com/kubb-labs/kubb/commit/4b02d38f1d169887f29934d616fb889373ae410d) Thanks [@ChilloManiac](https://github.com/ChilloManiac)! - Added coercion for specific types only

### Patch Changes

- [#1132](https://github.com/kubb-labs/kubb/pull/1132) [`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct integer parser when used together with coerce

- [`0bcb15b`](https://github.com/kubb-labs/kubb/commit/0bcb15b5502c1ced18205077c0b2e23811660033) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Respect order of `z.tuple`

- [#1127](https://github.com/kubb-labs/kubb/pull/1127) [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove declare module(not being used)

- [#1132](https://github.com/kubb-labs/kubb/pull/1132) [`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Set default property for schema AST when type of default is not string or boolean

- [#1129](https://github.com/kubb-labs/kubb/pull/1129) [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove load, transform and writeFile in the plugin context

- [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Reduce package size

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite of generation for exportType 'barrelNamed'

- [#1292](https://github.com/kubb-labs/kubb/pull/1292) [`d70bdfc`](https://github.com/kubb-labs/kubb/commit/d70bdfc40aeeee4389123c2fb175a6c34ec94489) Thanks [@ChilloManiac](https://github.com/ChilloManiac)! - Discard `optional()` if there is a `default()` to ensure the output type is not `T | undefined`

- [#1238](https://github.com/kubb-labs/kubb/pull/1238) [`ebfcb48`](https://github.com/kubb-labs/kubb/commit/ebfcb48dd59e0dc5ec28582b94035d8e25c9ea8d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Enums should use `z.literal` when format is set to number, string or boolean

- [#1342](https://github.com/kubb-labs/kubb/pull/1342) [`e8c2a7f`](https://github.com/kubb-labs/kubb/commit/e8c2a7f3ef6c41e74acaa6ba6bf7b78a9de00769) Thanks [@ChilloManiac](https://github.com/ChilloManiac)! - Add siblings to parser-zod for better manipulation of the AST

- Updated dependencies [[`c8cb50d`](https://github.com/kubb-labs/kubb/commit/c8cb50d1e4a13669a05ca11a18352b86a558bce1), [`8ad561d`](https://github.com/kubb-labs/kubb/commit/8ad561d3ff79b0e3dac21bc970106049a2338fba), [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba), [`833da08`](https://github.com/kubb-labs/kubb/commit/833da0820d3b91051d829e53ea2b981a74d37e84), [`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310), [`8413897`](https://github.com/kubb-labs/kubb/commit/8413897bdc8511090cfdebd7783ad4823a6abf30), [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf), [`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac), [`b5bccfa`](https://github.com/kubb-labs/kubb/commit/b5bccfaa79064f74925692966b12ae7906f2eed7), [`a8d645c`](https://github.com/kubb-labs/kubb/commit/a8d645c6a2e1b823f28679d5d27c8166c44cc7e2), [`0fc2205`](https://github.com/kubb-labs/kubb/commit/0fc22058bf79cf8ad543428fbd938cccd604d15c), [`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`3a9859a`](https://github.com/kubb-labs/kubb/commit/3a9859a5f383f6832a9f056136665f1f7ca6fb72), [`3afc193`](https://github.com/kubb-labs/kubb/commit/3afc1935af6c5ad5233c22ad7c9a135693f0a850), [`2c860f2`](https://github.com/kubb-labs/kubb/commit/2c860f2b8c49cda8ad08540cd3cbfbdd7c12632a), [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`e1a586b`](https://github.com/kubb-labs/kubb/commit/e1a586bffe29b8bc54d8ae27d23b3d8a941d5e37), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`a5b8d9e`](https://github.com/kubb-labs/kubb/commit/a5b8d9e396e2b4a61126696309c0d6dbf6d3b990), [`e8e5e03`](https://github.com/kubb-labs/kubb/commit/e8e5e039b413680f4420eb74b2f00c4ef7ed306f), [`622073d`](https://github.com/kubb-labs/kubb/commit/622073d5223180f0945ef0919dc3df841359019f), [`ede86d6`](https://github.com/kubb-labs/kubb/commit/ede86d69e5083252d80f1b1e2f1c18c55e245937), [`81b3a78`](https://github.com/kubb-labs/kubb/commit/81b3a78474b3e53446d98db88571a31a452384e0), [`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059), [`962e2d6`](https://github.com/kubb-labs/kubb/commit/962e2d6d49dff55563be13b1ded832d10743ec29), [`4d5f8d3`](https://github.com/kubb-labs/kubb/commit/4d5f8d3dae94e2cbe82fbbb6578532bdf41bee0d), [`4ae54c7`](https://github.com/kubb-labs/kubb/commit/4ae54c7b0a2ab52701b1215f341595a9d1e7903d), [`ebfcb48`](https://github.com/kubb-labs/kubb/commit/ebfcb48dd59e0dc5ec28582b94035d8e25c9ea8d), [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf)]:
  - @kubb/plugin-oas@3.0.0
  - @kubb/plugin-ts@3.0.0
  - @kubb/oas@3.0.0
  - @kubb/core@3.0.0
  - @kubb/react@3.0.0
  - @kubb/fs@3.0.0
  - @kubb/parser-ts@3.0.0

## 2.25.1

### Patch Changes

- [#1110](https://github.com/kubb-labs/kubb/pull/1110) [`3f27fab`](https://github.com/kubb-labs/kubb/commit/3f27fab6ce329d86fd432fc8933890efe07f8319) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - always add extName to import when defined

- Updated dependencies [[`3f27fab`](https://github.com/kubb-labs/kubb/commit/3f27fab6ce329d86fd432fc8933890efe07f8319)]:
  - @kubb/plugin-oas@2.25.1
  - @kubb/swagger-ts@2.25.1
  - @kubb/parser-ts@2.25.1
  - @kubb/react@2.25.1
  - @kubb/core@2.25.1
  - @kubb/oas@2.25.1
  - @kubb/fs@2.25.1

## 2.25.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.25.0
  - @kubb/fs@2.25.0
  - @kubb/oas@2.25.0
  - @kubb/parser-ts@2.25.0
  - @kubb/plugin-oas@2.25.0
  - @kubb/react@2.25.0
  - @kubb/swagger-ts@2.25.0

## 2.24.0

### Patch Changes

- Updated dependencies [[`cb0b748`](https://github.com/kubb-labs/kubb/commit/cb0b7485646a9448cbdc55b77e2c02c5b7a4900c)]:
  - @kubb/plugin-oas@2.24.0
  - @kubb/oas@2.24.0
  - @kubb/swagger-ts@2.24.0
  - @kubb/core@2.24.0
  - @kubb/fs@2.24.0
  - @kubb/parser-ts@2.24.0
  - @kubb/react@2.24.0

## 2.23.4

### Patch Changes

- Updated dependencies [[`4970e0d`](https://github.com/kubb-labs/kubb/commit/4970e0dd0288028b03d18719e4c68b435fd5e74c)]:
  - @kubb/oas@2.23.4
  - @kubb/plugin-oas@2.23.4
  - @kubb/swagger-ts@2.23.4
  - @kubb/core@2.23.4
  - @kubb/fs@2.23.4
  - @kubb/parser-ts@2.23.4
  - @kubb/react@2.23.4

## 2.23.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.23.3
  - @kubb/fs@2.23.3
  - @kubb/oas@2.23.3
  - @kubb/parser-ts@2.23.3
  - @kubb/plugin-oas@2.23.3
  - @kubb/react@2.23.3
  - @kubb/plugin-ts@2.23.3

## 2.23.2

### Patch Changes

- Updated dependencies [[`da3cb26`](https://github.com/kubb-labs/kubb/commit/da3cb26148fde6205ef7773e78c88c1d92ffbd37)]:
  - @kubb/plugin-ts@2.23.2
  - @kubb/core@2.23.2
  - @kubb/fs@2.23.2
  - @kubb/oas@2.23.2
  - @kubb/parser-ts@2.23.2
  - @kubb/plugin-oas@2.23.2
  - @kubb/react@2.23.2

## 2.23.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.23.1
  - @kubb/fs@2.23.1
  - @kubb/oas@2.23.1
  - @kubb/parser-ts@2.23.1
  - @kubb/plugin-oas@2.23.1
  - @kubb/react@2.23.1
  - @kubb/plugin-ts@2.23.1

## 2.23.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.23.0
  - @kubb/fs@2.23.0
  - @kubb/oas@2.23.0
  - @kubb/parser-ts@2.23.0
  - @kubb/plugin-oas@2.23.0
  - @kubb/react@2.23.0
  - @kubb/plugin-ts@2.23.0

## 2.22.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.22.1
  - @kubb/fs@2.22.1
  - @kubb/oas@2.22.1
  - @kubb/parser-ts@2.22.1
  - @kubb/plugin-oas@2.22.1
  - @kubb/react@2.22.1
  - @kubb/plugin-ts@2.22.1

## 2.22.0

### Minor Changes

- [#1065](https://github.com/kubb-labs/kubb/pull/1065) [`56687ec`](https://github.com/kubb-labs/kubb/commit/56687ec0deec06f3b42f8b4e18a1064b9474032b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Export schemaType with z.infer

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.22.0
  - @kubb/fs@2.22.0
  - @kubb/oas@2.22.0
  - @kubb/parser-ts@2.22.0
  - @kubb/plugin-oas@2.22.0
  - @kubb/react@2.22.0
  - @kubb/plugin-ts@2.22.0

## 2.21.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.21.2
  - @kubb/fs@2.21.2
  - @kubb/oas@2.21.2
  - @kubb/parser-ts@2.21.2
  - @kubb/plugin-oas@2.21.2
  - @kubb/react@2.21.2
  - @kubb/plugin-ts@2.21.2

## 2.21.1

### Patch Changes

- Updated dependencies [[`72a6a18`](https://github.com/kubb-labs/kubb/commit/72a6a18d20c984c8b54b6f685c8f13395253a05e)]:
  - @kubb/plugin-ts@2.21.1
  - @kubb/core@2.21.1
  - @kubb/fs@2.21.1
  - @kubb/oas@2.21.1
  - @kubb/parser-ts@2.21.1
  - @kubb/plugin-oas@2.21.1
  - @kubb/react@2.21.1

## 2.21.0

### Minor Changes

- [#1051](https://github.com/kubb-labs/kubb/pull/1051) [`88b2069`](https://github.com/kubb-labs/kubb/commit/88b2069dcbb52b908ff58ee52969fea2764e13fc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - coercion option to enable/disable z.coerce

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.21.0
  - @kubb/fs@2.21.0
  - @kubb/oas@2.21.0
  - @kubb/parser-ts@2.21.0
  - @kubb/plugin-oas@2.21.0
  - @kubb/react@2.21.0
  - @kubb/plugin-ts@2.21.0

## 2.20.0

### Minor Changes

- [#1046](https://github.com/kubb-labs/kubb/pull/1046) [`18250ca`](https://github.com/kubb-labs/kubb/commit/18250cab70bd7d9b8816475a76c5bdbb630f75c4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Custom importpath for zod(with support for i18n-zod)

### Patch Changes

- [#1045](https://github.com/kubb-labs/kubb/pull/1045) [`9d100d6`](https://github.com/kubb-labs/kubb/commit/9d100d6f5157af03d051fc389eec182a92651902) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Issue with Incorrect Imported Names in Generated Hooks(use of pluginKey and type for getSchemas)

- Updated dependencies [[`9d100d6`](https://github.com/kubb-labs/kubb/commit/9d100d6f5157af03d051fc389eec182a92651902)]:
  - @kubb/plugin-oas@2.20.0
  - @kubb/parser-ts@2.20.0
  - @kubb/core@2.20.0
  - @kubb/oas@2.20.0
  - @kubb/fs@2.20.0
  - @kubb/react@2.20.0
  - @kubb/plugin-ts@2.20.0

## 2.19.6

### Patch Changes

- [#1037](https://github.com/kubb-labs/kubb/pull/1037) [`c0e2a9c`](https://github.com/kubb-labs/kubb/commit/c0e2a9c5bbc85e657e9a1dee3534b5113d67b4aa) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the ability to use the coerce option for primitives in the Zod plugin configuration.

- Updated dependencies [[`6e654c9`](https://github.com/kubb-labs/kubb/commit/6e654c92a7acc850f2e4dae609e153c4730ef580), [`c0e2a9c`](https://github.com/kubb-labs/kubb/commit/c0e2a9c5bbc85e657e9a1dee3534b5113d67b4aa)]:
  - @kubb/plugin-oas@2.19.6
  - @kubb/core@2.19.6
  - @kubb/plugin-ts@2.19.6
  - @kubb/react@2.19.6
  - @kubb/fs@2.19.6
  - @kubb/oas@2.19.6
  - @kubb/parser-ts@2.19.6

## 2.19.5

### Patch Changes

- Updated dependencies [[`1480324`](https://github.com/kubb-labs/kubb/commit/1480324785cd8dbaf0de2d1161ae2c4a3a82bb8e)]:
  - @kubb/plugin-oas@2.19.5
  - @kubb/parser-ts@2.19.5
  - @kubb/core@2.19.5
  - @kubb/oas@2.19.5
  - @kubb/plugin-ts@2.19.5
  - @kubb/react@2.19.5
  - @kubb/fs@2.19.5

## 2.19.4

### Patch Changes

- Updated dependencies [[`d91fd08`](https://github.com/kubb-labs/kubb/commit/d91fd08bf139cfbf96b687d2ed926a16ce1e1e15)]:
  - @kubb/oas@2.19.4
  - @kubb/plugin-oas@2.19.4
  - @kubb/plugin-ts@2.19.4
  - @kubb/core@2.19.4
  - @kubb/fs@2.19.4
  - @kubb/parser-ts@2.19.4
  - @kubb/react@2.19.4

## 2.19.3

### Patch Changes

- [`35b7a0a`](https://github.com/kubb-labs/kubb/commit/35b7a0a7822716b9625c0c96a904ec0c7b9ebe4a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - zod cannot use min/max for z.tuple when using object

- Updated dependencies [[`35b7a0a`](https://github.com/kubb-labs/kubb/commit/35b7a0a7822716b9625c0c96a904ec0c7b9ebe4a)]:
  - @kubb/plugin-oas@2.19.3
  - @kubb/plugin-ts@2.19.3
  - @kubb/core@2.19.3
  - @kubb/fs@2.19.3
  - @kubb/oas@2.19.3
  - @kubb/parser-ts@2.19.3
  - @kubb/react@2.19.3

## 2.19.2

### Patch Changes

- [`5285a0b`](https://github.com/kubb-labs/kubb/commit/5285a0b974f5039723aaa2beb6aed2d758f4fc01) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Zod cannot use min/max for z.tuple

- Updated dependencies []:
  - @kubb/core@2.19.2
  - @kubb/fs@2.19.2
  - @kubb/oas@2.19.2
  - @kubb/parser-ts@2.19.2
  - @kubb/plugin-oas@2.19.2
  - @kubb/react@2.19.2
  - @kubb/plugin-ts@2.19.2

## 2.19.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.19.1
  - @kubb/fs@2.19.1
  - @kubb/oas@2.19.1
  - @kubb/parser-ts@2.19.1
  - @kubb/plugin-oas@2.19.1
  - @kubb/react@2.19.1
  - @kubb/plugin-ts@2.19.1

## 2.19.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.19.0
  - @kubb/fs@2.19.0
  - @kubb/oas@2.19.0
  - @kubb/parser-ts@2.19.0
  - @kubb/plugin-oas@2.19.0
  - @kubb/react@2.19.0
  - @kubb/plugin-ts@2.19.0

## 2.18.9

### Patch Changes

- [`8be5a22`](https://github.com/kubb-labs/kubb/commit/8be5a223c3167e372763d80335336144ebd98b60) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of packageManager

- Updated dependencies [[`8be5a22`](https://github.com/kubb-labs/kubb/commit/8be5a223c3167e372763d80335336144ebd98b60)]:
  - @kubb/plugin-oas@2.18.9
  - @kubb/plugin-ts@2.18.9
  - @kubb/parser-ts@2.18.9
  - @kubb/react@2.18.9
  - @kubb/core@2.18.9
  - @kubb/oas@2.18.9
  - @kubb/fs@2.18.9

## 2.18.8

### Patch Changes

- Updated dependencies [[`200fe5d`](https://github.com/kubb-labs/kubb/commit/200fe5d2b6e9a871250b4193b24634a16fe1decf)]:
  - @kubb/plugin-oas@2.18.8
  - @kubb/plugin-ts@2.18.8
  - @kubb/core@2.18.8
  - @kubb/fs@2.18.8
  - @kubb/oas@2.18.8
  - @kubb/parser-ts@2.18.8
  - @kubb/react@2.18.8

## 2.18.7

### Patch Changes

- Updated dependencies [[`f6a50b7`](https://github.com/kubb-labs/kubb/commit/f6a50b76210f338a1874bd6eafe2e8a392dbcbc2)]:
  - @kubb/plugin-oas@2.18.7
  - @kubb/plugin-ts@2.18.7
  - @kubb/core@2.18.7
  - @kubb/fs@2.18.7
  - @kubb/oas@2.18.7
  - @kubb/parser-ts@2.18.7
  - @kubb/react@2.18.7

## 2.18.6

### Patch Changes

- Updated dependencies [[`4b4c762`](https://github.com/kubb-labs/kubb/commit/4b4c7620ab7be718a386292d965d8335cad6c1ec)]:
  - @kubb/plugin-ts@2.18.6
  - @kubb/core@2.18.6
  - @kubb/fs@2.18.6
  - @kubb/oas@2.18.6
  - @kubb/parser-ts@2.18.6
  - @kubb/plugin-oas@2.18.6
  - @kubb/react@2.18.6

## 2.18.5

### Patch Changes

- Updated dependencies [[`d4581fd`](https://github.com/kubb-labs/kubb/commit/d4581fd006d8ecca026512c7b1f63229bec88b21)]:
  - @kubb/plugin-ts@2.18.5
  - @kubb/core@2.18.5
  - @kubb/fs@2.18.5
  - @kubb/oas@2.18.5
  - @kubb/parser-ts@2.18.5
  - @kubb/plugin-oas@2.18.5
  - @kubb/react@2.18.5

## 2.18.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.18.4
  - @kubb/oas@2.18.4
  - @kubb/parser-ts@2.18.4
  - @kubb/plugin-oas@2.18.4
  - @kubb/react@2.18.4
  - @kubb/plugin-ts@2.18.4

## 2.18.3

### Patch Changes

- Updated dependencies [[`a4cead3`](https://github.com/kubb-labs/kubb/commit/a4cead3979d39543f92b3d3babaeee7d31857d4d)]:
  - @kubb/plugin-oas@2.18.3
  - @kubb/plugin-ts@2.18.3
  - @kubb/core@2.18.3
  - @kubb/oas@2.18.3
  - @kubb/parser-ts@2.18.3
  - @kubb/react@2.18.3

## 2.18.2

### Patch Changes

- Updated dependencies [[`815faaa`](https://github.com/kubb-labs/kubb/commit/815faaa849c1b62a07865aefab8c86763c1d36ac)]:
  - @kubb/oas@2.18.2
  - @kubb/swagger@2.18.2
  - @kubb/plugin-ts@2.18.2
  - @kubb/core@2.18.2
  - @kubb/parser-ts@2.18.2
  - @kubb/react@2.18.2

## 2.18.1

### Patch Changes

- [#986](https://github.com/kubb-labs/kubb/pull/986) [`4b52765`](https://github.com/kubb-labs/kubb/commit/4b5276572bd0b5c59b85ec4eddebc3d7c331c0fa) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Better naming for plugins

- Updated dependencies [[`4b52765`](https://github.com/kubb-labs/kubb/commit/4b5276572bd0b5c59b85ec4eddebc3d7c331c0fa)]:
  - @kubb/plugin-ts@2.18.1
  - @kubb/swagger@2.18.1
  - @kubb/core@2.18.1
  - @kubb/react@2.18.1
  - @kubb/oas@2.18.1
  - @kubb/parser-ts@2.18.1

## 2.18.0

### Patch Changes

- Updated dependencies [[`bd78381`](https://github.com/kubb-labs/kubb/commit/bd78381ce4bb1bfd83017b7f8b559119de12880a)]:
  - @kubb/swagger@2.18.0
  - @kubb/plugin-ts@2.18.0
  - @kubb/core@2.18.0
  - @kubb/oas@2.18.0
  - @kubb/react@2.18.0
  - @kubb/parser-ts@2.18.0

## 2.17.0

### Patch Changes

- Updated dependencies [[`5349115`](https://github.com/kubb-labs/kubb/commit/5349115aa59abc83c7211804f21c952b62a58415), [`e4d5b66`](https://github.com/kubb-labs/kubb/commit/e4d5b66ecaba34f19ae7426e945692f6ce848d81)]:
  - @kubb/swagger@2.17.0
  - @kubb/react@2.17.0
  - @kubb/plugin-ts@2.17.0
  - @kubb/core@2.17.0
  - @kubb/oas@2.17.0
  - @kubb/parser@2.17.0

## 2.16.3

### Patch Changes

- Updated dependencies [[`605d121`](https://github.com/kubb-labs/kubb/commit/605d121d4d261ed9463989348a3f9668cd3302fc)]:
  - @kubb/oas@2.16.3
  - @kubb/swagger@2.16.3
  - @kubb/plugin-ts@2.16.3
  - @kubb/core@2.16.3
  - @kubb/parser@2.16.3
  - @kubb/react@2.16.3

## 2.16.2

### Patch Changes

- Updated dependencies [[`c8e5753`](https://github.com/kubb-labs/kubb/commit/c8e575310815307bf9282779932d51a59f3ab2a0)]:
  - @kubb/plugin-ts@2.16.2
  - @kubb/core@2.16.2
  - @kubb/oas@2.16.2
  - @kubb/parser@2.16.2
  - @kubb/react@2.16.2
  - @kubb/swagger@2.16.2

## 2.16.1

### Patch Changes

- Updated dependencies [[`319e721`](https://github.com/kubb-labs/kubb/commit/319e7218ccf7eab2cfbd5d9c202066634681f793)]:
  - @kubb/swagger@2.16.1
  - @kubb/oas@2.16.1
  - @kubb/plugin-ts@2.16.1
  - @kubb/core@2.16.1
  - @kubb/parser@2.16.1
  - @kubb/react@2.16.1

## 2.16.0

### Patch Changes

- Updated dependencies [[`d620eb0`](https://github.com/kubb-labs/kubb/commit/d620eb09c92c1381f740f21d8e7afb7621d9193e), [`d620eb0`](https://github.com/kubb-labs/kubb/commit/d620eb09c92c1381f740f21d8e7afb7621d9193e)]:
  - @kubb/swagger@2.16.0
  - @kubb/oas@2.16.0
  - @kubb/plugin-ts@2.16.0
  - @kubb/core@2.16.0
  - @kubb/parser@2.16.0
  - @kubb/react@2.16.0

## 2.15.0

### Patch Changes

- Updated dependencies [[`bb9f51f`](https://github.com/kubb-labs/kubb/commit/bb9f51f03f533c79b63036d787b39f044f7fccd5)]:
  - @kubb/swagger@2.15.0
  - @kubb/oas@2.15.0
  - @kubb/plugin-ts@2.15.0
  - @kubb/core@2.15.0
  - @kubb/parser@2.15.0
  - @kubb/react@2.15.0

## 2.14.0

### Patch Changes

- Updated dependencies [[`f58269f`](https://github.com/kubb-labs/kubb/commit/f58269f776e459c9bae21e8122a8f60fde8702e1)]:
  - @kubb/swagger@2.14.0
  - @kubb/plugin-ts@2.14.0
  - @kubb/core@2.14.0
  - @kubb/parser@2.14.0
  - @kubb/react@2.14.0

## 2.13.3

### Patch Changes

- [#951](https://github.com/kubb-labs/kubb/pull/951) [`eac4bb5`](https://github.com/kubb-labs/kubb/commit/eac4bb525a6857b3a0e4c04d52e3de5d2f568d4f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add local property for datetime

- Updated dependencies [[`eac4bb5`](https://github.com/kubb-labs/kubb/commit/eac4bb525a6857b3a0e4c04d52e3de5d2f568d4f)]:
  - @kubb/swagger@2.13.3
  - @kubb/plugin-ts@2.13.3
  - @kubb/core@2.13.3
  - @kubb/parser@2.13.3
  - @kubb/react@2.13.3

## 2.13.2

### Patch Changes

- Updated dependencies []:
  - @kubb/swagger@2.13.2
  - @kubb/plugin-ts@2.13.2
  - @kubb/core@2.13.2
  - @kubb/parser@2.13.2
  - @kubb/react@2.13.2

## 2.13.1

### Patch Changes

- [#945](https://github.com/kubb-labs/kubb/pull/945) [`cfa8d0e`](https://github.com/kubb-labs/kubb/commit/cfa8d0ea1d2eeb434e9c3f5164774317e193a959) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - correct use of dateTime, date and time

- Updated dependencies []:
  - @kubb/core@2.13.1
  - @kubb/parser@2.13.1
  - @kubb/react@2.13.1
  - @kubb/swagger@2.13.1
  - @kubb/plugin-ts@2.13.1

## 2.13.0

### Minor Changes

- [#935](https://github.com/kubb-labs/kubb/pull/935) [`316d067`](https://github.com/kubb-labs/kubb/commit/316d0678558e8d631f839d859971c7f6a66390dd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give format precendence over type property

### Patch Changes

- Updated dependencies [[`316d067`](https://github.com/kubb-labs/kubb/commit/316d0678558e8d631f839d859971c7f6a66390dd)]:
  - @kubb/plugin-ts@2.13.0
  - @kubb/swagger@2.13.0
  - @kubb/core@2.13.0
  - @kubb/parser@2.13.0
  - @kubb/react@2.13.0

## 2.12.6

### Patch Changes

- [`eb0c507`](https://github.com/kubb-labs/kubb/commit/eb0c507380143f4e2634ed844580c3337cef33fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Better datetime schema validation

- [#929](https://github.com/kubb-labs/kubb/pull/929) [`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Nullable enums are not generated as nullable

- [#929](https://github.com/kubb-labs/kubb/pull/929) [`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - exclude min/max out of Array schema

- Updated dependencies [[`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895), [`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895)]:
  - @kubb/plugin-ts@2.12.6
  - @kubb/swagger@2.12.6
  - @kubb/core@2.12.6
  - @kubb/parser@2.12.6
  - @kubb/react@2.12.6

## 2.12.5

### Patch Changes

- Updated dependencies [[`95c37c6`](https://github.com/kubb-labs/kubb/commit/95c37c6793344022bbb8129bc570fb200c700800)]:
  - @kubb/swagger@2.12.5
  - @kubb/plugin-ts@2.12.5
  - @kubb/core@2.12.5
  - @kubb/parser@2.12.5
  - @kubb/react@2.12.5

## 2.12.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.12.4
  - @kubb/parser@2.12.4
  - @kubb/react@2.12.4
  - @kubb/swagger@2.12.4
  - @kubb/plugin-ts@2.12.4

## 2.12.3

### Patch Changes

- Updated dependencies [[`5003315`](https://github.com/kubb-labs/kubb/commit/500331545421acb2a8b4ba1b9fc2f21b8cba83ae)]:
  - @kubb/core@2.12.3
  - @kubb/react@2.12.3
  - @kubb/swagger@2.12.3
  - @kubb/plugin-ts@2.12.3
  - @kubb/parser@2.12.3

## 2.12.2

### Patch Changes

- Updated dependencies [[`2f3f3ea`](https://github.com/kubb-labs/kubb/commit/2f3f3ea66cc12ec185893892d7408c4458631531)]:
  - @kubb/core@2.12.2
  - @kubb/react@2.12.2
  - @kubb/swagger@2.12.2
  - @kubb/plugin-ts@2.12.2
  - @kubb/parser@2.12.2

## 2.12.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.12.1
  - @kubb/parser@2.12.1
  - @kubb/react@2.12.1
  - @kubb/swagger@2.12.1
  - @kubb/plugin-ts@2.12.1

## 2.12.0

### Minor Changes

- [#898](https://github.com/kubb-labs/kubb/pull/898) [`d9191db`](https://github.com/kubb-labs/kubb/commit/d9191db9267b13acf4af40fb0bbe9c9d2cd39ca3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - operations mapping grouped by method and operationdId

### Patch Changes

- Updated dependencies [[`d9191db`](https://github.com/kubb-labs/kubb/commit/d9191db9267b13acf4af40fb0bbe9c9d2cd39ca3)]:
  - @kubb/core@2.12.0
  - @kubb/react@2.12.0
  - @kubb/swagger@2.12.0
  - @kubb/plugin-ts@2.12.0
  - @kubb/parser@2.12.0

## 2.11.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.11.1
  - @kubb/parser@2.11.1
  - @kubb/react@2.11.1
  - @kubb/swagger@2.11.1
  - @kubb/plugin-ts@2.11.1

## 2.11.0

### Minor Changes

- [#883](https://github.com/kubb-labs/kubb/pull/883) [`b97c061`](https://github.com/kubb-labs/kubb/commit/b97c0616c231f8aa51e4551e5558573ad43ada98) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of unified SchemaGenerator to create schemas for TypeScript, Zod and the Fake Plugin

### Patch Changes

- Updated dependencies [[`b97c061`](https://github.com/kubb-labs/kubb/commit/b97c0616c231f8aa51e4551e5558573ad43ada98), [`b97c061`](https://github.com/kubb-labs/kubb/commit/b97c0616c231f8aa51e4551e5558573ad43ada98)]:
  - @kubb/plugin-ts@2.11.0
  - @kubb/swagger@2.11.0
  - @kubb/react@2.11.0
  - @kubb/core@2.11.0
  - @kubb/parser@2.11.0

## 2.10.0

### Patch Changes

- [#880](https://github.com/kubb-labs/kubb/pull/880) [`a8d632d`](https://github.com/kubb-labs/kubb/commit/a8d632dc23c6a6ee5af35aca4eb140a1b6633bbb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - z.and with .describe when using a description in your schema

- Updated dependencies [[`a80cc2d`](https://github.com/kubb-labs/kubb/commit/a80cc2d2a4f109ff1e814707e5dd104bd730fb64)]:
  - @kubb/swagger@2.10.0
  - @kubb/core@2.10.0
  - @kubb/plugin-ts@2.10.0
  - @kubb/react@2.10.0
  - @kubb/parser@2.10.0

## 2.9.1

### Patch Changes

- Updated dependencies [[`6109ffa`](https://github.com/kubb-labs/kubb/commit/6109ffa77aa9e6d629eff06850d2fe4bcd62088c)]:
  - @kubb/core@2.9.1
  - @kubb/react@2.9.1
  - @kubb/swagger@2.9.1
  - @kubb/plugin-ts@2.9.1
  - @kubb/parser@2.9.1

## 2.9.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.9.0
  - @kubb/parser@2.9.0
  - @kubb/react@2.9.0
  - @kubb/swagger@2.9.0
  - @kubb/plugin-ts@2.9.0

## 2.8.2

### Patch Changes

- Updated dependencies [[`9759907`](https://github.com/kubb-labs/kubb/commit/9759907ac07abd69021712666331f34fc8fa33f0)]:
  - @kubb/parser@2.8.2
  - @kubb/core@2.8.2
  - @kubb/react@2.8.2
  - @kubb/plugin-ts@2.8.2
  - @kubb/swagger@2.8.2

## 2.8.1

### Patch Changes

- [`0c9d5c4`](https://github.com/kubb-labs/kubb/commit/0c9d5c46e0b06fd28009ab18cb39e9a60e7b3258) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - readOnly should omit and not use `z.readonly`

- Updated dependencies []:
  - @kubb/core@2.8.1
  - @kubb/parser@2.8.1
  - @kubb/react@2.8.1
  - @kubb/swagger@2.8.1
  - @kubb/plugin-ts@2.8.1

## 2.8.0

### Patch Changes

- [#852](https://github.com/kubb-labs/kubb/pull/852) [`752f9a0`](https://github.com/kubb-labs/kubb/commit/752f9a02f642f2c5e948b96622fdc73c33d571b8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - useOperation and useSchema with a component Oas and Oas.Operation

- [#852](https://github.com/kubb-labs/kubb/pull/852) [`752f9a0`](https://github.com/kubb-labs/kubb/commit/752f9a02f642f2c5e948b96622fdc73c33d571b8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of `useOperationHelpers` to abstract operation logic

- Updated dependencies [[`752f9a0`](https://github.com/kubb-labs/kubb/commit/752f9a02f642f2c5e948b96622fdc73c33d571b8), [`e2eed44`](https://github.com/kubb-labs/kubb/commit/e2eed4482e2e49d41c87e64eb484ebedbeb3ccc8)]:
  - @kubb/plugin-ts@2.8.0
  - @kubb/swagger@2.8.0
  - @kubb/react@2.8.0
  - @kubb/core@2.8.0
  - @kubb/parser@2.8.0

## 2.7.2

### Patch Changes

- [`5857667`](https://github.com/kubb-labs/kubb/commit/5857667ca41cbc8fb983d335691fa8c8047e1f48) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support x-nullable as an alternative to nullable behind an option

- Updated dependencies [[`5857667`](https://github.com/kubb-labs/kubb/commit/5857667ca41cbc8fb983d335691fa8c8047e1f48)]:
  - @kubb/plugin-ts@2.7.2
  - @kubb/core@2.7.2
  - @kubb/parser@2.7.2
  - @kubb/react@2.7.2
  - @kubb/swagger@2.7.2

## 2.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.7.1
  - @kubb/parser@2.7.1
  - @kubb/react@2.7.1
  - @kubb/swagger@2.7.1
  - @kubb/plugin-ts@2.7.1

## 2.7.0

### Patch Changes

- Updated dependencies [[`26dcce7`](https://github.com/kubb-labs/kubb/commit/26dcce7c21ecc81e03943f80a60178f5456caeef)]:
  - @kubb/react@2.7.0
  - @kubb/swagger@2.7.0
  - @kubb/plugin-ts@2.7.0
  - @kubb/core@2.7.0
  - @kubb/parser@2.7.0

## 2.6.7

### Patch Changes

- Updated dependencies [[`93940b3`](https://github.com/kubb-labs/kubb/commit/93940b34dbe0c0ad5e81db3c0db5c40dfeed380f)]:
  - @kubb/core@2.6.7
  - @kubb/react@2.6.7
  - @kubb/swagger@2.6.7
  - @kubb/plugin-ts@2.6.7
  - @kubb/parser@2.6.7

## 2.6.6

### Patch Changes

- [`dc95f9d`](https://github.com/kubb-labs/kubb/commit/dc95f9da65e264208d063f730d240d6d5df47bf8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ability to use the email field with my own validation rules

- Updated dependencies []:
  - @kubb/core@2.6.6
  - @kubb/parser@2.6.6
  - @kubb/react@2.6.6
  - @kubb/swagger@2.6.6
  - @kubb/plugin-ts@2.6.6

## 2.6.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.6.5
  - @kubb/parser@2.6.5
  - @kubb/react@2.6.5
  - @kubb/swagger@2.6.5
  - @kubb/plugin-ts@2.6.5

## 2.6.4

### Patch Changes

- Updated dependencies [[`ee1dd8e`](https://github.com/kubb-labs/kubb/commit/ee1dd8ebf6cd7331176670af7bbb2c9cf98b4ce9)]:
  - @kubb/swagger@2.6.4
  - @kubb/plugin-ts@2.6.4
  - @kubb/core@2.6.4
  - @kubb/parser@2.6.4
  - @kubb/react@2.6.4

## 2.6.3

### Patch Changes

- Updated dependencies [[`52e802a`](https://github.com/kubb-labs/kubb/commit/52e802ac61a5c1820020ad1ec80ddcf930a647f1)]:
  - @kubb/swagger@2.6.3
  - @kubb/plugin-ts@2.6.3
  - @kubb/core@2.6.3
  - @kubb/parser@2.6.3
  - @kubb/react@2.6.3

## 2.6.2

### Patch Changes

- [`a18fe79`](https://github.com/kubb-labs/kubb/commit/a18fe7996907a5a7615cdde049d5d97e98fcf0c7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - single file import fix for Zod

- Updated dependencies []:
  - @kubb/core@2.6.2
  - @kubb/parser@2.6.2
  - @kubb/react@2.6.2
  - @kubb/swagger@2.6.2
  - @kubb/plugin-ts@2.6.2

## 2.6.1

### Patch Changes

- [#821](https://github.com/kubb-labs/kubb/pull/821) [`1383571`](https://github.com/kubb-labs/kubb/commit/1383571a360257adff728265735283fa45ba8e94) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - anyOf with strict when using z.object

- Updated dependencies [[`69897f5`](https://github.com/kubb-labs/kubb/commit/69897f5ab4097ec1970b874d724319fb1e1e7f30)]:
  - @kubb/plugin-ts@2.6.1
  - @kubb/swagger@2.6.1
  - @kubb/core@2.6.1
  - @kubb/parser@2.6.1
  - @kubb/react@2.6.1

## 2.6.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.6.0
  - @kubb/parser@2.6.0
  - @kubb/react@2.6.0
  - @kubb/swagger@2.6.0
  - @kubb/plugin-ts@2.6.0

## 2.5.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.5.3
  - @kubb/parser@2.5.3
  - @kubb/react@2.5.3
  - @kubb/swagger@2.5.3
  - @kubb/plugin-ts@2.5.3

## 2.5.2

### Patch Changes

- [#807](https://github.com/kubb-labs/kubb/pull/807) [`4924023`](https://github.com/kubb-labs/kubb/commit/49240237e35604434ae960d5f14c978f10f1779f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - array type with min/max

- [#809](https://github.com/kubb-labs/kubb/pull/809) [`f9f3dfb`](https://github.com/kubb-labs/kubb/commit/f9f3dfbe4fbdbd2c51549b6bfc1e3831cb0ffa15) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of casting for type option

- Updated dependencies []:
  - @kubb/core@2.5.2
  - @kubb/parser@2.5.2
  - @kubb/react@2.5.2
  - @kubb/swagger@2.5.2
  - @kubb/plugin-ts@2.5.2

## 2.5.1

### Patch Changes

- Updated dependencies [[`96461a6`](https://github.com/kubb-labs/kubb/commit/96461a6028d5be9cf0903d3729fd6153185092c2)]:
  - @kubb/plugin-ts@2.5.1
  - @kubb/core@2.5.1
  - @kubb/parser@2.5.1
  - @kubb/react@2.5.1
  - @kubb/swagger@2.5.1

## 2.5.0

### Minor Changes

- [#795](https://github.com/kubb-labs/kubb/pull/795) [`457ee7f`](https://github.com/kubb-labs/kubb/commit/457ee7fc6c6b6e37f7bf499e8a2182cd8f56fa97) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Allow to use unknown instead of any

### Patch Changes

- Updated dependencies [[`457ee7f`](https://github.com/kubb-labs/kubb/commit/457ee7fc6c6b6e37f7bf499e8a2182cd8f56fa97)]:
  - @kubb/plugin-ts@2.5.0
  - @kubb/core@2.5.0
  - @kubb/parser@2.5.0
  - @kubb/react@2.5.0
  - @kubb/swagger@2.5.0

## 2.4.1

### Patch Changes

- Updated dependencies [[`bf1e521`](https://github.com/kubb-labs/kubb/commit/bf1e52182b636cef8c2cd54bcb123baf47d2d624), [`e9aaa92`](https://github.com/kubb-labs/kubb/commit/e9aaa92b891971d22cbb19f4a1bd37edbdc8bd7d), [`3e46f03`](https://github.com/kubb-labs/kubb/commit/3e46f031e4d54ea2cb197446c5922280b09326d5)]:
  - @kubb/plugin-ts@2.4.1
  - @kubb/core@2.4.1
  - @kubb/swagger@2.4.1
  - @kubb/react@2.4.1
  - @kubb/parser@2.4.1

## 2.4.0

### Patch Changes

- [#780](https://github.com/kubb-labs/kubb/pull/780) [`b719759`](https://github.com/kubb-labs/kubb/commit/b7197592cfbba181a1ed7995c33e640bafb91236) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add types with `@kubb/swagger.ts` for zodSchemas

- [#780](https://github.com/kubb-labs/kubb/pull/780) [`b719759`](https://github.com/kubb-labs/kubb/commit/b7197592cfbba181a1ed7995c33e640bafb91236) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - dateType for zod

- Updated dependencies []:
  - @kubb/core@2.4.0
  - @kubb/parser@2.4.0
  - @kubb/react@2.4.0
  - @kubb/swagger@2.4.0
  - @kubb/plugin-ts@2.4.0

## 2.3.0

### Patch Changes

- Updated dependencies [[`ec9c07d`](https://github.com/kubb-labs/kubb/commit/ec9c07d90eb3472f5d0030a1cbb746e0055b8ab8)]:
  - @kubb/parser@2.3.0
  - @kubb/core@2.3.0
  - @kubb/react@2.3.0
  - @kubb/swagger@2.3.0

## 2.2.1

### Patch Changes

- [#771](https://github.com/kubb-labs/kubb/pull/771) [`6165dda`](https://github.com/kubb-labs/kubb/commit/6165ddafca56f450f249a26a1f426509170edb8c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Optional properties with type: array allow it's values to be undefined in zod shape

- [#771](https://github.com/kubb-labs/kubb/pull/771) [`6165dda`](https://github.com/kubb-labs/kubb/commit/6165ddafca56f450f249a26a1f426509170edb8c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - uri should not generate an URL for Zod

- [#771](https://github.com/kubb-labs/kubb/pull/771) [`6165dda`](https://github.com/kubb-labs/kubb/commit/6165ddafca56f450f249a26a1f426509170edb8c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - min/max with schema.type == string

- Updated dependencies []:
  - @kubb/core@2.2.1
  - @kubb/parser@2.2.1
  - @kubb/react@2.2.1
  - @kubb/swagger@2.2.1

## 2.2.0

### Minor Changes

- [`2c20339`](https://github.com/kubb-labs/kubb/commit/2c20339cfac5c0789f6bf9086b6106feba4cbbde) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support x-enum-varnames

### Patch Changes

- [#765](https://github.com/kubb-labs/kubb/pull/765) [`9c17a9e`](https://github.com/kubb-labs/kubb/commit/9c17a9e1538961fe07f21e6999d4be2aedb896ea) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Zod generated types for all parameters as optional is missing .optional() method call on root object

- Updated dependencies [[`9c17a9e`](https://github.com/kubb-labs/kubb/commit/9c17a9e1538961fe07f21e6999d4be2aedb896ea)]:
  - @kubb/swagger@2.2.0
  - @kubb/core@2.2.0
  - @kubb/parser@2.2.0
  - @kubb/react@2.2.0

## 2.1.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.6
  - @kubb/parser@2.1.6
  - @kubb/react@2.1.6
  - @kubb/swagger@2.1.6

## 2.1.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.5
  - @kubb/parser@2.1.5
  - @kubb/react@2.1.5
  - @kubb/swagger@2.1.5

## 2.1.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.4
  - @kubb/parser@2.1.4
  - @kubb/react@2.1.4
  - @kubb/swagger@2.1.4

## 2.1.3

### Patch Changes

- Updated dependencies [[`9307bda`](https://github.com/kubb-labs/kubb/commit/9307bda2c2dc08503809eec7d048bba4e6388121)]:
  - @kubb/core@2.1.3
  - @kubb/react@2.1.3
  - @kubb/swagger@2.1.3
  - @kubb/parser@2.1.3

## 2.1.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.2
  - @kubb/parser@2.1.2
  - @kubb/react@2.1.2
  - @kubb/swagger@2.1.2

## 2.1.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.1
  - @kubb/parser@2.1.1
  - @kubb/react@2.1.1
  - @kubb/swagger@2.1.1

## 2.1.0

### Minor Changes

- [#713](https://github.com/kubb-labs/kubb/pull/713) [`c22433e`](https://github.com/kubb-labs/kubb/commit/c22433ec2c1b04527d72a6de44e524e580e2d876) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `barrelNamed` for `exportType` to use `export { nameX, nameY } from '.'`

### Patch Changes

- [#744](https://github.com/kubb-labs/kubb/pull/744) [`1927d89`](https://github.com/kubb-labs/kubb/commit/1927d8972db283936e3a5f2b74401f1566ca0638) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of '.schema' for references

- Updated dependencies [[`c22433e`](https://github.com/kubb-labs/kubb/commit/c22433ec2c1b04527d72a6de44e524e580e2d876)]:
  - @kubb/parser@2.1.0
  - @kubb/core@2.1.0
  - @kubb/react@2.1.0
  - @kubb/swagger@2.1.0

## 2.0.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.6
  - @kubb/parser@2.0.6
  - @kubb/react@2.0.6
  - @kubb/swagger@2.0.6

## 2.0.5

### Patch Changes

- [#725](https://github.com/kubb-labs/kubb/pull/725) [`f68845b`](https://github.com/kubb-labs/kubb/commit/f68845b5c294e7ff56bc9187e86897850e6de8de) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove log

- Updated dependencies []:
  - @kubb/core@2.0.5
  - @kubb/parser@2.0.5
  - @kubb/react@2.0.5
  - @kubb/swagger@2.0.5

## 2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.3
  - @kubb/parser@2.0.3
  - @kubb/react@2.0.3
  - @kubb/swagger@2.0.3

## 2.0.2

### Patch Changes

- [#718](https://github.com/kubb-labs/kubb/pull/718) [`31c7870`](https://github.com/kubb-labs/kubb/commit/31c7870c0519b6368f4209ff6817029bdfc630f9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated zod schema causes ReferenceError in case of self-referencing property

- Updated dependencies []:
  - @kubb/core@2.0.2
  - @kubb/parser@2.0.2
  - @kubb/react@2.0.2
  - @kubb/swagger@2.0.2

## 2.0.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.1
  - @kubb/parser@2.0.1
  - @kubb/react@2.0.1
  - @kubb/swagger@2.0.1

## 2.0.0

### Major Changes

- [#686](https://github.com/kubb-labs/kubb/pull/686) [`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - plugin-ts with output object

- [#678](https://github.com/kubb-labs/kubb/pull/678) [`48b7ff2`](https://github.com/kubb-labs/kubb/commit/48b7ff246a3459bb7a9be6d430407c2538d3b2eb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - swagger `Infer<typeof oas>` type

### Minor Changes

- [`210d58f`](https://github.com/kubb-labs/kubb/commit/210d58fd1fcc1e8d84f38fdfabbb59630a7394b5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `exportType` to disable the creation of barrel files

- [#683](https://github.com/kubb-labs/kubb/pull/683) [`c7722cf`](https://github.com/kubb-labs/kubb/commit/c7722cf16113e4d7ac33e5281e650e707a1e5f88) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - add `const` logic + move `schema.format` to `getBaseTypeFromSchema` instead of `getTypeFromProperties`

### Patch Changes

- [#689](https://github.com/kubb-labs/kubb/pull/689) [`8044907`](https://github.com/kubb-labs/kubb/commit/8044907f560f1e9a6120df259568b9213a4f1e4a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - path.extName to set `.ts` or `.js` to the barrel files

- [#707](https://github.com/kubb-labs/kubb/pull/707) [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of combineFiles

- [`e17bc7c`](https://github.com/kubb-labs/kubb/commit/e17bc7ccfb91aeab52488e847356890464aa6166) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - tsup build cleanup with `splitting`

- Updated dependencies [[`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354), [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b), [`d729470`](https://github.com/kubb-labs/kubb/commit/d729470b74121eef6776649654921ce61b35da51), [`d729470`](https://github.com/kubb-labs/kubb/commit/d729470b74121eef6776649654921ce61b35da51), [`48b7ff2`](https://github.com/kubb-labs/kubb/commit/48b7ff246a3459bb7a9be6d430407c2538d3b2eb), [`8044907`](https://github.com/kubb-labs/kubb/commit/8044907f560f1e9a6120df259568b9213a4f1e4a), [`6348057`](https://github.com/kubb-labs/kubb/commit/634805723409381eace8e68fd5f2eab6f737dd7a), [`210d58f`](https://github.com/kubb-labs/kubb/commit/210d58fd1fcc1e8d84f38fdfabbb59630a7394b5), [`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354), [`48b7ff2`](https://github.com/kubb-labs/kubb/commit/48b7ff246a3459bb7a9be6d430407c2538d3b2eb), [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b), [`d729470`](https://github.com/kubb-labs/kubb/commit/d729470b74121eef6776649654921ce61b35da51), [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b), [`e17bc7c`](https://github.com/kubb-labs/kubb/commit/e17bc7ccfb91aeab52488e847356890464aa6166)]:
  - @kubb/swagger@2.0.0
  - @kubb/core@2.0.0
  - @kubb/parser@2.0.0
  - @kubb/react@2.0.0
