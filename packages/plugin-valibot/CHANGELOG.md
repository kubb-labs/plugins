# @kubb/plugin-valibot

## 0.4.22

### Patch Changes

- [#1838](https://github.com/kubb-labs/plugins/pull/1838) [`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the lowest supported Kubb versions to 5.46.0 and 6.0.0-beta.4. The plugins now report warnings with `Diagnostics.warn`, which those versions add, because Kubb v6 removes `ctx.warn`. The warnings and the generated code stay the same.

- [#1829](https://github.com/kubb-labs/plugins/pull/1829) [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The optional peers and `compatibility.kubb` now accept Kubb v6 from `6.0.0-beta.4` on. Earlier v6 betas are no longer accepted.

## 0.4.21

### Patch Changes

- [#1814](https://github.com/kubb-labs/plugins/pull/1814) [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Show an example value in the empty option fields of Kubb Studio, and accept several lines in Banner and Footer.

## 0.4.20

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

## 0.4.19

### Patch Changes

- [#1799](https://github.com/kubb-labs/plugins/pull/1799) [`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.2, and try the plugins on Kubb v6 with the npm tag `beta`.
  
  - The generated code is the same.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@beta
  ```

## 0.4.18

### Patch Changes

- [#1791](https://github.com/kubb-labs/plugins/pull/1791) [`d6b7df5`](https://github.com/kubb-labs/plugins/commit/d6b7df57ab7902aac4b32d8bf319f3e49c3a2fcc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate clients from `inferred` types without `pluginTs` when an operation has response headers.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.0, which every plugin now requires.
  
  - Return everything a plugin registers from `setup`, so none of them warns about an API that v6 removes.
  - Print Faker, TypeScript, Valibot and Zod output with Kubb's `definePrinter`.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin crashes, the error now links to where to report it.

- [#1793](https://github.com/kubb-labs/plugins/pull/1793) [`d9aa1d2`](https://github.com/kubb-labs/plugins/commit/d9aa1d2905267f52c4605d72c89b73f3a4ef4913) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import each schema in the printer that prints its name, so Kubb 5.45.0 no longer warns about `resolver.imports`.
  
  - A `printer.nodes` handler that prints a schema name without its import works until v6 and shows how to add it.

## 0.4.17

### Patch Changes

- [#1753](https://github.com/kubb-labs/plugins/pull/1753) [`3af2241`](https://github.com/kubb-labs/plugins/commit/3af22417df08ce430c480dabba1eee1f0ae19c4f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginValibot({ inferred: true })` now provides operation types, so `pluginFetch`, `pluginAxios`, `pluginKy`, and the query plugins work without `pluginTs()`. Before, the build failed with `Plugin "plugin-fetch" has no source for operation types.` When `pluginTs()` is in the pipeline, its types still win.

## 0.4.16

### Patch Changes

- [#1748](https://github.com/kubb-labs/plugins/pull/1748) [`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.42.0.

## 0.4.15

### Patch Changes

- [#1729](https://github.com/kubb-labs/plugins/pull/1729) [`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.2. In `preserve` mode, a discriminated union member that already pins the discriminator is no longer intersected with the same literal, such as `export type OrderEvent = OrderPlacedEvent | OrderShippedEvent | PingEvent`.

- [#1733](https://github.com/kubb-labs/plugins/pull/1733) [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.5.

## 0.4.14

### Patch Changes

- [#1720](https://github.com/kubb-labs/plugins/pull/1720) [`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev now match the code: examples type-check and use Petstore operations, the claims about generated imports and response bodies are corrected, and the axios `credentials` behavior and Ky's default transport are documented.

- [#1722](https://github.com/kubb-labs/plugins/pull/1722) [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev are about a quarter shorter and share one layout: the fetch, ky, and axios guides use the same sections, and content every client shares now lives once in the `@kubb/plugin-client` docs.

- [#1723](https://github.com/kubb-labs/plugins/pull/1723) [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifest now declares Kubb `>=5.27.1`, the version the plugins already require. It said `>=5.19.0`, so an older Kubb passed the compatibility check and failed later.

## 0.4.13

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

## 0.4.12

### Patch Changes

- [#1705](https://github.com/kubb-labs/plugins/pull/1705) [`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.0. The generated code is the same.

- [#1710](https://github.com/kubb-labs/plugins/pull/1710) [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.1. The generated code is the same.

- [#1711](https://github.com/kubb-labs/plugins/pull/1711) [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.40.0. The generated code is the same.

## 0.4.11

### Patch Changes

- [#1699](https://github.com/kubb-labs/plugins/pull/1699) [`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.34.0. The generated code is the same.

## 0.4.10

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

## 0.4.9

### Patch Changes

- [#1685](https://github.com/kubb-labs/plugins/pull/1685) [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Shorter docs pages, with corrected schema metadata.
  
  - Say that the plugin writes `v.title()`, `v.description()`, and `v.metadata({ examples })`.

## 0.4.8

### Patch Changes

- [#1684](https://github.com/kubb-labs/plugins/pull/1684) [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.32.0. The generated code is the same.

## 0.4.7

### Patch Changes

- [#1679](https://github.com/kubb-labs/plugins/pull/1679) [`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.30.1. The generated code is the same.

- [#1672](https://github.com/kubb-labs/plugins/pull/1672) [`ac77e95`](https://github.com/kubb-labs/plugins/commit/ac77e95a912c0374279ee720d25530ab33f50e87) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.30.1` instead of the `0.0.0-canary-20261202080329` canary. The previous release pinned `@kubb/ast`, `@kubb/kit`, `@kubb/renderer-jsx`, and `@kubb/parser-ts` to that canary, so installing it pulled canary builds next to a stable `kubb`.

## 0.4.6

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

- [#1666](https://github.com/kubb-labs/plugins/pull/1666) [`680712b`](https://github.com/kubb-labs/plugins/commit/680712b22df569441879ed0bd40d94bb3e323256) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Close a `prefixItems` tuple when `maxItems` matches its length, so the schema infers a closed tuple like the TypeScript type. Zod rejects extra items. Valibot removes them during parsing. The fix comes from `@kubb/adapter-oas`.
  
  ```diff
  - export const coordinateSchema = z.tuple([z.number(), z.number()], z.unknown())
  + export const coordinateSchema = z.tuple([z.number(), z.number()])
  ```

## 0.4.5

### Patch Changes

- [#1637](https://github.com/kubb-labs/plugins/pull/1637) [`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.29.0. The generated code is the same.

- [#1639](https://github.com/kubb-labs/plugins/pull/1639) [`50730b6`](https://github.com/kubb-labs/plugins/commit/50730b66377d7f47b31aa4ed6113a0827a97d1dc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin has no printer, its templates now throw an error that names the plugin. The generated code is the same.

## 0.4.4

### Patch Changes

- [#1635](https://github.com/kubb-labs/plugins/pull/1635) [`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.2. An `allOf` with more than one `pattern` now keeps all of them, so a value must match every pattern.

## 0.4.3

### Patch Changes

- [#1628](https://github.com/kubb-labs/plugins/pull/1628) [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.0. With `operations: 'inline'`, a type a generated file uses more than once is now declared once in that file instead of being repeated at each use.

## 0.4.2

### Patch Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.1`, which aliases an inlined import that clashes with a name the file already uses.

## 0.4.1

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

## 0.4.0

### Minor Changes

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Validate the `not` keyword. A schema with `not` was printed without it, so the validator accepted values the document forbids.
  
  - `@kubb/plugin-zod` adds a `refine` that fails when the value matches the `not` schema. `zod/mini` gets the same check through `z.refine`.
  - `@kubb/plugin-valibot` adds a `v.check` that fails when the value matches the `not` schema.
  - `@kubb/plugin-zod` with `mini: true` prints `z.iso.datetime()` for a `date-time` string, with the `offset` and `local` flags, like the standard printer. It printed `z.string()`.
  - A `pattern` that JavaScript cannot compile reports a `KUBB_INVALID_SPEC` diagnostic that names the pattern. It was a bare `SyntaxError`.

### Patch Changes

- [#1594](https://github.com/kubb-labs/plugins/pull/1594) [`473e23b`](https://github.com/kubb-labs/plugins/commit/473e23ba2b3368069f38010a0df6db77ac18b3f3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Two generators now share code with their siblings, which fixes two small differences.
  
  - `@kubb/plugin-valibot` uses the `description` of a request body for its schema comment, as `@kubb/plugin-zod` does.
  - The `HookOptions` type of `@kubb/plugin-react-query` reads `override`, `include` and `exclude` the same way the hook files do. An `override` on `method` matched only the exact case there.

- [#1593](https://github.com/kubb-labs/plugins/pull/1593) [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove stale package metadata: `typesVersions` entries for files that are not built, a `files` entry for a folder that does not exist, and unused dependencies. `@kubb/*` dependencies now read their range from the workspace catalog. The published range is unchanged.

## 0.3.0

### Minor Changes

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write files with kit templates instead of generators, and stop using deprecated kit APIs. Generated output does not change.
  
  - Each plugin registers its templates with `addTemplate`. The exported ones are `typeSchema` and `typeOperation` (plugin-ts), `fakerSchema` and `fakerOperation`, `valibotSchema` and `valibotOperation`, `cypressOperation`, and `mcpOperation` and `serverOperations` (plugin-mcp). Another plugin can register them or call their `render`.
  - `typeGenerator`, `fakerGenerator`, `valibotGenerator`, `cypressGenerator`, `mcpGenerator` and `serverGenerator` are removed. Register the templates above with `addTemplate` instead.
  - `setupClient` no longer takes `name`.
  - The user's `macros` option goes to `addMacro` instead of the deprecated `setMacros`.
  - Each plugin keeps its templates in `src/templates/`.

### Patch Changes

- [#1561](https://github.com/kubb-labs/plugins/pull/1561) [`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write each module's imports as one `File.Import` with `names`, in place of the deprecated `name`, `isTypeOnly` and `isNameSpace`. The generated code is unchanged.

## 0.2.2

### Patch Changes

- [#1566](https://github.com/kubb-labs/plugins/pull/1566) [`dfdc37e`](https://github.com/kubb-labs/plugins/commit/dfdc37ef039f84c684cfb2a436446c4268783ec9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Allow custom adapters with `@kubb/plugin-zod` and `@kubb/plugin-valibot`. Generation no longer fails with `KUBB_ADAPTER_REQUIRED` when the adapter is not `adapterOas`.
  
  Both printers now read offset and local date-times only from the `offset` and `local` flags on the `datetime` node, which `adapterOas` already sets from `dateType`. The `dateType` option of `printerZod` and `printerValibot` is removed. If you call a printer directly, set `offset: true` or `local: true` on the node instead.

## 0.2.1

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

## 0.2.0

### Minor Changes

- [#1540](https://github.com/kubb-labs/plugins/pull/1540) [`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `resolver` option now takes an array of resolver parts as well as one patch. The parts merge left to right over the plugin's default resolver.
  
  ```ts
  import { casing, resolverCasedFile } from '@kubb/kit'
  
  pluginTs({ resolver: [resolverCasedFile(casing.camel), { name: (name) => `Api${name}` }] })
  ```

## 0.1.1

### Patch Changes

- [#1537](https://github.com/kubb-labs/plugins/pull/1537) [`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on `@kubb/ast` directly, at the same version as `@kubb/kit`. Generated code does not change.

- [#1535](https://github.com/kubb-labs/plugins/pull/1535) [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-msw` handlers import `MswBody` from a shared `.kubb/mswBody.ts` instead of declaring it in each file.

## 0.1.0

### Minor Changes

- [#1497](https://github.com/kubb-labs/plugins/pull/1497) [`9cc713f`](https://github.com/kubb-labs/plugins/commit/9cc713f66aac9a216570c2e31d6019980f670d93) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `@kubb/plugin-valibot`, which generates a [Valibot](https://valibot.dev) schema for every schema in your OpenAPI spec, plus the parameter, request, and response schemas of each operation. Set `inferred: true` to export a type next to each schema, `coercion` to convert input before validation, and `typeGuards` to add `is*` and `assert*` functions. With `dateType: 'date'` on the adapter, response schemas parse a date string into a `Date` and request schemas write it back.
  
  ```ts
  import { pluginValibot } from '@kubb/plugin-valibot'
  
  export default defineConfig({
    plugins: [pluginValibot({ inferred: true })],
  })
  ```

### Patch Changes

- [#1506](https://github.com/kubb-labs/plugins/pull/1506) [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.21.2.

- [#1505](https://github.com/kubb-labs/plugins/pull/1505) [`e47b1e9`](https://github.com/kubb-labs/plugins/commit/e47b1e9fbd0de17b9146afbc30775e2ab4dbd2ca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Mark `@kubb/plugin-ky` and `@kubb/plugin-valibot` as beta in `kubb-extension.json`. kubb.dev and Kubb Studio show a Beta badge for them. Their options and output can still change in a minor release.
