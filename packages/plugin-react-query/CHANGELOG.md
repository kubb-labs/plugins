# @kubb/plugin-react-query

## 5.14.19

### Patch Changes

- [#1838](https://github.com/kubb-labs/plugins/pull/1838) [`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the lowest supported Kubb versions to 5.46.0 and 6.0.0-beta.4. The plugins now report warnings with `Diagnostics.warn`, which those versions add, because Kubb v6 removes `ctx.warn`. The warnings and the generated code stay the same.

- [#1829](https://github.com/kubb-labs/plugins/pull/1829) [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The optional peers and `compatibility.kubb` now accept Kubb v6 from `6.0.0-beta.4` on. Earlier v6 betas are no longer accepted.

- [#1832](https://github.com/kubb-labs/plugins/pull/1832) [`471ad3c`](https://github.com/kubb-labs/plugins/commit/471ad3c4ae027bfba56a0df91d38858f4dd2a64f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read operation types from the plugin itself instead of the shared name `types`, which Kubb v6 removes. Your config and the generated code stay the same: `pluginZod({ inferred: 'codec' })` still wins, then `pluginTs()`, then types inferred by `pluginZod()` or `pluginValibot()`.
- Updated dependencies [[`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd), [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914)]:
  - @kubb/plugin-ts@6.0.20

## 5.14.18

### Patch Changes

- [#1811](https://github.com/kubb-labs/plugins/pull/1811) [`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `provides` and `requires` from `kubb-extension.json`, which Kubb v6 no longer reads.
  
  On v5, `kubb init` and `kubb add` no longer warn when no plugin provides types. `kubb generate` still fails without one, and names the plugins to add.

- [#1814](https://github.com/kubb-labs/plugins/pull/1814) [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Show an example value in the empty option fields of Kubb Studio, and accept several lines in Banner and Footer.
- Updated dependencies [[`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925), [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6), [`0e3b14e`](https://github.com/kubb-labs/plugins/commit/0e3b14e660b84673543877364dc9490abb4744d0)]:
  - @kubb/plugin-ts@6.0.19

## 5.14.17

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
- Updated dependencies [[`f4eb6c1`](https://github.com/kubb-labs/plugins/commit/f4eb6c18d5c87428347d395ffca22e1354421f82), [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd)]:
  - @kubb/plugin-ts@6.0.18

## 5.14.16

### Patch Changes

- [#1799](https://github.com/kubb-labs/plugins/pull/1799) [`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.2, and try the plugins on Kubb v6 with the npm tag `beta`.
  
  - The generated code is the same.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@beta
  ```
- Updated dependencies [[`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226), [`6b2e1b3`](https://github.com/kubb-labs/plugins/commit/6b2e1b343675cba9784853c40d594fd4aa780125)]:
  - @kubb/plugin-ts@6.0.17

## 5.14.15

### Patch Changes

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.0, which every plugin now requires.
  
  - Return everything a plugin registers from `setup`, so none of them warns about an API that v6 removes.
  - Print Faker, TypeScript, Valibot and Zod output with Kubb's `definePrinter`.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin crashes, the error now links to where to report it.
- Updated dependencies [[`e9fe00b`](https://github.com/kubb-labs/plugins/commit/e9fe00b4f0e127bd93843856c1797d219aa35523), [`739be0c`](https://github.com/kubb-labs/plugins/commit/739be0ce48ae5dd1660f7b7d4441a0608b4a877b), [`dd29498`](https://github.com/kubb-labs/plugins/commit/dd2949815998b08f62294c7161c8e5756a8bac00), [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370), [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370), [`d9aa1d2`](https://github.com/kubb-labs/plugins/commit/d9aa1d2905267f52c4605d72c89b73f3a4ef4913)]:
  - @kubb/plugin-ts@6.0.16

## 5.14.14

### Patch Changes

- [#1753](https://github.com/kubb-labs/plugins/pull/1753) [`3af2241`](https://github.com/kubb-labs/plugins/commit/3af22417df08ce430c480dabba1eee1f0ae19c4f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginValibot({ inferred: true })` now provides operation types, so `pluginFetch`, `pluginAxios`, `pluginKy`, and the query plugins work without `pluginTs()`. Before, the build failed with `Plugin "plugin-fetch" has no source for operation types.` When `pluginTs()` is in the pipeline, its types still win.

## 5.14.13

### Patch Changes

- [#1748](https://github.com/kubb-labs/plugins/pull/1748) [`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.42.0.
- Updated dependencies [[`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9), [`dd63c9b`](https://github.com/kubb-labs/plugins/commit/dd63c9b8df1643076d2cd446e63fd24226fca0ed)]:
  - @kubb/plugin-ts@6.0.15

## 5.14.12

### Patch Changes

- [#1729](https://github.com/kubb-labs/plugins/pull/1729) [`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.2. In `preserve` mode, a discriminated union member that already pins the discriminator is no longer intersected with the same literal, such as `export type OrderEvent = OrderPlacedEvent | OrderShippedEvent | PingEvent`.

- [#1733](https://github.com/kubb-labs/plugins/pull/1733) [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.5.
- Updated dependencies [[`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11), [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27), [`85248a4`](https://github.com/kubb-labs/plugins/commit/85248a414a2542799ea220ec9b48ef3b13110b41)]:
  - @kubb/plugin-ts@6.0.14

## 5.14.11

### Patch Changes

- [#1720](https://github.com/kubb-labs/plugins/pull/1720) [`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev now match the code: examples type-check and use Petstore operations, the claims about generated imports and response bodies are corrected, and the axios `credentials` behavior and Ky's default transport are documented.

- [#1722](https://github.com/kubb-labs/plugins/pull/1722) [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev are about a quarter shorter and share one layout: the fetch, ky, and axios guides use the same sections, and content every client shares now lives once in the `@kubb/plugin-client` docs.

- [#1717](https://github.com/kubb-labs/plugins/pull/1717) [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifests say who provides operation types and who needs them. `kubb-extension.json` of `@kubb/plugin-ts` lists `provides: [{ "name": "types" }]`, and `@kubb/plugin-zod` provides `types` when `inferred` is on. The client, query, and MCP plugins list `requires: ["types"]`, so Kubb Studio can warn before a run fails with `KUBB_MISSING_DEPENDENCY`.

- [#1723](https://github.com/kubb-labs/plugins/pull/1723) [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifest now declares Kubb `>=5.27.1`, the version the plugins already require. It said `>=5.19.0`, so an older Kubb passed the compatibility check and failed later.

- [#1724](https://github.com/kubb-labs/plugins/pull/1724) [`00c67ef`](https://github.com/kubb-labs/plugins/commit/00c67ef464ce0bb2f446abd0703e14dabc8d6c4d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The query key type, such as `GetPetByIdQueryKey`, is now exported, as `@kubb/plugin-vue-query` already does. With `hooks: false` nothing used the type, so `tsc` failed with TS6196 under `noUnusedLocals`. You can now import the type from the generated file.

- [#1726](https://github.com/kubb-labs/plugins/pull/1726) [`43ef8ef`](https://github.com/kubb-labs/plugins/commit/43ef8ef2d6c9162e64914bb7ac97eb4859146b53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginFetch`, `pluginAxios`, and `pluginKy` no longer write `.kubb/` when `importPath` is set, so configs can share one client without each writing a copy. Point `importPath` at the `.kubb/client` of a config without it, or keep a module that re-exports it. The spec's `servers` and `securitySchemes` go to `spec.ts` in the output folder.
- Updated dependencies [[`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c), [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53), [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683), [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef), [`6652702`](https://github.com/kubb-labs/plugins/commit/6652702d42a6f4d50b4d095fd7527febaa8439e6)]:
  - @kubb/plugin-ts@6.0.13

## 5.14.10

### Patch Changes

- [#1705](https://github.com/kubb-labs/plugins/pull/1705) [`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.0. The generated code is the same.

- [#1710](https://github.com/kubb-labs/plugins/pull/1710) [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.1. The generated code is the same.

- [#1711](https://github.com/kubb-labs/plugins/pull/1711) [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.40.0. The generated code is the same.
- Updated dependencies [[`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5), [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69), [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5), [`4ecceb9`](https://github.com/kubb-labs/plugins/commit/4ecceb94e1af9df07d290c12450b2b827e9d936e)]:
  - @kubb/plugin-ts@6.0.12

## 5.14.9

### Patch Changes

- [#1699](https://github.com/kubb-labs/plugins/pull/1699) [`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.34.0. The generated code is the same.
- Updated dependencies [[`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a)]:
  - @kubb/plugin-ts@6.0.11

## 5.14.8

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
- Updated dependencies [[`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55), [`e42a07b`](https://github.com/kubb-labs/plugins/commit/e42a07b5f23a9e9fefef311de8906b50ebaec17e)]:
  - @kubb/plugin-ts@6.0.10

## 5.14.7

### Patch Changes

- [#1685](https://github.com/kubb-labs/plugins/pull/1685) [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Shorter docs pages, with corrected option types for queries, mutations, and infinite queries.
  
  - Name `QueryConfig`, `MutationConfig`, and `InfiniteConfig` as the types of `query`, `mutation`, and `infinite`.
- Updated dependencies [[`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a)]:
  - @kubb/plugin-ts@6.0.9

## 5.14.6

### Patch Changes

- [#1684](https://github.com/kubb-labs/plugins/pull/1684) [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.32.0. The generated code is the same.
- Updated dependencies [[`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b)]:
  - @kubb/plugin-ts@6.0.8

## 5.14.5

### Patch Changes

- [#1679](https://github.com/kubb-labs/plugins/pull/1679) [`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.30.1. The generated code is the same.
- Updated dependencies [[`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc), [`ac77e95`](https://github.com/kubb-labs/plugins/commit/ac77e95a912c0374279ee720d25530ab33f50e87)]:
  - @kubb/plugin-ts@6.0.7

## 5.14.4

### Patch Changes

- [#1637](https://github.com/kubb-labs/plugins/pull/1637) [`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.29.0. The generated code is the same.
- Updated dependencies [[`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5), [`50730b6`](https://github.com/kubb-labs/plugins/commit/50730b66377d7f47b31aa4ed6113a0827a97d1dc)]:
  - @kubb/plugin-ts@6.0.4

## 5.14.3

### Patch Changes

- [#1635](https://github.com/kubb-labs/plugins/pull/1635) [`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.2. An `allOf` with more than one `pattern` now keeps all of them, so a value must match every pattern.
- Updated dependencies [[`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871)]:
  - @kubb/plugin-ts@6.0.3

## 5.14.2

### Patch Changes

- [#1628](https://github.com/kubb-labs/plugins/pull/1628) [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.0. With `operations: 'inline'`, a type a generated file uses more than once is now declared once in that file instead of being repeated at each use.
- Updated dependencies [[`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b)]:
  - @kubb/plugin-ts@6.0.1

## 5.14.1

### Patch Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.1`, which aliases an inlined import that clashes with a name the file already uses.
- Updated dependencies [[`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0)]:
  - @kubb/plugin-ts@6.0.0

## 5.14.0

### Minor Changes

- [#1617](https://github.com/kubb-labs/plugins/pull/1617) [`3e41f0d`](https://github.com/kubb-labs/plugins/commit/3e41f0d892098a391a8471971926a642b0ba7f3d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Name each plugin's options types after the plugin, such as `PluginFetchOptions` and `PluginZodResolvedOptions`. The old names keep working until v6:
  
  | Package | Deprecated | Use instead |
  | --- | --- | --- |
  | `@kubb/plugin-client` | `Options`, `ResolvedOptions` | `PluginClientOptions`, `PluginClientResolvedOptions` |
  | `@kubb/plugin-axios`, `@kubb/plugin-fetch`, `@kubb/plugin-ky` | `Options` | `PluginAxiosOptions`, `PluginFetchOptions`, `PluginKyOptions` |
  | `@kubb/plugin-axios`, `@kubb/plugin-fetch`, `@kubb/plugin-ky` | `ResolvedOptions` | `ClientResolvedOptions` |
  | `@kubb/plugin-react-query`, `@kubb/plugin-swr`, `@kubb/plugin-vue-query` | `Transformer` | `KeyTransformer` |

### Patch Changes

- [#1613](https://github.com/kubb-labs/plugins/pull/1613) [`9d42761`](https://github.com/kubb-labs/plugins/commit/9d42761deac1eb840523ae201db7b4eb4649fcdd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.25.1`, which gives an `operationId` that is already taken a `_2`, `_3`, … suffix.

- [#1623](https://github.com/kubb-labs/plugins/pull/1623) [`e7b74b9`](https://github.com/kubb-labs/plugins/commit/e7b74b9137da6c8a42e44ab0a08a93d0e0958f6b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.0`. Inline enums on parameters and response headers now get the `enumSuffix`, so `FindPetsByStatusStatus` becomes `FindPetsByStatusStatusEnum` with the defaults.
- Updated dependencies [[`9d42761`](https://github.com/kubb-labs/plugins/commit/9d42761deac1eb840523ae201db7b4eb4649fcdd), [`e7b74b9`](https://github.com/kubb-labs/plugins/commit/e7b74b9137da6c8a42e44ab0a08a93d0e0958f6b), [`3e41f0d`](https://github.com/kubb-labs/plugins/commit/3e41f0d892098a391a8471971926a642b0ba7f3d), [`d1043c6`](https://github.com/kubb-labs/plugins/commit/d1043c60c9f36d6a04dc7fa2065c4e514d90c14a)]:
  - @kubb/plugin-ts@5.7.4

## 5.13.4

### Patch Changes

- [#1610](https://github.com/kubb-labs/plugins/pull/1610) [`af746a6`](https://github.com/kubb-labs/plugins/commit/af746a69dc6e04c4db113ded58da8f81e7e8406c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Stop generated query hooks from writing `queryKey` onto the TanStack Query result, which could loop until React threw `Maximum update depth exceeded` on `@tanstack/react-query` 5.107 and later.

## 5.13.3

### Patch Changes

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Leave out an operation that the client plugin excludes. The MCP `server.ts` registered a handler, and the react-query `HookOptions` type listed a hook, for an operation whose file was never written, so the output did not compile.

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

- [#1594](https://github.com/kubb-labs/plugins/pull/1594) [`473e23b`](https://github.com/kubb-labs/plugins/commit/473e23ba2b3368069f38010a0df6db77ac18b3f3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Two generators now share code with their siblings, which fixes two small differences.
  
  - `@kubb/plugin-valibot` uses the `description` of a request body for its schema comment, as `@kubb/plugin-zod` does.
  - The `HookOptions` type of `@kubb/plugin-react-query` reads `override`, `include` and `exclude` the same way the hook files do. An `override` on `method` matched only the exact case there.

- [#1593](https://github.com/kubb-labs/plugins/pull/1593) [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove stale package metadata: `typesVersions` entries for files that are not built, a `files` entry for a folder that does not exist, and unused dependencies. `@kubb/*` dependencies now read their range from the workspace catalog. The published range is unchanged.
- Updated dependencies [[`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac), [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc)]:
  - @kubb/plugin-ts@5.7.3

## 5.13.2

### Patch Changes

- [#1583](https://github.com/kubb-labs/plugins/pull/1583) [`7e90893`](https://github.com/kubb-labs/plugins/commit/7e9089313953c4b4c97c49f0c2a2fac8a51c5027) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Quote values from the OpenAPI document with `text.quote` from `@kubb/kit`. A path, content type, operation ID or property name that holds a `'` no longer breaks the generated code.
  
  `@kubb/plugin-ts` now quotes an object-type key that is not an identifier with single quotes, the same as the other plugins: `{ 'content-type': string }` instead of `{ "content-type": string }`.
- Updated dependencies [[`7e90893`](https://github.com/kubb-labs/plugins/commit/7e9089313953c4b4c97c49f0c2a2fac8a51c5027)]:
  - @kubb/plugin-ts@5.7.1

## 5.13.1

### Patch Changes

- [#1561](https://github.com/kubb-labs/plugins/pull/1561) [`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write each module's imports as one `File.Import` with `names`, in place of the deprecated `name`, `isTypeOnly` and `isNameSpace`. The generated code is unchanged.

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write files with kit templates instead of generators, and stop using deprecated kit APIs. Generated output does not change.
  
  - Each plugin registers its templates with `addTemplate`. The exported ones are `typeSchema` and `typeOperation` (plugin-ts), `fakerSchema` and `fakerOperation`, `valibotSchema` and `valibotOperation`, `cypressOperation`, and `mcpOperation` and `serverOperations` (plugin-mcp). Another plugin can register them or call their `render`.
  - `typeGenerator`, `fakerGenerator`, `valibotGenerator`, `cypressGenerator`, `mcpGenerator` and `serverGenerator` are removed. Register the templates above with `addTemplate` instead.
  - `setupClient` no longer takes `name`.
  - The user's `macros` option goes to `addMacro` instead of the deprecated `setMacros`.
  - Each plugin keeps its templates in `src/templates/`.

- [#1582](https://github.com/kubb-labs/plugins/pull/1582) [`f12f161`](https://github.com/kubb-labs/plugins/commit/f12f1611f249b32ca278cfa37d3fc891396d167b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `importPath` to `pluginFetch`, `pluginAxios`, and `pluginKy`. The generated operations, SDK classes, and query hooks import the client from that module, and Kubb still writes the full `.kubb/` runtime, including `config.ts`. The module re-exports `.kubb/client.ts` and overrides what it needs, such as a pre-configured `client`. Typed response headers and `securitySchemes` stay, also in the query hooks, and the headers validator helper still comes from `.kubb/standardSchema.ts`.
- Updated dependencies [[`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8), [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f), [`f69034b`](https://github.com/kubb-labs/plugins/commit/f69034b24cab26d72cbe0c992fac53db35ca0107)]:
  - @kubb/plugin-ts@5.7.0

## 5.13.0

### Minor Changes

- [#1562](https://github.com/kubb-labs/plugins/pull/1562) [`3c9b702`](https://github.com/kubb-labs/plugins/commit/3c9b702624c9dd06af8719d0c6d254c0a6e0acf8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Allow custom `queryKey` transformers to include header parameters in generated cache keys.
  
  Generated key helpers accept optional `headers`, even when the request requires them. Default keys still exclude headers.
  
  ```typescript
  queryKey: (props) => [
    ...queryKeyTransformer(props),
    ...(props.node.parameters?.some((param) => param.in === 'header') ? ['...(headers ? [headers] : [])'] : []),
  ]
  ```

### Patch Changes

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins find their files with kit's `ctx.file` and import each other's names with `from`, `provide` and `code`, instead of looking up each other's paths.
  
  - A resolver `name` override renames TanStack hooks (react-query, vue-query, swr) and msw handlers, but no longer their files. Those files are named from the `operationId`.
  - Named imports list their names in alphabetical order.
  - A query or MCP plugin without its client plugin in the config reports `KUBB_PLUGIN_NOT_FOUND`.
  - Operation types come from plugin-ts, or from `pluginZod({ inferred })`, in the same order as before: codec types first, then plugin-ts, then plain inferred types.

- [#1548](https://github.com/kubb-labs/plugins/pull/1548) [`37b93cf`](https://github.com/kubb-labs/plugins/commit/37b93cf695f27d0390392a914047b5ce87aa1f98) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - With `returnType: 'full'`, hooks no longer import the unused success status type, such as `GetPetLimitsStatus200`, which broke builds with `noUnusedLocals`.

- [#1560](https://github.com/kubb-labs/plugins/pull/1560) [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.23.3`, which adds `Code`, `Raw`, `Origin`, `<File inline>` and `ctx.getFile`. These plugins use them.
- Updated dependencies [[`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308), [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432), [`79b3347`](https://github.com/kubb-labs/plugins/commit/79b334729d0401fee832841337ac57cd1bf3742e), [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308), [`d2af69c`](https://github.com/kubb-labs/plugins/commit/d2af69c51d29ada2f3cf6bc0c9f7bddbc0425db9)]:
  - @kubb/plugin-ts@5.6.1

## 5.12.0

### Minor Changes

- [#1540](https://github.com/kubb-labs/plugins/pull/1540) [`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `resolver` option now takes an array of resolver parts as well as one patch. The parts merge left to right over the plugin's default resolver.
  
  ```ts
  import { casing, resolverCasedFile } from '@kubb/kit'
  
  pluginTs({ resolver: [resolverCasedFile(casing.camel), { name: (name) => `Api${name}` }] })
  ```

### Patch Changes

- Updated dependencies [[`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32)]:
  - @kubb/plugin-ts@5.6.0

## 5.11.1

### Patch Changes

- [#1537](https://github.com/kubb-labs/plugins/pull/1537) [`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on `@kubb/ast` directly, at the same version as `@kubb/kit`. Generated code does not change.

- [#1535](https://github.com/kubb-labs/plugins/pull/1535) [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-msw` handlers import `MswBody` from a shared `.kubb/mswBody.ts` instead of declaring it in each file.
- Updated dependencies [[`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b), [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb)]:
  - @kubb/plugin-ts@5.5.7

## 5.11.0

### Minor Changes

- [#1491](https://github.com/kubb-labs/plugins/pull/1491) [`a1b4efe`](https://github.com/kubb-labs/plugins/commit/a1b4efe774ac02112c77bb1b84195c5f923b8f5b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `@kubb/plugin-ky`, which generates a type-safe HTTP client that sends with [Ky](https://github.com/sindresorhus/ky). Pass Ky options such as `retry`, `timeout`, and `hooks` in `options`, on a call or with `client.setConfig`. A call is sent once unless you set `retry`, as with the fetch and axios clients. The query and MCP plugins accept `client: 'ky'`.
  
  ```ts
  import { pluginKy } from '@kubb/plugin-ky'
  
  export default defineConfig({
    plugins: [pluginTs(), pluginKy({ baseURL: 'https://petstore.swagger.io/v2' })],
  })
  ```
  
  The `@kubb/plugin-fetch` and `@kubb/plugin-client` docs now point to `@kubb/plugin-ky`.

### Patch Changes

- [#1506](https://github.com/kubb-labs/plugins/pull/1506) [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.21.2.
- Updated dependencies [[`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04)]:
  - @kubb/plugin-ts@5.5.6

## 5.10.5

### Patch Changes

- [#1481](https://github.com/kubb-labs/plugins/pull/1481) [`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.2.
- Updated dependencies [[`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca)]:
  - @kubb/plugin-ts@5.5.5

## 5.10.4

### Patch Changes

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite the docs each plugin ships for kubb.dev to lead with tables, steps, and examples instead of long prose. The axios and fetch plugins merge their base URL, authentication, and interceptor guides into one `configure-requests` guide, and the client plugin's authentication guide moves into `write-your-client`. Option types and defaults are checked against the code.

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare Kubb 5.19.0 or later in `kubb-extension.json`. The plugins have needed 5.19.0 since they started using the store form of `memo`, but the manifest still allowed 5.18.4, so `kubb add` and the compatibility check accepted a Kubb version the plugins fail on.
- Updated dependencies [[`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb), [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb)]:
  - @kubb/plugin-ts@5.5.4

## 5.10.3

### Patch Changes

- [#1467](https://github.com/kubb-labs/plugins/pull/1467) [`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.1.
- Updated dependencies [[`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4)]:
  - @kubb/plugin-ts@5.5.3

## 5.10.2

### Patch Changes

- [#1463](https://github.com/kubb-labs/plugins/pull/1463) [`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.19.0. Most plugins use the store form of `memo` from `@kubb/kit`, which 5.19.0 added.

- [#1466](https://github.com/kubb-labs/plugins/pull/1466) [`f552d00`](https://github.com/kubb-labs/plugins/commit/f552d00a05a44583c4731e0ce18e7e8fc226ebb8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Document `pathParamsCasing: 'camelcase'` from `@kubb/adapter-oas`, which turns a `{pet-id}` path key into `petId`.
- Updated dependencies [[`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937)]:
  - @kubb/plugin-ts@5.5.2

## 5.10.1

### Patch Changes

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the docs each plugin ships for kubb.dev. Examples now run and typecheck against the generated output, and option types, defaults, and generated names match the code.

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-react-query`: the `customOptions` starter file imports `HookOptions` from the generated `HookOptions.ts` file, so it no longer needs a root barrel.
  
  `@kubb/plugin-fetch` and `@kubb/plugin-axios`: `returnType: 'plain'` is no longer accepted or offered, because it generated code that did not typecheck. It stays available on `@kubb/plugin-client`.
  
  `kubb-extension.json` now matches the code: `query.methods` defaults to `GET` and `QUERY`, `client` offers `client`, `@kubb/plugin-ts` is an optional dependency, `@kubb/plugin-client` lists `returnType`, and `@kubb/plugin-redoc` no longer lists `banner` and `footer`.
- Updated dependencies [[`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982)]:
  - @kubb/plugin-ts@5.5.1

## 5.10.0

### Minor Changes

- [#1389](https://github.com/kubb-labs/plugins/pull/1389) [`e52d77f`](https://github.com/kubb-labs/plugins/commit/e52d77f3958a611ccf5f6f0bcd1570d05c09f656) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type the hooks' `client` option as `RequestConfig` without the fields the hook sets.
  
  - Remove `throwOnError` from `client`. The hook always sets it to `true`.
  - Pass `contentType` for a mutation with several request media types on the mutation variables, not on `client`.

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

- [#1378](https://github.com/kubb-labs/plugins/pull/1378) [`a48c2ee`](https://github.com/kubb-labs/plugins/commit/a48c2ee9c3b1e949287d0aca5160727df43d66ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Stream a JSON Lines response, such as `application/jsonl`, `application/x-ndjson`, or `application/json-seq`, one parsed item per line.
  
  - An operation whose only success content type is JSON Lines returns `StreamResult` with one item per line, like a `text/event-stream` operation. It used to return the whole body as one string.
  - The call sends the media type in `Accept`, and `validator: 'zod'` checks each line.
  - `.kubb/sse.ts` adds `parseJsonLines`, and a custom client's `toEventStream` gets `{ shape: 'line' }`. An `application/json-seq` record must fit on one line.
  - React Query, Vue Query, and SWR skip hooks for these operations, as they do for event streams.
  
  ```ts
  for await (const entry of await streamLogs()) {
    console.info(entry.message) // LogEntry
  }
  ```

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read the OpenAPI 3.1 and 3.2 fields that Kubb 5.18 adds, which needs Kubb 5.18.4 or later.
  
  - Treat a status range such as `2XX` as a success response.
  - Write a range in lower case: `ListPetsStatus2XX` becomes `ListPetsStatus2xx`, and the `'2XX'` key becomes `'2xx'`.
  - Add `@see` from an operation's `externalDocs` to its JSDoc.
  
  After you regenerate, rename imports of the `…Status2XX` names. An upper-case range key such as `'2XX'` or `'5XX'` in a hand-written responses record or `validator.error` map is no longer read, so write it in lower case.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep operation names and files apart from each other and from schemas.
  
  - Give an operation file an `Operation` suffix when a schema file has the same name, ignoring case. Operation `point` goes to `types/PointOperation.ts`, next to schema `Point`. The exported names stay the same.
  - Name an operation the same in every plugin when a `macros` entry changes its `method` or `path`. The MSW handler no longer imports `FindPetsByStatusResponse2`.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix the hooks' runtime import and result types.
  
  - Stop importing `@kubb/plugin-zod` at runtime. The built plugins imported it without declaring it as a dependency, which broke strict installs such as Yarn Plug'n'Play.
  - Type the declared response headers on a hook's `returnType: 'full'` result, so `data.headers.get` suggests their names. A custom client module keeps untyped headers.
  - Type a hook's data for a response with a stream variant as the body or the stream, as the client does.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix bugs found on real OpenAPI 3.0, 3.1 and 3.2 specs.
  
  - Escape a `'` in a path, media type, method or MCP server name, and JSDoc tags inside `@see` text.
  - Prefer an exact success code such as `200` over a `2XX` range listed before it.
  - Keep an OpenAPI 3.0 `nullable: true` on an array item or a `oneOf`/`anyOf` member in the types and Zod schemas.
  - Accept a custom OpenAPI 3.2 method such as `COPY`, and stop importing a `<operation>ResponseSchema` that does not exist.
  - Type a stream variant next to another content type as `ReadableStream` and keep string event `data` as text.
- Updated dependencies [[`65c6ba1`](https://github.com/kubb-labs/plugins/commit/65c6ba11a703783fd35f3511b0683a1391a47b43), [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237)]:
  - @kubb/plugin-ts@5.5.0

## 5.9.1

### Patch Changes

- [#1338](https://github.com/kubb-labs/plugins/pull/1338) [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read an OpenAPI 3.2 `in: querystring` parameter as the operation's whole query string. A form-encoded object spreads into `query`, so its keys are typed and serialized like query parameters. A JSON one stays one value, sent as the whole query string without its name.
- Updated dependencies [[`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6)]:
  - @kubb/plugin-ts@5.4.1

## 5.9.0

### Minor Changes

- [#1316](https://github.com/kubb-labs/plugins/pull/1316) [`59a7eb1`](https://github.com/kubb-labs/plugins/commit/59a7eb1479840823a7cf55ea047d851820d2b00d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the `returnType` option, named after the client plugins' option. `returnType: 'full'` makes the generated hooks resolve to the client's whole `RequestResult` (`data`, `status`, `response`) instead of the success body, so a hook can read response headers such as `ETag` or `Location`. The default `'data'` keeps the current output.

## 5.8.0

### Minor Changes

- [#1314](https://github.com/kubb-labs/plugins/pull/1314) [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins no longer need the `kubb` package. They import `@kubb/kit` and `@kubb/renderer-jsx` directly and list them as dependencies instead of a peer on `kubb`. A project that runs Kubb from code with `createKubb` from `@kubb/core` no longer installs the CLI, MCP server, Studio, and bundler integrations that `kubb` brings. This works with npm, pnpm, Yarn (including Plug'n'Play), and Bun without extra installs. If you use the `kubb` CLI, nothing changes.
  
  `@kubb/plugin-ts` no longer installs `@kubb/parser-ts`. It is now an optional peer dependency, needed only when a `printer.nodes` handler returns a TypeScript compiler node, which is deprecated. If that happens and `@kubb/parser-ts` is missing, the build fails with `KUBB_MISSING_DEPENDENCY` and tells you to run `npm i -D @kubb/parser-ts`. Return a string from the handler instead to avoid the dependency.
  
  `@kubb/plugin-redoc` lists `@kubb/adapter-oas` as a peer dependency instead of a dependency, so it uses your project's copy.
  
  A project that pins an older Kubb version keeps one `@kubb/core` with npm and Bun. With pnpm or Yarn, pin `@kubb/kit` and `@kubb/renderer-jsx` to your Kubb version in `overrides` or `resolutions` to get the same.

### Patch Changes

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.15.2`: `@kubb/kit` and `@kubb/renderer-jsx` for every plugin, `@kubb/parser-ts` as the optional peer of `@kubb/plugin-ts`, and `@kubb/adapter-oas` as the peer of `@kubb/plugin-redoc`.

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache each operation's client and dependency file with `ctx.memo` instead of `ctx.cache`. This keeps the plugins working once `@kubb/core` drops `ctx.cache`. Generated output does not change.

- [#1304](https://github.com/kubb-labs/plugins/pull/1304) [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Compute build-constant work once per build through `memo` instead of once per schema or operation node: the Zod printers, the operation type source a client or hook takes its types from, the `TData` and `TError` expressions of each hook, and the circular and enum name sets. Each key prefix is registered in `Kubb.MemoRegistry`.

- [#1307](https://github.com/kubb-labs/plugins/pull/1307) [`5d013e3`](https://github.com/kubb-labs/plugins/commit/5d013e3d8a747780f81b7eb67be603695ac9c0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - An operation whose `override` sets `query: false` no longer gets a `HookOptions` entry for a query hook that was never generated.

- [#1307](https://github.com/kubb-labs/plugins/pull/1307) [`5d013e3`](https://github.com/kubb-labs/plugins/commit/5d013e3d8a747780f81b7eb67be603695ac9c0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `resolver.query.clientName` and `resolver.mutation.typeName`, which no generator called. Overriding them never changed the output, so delete them from a custom `resolver`.
- Updated dependencies [[`1fd420e`](https://github.com/kubb-labs/plugins/commit/1fd420edfc2d479808b8af6d48526ea923aa6a41), [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612), [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8), [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77), [`b4c30d3`](https://github.com/kubb-labs/plugins/commit/b4c30d3ae240548e0d5ab69f5f3a06fba8ebf49d)]:
  - @kubb/plugin-ts@5.4.0

## 5.7.1

### Patch Changes

- [#1299](https://github.com/kubb-labs/plugins/pull/1299) [`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `camelCase` and `pascalCase` from `kubb/kit` instead of a copy bundled into each plugin, and compute each resolved name once per build through `this.memo`, with the key prefixes registered in `Kubb.MemoRegistry`. A grouped SDK class whose tag starts with a digit now gets a valid class name. Needs kubb 5.15 or later.
- Updated dependencies [[`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f)]:
  - @kubb/plugin-ts@5.3.3

## 5.7.0

### Minor Changes

- [#1257](https://github.com/kubb-labs/plugins/pull/1257) [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A request body offered in several media types now pairs each body variant with its `contentType.request`. The first media type stays the default; any other variant must pass `contentType`, so sending the JSON body of a multipart-first operation as multipart is a type error.

### Patch Changes

- [#1288](https://github.com/kubb-labs/plugins/pull/1288) [`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Avoid duplicate exports when operations, components, or inline TypeScript enums produce the same name. Requires Kubb 5.14.6.

- [#1258](https://github.com/kubb-labs/plugins/pull/1258) [`e6b99b9`](https://github.com/kubb-labs/plugins/commit/e6b99b9ac8a0b965a881194b2ecc37f5921cfc38) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Prefix reserved-word operation names with `_` so generated functions and their references compile.

- [#1269](https://github.com/kubb-labs/plugins/pull/1269) [`5db0ea2`](https://github.com/kubb-labs/plugins/commit/5db0ea2a6dc675c9dbd5e82823ceafb1b30d4891) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Skip hooks for `text/event-stream` operations to avoid invalid `.unwrap()` calls. Use the generated streaming clients to consume Server-Sent Events.
- Updated dependencies [[`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d), [`cbcac52`](https://github.com/kubb-labs/plugins/commit/cbcac52e9e8f1b6fa65b871c68ea1d5a6b15f761), [`fa27169`](https://github.com/kubb-labs/plugins/commit/fa27169ee15653a3cfd58f89ec30028bb96eb54c), [`6c53ce3`](https://github.com/kubb-labs/plugins/commit/6c53ce350efbca1cfc0836a41e9d297b3f7ff1af), [`cc0a2af`](https://github.com/kubb-labs/plugins/commit/cc0a2af243030248e9735f180561b7bc0c60e6df), [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9), [`44bee8e`](https://github.com/kubb-labs/plugins/commit/44bee8e50f4f46935957e9b53614a789e402c8d0)]:
  - @kubb/plugin-ts@5.3.0

## 5.6.2

### Patch Changes

- [#1218](https://github.com/kubb-labs/plugins/pull/1218) [`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.13.1 or later.
- Updated dependencies [[`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436), [`a117810`](https://github.com/kubb-labs/plugins/commit/a117810f9a7f5ec489bc842119f023e918565d83)]:
  - @kubb/plugin-ts@5.2.0

## 5.6.1

### Patch Changes

- [#1210](https://github.com/kubb-labs/plugins/pull/1210) [`0ecc416`](https://github.com/kubb-labs/plugins/commit/0ecc4169c2a5a5d36489c52e7c3d0daec12d6222) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type clients, query hooks, and MCP handlers from `pluginZod({ inferred: 'codec' })` when it is set, so a custom codec param takes its domain value.
  
  - Types a codec param such as a `URL` with the value the encode schema accepts, instead of the wire `string`, also next to `pluginTs()`.
  - Types the decoded response, such as a `URL` or `bigint`, in `data`.
  - Makes `pluginTs()` optional for React Query, SWR, Vue Query, and MCP when `pluginZod({ inferred })` supplies the types.
  - Renames `inferred: 'direction'` to `inferred: 'codec'`. `'direction'` still works as a deprecated alias.

## 5.6.0

### Minor Changes

- [#1201](https://github.com/kubb-labs/plugins/pull/1201) [`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.22 or newer, to match `kubb` and `@kubb/core`.

### Patch Changes

- Updated dependencies [[`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e), [`9f72b82`](https://github.com/kubb-labs/plugins/commit/9f72b82802e28766433316475dcffdee7916046a), [`726eb48`](https://github.com/kubb-labs/plugins/commit/726eb481716135048c03de79d264ae0472e563c6)]:
  - @kubb/plugin-ts@5.1.0

## 5.5.5

### Patch Changes

- [#1165](https://github.com/kubb-labs/plugins/pull/1165) [`5d76f27`](https://github.com/kubb-labs/plugins/commit/5d76f2736eabb43ab72b5b7cc6880d54f09e5712) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Studio can now edit more plugin options, because each `kubb-extension.json` lists them:
  
  - Every plugin: `output.banner` and `output.footer` as text.
  - `@kubb/plugin-axios` and `@kubb/plugin-fetch`: `returnType` and `throwOnErrorDefault`.
  - `@kubb/plugin-client`: `throwOnErrorDefault`.
  - `@kubb/plugin-faker`: `typeMode`.
  - `@kubb/plugin-zod`: `compile` and `typeGuards` as on or off.
  - `@kubb/plugin-react-query`: `customOptions.importPath` and `customOptions.name`.

- [#1171](https://github.com/kubb-labs/plugins/pull/1171) [`60cc33e`](https://github.com/kubb-labs/plugins/commit/60cc33e99e72bcf5408738d207434d25ebb6dbdb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache the results of `camelCase` and `pascalCase`. A build resolves the same names many times, about 35,000 calls from `@kubb/plugin-ts` and `@kubb/plugin-zod` alone for a spec with 1,000 schemas, and each call ran four regular expressions. The cache holds up to 10,000 entries and then starts over.
- Updated dependencies [[`ccce85d`](https://github.com/kubb-labs/plugins/commit/ccce85d735d2ac92c42011d4bdf11431de12a7c1), [`5d76f27`](https://github.com/kubb-labs/plugins/commit/5d76f2736eabb43ab72b5b7cc6880d54f09e5712), [`07c62dd`](https://github.com/kubb-labs/plugins/commit/07c62dd57990afbfb12e0c937d446710fbcdc009), [`60cc33e`](https://github.com/kubb-labs/plugins/commit/60cc33e99e72bcf5408738d207434d25ebb6dbdb)]:
  - @kubb/plugin-ts@5.0.15

## 5.5.4

### Patch Changes

- [#1147](https://github.com/kubb-labs/plugins/pull/1147) [`3545fe6`](https://github.com/kubb-labs/plugins/commit/3545fe6c42e1524a5de5d35a653753153c136865) Thanks [@DesselBane](https://github.com/DesselBane)! - Export the default `queryKeyTransformer` and `mutationKeyTransformer` so a custom `queryKey` or `mutationKey` builder can extend the default key instead of copying it. `@kubb/plugin-vue-query` and `@kubb/plugin-react-query` also export the `Transformer` type now. Generated output is unchanged.
  
  ```ts
  import { queryKeyTransformer } from '@kubb/plugin-vue-query'
  
  pluginVueQuery({
    queryKey: (props) => [JSON.stringify(props.node.operationId), ...queryKeyTransformer(props)],
  })
  ```

## 5.5.3

### Patch Changes

- [#1139](https://github.com/kubb-labs/plugins/pull/1139) [`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.12 or higher.
- Updated dependencies [[`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414)]:
  - @kubb/plugin-ts@5.0.14

## 5.5.2

### Patch Changes

- [#1135](https://github.com/kubb-labs/plugins/pull/1135) [`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship separate CommonJS type declarations, so `require` consumers get correct types under `moduleResolution: node16` and `nodenext`.
  
  - Points the `require` condition at new `.d.cts` files. It used to reuse the ESM `.d.ts`, which TypeScript then read as ESM.
  - Removes the untyped `rolldown-runtime` import from the published declarations, which failed under `skipLibCheck: false`.
- Updated dependencies [[`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19)]:
  - @kubb/plugin-ts@5.0.13

## 5.5.1

### Patch Changes

- [#1131](https://github.com/kubb-labs/plugins/pull/1131) [`5c9ae77`](https://github.com/kubb-labs/plugins/commit/5c9ae772af531103fd2584cdac0475dbf9c7dea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Config mistakes now fail with a diagnostic code and a fix instead of a plugin crash. A client plugin without `pluginTs()` or `pluginZod({ inferred: true })` now fails instead of generating nothing.

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`94dcb86`](https://github.com/kubb-labs/plugins/commit/94dcb86a6625f98305da7bbbd747ac36ff460673) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Internal cleanup: remove unused code. Generated output is unchanged.

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`d333749`](https://github.com/kubb-labs/plugins/commit/d33374925860b5b3dfe0762eb4b3926c4f9fef59) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Internal restructure. Generated output is unchanged.

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`be793ae`](https://github.com/kubb-labs/plugins/commit/be793ae1f9c73c3a3a6723733564c8f0cb2c0cf2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Internal cleanup. Generated output is unchanged.
- Updated dependencies [[`d333749`](https://github.com/kubb-labs/plugins/commit/d33374925860b5b3dfe0762eb4b3926c4f9fef59), [`94dcb86`](https://github.com/kubb-labs/plugins/commit/94dcb86a6625f98305da7bbbd747ac36ff460673), [`be793ae`](https://github.com/kubb-labs/plugins/commit/be793ae1f9c73c3a3a6723733564c8f0cb2c0cf2)]:
  - @kubb/plugin-ts@5.0.12

## 5.5.0

### Minor Changes

- [#1106](https://github.com/kubb-labs/plugins/pull/1106) [`f88d584`](https://github.com/kubb-labs/plugins/commit/f88d5841d5108ad732bba1a6af8e9719d00ccca3) Thanks [@mohammad-naji7](https://github.com/mohammad-naji7)! - Support operations using the HTTP QUERY method (RFC 10008), which `@kubb/adapter-oas` parses from the OpenAPI 3.2 `query` field.
  
  - `@kubb/plugin-fetch` and `@kubb/plugin-axios`: `RequestConfig['method']` accepts `'QUERY'`.
  - `@kubb/plugin-react-query`, `@kubb/plugin-vue-query` and `@kubb/plugin-swr`: `query.methods` defaults to `['GET', 'QUERY']`, so a QUERY operation gets query hooks keyed by its body, like a GET.
  - `@kubb/plugin-msw`: MSW has no `http.query`, so a QUERY handler is registered with `http.all` and answers only QUERY requests, letting other methods on the same path pass through.

## 5.4.0

### Minor Changes

- [#1113](https://github.com/kubb-labs/plugins/pull/1113) [`6d660cc`](https://github.com/kubb-labs/plugins/commit/6d660cce26b29f80d6e86ad846b4252747dfdde2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Accept `@kubb/plugin-client` as the client plugin. The `client` option now also takes `'client'`, a lone registered `@kubb/plugin-client` is auto-detected, and the generated hooks and handlers call its operations and import `RequestConfig` and `ResponseErrorConfig` from your `importPath` module.

## 5.3.4

### Patch Changes

- [#1098](https://github.com/kubb-labs/plugins/pull/1098) [`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type each plugin with `PluginType` from `kubb/kit`, the new name of `PluginFactoryOptions`.
- Updated dependencies [[`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e)]:
  - @kubb/plugin-ts@5.0.11

## 5.3.3

### Patch Changes

- [#1086](https://github.com/kubb-labs/plugins/pull/1086) [`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give each extension page on kubb.dev the same sections (Setup, Options worth knowing, and Example), and fix claims that did not match the code.
  
  - List the peer versions the generated code needs, such as `@tanstack/react-query` 5.82, `swr` 2.2, `@faker-js/faker` v10, and `cypress` v15 or v16.
  - Say that `validator: 'zod'` validates response bodies only, and that `{ request: 'zod', response: 'zod' }` also validates request bodies.
  - Say which React Query and Vue Query options need `hooks: true`.
  - Say that the MCP server starts through `startServer()` and that the generated `.mcp.json` runs `npx tsx`.

- [#1091](https://github.com/kubb-labs/plugins/pull/1091) [`b4a1d46`](https://github.com/kubb-labs/plugins/commit/b4a1d467288d653d58f77eaee872c76831a4487d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The registry descriptions now say what is generated by default: `queryOptions` factories and their keys, with `mutationOptions` factories for React Query. The `use*` hooks need `hooks: true`, and `useInfiniteQuery` also needs `infinite`.

- [#1089](https://github.com/kubb-labs/plugins/pull/1089) [`49e5650`](https://github.com/kubb-labs/plugins/commit/49e5650951bcf5e1b6f40963b6d4fd6a9e8cc30d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `customOptions` starter file is only created when `hooks: true`. Before, it was also written with `hooks: false`, where it imported a `HookOptions` type that is not generated.
  
  The starter file is also only created when `customOptions.importPath` resolves inside the plugin's output folder. An `importPath` such as `'../../useCustomHookOptions'` no longer writes a file outside it. Create that module yourself.

- [#1090](https://github.com/kubb-labs/plugins/pull/1090) [`49175c7`](https://github.com/kubb-labs/plugins/commit/49175c7449fd648a1d82327e07c7adc2c719a60f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the `@tanstack/react-query` peer range from `^5.0.0` to `^5.82.0`. Generated mutation files import `mutationOptions`, which `@tanstack/react-query` first exports in 5.82.0, so older 5.x versions failed to compile the output.
- Updated dependencies [[`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005)]:
  - @kubb/plugin-ts@5.0.10

## 5.3.2

### Patch Changes

- [#1077](https://github.com/kubb-labs/plugins/pull/1077) [`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define each plugin with `defineExtension` instead of the deprecated `definePlugin`. The plugins now require Kubb 5.8.3 or later.

- [#1081](https://github.com/kubb-labs/plugins/pull/1081) [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship the overview, options page, and how-to guides in a `docs/` folder instead of `OVERVIEW.md`.
- Updated dependencies [[`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e), [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a)]:
  - @kubb/plugin-ts@5.0.9

## 5.3.1

### Patch Changes

- [#1071](https://github.com/kubb-labs/plugins/pull/1071) [`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship `kubb-extension.json` and `OVERVIEW.md`. The plugin reads its `meta` from the manifest, and Kubb Studio renders its options from it.

- [#1074](https://github.com/kubb-labs/plugins/pull/1074) [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Kubb to 5.8.1.
- Updated dependencies [[`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d), [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc)]:
  - @kubb/plugin-ts@5.0.8

## 5.3.0

### Minor Changes

- [#1018](https://github.com/kubb-labs/plugins/pull/1018) [`17e2e49`](https://github.com/kubb-labs/plugins/commit/17e2e49d8405480f5f18532daa42d4d0fc3f2747) Thanks [@xeoneux](https://github.com/xeoneux)! - Make infinite query page params configurable and fix the default previous page.
  
  - `infinite.getNextPageParam` and `infinite.getPreviousPageParam` take either a function expression string or a typed function (including via the new `definePageParam` helper) for pages whose next param has to be computed (for example `definePageParam((lastPage) => (lastPage.hasNext ? lastPage.number + 1 : undefined))`). They take precedence over `nextParam`, `previousParam` and `cursorParam`.
  - `getPreviousPageParam` compares against `initialPageParam` when explicitly configured (e.g. `initialPageParam: 0` compares `<= 0`), while preserving the legacy `<= 1` threshold when omitted for backward compatibility.
  - Generation warns when an operation falls back to the default page params with a response that isn't an array. Those params only stop on an empty array, so `hasNextPage` never turned false for such a response.

### Patch Changes

- [#1068](https://github.com/kubb-labs/plugins/pull/1068) [`7ffc2da`](https://github.com/kubb-labs/plugins/commit/7ffc2dae18a350de6cae382e53a26fbba4b2cd32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define every plugin with the object form of `definePlugin`. Each plugin now carries `meta` with its name and package version, and `setup` returns its resolved options.
  
  Required plugins move from `ctx.requirePlugin` to a `dependencies` record. A config without a required plugin now fails before any plugin runs, with `KUBB_MISSING_DEPENDENCY` instead of `KUBB_PLUGIN_NOT_FOUND`. The rules for which plugin needs which stay the same:
  
  - cypress, faker, mcp, msw, react-query, swr, and vue-query need `@kubb/plugin-ts`.
  - mcp needs `@kubb/plugin-zod`, and msw needs `@kubb/plugin-faker` when `parser: 'faker'` is set.
  - client needs `@kubb/plugin-zod` when `validator` is set. axios, fetch, and client only order themselves after plugin-ts and plugin-zod.
  
  Every plugin now requires Kubb 5.8.0 or newer. The object form of `definePlugin` ships in 5.7.0, and 5.8.0 makes the plugin context work in CommonJS configs. `meta.compatibility.kubb` is `>=5.8.0`, and the `kubb` and `@kubb/*` peer ranges move to `^5.8.0`.

- [#1067](https://github.com/kubb-labs/plugins/pull/1067) [`80b22f5`](https://github.com/kubb-labs/plugins/commit/80b22f5aac29f8ec295930219b7e4ca82966d890) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Set up each plugin with the `kubb/kit` composables, such as `addGenerator()`, `setResolver()`, and `injectFile()`, instead of the `kubb` argument. The generated code is unchanged. These plugins now need Kubb 5.8.0 or later, which shares the plugin context between ESM and CommonJS configs.
- Updated dependencies [[`7ffc2da`](https://github.com/kubb-labs/plugins/commit/7ffc2dae18a350de6cae382e53a26fbba4b2cd32), [`80b22f5`](https://github.com/kubb-labs/plugins/commit/80b22f5aac29f8ec295930219b7e4ca82966d890)]:
  - @kubb/plugin-ts@5.0.7

## 5.2.1

### Patch Changes

- [#1063](https://github.com/kubb-labs/plugins/pull/1063) [`3276489`](https://github.com/kubb-labs/plugins/commit/3276489fa7fe2023707221671ed822bd4403a1c9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fail with a clear error on a missing required plugin or an invalid option value, instead of silently generating different output.
  
  - Require `@kubb/plugin-zod` in `@kubb/plugin-mcp`, and `@kubb/plugin-faker` in `@kubb/plugin-msw` when `parser: 'faker'` is set.
  - Require `@kubb/plugin-ts` in cypress, faker, mcp, msw, react-query, swr, and vue-query. A config without it now fails at setup instead of generating nothing.
  - Reject unknown `enum.type`, `syntaxType`, `arrayType`, and `optionalType` values in `@kubb/plugin-ts`, and an unknown `client` in react-query, vue-query, swr, and mcp.
  - Apply `coercion` in `@kubb/plugin-zod` when `mini: true` is set.
  - Keep an object factory's signature and body together in `@kubb/plugin-faker` output.
  - Correct the `baseURL` docs in msw, cypress, fetch, and axios, which claimed a fallback to the adapter's server URL that no plugin implements.

- [#1054](https://github.com/kubb-labs/plugins/pull/1054) [`e4f599f`](https://github.com/kubb-labs/plugins/commit/e4f599fb5f516054a8faa12873296f9245733da2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the `hooks` and `enum.type` doc comments so they match the defaults the plugins apply: `hooks` is off unless set to `true`, and `enum.type` stays `'asConst'`.
- Updated dependencies [[`3276489`](https://github.com/kubb-labs/plugins/commit/3276489fa7fe2023707221671ed822bd4403a1c9), [`e4f599f`](https://github.com/kubb-labs/plugins/commit/e4f599fb5f516054a8faa12873296f9245733da2), [`e0244ed`](https://github.com/kubb-labs/plugins/commit/e0244ed55ef48bb15e1fc6d356d9629355a7ac01)]:
  - @kubb/plugin-ts@5.0.6

## 5.2.0

### Minor Changes

- [#1016](https://github.com/kubb-labs/plugins/pull/1016) [`14794c0`](https://github.com/kubb-labs/plugins/commit/14794c00aef0280c98102c4c246f1555ae2d4c1b) Thanks [@xeoneux](https://github.com/xeoneux)! - Give infinite queries their own query key and tell custom `queryKey`/`mutationKey` builders which hook the key is for.
  
  - The default infinite query key adds `infinite: true` to its first segment. It previously equalled the plain query's key, so using both hooks for one request stored `InfiniteData` and the plain response under the same cache entry. Invalidating with the plain key still matches the infinite query.
  - `queryKey` and `mutationKey` receive `variant` (`'query'`, `'suspenseQuery'`, `'infiniteQuery'`, `'suspenseInfiniteQuery'` or `'mutation'`).

## 5.1.5

### Patch Changes

- [#1028](https://github.com/kubb-labs/plugins/pull/1028) [`c163489`](https://github.com/kubb-labs/plugins/commit/c1634894a264547489d41a57fd9b7078101536e6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update the supported Kubb version to 5.5.2.
- Updated dependencies [[`bbcfb10`](https://github.com/kubb-labs/plugins/commit/bbcfb108b91956edd27fc70932d4d8493a7a21c7), [`c163489`](https://github.com/kubb-labs/plugins/commit/c1634894a264547489d41a57fd9b7078101536e6)]:
  - @kubb/plugin-ts@5.0.4

## 5.1.4

### Patch Changes

- [#1011](https://github.com/kubb-labs/plugins/pull/1011) [`0621506`](https://github.com/kubb-labs/plugins/commit/0621506e03d13ff0b8112f5a089d2180a63f5ea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.4.2 or later in plugin peer dependencies.
- Updated dependencies [[`0621506`](https://github.com/kubb-labs/plugins/commit/0621506e03d13ff0b8112f5a089d2180a63f5ea6)]:
  - @kubb/plugin-ts@5.0.3

## 5.1.3

### Patch Changes

- [#959](https://github.com/kubb-labs/plugins/pull/959) [`9f83ed4`](https://github.com/kubb-labs/plugins/commit/9f83ed4ad7db35585b63aa9f7f88caa596a7de79) Thanks [@xeoneux](https://github.com/xeoneux)! - Honor the client plugin's per-operation `override`, `include`, and `exclude` when generating hooks and MCP handlers. A `pluginAxios` / `pluginFetch` `override` that changed `returnType`, `output`, or `group` for some operations was ignored by the dependents, which read the client plugin's global options instead. Their generated call body then no longer matched the `<op>` it called, for example a hook treating a full `RequestResult` as the response body. Operations the client plugin excludes are now skipped instead of importing an `<op>` that was never emitted.
  
  ```typescript
  pluginAxios({
    returnType: 'data',
    // Hooks for getPetById now call `.unwrap()` to match the full result this operation returns
    override: [{ type: 'operationId', pattern: 'getPetById', options: { returnType: 'full' } }],
  })
  ```

- [#975](https://github.com/kubb-labs/plugins/pull/975) [`24e0afa`](https://github.com/kubb-labs/plugins/commit/24e0afaf45602eadb43fc578c90735a9bfa9c099) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Allow mutation generation when query generation is disabled, keeping the `query` and `mutation` options independent.

- [#974](https://github.com/kubb-labs/plugins/pull/974) [`ce07cfb`](https://github.com/kubb-labs/plugins/commit/ce07cfba223d3a9047368094f999c5d2a32ffb2b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix custom options barrel exports when the configured function name differs from the import path.

## 5.1.2

### Patch Changes

- [#891](https://github.com/kubb-labs/plugins/pull/891) [`8be0c24`](https://github.com/kubb-labs/plugins/commit/8be0c24172b2ec28a20c8df80460eafb1bde8ad8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare the generated code's runtime libraries as optional peer dependencies so package managers can report incompatible versions without installing unused libraries.

## 5.1.1

### Patch Changes

- [#869](https://github.com/kubb-labs/plugins/pull/869) [`7e936bc`](https://github.com/kubb-labs/plugins/commit/7e936bce055fa8f35de5d53e4354e7fd574b651d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `kubb.dev/sponsors` entry to each package's `funding` field, alongside the existing GitHub
  Sponsors and Open Collective links.
- Updated dependencies [[`1ba9310`](https://github.com/kubb-labs/plugins/commit/1ba9310cd1584b390b94aa53658adf955f79f8e4), [`7e936bc`](https://github.com/kubb-labs/plugins/commit/7e936bce055fa8f35de5d53e4354e7fd574b651d)]:
  - @kubb/plugin-ts@5.0.2

## 5.1.0

### Minor Changes

- [#818](https://github.com/kubb-labs/plugins/pull/818) [`353c2f1`](https://github.com/kubb-labs/plugins/commit/353c2f1165d47d5717df90e37fa054b41f8580d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `returnType` option (`'full' | 'data'`, default `'full'`) to the standalone client
  functions and the class-based SDK. `'data'` resolves a call to the bare success body instead of
  the full `{ status, data, error, contentType, request, response }` result, once `throwOnError`
  (on by default) rules out the error branch.
  
  `plugin-react-query`, `plugin-vue-query`, and `plugin-swr` now read this option off the
  registered client plugin, so their generated hooks work with either setting instead of assuming
  the full result.

## 5.0.3

### Patch Changes

- [#835](https://github.com/kubb-labs/plugins/pull/835) [`0e791e1`](https://github.com/kubb-labs/plugins/commit/0e791e1b7c27ee6f75e8ee303dbb86b968bad38d) Thanks [@julian99m](https://github.com/julian99m)! - Explicit `types` fields for each package.json `exports` entry, so that it works with tsconfig.json `moduleResulotion: 'bundler'`
- Updated dependencies [[`0e791e1`](https://github.com/kubb-labs/plugins/commit/0e791e1b7c27ee6f75e8ee303dbb86b968bad38d)]:
  - @kubb/plugin-ts@5.0.1

## 5.0.2

### Patch Changes

- [#820](https://github.com/kubb-labs/plugins/pull/820) [`15b789f`](https://github.com/kubb-labs/plugins/commit/15b789fb8a3b8933df5d2415888f0c4d44640a1b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated calls now return a promise with an extra `unwrap()` method. Calling it gives you the bare
  success body, or rejects with `error` when the call was made with `throwOnError: false`.
  
  ```ts
  const { data, error } = await getPetById({ path: { petId: 1 } })
  const pet = await getPetById({ path: { petId: 1 } }).unwrap()
  ```
  
  Awaiting the call directly still gives the full result, so nothing existing changes.
  
  `plugin-react-query`, `plugin-vue-query`, and `plugin-swr` now build their generated query and
  mutation bodies on top of `unwrap()` too, instead of destructuring the result by hand.

## 5.0.1

### Patch Changes

- [#806](https://github.com/kubb-labs/plugins/pull/806) [`8cabf87`](https://github.com/kubb-labs/plugins/commit/8cabf8785ddaf172980cb0d60208a9bf94076f3a) Thanks [@xeoneux](https://github.com/xeoneux)! - Stop passing an argument to a query key factory that takes none.
  
  The generated key factory only accepts a parameter when an operation carries path, query, or body
  parameters — headers do not identify a cache entry. The hook decided separately, passing
  `resolvedParams` whenever the operation had any request group at all, so an operation with only
  header parameters generated `useX` calling a zero-argument factory with one argument (`TS2554`).
  Both now derive from the same set of request groups.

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

- Add `hooks` option and change the default to `false` for both `pluginReactQuery` and `pluginVueQuery`.
  
  `hooks: false` (the new default) emits only `queryOptions`, `mutationOptions`, `queryKey`, and `mutationKey` helpers. The `useQuery`, `useInfiniteQuery`, `useSuspenseQuery`, `useSuspenseInfiniteQuery`, and `useMutation` functions are not generated. The factory functions (`queryOptions`, `infiniteQueryOptions`, `mutationOptions`) work across all TanStack Query adapters.
  
  Set `hooks: true` to restore the previous behavior and generate `use*` hook/composable functions alongside the helpers.
  
  ```ts
  // generate queryOptions/mutationOptions/key factories only (new default)
  pluginReactQuery({ output: { path: 'queries' } })
  
  // generate use* hooks as well (opt-in)
  pluginReactQuery({ output: { path: 'hooks' }, hooks: true })
  ```
  
  `pluginReactQuery`'s `suspense` option also now defaults to `false` instead of `{}`, matching `infinite`'s existing off-by-default convention, so leaving `suspense` unset generates no suspense boilerplate.
  
  **Breaking change:** existing configs that rely on generated `use*` hooks must add `hooks: true`. A config that sets `suspense` or `infinite` while leaving `hooks` at its default no longer emits `<op>SuspenseQueryOptions`, `<op>SuspenseInfiniteQueryOptions`, or `<op>InfiniteQueryOptions` (and their query key exports). Set `hooks: true` to keep generating them, and pass `suspense: {}` explicitly to opt back into suspense query generation.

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

- Migrate the client plugins to the shared `RequestResult` contract and remove `dataReturnType` ([#392](https://github.com/kubb-labs/plugins/issues/392)).
  
  `@kubb/plugin-client` now generates operations that return `RequestResult` (`{ data, error, request, response }`) with `throwOnError` defaulting to `true`, the same contract `@kubb/plugin-fetch` and `@kubb/plugin-axios` already ship. The query plugins (react-query, vue-query, swr) take a single `client: 'fetch' | 'axios'` option that routes through the matching registered contract client plugin, auto-detected when only one is registered. `@kubb/plugin-mcp` and `@kubb/plugin-cypress` drop `dataReturnType` as well.
  
  **Breaking. Migration:**
  
  - `dataReturnType: 'data'` → destructure the result: `const { data } = await getPet(1)`. fetch users now get the throw-on-error contract axios users already had.
  - `dataReturnType: 'full'` → pass `throwOnError: false` and read `error` / `response.status` off the result.
  - Query plugins: the deprecated `client` object is removed. Use `client: 'fetch' | 'axios'` with the matching client plugin registered.
  - `@kubb/plugin-cypress`: every helper now yields the response body (`Cypress.Chainable<T>`). The `'full'` `Cypress.Response` variant is gone.
  - `@kubb/plugin-mcp`: handlers call the contract client and read `res.data`. Form data follows the contract runtime's serializer (the `buildFormData` helper is gone).
  - `@kubb/plugin-client`: the `urlType` option and its `get<Operation>Url` URL helpers are removed, along with the `resolveUrlName` resolver method.

- Keep the OpenAPI document's exact parameter names for path, query, and header parameters, instead of forcing them to camelCase (kubb-labs/plugins#631).
  
  ```ts
  export type UpdatePetQuery = {
    include_deleted?: boolean
  }
  
  updatePet({ path: { pet_id: '1' }, query: { include_deleted: true } })
  ```
  
  There's no remapping step anymore, so a query or header name can't collide with a differently cased sibling, like `start_date` next to `startDate`.
  
  A path parameter still falls back to camelCase when its spec name isn't a valid identifier on its own (a hyphenated segment, say), since a few generators bind it directly as a variable. Query and header names are never touched.

- Remove the `@kubb/plugin-client` package. Its axios and fetch runtimes now ship as the dedicated `@kubb/plugin-axios` and `@kubb/plugin-fetch` packages, which speak the same `RequestResult` contract.
  
  Migrate by swapping the plugin you register:
  
  ```ts
  // before
  import { pluginClient } from '@kubb/plugin-client'
  pluginClient({ client: 'axios' })
  
  // after
  import { pluginAxios } from '@kubb/plugin-axios'
  pluginAxios({})
  ```
  
  The query plugins (`plugin-react-query`, `plugin-vue-query`, `plugin-swr`) and `plugin-mcp` now read their bundled client runtime from `@kubb/plugin-axios` and `@kubb/plugin-fetch` instead of `@kubb/plugin-client`. Register one of those packages, or let the hooks emit their own inline contract client when none is registered.
  
  `plugin-axios` and `plugin-fetch` each copy their own client runtime template (`axiosClientTemplatePath` / `fetchClientTemplatePath` internally) into `.kubb/client.ts`; other plugins call the generated `<op>` functions through the shared client-resolution helpers instead of importing these paths themselves.
  
  Three `plugin-client` options have no equivalent and are dropped: `operations` (the `operations.ts` re-export file), `clientType: 'staticClass'`, and `importPath` for a custom client module. Use the `sdk` option on `plugin-axios` / `plugin-fetch` for class-based output.

- The `parser` option is renamed to `validator` across the client and query plugins. Set `validator: 'zod'` (or `{ request: 'zod', response: 'zod' }`) where you previously set `parser`. The accepted values are unchanged.
  
  Generated clients pass the schema straight to the `validator` slot instead of wrapping it in a `.parse(data)` call. The slot takes a Standard Schema validator, and only `client.ts` calls `validateStandardSchema`, so the helper stays in one place instead of being imported into every operation file.
  
  A `validateStandardSchema` helper is injected into `.kubb/standardSchema.ts` next to the client. It handles sync and async `validate()` results and throws `ParseError({ issues })` on failure, so callers get a consistent `{ issues }` array instead of a raw `ZodError`. Any schema that exposes `~standard.validate` works, including zod, valibot, and arktype.
  
  Error-body validation now runs on the throwing path too. `validator.error` executes before `ResponseError` is constructed, so `error.data` always holds the validated body regardless of the `throwOnError` setting.

### Patch Changes

- [#731](https://github.com/kubb-labs/plugins/pull/731) [`8bf93a5`](https://github.com/kubb-labs/plugins/commit/8bf93a5dd7728694c47cb142a35d073b69d770d9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache a dependency plugin's resolved name and file per operation node, reported in kubb-labs/kubb#3813.
  
  A dependent used to call `driver.getResolver(dep)` and re-resolve the dependency's name and path for every node. `plugin-react-query`'s query, mutation, and infinite-query generators each recomputed `plugin-ts`'s and the contract client's file for the same operation, and `plugin-swr`, `plugin-vue-query`, `plugin-mcp`, `plugin-msw`, `plugin-faker`, and `plugin-cypress` each recomputed `plugin-ts`'s file independently.
  
  `resolveClientOperation` and the new `resolveDependencyOperationFile` helper now read and write the current node's shared cache (`ctx.cache`, from kubb-labs/kubb#3812), so the first plugin that resolves a dependency for a node computes it once and every other plugin generating from that same node reuses the result. The contract client's own generator (`plugin-fetch`/`plugin-axios`) populates the cache first, so its dependents usually hit it directly. Generated output is unchanged.

- [#678](https://github.com/kubb-labs/plugins/pull/678) [`dfcb48f`](https://github.com/kubb-labs/plugins/commit/dfcb48f9c17a0ad4693100d092403396e3ac79da) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Consolidate the shared TanStack Query internals into one place. The `infiniteQueryOptions` assembly, the react-query suspense variants, and the repeated `plugin.ts` option-resolution blocks now live in a single shared module instead of being copied across react-query, vue-query, and swr. Generated output is unchanged.

- [#323](https://github.com/kubb-labs/plugins/pull/323) [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Consume the shared codegen helpers (`stringify`, `trimQuotes`, `jsStringEscape`, `toRegExpString`,
  `stringifyObject`, `getNestedAccessor`, `buildJSDoc`) from `@kubb/ast/utils` instead of keeping
  local copies. Generated output is unchanged.

- [#241](https://github.com/kubb-labs/plugins/pull/241) [`7bf4c87`](https://github.com/kubb-labs/plugins/commit/7bf4c87304143708f7c7619b4af5013f40fb81cf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the per-plugin `group` naming block (duplicated verbatim across nine plugins) with a shared `createGroupConfig` helper. A user-provided `group.name` is still honored across every plugin. The default folder name is covered by the separate group-folder changeset.

- [#241](https://github.com/kubb-labs/plugins/pull/241) [`0ca63ab`](https://github.com/kubb-labs/plugins/commit/0ca63ab8f6c34a51936d355969a3d1b6f6c98708) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the `resolver.resolveFile` entry object — duplicated 44 times across the client and query operation generators — with a shared `operationFileEntry(node, name)` helper. The helper returns the same `{ name, extname: '.ts', tag, path }` params, so generated output is unchanged. Internal refactor only.

- [#319](https://github.com/kubb-labs/plugins/pull/319) [`27fbf2f`](https://github.com/kubb-labs/plugins/commit/27fbf2f16bf4da0aba6e0966f521bb350c675681) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Share the query-options parameter builder across the TanStack plugins. The duplicated `getQueryOptionsParams` body now lives in one shared `buildQueryOptionsParams` helper, and each plugin delegates to it (vue-query keeps its `MaybeRefOrGetter` wrapping). No change to generated output.

- Require the spec-required params in generated query signatures and drop the auto `enabled` guard.
  
  Query and infinite-query options used to emit an `enabled` guard derived from the required params (`enabled: !!path`) while keeping those params optional. The guard turned truthy as soon as a caller passed the params, so it never narrowed the types and never reached a state the caller could not already see in the signature.
  
  The grouped `path`, `query`, and `headers` options are now required in the generated `queryKey`, `queryOptions`, and hook signatures whenever the operation marks them required, and no `enabled` guard is generated. The query key types only the groups it reads, so a required `headers` on the operation no longer forces it onto the key. Pass TanStack Query's own `enabled` (or `skipToken`) through the hook options for conditional and dependent queries.
  
  ```ts
  // petId is required, so the call needs it up front
  const { data } = useGetPetById({ path: { petId } })
  
  // keep a query disabled until an input exists
  useGetPetById({ path: { petId } }, { query: { enabled: !!petId } })
  ```
- Updated dependencies [[`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75), [`451f3b7`](https://github.com/kubb-labs/plugins/commit/451f3b7a24eb95fb4881bee8de59839e81686386), [`7bf4c87`](https://github.com/kubb-labs/plugins/commit/7bf4c87304143708f7c7619b4af5013f40fb81cf)]:
  - @kubb/plugin-ts@5.0.0

## 5.0.0-beta.109

### Patch Changes

- [`6789de7`](https://github.com/kubb-labs/plugins/commit/6789de79a2e94563c5e11b98eb98eaa698a893e7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Target `kubb` `5.0.0-beta.109`.

- Updated dependencies [[`6789de7`](https://github.com/kubb-labs/plugins/commit/6789de79a2e94563c5e11b98eb98eaa698a893e7)]:
  - @kubb/plugin-ts@5.0.0-beta.109

## 5.0.0-beta.106

### Patch Changes

- [#736](https://github.com/kubb-labs/plugins/pull/736) [`daafccb`](https://github.com/kubb-labs/plugins/commit/daafccbfb2a9a544717578f7cede6975eac48175) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins now declare their `kubb` peer dependency as a range (`^5.0.0-beta.104`) instead of a single pinned version, and depend on each other through a range as well. A pinned peer made `npm install` fail with `ERESOLVE` whenever the installed `kubb` was a newer release than the one the plugin was published against, which is what `kubb init` hits when it resolves the `kubb` and plugin dist-tags separately.

- Updated dependencies [[`daafccb`](https://github.com/kubb-labs/plugins/commit/daafccbfb2a9a544717578f7cede6975eac48175)]:
  - @kubb/plugin-ts@5.0.0-beta.106

## 5.0.0-beta.105

### Patch Changes

- [#731](https://github.com/kubb-labs/plugins/pull/731) [`8bf93a5`](https://github.com/kubb-labs/plugins/commit/8bf93a5dd7728694c47cb142a35d073b69d770d9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache a dependency plugin's resolved name and file per operation node, reported in kubb-labs/kubb#3813.

  A dependent used to call `driver.getResolver(dep)` and re-resolve the dependency's name and path for every node. `plugin-react-query`'s query, mutation, and infinite-query generators each recomputed `plugin-ts`'s and the contract client's file for the same operation, and `plugin-swr`, `plugin-vue-query`, `plugin-mcp`, `plugin-msw`, `plugin-faker`, and `plugin-cypress` each recomputed `plugin-ts`'s file independently.

  `resolveClientOperation` (`@internals/client`) and the new `resolveDependencyOperationFile` (`@internals/shared`) now read and write the current node's shared cache (`ctx.cache`, from kubb-labs/kubb#3812), so the first plugin that resolves a dependency for a node computes it once and every other plugin generating from that same node reuses the result. The contract client's own generator (`plugin-fetch`/`plugin-axios`) populates the cache first, so its dependents usually hit it directly. Generated output is unchanged.

## 5.0.0-beta.104

### Patch Changes

- [#730](https://github.com/kubb-labs/plugins/pull/730) [`350bcca`](https://github.com/kubb-labs/plugins/commit/350bccac0e053c4d5ec9c93b299ffbf2b9b37db5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give each of the five hook generators (`query`, `suspenseQuery`, `infiniteQuery`, `suspenseInfiniteQuery`, `mutation`) a `match` predicate instead of classifying and bailing out inside `operation()`. This replaces the `createOperationDispatcher` workaround from [#728](https://github.com/kubb-labs/plugins/issues/728), now that `@kubb/core`'s `Generator` supports `match` natively (kubb-labs/kubb#3828, released in `kubb@5.0.0-beta.104`). Generated output is unchanged.

## 5.0.0-beta.103

### Patch Changes

- [`75009a9`](https://github.com/kubb-labs/plugins/commit/75009a9a8b80acb4d65e54c7d11ca34a0732a742) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Sync kubb core

- Updated dependencies [[`75009a9`](https://github.com/kubb-labs/plugins/commit/75009a9a8b80acb4d65e54c7d11ca34a0732a742)]:
  - @kubb/plugin-ts@5.0.0-beta.103

## 5.0.0-beta.101

### Patch Changes

- Updated dependencies [[`326f59c`](https://github.com/kubb-labs/plugins/commit/326f59c382c24c2a11ee9144bb6d7bc41ffbc97e), [`369e4cd`](https://github.com/kubb-labs/plugins/commit/369e4cd22e37644bb671429a6bdf18c12b39d76e)]:
  - @kubb/plugin-ts@5.0.0-beta.100

## 5.0.0-beta.100

### Major Changes

- [#697](https://github.com/kubb-labs/plugins/pull/697) [`21e9408`](https://github.com/kubb-labs/plugins/commit/21e9408b20b69bfb9db099bc6d40b710d724e05c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Skip suspense and infinite query files entirely when `hooks` is `false`, and default `pluginReactQuery`'s `suspense` option to `false`.

  With `hooks: false` (the default), the suspense and infinite generators still resolved and wrote a file. They only skipped the `use*` hook body, so every query operation got a `Suspense`/`Infinite`-suffixed `queryOptions`/`queryKey` pair with no way to call the hook it was named for. The generators now check `hooks` before resolving a file at all, the same guard `hookOptionsGenerator` already used, so those files stop generating unless you opt into hooks.

  `pluginReactQuery`'s `suspense` option now defaults to `false` instead of `{}`, matching `infinite`'s existing off-by-default convention. Combined with the fix above, this also clears the suspense boilerplate for anyone who left `suspense` unset.

  **Breaking change:**

  - `pluginReactQuery({ suspense: {} })` is required to opt back into suspense query generation; unset `suspense` no longer generates anything.
  - Any config with `suspense`, `infinite`, or both set while leaving `hooks` at its default (`false`) stops emitting `<op>SuspenseQueryOptions`, `<op>SuspenseInfiniteQueryOptions`, and `<op>InfiniteQueryOptions` (and their matching query key exports). Set `hooks: true` to keep generating them.

## 5.0.0-beta.99

### Minor Changes

- [#687](https://github.com/kubb-labs/plugins/pull/687) [`d290530`](https://github.com/kubb-labs/plugins/commit/d290530a2b49823b20af29400ac69a02925c2292) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep the OpenAPI document's exact parameter names for path, query, and header parameters, instead of forcing them to camelCase (kubb-labs/plugins#631).

  ```ts
  export type UpdatePetQuery = {
    include_deleted?: boolean;
  };

  updatePet({ path: { pet_id: "1" }, query: { include_deleted: true } });
  ```

  There's no remapping step anymore, so a query or header name can't collide with a differently cased sibling, like `start_date` next to `startDate`.

  A path parameter still falls back to camelCase when its spec name isn't a valid identifier on its own (a hyphenated segment, say), since a few generators bind it directly as a variable. Query and header names are never touched.

### Patch Changes

- Updated dependencies [[`d290530`](https://github.com/kubb-labs/plugins/commit/d290530a2b49823b20af29400ac69a02925c2292)]:
  - @kubb/plugin-ts@5.0.0-beta.99

## 5.0.0-beta.98

### Patch Changes

- Updated dependencies [[`2488522`](https://github.com/kubb-labs/plugins/commit/24885221badaa73f8c7eb8bd6a9828d579c316b6)]:
  - @kubb/plugin-ts@5.0.0-beta.98

## 5.0.0-beta.95

### Patch Changes

- [#678](https://github.com/kubb-labs/plugins/pull/678) [`dfcb48f`](https://github.com/kubb-labs/plugins/commit/dfcb48f9c17a0ad4693100d092403396e3ac79da) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Consolidate the shared TanStack Query internals into `@internals/tanstack-query`. The `infiniteQueryOptions` assembly, the react-query suspense variants, and the repeated `plugin.ts` option-resolution blocks now live in one place instead of being copied across react-query, vue-query, and swr. Generated output is unchanged.

- [#668](https://github.com/kubb-labs/plugins/pull/668) [`d8654b0`](https://github.com/kubb-labs/plugins/commit/d8654b0e1b221b5db7a0137ed0b3da3eb80cb155) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Export the default resolver (`resolverReactQuery`, `resolverVueQuery`, `resolverSwr`, `resolverMsw`) and its type from the package index, matching plugin-ts, plugin-zod, plugin-faker, plugin-mcp, and plugin-cypress. Import it to reference the exact names a plugin generates or to build a custom resolver on top of the defaults.

- [#670](https://github.com/kubb-labs/plugins/pull/670) [`d069022`](https://github.com/kubb-labs/plugins/commit/d069022633b46fcacc8a7899780bd68e35b5f743) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove unused exports flagged by Fallow. Internal `factory.ts` helpers in `@kubb/plugin-ts` are now module-private, and the plugin `utils.ts` files no longer re-export helpers nothing imports. None of these symbols were part of a package's public `exports` map, so consumers are unaffected.

- [#668](https://github.com/kubb-labs/plugins/pull/668) [`d8654b0`](https://github.com/kubb-labs/plugins/commit/d8654b0e1b221b5db7a0137ed0b3da3eb80cb155) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Share the resolver naming templates through internal helpers instead of repeating them per plugin. The `param`, `response`, and `file.baseName` templates used by plugin-ts, plugin-zod, and plugin-faker now come from one implementation, and the query/mutation naming used by plugin-react-query, plugin-swr, and plugin-vue-query comes from a shared TanStack Query base. Generated output is unchanged.

- Updated dependencies [[`d069022`](https://github.com/kubb-labs/plugins/commit/d069022633b46fcacc8a7899780bd68e35b5f743), [`b37ad9b`](https://github.com/kubb-labs/plugins/commit/b37ad9b3c663f21b72ffdce947c984ce705ebf4d), [`d8654b0`](https://github.com/kubb-labs/plugins/commit/d8654b0e1b221b5db7a0137ed0b3da3eb80cb155)]:
  - @kubb/plugin-ts@5.0.0-beta.95

## 5.0.0-beta.94

### Patch Changes

- Updated dependencies [[`d815500`](https://github.com/kubb-labs/plugins/commit/d81550018b7cf65bcc4715c4adbf8949fcba5516)]:
  - @kubb/plugin-ts@5.0.0-beta.87

## 5.0.0-beta.87

### Patch Changes

- [#649](https://github.com/kubb-labs/plugins/pull/649) [`e59f005`](https://github.com/kubb-labs/plugins/commit/e59f005535a31a287c3a8faa6a967d69ce7b1dc1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Deduplicate generation logic into shared helpers. Generated output is unchanged.

  - react-query: extract `classifyOperation`, `buildResponseTypes`, and `resolvePageParamType` from blocks that were copied across every generator and the query and infinite components
  - zod: extract `buildResponseUnion` from the near-identical success and error union blocks in the operation generator
  - plugin-ts: hoist the duplicated `resolveImportName` closure in the type generator to one module-level helper
  - msw: merge `MockWithFaker` into `Mock` behind an optional `fakerName` prop

- [#649](https://github.com/kubb-labs/plugins/pull/649) [`e59f005`](https://github.com/kubb-labs/plugins/commit/e59f005535a31a287c3a8faa6a967d69ce7b1dc1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove dead code and redundant guards across the plugins. Generated output is unchanged.

  - Drop the always-true `hasCursorParam` guard in the infinite-query generators (react-query, vue-query)
  - Drop the no-op `.filter(Boolean)` over statically-imported generator lists (react-query, swr, vue-query), and use a conditional spread for the axios dependency list
  - Inline single-caller wrappers and collapse redundant conditionals (swr `getQueryOptionsParams`, swr operation-classification guard, vue-query mutation-key params, redoc options bag, cypress import guard, faker single-element `Set` lookups)

- Updated dependencies [[`e59f005`](https://github.com/kubb-labs/plugins/commit/e59f005535a31a287c3a8faa6a967d69ce7b1dc1)]:
  - @kubb/plugin-ts@5.0.0-beta.86

## 5.0.0-beta.86

### Minor Changes

- [#640](https://github.com/kubb-labs/plugins/pull/640) [`9809c98`](https://github.com/kubb-labs/plugins/commit/9809c98beaa51f59d45de299f55eb21f62afb09d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Move each plugin resolver onto the new `@kubb/core` resolver API.

  The `default(name, type)` discriminator every resolver exported is gone. The built-in machinery now lives under `resolver.default`: `default.name` (the identifier casing primitive), `default.file` (the `FileNode` builder), plus `default.options`, `default.path`, `default.banner`, and `default.footer`. Generators call two injected top-level helpers, `resolver.name(name)` and `resolver.file(params, context)`, that delegate to `resolver.default.*` unless a plugin overrides them.

  ```ts
  // before
  resolverZod.default("list pets", "function"); // 'listPetsSchema'
  resolverTs.core.file({ name, extname: ".ts" }, context);
  // after
  resolverZod.name("list pets"); // 'listPetsSchema'
  resolverTs.file({ name, extname: ".ts" }, context);
  ```

  Each plugin's composite naming methods are grouped into namespaces and drop the `resolve*Name` prefix. Inside a namespace method `this` is the resolver root, so `this.name(...)` reaches the top-level caser.

  | Before                                                                 | After                                       |
  | ---------------------------------------------------------------------- | ------------------------------------------- |
  | `resolver.resolveTypeName`                                             | `resolver.name`                             |
  | `resolver.resolveResponseStatusName`                                   | `resolver.response.status`                  |
  | `resolver.resolveResponsesName`                                        | `resolver.response.responses`               |
  | `resolver.resolveBodyName`                                             | `resolver.response.body`                    |
  | `resolver.resolvePathName` / `resolveQueryName` / `resolveHeadersName` | `resolver.param.path` / `query` / `headers` |
  | `resolver.resolveQueryName` (react/vue/swr)                            | `resolver.query.name`                       |
  | `resolver.resolveClassName`                                            | `resolver.className`                        |

  File-name casing rides on the `file` params. Pass `resolveName` to change how the base name is cased, as in `this.default.file({ ...params, resolveName: (name) => toFilePath(name, pascalCase) }, context)`. A custom resolver overrides the top-level `name`/`file` directly, with no `default:` block, and merges with `mergeResolver`, so a partial override keeps every other built-in helper.

- [#637](https://github.com/kubb-labs/plugins/pull/637) [`55f28f0`](https://github.com/kubb-labs/plugins/commit/55f28f0b3d9b0a070066b8b72ecacb6c8d1ab29a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Simplify the resolver naming API so the request-part resolvers line up with the generated object keys, and drop the redundant `resolvePathName`.

  `resolvePathName(name, type)` duplicated `default(name, type)` on every resolver, so it is removed. Call `default` directly where you previously called `resolvePathName`:

  ```ts
  // before
  resolver.resolveFile(
    { name: resolver.resolvePathName(name, "file"), extname: ".ts" },
    context,
  );

  // after
  resolver.resolveFile(
    { name: resolver.default(name, "file"), extname: ".ts" },
    context,
  );
  ```

  The request-part resolvers now use the same `body` / `path` / `query` / `headers` vocabulary as the generated `RequestConfig` object:

  | Before                    | After                |
  | ------------------------- | -------------------- |
  | `resolveDataName`         | `resolveBodyName`    |
  | `resolvePathParamsName`   | `resolvePathName`    |
  | `resolveQueryParamsName`  | `resolveQueryName`   |
  | `resolveHeaderParamsName` | `resolveHeadersName` |

  The request body type also drops its `Data` suffix in favor of `Body`, so generated names change: `CreatePetData` becomes `CreatePetBody`, and the Zod schema `createPetDataSchema` becomes `createPetBodySchema`. Custom resolvers that override these methods, and code that imports the generated names, need updating.

  Note that `resolvePathName` is reused: the old file-name method of that name is gone, and it now names the grouped path-parameters resolver `resolvePathName(node, param)`.

### Patch Changes

- [#643](https://github.com/kubb-labs/plugins/pull/643) [`bee30b7`](https://github.com/kubb-labs/plugins/commit/bee30b7f0f09eef934a26a768fedd840461a1175) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update to `@kubb/core` 5.0.0-beta.89 and adopt its single-options resolver API.

  `resolver.file` and `resolver.default.file`/`default.path` take one options object now, so calls pass `{ ...params, root, output, group }` instead of a second `context` argument. The `plugin-faker`, `plugin-ts`, and `plugin-zod` resolvers build file names through `file: { baseName }` in place of the removed `resolveName` hook, which restores the caser-based file names (a faker mock lands in `createPetFaker.ts`).

- [#647](https://github.com/kubb-labs/plugins/pull/647) [`a478235`](https://github.com/kubb-labs/plugins/commit/a4782357b8affdc77c729688bb62548c8bad4dbb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Restore grouped query/path/header parameter types in `plugin-ts`, fixing kubb-labs/plugins#632.

  **`plugin-ts`**: query, path, and header parameters are grouped back into a single named type per
  operation (`LoginUserQuery`, `LoginUserPath`, `LoginUserHeaders`), matching v4's `LoginUserQueryParams`
  behavior instead of exploding every parameter into its own top-level type
  (`LoginUserQueryUsername`, `LoginUserQueryPassword`, ...). Each grouped type keeps the original
  parameter's JSDoc (`@description`, `@type`, ...), and is referenced by name from the operation's
  grouped request-options type, which is renamed from `RequestConfig` to `Options` (`LoginUserOptions`)
  to stop overlapping with the runtime client's own `RequestConfig` type. The request body type is
  similarly renamed from `Data` to `Body` (`CreatePetBody`) to match its field name in `Options`.

  Downstream client and hook generators (`plugin-fetch`, `plugin-axios`, `plugin-react-query`,
  `plugin-vue-query`, `plugin-swr`, `plugin-cypress`, `plugin-mcp`) pick up the renamed `Options` type
  automatically.

  **`plugin-faker`**: mock factories for query/path/header parameters are now generated per group
  (`createLoginUserQuery()`) instead of per individual parameter, matching the grouped types above.
  This also fixes a latent bug where multiple parameters in the same group collided on the same
  generated mock function name and imported a type that no longer resolved to that single parameter.

- Updated dependencies [[`bee30b7`](https://github.com/kubb-labs/plugins/commit/bee30b7f0f09eef934a26a768fedd840461a1175), [`9809c98`](https://github.com/kubb-labs/plugins/commit/9809c98beaa51f59d45de299f55eb21f62afb09d), [`a478235`](https://github.com/kubb-labs/plugins/commit/a4782357b8affdc77c729688bb62548c8bad4dbb), [`55f28f0`](https://github.com/kubb-labs/plugins/commit/55f28f0b3d9b0a070066b8b72ecacb6c8d1ab29a)]:
  - @kubb/plugin-ts@5.0.0-beta.85

## 5.0.0-beta.85

### Patch Changes

- [#633](https://github.com/kubb-labs/plugins/pull/633) [`c374262`](https://github.com/kubb-labs/plugins/commit/c3742623da739018d9610a0cbb274ab8e9e30322) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Send query and header parameters with the names the OpenAPI document declares (kubb-labs/plugins#631).

  The generated types keep camelCase keys (`include_deleted` becomes `includeDeleted`), but the client used to serialize those camelCased keys straight onto the request, so an API expecting `include_deleted` or `X-API-Key` never received them. Generated clients and SDK methods now remap the keys back to the spec names before the request goes out:

  ```ts
  return request({
    method: "POST",
    url: "/pets/{petId}",
    ...config,
    query: config.query
      ? { include_deleted: config.query.includeDeleted }
      : config.query,
  });
  ```

  The remap is only emitted for operations where a name actually changes. Path parameters were already correct, since the URL template placeholders are renamed in sync with the `path` keys. Per-parameter `styles` for query, header, and cookie are now keyed by the spec name to match the serialized keys.

  `@kubb/plugin-cypress` shares the same remap rendering now, which also fixes its generated `cy.request` calls for renamed params whose camelCased name is not a bare identifier (for example `2fa-token`).

## 5.0.0-beta.84

### Patch Changes

- [#623](https://github.com/kubb-labs/plugins/pull/623) [`b85a648`](https://github.com/kubb-labs/plugins/commit/b85a6483ac7aa08743200bba6abfbee7fa0c9722) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Reach the AST helpers through the `ast` namespace from `kubb/kit` instead of the removed `kubb/ast` subpath. Generated output is unchanged.

- Updated dependencies [[`b85a648`](https://github.com/kubb-labs/plugins/commit/b85a6483ac7aa08743200bba6abfbee7fa0c9722)]:
  - @kubb/plugin-ts@5.0.0-beta.84

## 5.0.0-beta.82

### Major Changes

- [#618](https://github.com/kubb-labs/plugins/pull/618) [`5db1f7a`](https://github.com/kubb-labs/plugins/commit/5db1f7a8eb8501489c40949423f7debf5f8ed26a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on `kubb` instead of `@kubb/core` and `@kubb/renderer-jsx` directly. Every plugin's `peerDependencies` now list a single `kubb` entry. This matches the `kubb-labs/kubb` `5.0.0-beta.81` release, which adds `kubb/kit`, `kubb/ast`, and `kubb/jsx` subpaths that re-export the plugin authoring API.

  If you install a plugin directly (rather than only through `kubb`), update its peer to `kubb` and drop any standalone `@kubb/core` or `@kubb/renderer-jsx` install:

  ```diff
  - pnpm add @kubb/core @kubb/renderer-jsx
  + pnpm add kubb
  ```

  Custom generators and plugins that build on these packages' internals should follow the same
  `@kubb/core` → `kubb/kit`, `@kubb/ast` → `kubb/ast`, `@kubb/renderer-jsx` → `kubb/jsx` mapping.
  `@kubb/parser-ts` (used by `plugin-ts` and `plugin-faker`) and `@kubb/adapter-oas` (used by
  `plugin-redoc`, and for the `AdapterOas` type in `plugin-ts`/`plugin-zod`/`plugin-faker`) are
  unaffected and stay direct dependencies.

### Minor Changes

- [#613](https://github.com/kubb-labs/plugins/pull/613) [`756830d`](https://github.com/kubb-labs/plugins/commit/756830d28ec98fde78e63e397d0214fed7b46a34) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `@kubb/core` as a `peerDependency`, alongside its existing `dependencies` entry, matching the pattern used by Vite and Vue plugin ecosystems. Plugins run against a single shared `@kubb/core` instance owned by the host CLI, so a mismatched version risks `instanceof` errors and other subtle bugs across plugin boundaries. The peer range signals that constraint to package managers, while keeping `@kubb/core` in `dependencies` too keeps install working out of the box across npm, Yarn, and pnpm without requiring consumers to install `@kubb/core` themselves.

### Patch Changes

- [#615](https://github.com/kubb-labs/plugins/pull/615) [`5bdd839`](https://github.com/kubb-labs/plugins/commit/5bdd839d6508ff3c4dad63abc0dc57036011f9d4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct stale JSDoc descriptions so they match the generated output. The vue-query plugin and both query resolvers now describe hooks as `useFoo`/`useFooInfinite` instead of the old `useFooQuery`/`useFooMutation` names, and the MSW handlers generator states that `handlers.ts` re-exports handlers in operation order, not grouped by HTTP method.

- [#616](https://github.com/kubb-labs/plugins/pull/616) [`bc3c364`](https://github.com/kubb-labs/plugins/commit/bc3c3643702cbd7a6eb7797c837c81ac332e2e87) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Change the default `query.methods`/`mutation.methods` values from lowercase (`['get']`, `['post', 'put', 'patch', 'delete']`) to uppercase (`['GET']`, `['POST', 'PUT', 'PATCH', 'DELETE']`), matching the HTTP method token casing defined in RFC 7231 (and RFC 2616 before it). Matching against the operation's method was already case-insensitive, so this doesn't change generated output, only the documented and default casing.

- Updated dependencies [[`756830d`](https://github.com/kubb-labs/plugins/commit/756830d28ec98fde78e63e397d0214fed7b46a34), [`5db1f7a`](https://github.com/kubb-labs/plugins/commit/5db1f7a8eb8501489c40949423f7debf5f8ed26a)]:
  - @kubb/plugin-ts@5.0.0-beta.82

## 5.0.0-beta.81

### Minor Changes

- [#608](https://github.com/kubb-labs/plugins/pull/608) [`f609914`](https://github.com/kubb-labs/plugins/commit/f609914d1799d90d31f752786e54901b716ce4fe) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the inert `validator` option. It never generated validation code: the hooks call the client operation, and the client plugin bakes validation into that operation. Set `validator` on `pluginAxios` or `pluginFetch` instead.

  Migration: delete `validator` from `pluginReactQuery`, `pluginVueQuery`, and `pluginSwr`, and set it on the client plugin.

### Patch Changes

- [#607](https://github.com/kubb-labs/plugins/pull/607) [`6478657`](https://github.com/kubb-labs/plugins/commit/64786578b8b3b631bac36c79ff3b6105fe32e24e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the documented `mutation.methods` default so the JSDoc matches the runtime. The query plugins already treat `patch` as a mutation method, so the default reads `['post', 'put', 'patch', 'delete']`.

- [#608](https://github.com/kubb-labs/plugins/pull/608) [`d29cfe2`](https://github.com/kubb-labs/plugins/commit/d29cfe2bf7eebaabc5a295853ed8575e634b8dd6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct stale JSDoc: hook names carry no `Query`/`Mutation` suffix (`useFoo`, `useFooSuspense`, `useFooInfinite`), `customOptions.importPath` is a named import, and the `validator` docs describe the real `false | 'zod' | { request?, response? }` behavior instead of the removed `'client'` value.

- Updated dependencies []:
  - @kubb/plugin-ts@5.0.0-beta.81

## 5.0.0-beta.80

### Major Changes

- [#601](https://github.com/kubb-labs/plugins/pull/601) [`7768c1f`](https://github.com/kubb-labs/plugins/commit/7768c1f7ecb2e676eb00c51c73e27afc527d892d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `hooks` option and change the default to `false` for both `pluginReactQuery` and `pluginVueQuery`.

  `hooks: false` (the new default) emits only `queryOptions`, `mutationOptions`, `queryKey`, and `mutationKey` helpers. The `useQuery`, `useInfiniteQuery`, `useSuspenseQuery`, `useSuspenseInfiniteQuery`, and `useMutation` functions are not generated. The factory functions (`queryOptions`, `infiniteQueryOptions`, `mutationOptions`) work across all TanStack Query adapters.

  Set `hooks: true` to restore the previous behavior and generate `use*` hook/composable functions alongside the helpers.

  ```ts
  // generate queryOptions/mutationOptions/key factories only (new default)
  pluginReactQuery({ output: { path: "queries" } });

  // generate use* hooks as well (opt-in)
  pluginReactQuery({ output: { path: "hooks" }, hooks: true });
  ```

  **Breaking change:** existing configs that rely on generated `use*` hooks must add `hooks: true`.

### Minor Changes

- [#597](https://github.com/kubb-labs/plugins/pull/597) [`5ad2bd3`](https://github.com/kubb-labs/plugins/commit/5ad2bd3f75d3f0be7255ce7aafd6a16978be43b2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated query hooks (`useQuery`, `useSuspenseQuery`, `useInfiniteQuery`, `useSuspenseInfiniteQuery`) now accept a value **or** a zero-arg getter for each request group by default, so the path/query/body type widens to `T | (() => T)`. This mirrors `@kubb/plugin-vue-query`'s `MaybeRefOrGetter` and lets signal-based libraries (Preact Signals, MobX, Jotai, Legend State, …) pass `useGetPetById(() => petId.value)` without flattening reactivity at hook-call time.

  The getter is resolved once inside the hook before the value reaches `queryKey`/`queryOptions`, so query keys stay plain and hash correctly. Output is unchanged for operations without a request group. No new option — this is the default. Resolves [#140](https://github.com/kubb-labs/plugins/issues/140).

### Patch Changes

- Updated dependencies []:
  - @kubb/plugin-ts@5.0.0-beta.80
  - @kubb/plugin-zod@5.0.0-beta.80

## 5.0.0-beta.79

### Minor Changes

- [#558](https://github.com/kubb-labs/plugins/pull/558) [`4e0906b`](https://github.com/kubb-labs/plugins/commit/4e0906b93bcb3d37441857380e119204264afb3a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Negotiate and discriminate multiple response content types.

  A generated call now takes a `contentType: { request, response }` object. The `request` key picks the body format and the `response` key sets the `Accept` header. Both default to what the spec declares and stay overridable, and a bare `contentType: 'application/json'` string still selects the request type, so existing calls keep working.

  When a status documents more than one content type, the result reports the type the server returned on `result.contentType`, next to `status` and `data`, so a caller can narrow `data` by it.

  ```ts
  const result = await getPetById({
    path: { petId: "1" },
    contentType: { response: "application/xml" },
  });

  if (result.status === 200) {
    const { data, contentType } = result;
    switch (contentType) {
      case "application/json":
        console.log("JSON pet:", data.name);
        break;
      case "application/xml":
        console.log("XML pet:", data.id);
        break;
    }
  }
  ```

  - `plugin-ts` discriminates a status that documents several content types by content type in the `<Name>Responses` record, so `result.contentType` narrows `result.data`. The standalone `<Name>StatusNNN` alias stays the plain body union, and the individual per-content-type variant types (`GetPetByIdStatus200Json`, `GetPetByIdStatus200Xml`) are kept.
  - `plugin-fetch` and `plugin-axios` add `deserializers` and `bodySerializers` maps to `RequestConfig` and `ClientConfig`, keyed by content type and matched with the charset stripped, for formats the runtime does not decode itself such as `application/xml`. The negotiated content type rides on `result.contentType` and on `ResponseError`.
  - `plugin-react-query`, `plugin-vue-query`, and `plugin-swr` thread the `contentType` option through as the `{ request?, response? }` object.
  - `plugin-zod` and `plugin-faker` emit one schema or mock per response content type plus a union alias, with variant names that line up across the plugins through the shared naming helpers.
  - `plugin-msw` prefers the `application/json` content type for the mocked response when a status declares several.

  Single-content-type operations generate the same output as before. The breaking change is that the result now carries `contentType`, and the per-status responses record shape changes for a status with several content types.

- [#541](https://github.com/kubb-labs/plugins/pull/541) [`b66aeb7`](https://github.com/kubb-labs/plugins/commit/b66aeb79c9df5691ad75626e8125f8bf33e83e78) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `parser` option is renamed to `validator` across the client and query plugins. Set `validator: 'zod'` (or `{ request: 'zod', response: 'zod' }`) where you previously set `parser`. The accepted values are unchanged.

  Generated clients pass the schema straight to the `validator` slot instead of wrapping it in a `.parse(data)` call. The slot takes a Standard Schema validator, and only `client.ts` calls `validateStandardSchema`, so the helper stays in one place instead of being imported into every operation file.

  A `validateStandardSchema` helper is injected into `.kubb/standardSchema.ts` next to the client. It handles sync and async `validate()` results and throws `ParseError({ issues })` on failure, so callers get a consistent `{ issues }` array instead of a raw `ZodError`. Any schema that exposes `~standard.validate` works, including zod, valibot, and arktype.

  Error-body validation now runs on the throwing path too. `validator.error` executes before `ResponseError` is constructed, so `error.data` always holds the validated body regardless of the `throwOnError` setting.

### Patch Changes

- Updated dependencies [[`e20770b`](https://github.com/kubb-labs/plugins/commit/e20770b6baf5f5274e3dd8005a06580787274e3e), [`4309b83`](https://github.com/kubb-labs/plugins/commit/4309b83abcbe322bad76fedd466396ba32bdcd4f), [`4e0906b`](https://github.com/kubb-labs/plugins/commit/4e0906b93bcb3d37441857380e119204264afb3a), [`ba80c04`](https://github.com/kubb-labs/plugins/commit/ba80c0427d6a42ce3131323b3f48fa16f2965aad), [`3992fde`](https://github.com/kubb-labs/plugins/commit/3992fde9273c175148dd3286161eb22338256f7d), [`5e03a70`](https://github.com/kubb-labs/plugins/commit/5e03a70f44c845e4230ca64665db4fdc226af746), [`a0fe6bd`](https://github.com/kubb-labs/plugins/commit/a0fe6bdcb1e619957c1e797218ba2adc774c7ec0), [`62cae59`](https://github.com/kubb-labs/plugins/commit/62cae5965912a17533dbf3a2ade1c64f1b305e95), [`8a6dce0`](https://github.com/kubb-labs/plugins/commit/8a6dce03ba62fc6b180cc870487556927024ffff)]:
  - @kubb/plugin-ts@5.0.0-beta.79
  - @kubb/plugin-zod@5.0.0-beta.79

## 5.0.0-beta.77

### Patch Changes

- Updated dependencies [[`fae9f47`](https://github.com/kubb-labs/plugins/commit/fae9f470468870ed7015f2c910fd817c7e7daeef), [`455e6f1`](https://github.com/kubb-labs/plugins/commit/455e6f1c1f9047fb5cb7d4d12038dc2b5eb4422a)]:
  - @kubb/plugin-ts@5.0.0-beta.77
  - @kubb/plugin-zod@5.0.0-beta.77

## 5.0.0-beta.76

### Patch Changes

- Updated dependencies [[`3fe9268`](https://github.com/kubb-labs/plugins/commit/3fe92680b3a624cec83db06dd42ebb57acab505d), [`4c7e449`](https://github.com/kubb-labs/plugins/commit/4c7e449383a8888273b1e7f32222a5d869d9c4d8), [`e64ff08`](https://github.com/kubb-labs/plugins/commit/e64ff085c2ad3676291d7c81cfb9be1761012798)]:
  - @kubb/plugin-zod@5.0.0-beta.76
  - @kubb/plugin-ts@5.0.0-beta.76

## 5.0.0-beta.75

### Patch Changes

- [#498](https://github.com/kubb-labs/plugins/pull/498) [`9912bc6`](https://github.com/kubb-labs/plugins/commit/9912bc6473a668330a114bf175415562decaa5f0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Spread the selected generators into `ctx.addGenerator` so the call matches the narrowed `@kubb/core` signature, which now takes generators as separate arguments instead of a bare array.

- Updated dependencies [[`6cabaa0`](https://github.com/kubb-labs/plugins/commit/6cabaa0f3bb219a789b5b31b97b65524ff855b30)]:
  - @kubb/plugin-zod@5.0.0-beta.75
  - @kubb/plugin-ts@5.0.0-beta.75

## 5.0.0-beta.74

### Patch Changes

- [#493](https://github.com/kubb-labs/plugins/pull/493) [`f475ce6`](https://github.com/kubb-labs/plugins/commit/f475ce639a667d626a36979fcca55c667c9dbe2d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Target `@kubb/core` `5.0.0-beta.74` and register generators in a single `ctx.addGenerator` call now that it accepts multiple generators, dropping the per-generator loop.

- Updated dependencies []:
  - @kubb/plugin-ts@5.0.0-beta.74
  - @kubb/plugin-zod@5.0.0-beta.74

## 5.0.0-beta.73

### Major Changes

- [#457](https://github.com/kubb-labs/plugins/pull/457) [`6d27528`](https://github.com/kubb-labs/plugins/commit/6d2752810ef46328bcb6b9495e4ff068c5ec43e8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - **Breaking:** Remove the `generators` plugin option.

  Plugins no longer accept a `generators` array of custom `Generator` objects. To add or replace generated output, build your own plugin instead. See [Creating plugins](https://kubb.dev/docs/5.x/tutorials/creating-plugins) for the full walkthrough.

### Minor Changes

- [#459](https://github.com/kubb-labs/plugins/pull/459) [`c29bd39`](https://github.com/kubb-labs/plugins/commit/c29bd3949c07ffd23be20a2a6b98eb5de887d913) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Every client now takes one grouped `{ path, query, body, headers }` options object with camelCase parameter names, matching `@kubb/plugin-fetch`. This replaces the old per-argument signatures, the `params`/`data` keys, and the three options that produced them.

  Removed `paramsType`, `pathParamsType`, and `paramsCasing` from `@kubb/plugin-client`, `@kubb/plugin-react-query`, `@kubb/plugin-vue-query`, `@kubb/plugin-swr`, and `@kubb/plugin-cypress`. Removed `paramsCasing` from `@kubb/plugin-ts`, `@kubb/plugin-zod`, `@kubb/plugin-faker`, and `@kubb/plugin-mcp`.

  Generated functions, class methods, SDK methods, and query hooks now take the grouped object typed from the operation's `XxxRequestConfig`, and always camelCase the parameter names. The HTTP request still sends the original spec names, Kubb writes the mapping for you. Each `path`, `query`, and `headers` group is required when the operation has a required parameter in that group, so callers get a compile-time error before sending an incomplete request.

  The axios and fetch runtimes shipped by `@kubb/plugin-client` rename their `RequestConfig` fields `params` to `query` and `data` to `body` (mapped to axios's native fields internally). Update any custom client or low-level `client({ ... })` call accordingly.

  Update call sites to the grouped object, for example `getPet({ path: { petId } })`, `addPet({ body })`, and `useFindPetsByStatus({ query: { status } })`.

- [#475](https://github.com/kubb-labs/plugins/pull/475) [`52345a6`](https://github.com/kubb-labs/plugins/commit/52345a6302c0e9fab5b1e87ee03446e99dc4273d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Migrate the client plugins to the shared `RequestResult` contract and remove `dataReturnType` ([#392](https://github.com/kubb-labs/plugins/issues/392)).

  `@kubb/plugin-client` now generates operations that return `RequestResult` — `{ data, error, request, response }` — with `throwOnError` defaulting to `true`, the same contract `@kubb/plugin-fetch` and `@kubb/plugin-axios` already ship. The query plugins (react-query, vue-query, swr) take a single `client: 'fetch' | 'axios'` option: `'fetch'`/`'axios'` (or any registered contract client, including `@kubb/plugin-client`) route through the contract. `@kubb/plugin-mcp` and `@kubb/plugin-cypress` drop `dataReturnType` as well.

  **Breaking. Migration:**

  - `dataReturnType: 'data'` → destructure the result: `const { data } = await getPet(1)`. fetch users now get the throw-on-error contract axios users already had.
  - `dataReturnType: 'full'` → pass `throwOnError: false` and read `error` / `response.status` off the result.
  - Query plugins: the deprecated `client` object is removed. Use `client: 'fetch' | 'axios'` with the matching client plugin registered.
  - `@kubb/plugin-cypress`: every helper now yields the response body (`Cypress.Chainable<T>`); the `'full'` `Cypress.Response` variant is gone.
  - `@kubb/plugin-mcp`: handlers call the contract client and read `res.data`; form-data follows the contract runtime's serializer (the `buildFormData` helper is gone).
  - `@kubb/plugin-client`: the `urlType` option and its `get<Operation>Url` URL helpers are removed, along with the `resolveUrlName` resolver method.

- [#475](https://github.com/kubb-labs/plugins/pull/475) [`e0f0138`](https://github.com/kubb-labs/plugins/commit/e0f013848d4d42d59db8de6b7a7595409950f726) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Query hooks can now call the client plugins directly. Register `@kubb/plugin-fetch` or `@kubb/plugin-axios` and set `client: 'fetch' | 'axios'` — or register a single client plugin and it is auto-detected — and the generated hooks import its operation functions, return the response body, and surface `ResponseError` from the bundled `.kubb/client.ts`.

- [#478](https://github.com/kubb-labs/plugins/pull/478) [`239d92c`](https://github.com/kubb-labs/plugins/commit/239d92c3b18751ba9a60a990602e1f1269c629cf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the inline client fallback. The query plugins and `@kubb/plugin-mcp` no longer emit their own bundled `.kubb/client.ts`; they always call a registered `@kubb/plugin-axios` or `@kubb/plugin-fetch` (auto-detected when one is registered, or selected with `client: 'axios' | 'fetch'`).

  Register a client plugin alongside the query/mcp plugin. Transport options such as `baseURL` live on that client plugin, so the `baseURL` option was removed from `@kubb/plugin-mcp`.

  ```ts
  plugins: [
    pluginTs(),
    pluginAxios({ baseURL: "https://api.example.com" }),
    pluginReactQuery(),
  ];
  ```

- [#478](https://github.com/kubb-labs/plugins/pull/478) [`39f6760`](https://github.com/kubb-labs/plugins/commit/39f67602ac2a5c1c48afb26ecaaf4f2cd19070ec) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the `@kubb/plugin-client` package. Its axios and fetch runtimes now ship as the dedicated `@kubb/plugin-axios` and `@kubb/plugin-fetch` packages, which speak the same `RequestResult` contract.

  Migrate by swapping the plugin you register:

  ```ts
  // before
  import { pluginClient } from "@kubb/plugin-client";
  pluginClient({ client: "axios" });

  // after
  import { pluginAxios } from "@kubb/plugin-axios";
  pluginAxios({});
  ```

  The query plugins (`plugin-react-query`, `plugin-vue-query`, `plugin-swr`) and `plugin-mcp` now read their bundled client runtime from `@kubb/plugin-axios` and `@kubb/plugin-fetch` instead of `@kubb/plugin-client`. Register one of those packages, or let the hooks emit their own inline contract client when none is registered.

  `plugin-axios` and `plugin-fetch` now export `axiosClientTemplatePath` and `fetchClientTemplatePath` so other plugins can inject the matching runtime.

  Three `plugin-client` options have no equivalent and are dropped: `operations` (the `operations.ts` re-export file), `clientType: 'staticClass'`, and `importPath` for a custom client module. Use the `sdk` option on `plugin-axios` / `plugin-fetch` for class-based output.

### Patch Changes

- [#443](https://github.com/kubb-labs/plugins/pull/443) [`ce1e109`](https://github.com/kubb-labs/plugins/commit/ce1e1093490a0bc3459276d25a8d8f39eaf1d981) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Emit the client templates by copying the real `.ts` files into the generated folder instead of inlining their source as strings at build time. The templates ship as real files and `@kubb/plugin-client` exposes them through `@kubb/plugin-client/templates` (resolved absolute paths for the new `copy` file field) and the `@kubb/plugin-client/templates/*` subpath (the raw files). This replaces the build-time `importAttributeTextPlugin` and the `templates/*.source` wrapper exports.

  Remove the `bundle` option. The client runtime is now always bundled into the generated output. Generated code no longer imports from `@kubb/plugin-client/clients/{client}` by default. The selected client is emitted into `.kubb/client.ts` and imported locally, and a custom `importPath` imports it from an external module instead.

- [#484](https://github.com/kubb-labs/plugins/pull/484) [`c1a51f8`](https://github.com/kubb-labs/plugins/commit/c1a51f85c45dc313d57925b68e66ee92037a52ed) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Bundle the private internal helper packages into the published output instead of declaring them as runtime dependencies. The published packages no longer reference workspace-only packages that are not on npm, and the release step can version the plugins again.

- [#473](https://github.com/kubb-labs/plugins/pull/473) [`fca3007`](https://github.com/kubb-labs/plugins/commit/fca3007ceda865f7576157e57bcc70d9cbe37add) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Move the TypeScript function-parameter model and the `createOperationParams` builder into `@kubb/plugin-ts`, next to `functionPrinter`. `@kubb/plugin-ts` now exports `createFunctionParameter`, `createFunctionParameters`, `createTypeLiteral`, `createIndexedAccessType`, `createObjectBindingPattern`, and `createOperationParams` along with their types. Plugins import these from `@kubb/plugin-ts` instead of `@kubb/ast`, and the `caseParams` helper and `OperationParamsResolver` contract now come from the shared internals. Generated output is unchanged.

- [#439](https://github.com/kubb-labs/plugins/pull/439) [`7364067`](https://github.com/kubb-labs/plugins/commit/7364067a2800d70822f530c6ab29b3d007cbd4e2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Reframe each plugin description and its keywords around Kubb instead of naming OpenAPI. The READMEs use the same wording.

- [#443](https://github.com/kubb-labs/plugins/pull/443) [`25200d8`](https://github.com/kubb-labs/plugins/commit/25200d80496a2554aa96b8d72f13ea033a0efcd5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Target `@kubb/core` `5.0.0-beta.68`. Drop the removed `output.override` handling in the custom hook options file generator, which now writes the file only when it does not already exist.

- Updated dependencies [[`c29bd39`](https://github.com/kubb-labs/plugins/commit/c29bd3949c07ffd23be20a2a6b98eb5de887d913), [`fca3007`](https://github.com/kubb-labs/plugins/commit/fca3007ceda865f7576157e57bcc70d9cbe37add), [`8864aa7`](https://github.com/kubb-labs/plugins/commit/8864aa72ae813c24028989b320b3c6947331f80f), [`7f3a055`](https://github.com/kubb-labs/plugins/commit/7f3a0556b967af0d468c5f9946455b073a1716c8), [`aa7ba7f`](https://github.com/kubb-labs/plugins/commit/aa7ba7f433ecb6ef5004cc2094f9ee7bed45a358), [`7364067`](https://github.com/kubb-labs/plugins/commit/7364067a2800d70822f530c6ab29b3d007cbd4e2), [`6d27528`](https://github.com/kubb-labs/plugins/commit/6d2752810ef46328bcb6b9495e4ff068c5ec43e8), [`4390631`](https://github.com/kubb-labs/plugins/commit/439063187de7b6d6b3fbeafe09a5391ab136bd20)]:
  - @kubb/plugin-ts@5.0.0-beta.73
  - @kubb/plugin-zod@5.0.0-beta.73

## 5.0.0-beta.65

### Patch Changes

- Updated dependencies [[`f324806`](https://github.com/kubb-labs/plugins/commit/f32480645960533b8dffe5af273c5382fa0e4964), [`f324806`](https://github.com/kubb-labs/plugins/commit/f32480645960533b8dffe5af273c5382fa0e4964)]:
  - @kubb/plugin-ts@5.0.0-beta.65
  - @kubb/plugin-zod@5.0.0-beta.65
  - @kubb/plugin-client@5.0.0-beta.65

## 5.0.0-beta.64

### Major Changes

- [#408](https://github.com/kubb-labs/plugins/pull/408) [`d0dc716`](https://github.com/kubb-labs/plugins/commit/d0dc716d746cd7c64d9b75597ebe9312ba51051d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Migrate the plugins to the reshaped `@kubb/ast` param and type model.

  A parameter type is now a plain `string`, so the `ast.createParamsType({ variant: 'reference', name })` wrapper is gone from every component. The query, header, and path grouping helpers (`resolveParamType`, `resolveGroupType`, `buildGroupParam`, `buildTypeLiteral`) are imported from `@kubb/ast` instead of being redefined in `internals/tanstack-query`. The `functionPrinter` keeps two modes, `declaration` and `call`; the `keys` and `values` modes are removed, and a destructured group renders from a single `FunctionParameter` whose name is an `ObjectBindingPattern` and whose type is a `TypeLiteral`. `@kubb/plugin-ts` now exports `renderType` for turning a type expression into source.

  Generated output is unchanged.

- [#417](https://github.com/kubb-labs/plugins/pull/417) [`0aa9573`](https://github.com/kubb-labs/plugins/commit/0aa9573825f6eff87e3301377016085ff334bc39) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the `transformer` option with `macros`.

  Every plugin now takes `macros?: Array<ast.Macro>` instead of `transformer?: ast.Visitor`, and registers them with `ctx.setMacros` in `kubb:plugin:setup`. Macros are named and composable, so a list runs in order and a later macro sees the output of an earlier one. Move a single visitor into a macro by wrapping it: `macros: [{ name: 'my-macro', schema(node) { … } }]`.

### Patch Changes

- [#413](https://github.com/kubb-labs/plugins/pull/413) [`0eabb97`](https://github.com/kubb-labs/plugins/commit/0eabb97b08188772b10a348c2144d51d0e4d6077) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `createOperationParams` from `@kubb/ast/utils` instead of `ast.factory`. The helper moved off the `@kubb/ast` factory namespace because it is a high-level builder, not a `ts.factory` primitive. Generated output is unchanged.

- Updated dependencies [[`0eabb97`](https://github.com/kubb-labs/plugins/commit/0eabb97b08188772b10a348c2144d51d0e4d6077), [`058c7ff`](https://github.com/kubb-labs/plugins/commit/058c7ffe6d8959c718543782f95d4f7bbef1cbe7), [`d0dc716`](https://github.com/kubb-labs/plugins/commit/d0dc716d746cd7c64d9b75597ebe9312ba51051d), [`1d58e1a`](https://github.com/kubb-labs/plugins/commit/1d58e1a6bf6514930bb8bbb214c6435bcb608530), [`0aa9573`](https://github.com/kubb-labs/plugins/commit/0aa9573825f6eff87e3301377016085ff334bc39), [`451f3b7`](https://github.com/kubb-labs/plugins/commit/451f3b7a24eb95fb4881bee8de59839e81686386), [`0aa9573`](https://github.com/kubb-labs/plugins/commit/0aa9573825f6eff87e3301377016085ff334bc39)]:
  - @kubb/plugin-client@5.0.0-beta.64
  - @kubb/plugin-ts@5.0.0-beta.64
  - @kubb/plugin-zod@5.0.0-beta.64

## 5.0.0-beta.56

### Major Changes

- [#374](https://github.com/kubb-labs/plugins/pull/374) [`501899f`](https://github.com/kubb-labs/plugins/commit/501899fc2445f3cbb302d4126142d45818b62986) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Adopt the explicit `output.mode` option from `@kubb/core`.

  Kubb no longer infers a single file from an `output.path` ending in `.ts`. Set `output.mode: 'file'` to write everything into one file, `output.mode: 'group'` to write one file per group (which requires the `group` option), or leave it as the default `output.mode: 'directory'` for one file per operation or schema. A config that used a file-style `output.path` (e.g. `path: 'models.ts'`) now needs `output.mode: 'file'` to keep that layout.

  Each plugin's `Options` type now uses the `OutputOptions` union, so `output.mode: 'group'` statically requires the `group` option. The generators no longer gate imports on `ctx.getMode`, since `@kubb/ast` strips self-imports for the consolidated modes.

### Minor Changes

- [#350](https://github.com/kubb-labs/plugins/pull/350) [`35a600d`](https://github.com/kubb-labs/plugins/commit/35a600d7516f11270afbda25ed89e5bb8a9c9603) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Default tag group folders to the plain camelCased tag.

  With `group: { type: 'tag' }`, every plugin now writes to `pet/` instead of `petController/` (and the Cypress and MCP plugins drop the `Requests` suffix too). The suffixes were a leftover convention nothing in the output referenced. To keep the old layout, pass `group: { type: 'tag', name: ({ group }) => \`${group}Controller\` }`.

### Patch Changes

- [#326](https://github.com/kubb-labs/plugins/pull/326) [`2d6e478`](https://github.com/kubb-labs/plugins/commit/2d6e4787d61a959ce56b06ecdecbfab4b20de324) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Clean up whitespace in the raw generated output (the source emitted before any external formatter runs):

  - **react-query / vue-query**: empty conditional fragments (`enabled`, `customOptions`) no longer leave stray blank lines. This removes the double blank line in mutation/query hooks and the blank line that appeared right after `queryOptions<…, typeof queryKey>({`.
  - **mcp**: the handler `return { content: […], structuredContent: {…} }` block is now indented at the function-body baseline instead of being over-indented.

- [#328](https://github.com/kubb-labs/plugins/pull/328) [`47713fa`](https://github.com/kubb-labs/plugins/commit/47713fa4d933484fd4661782025e098be2300889) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the stale v4 `barrelType: 'named'` key in every plugin's `output` destructuring default with the v5 `barrel: { type: 'named' }` object. Generated output is unchanged: `@kubb/plugin-barrel` never read the dead key and already fell back to `{ type: 'named' }`. The code now matches the documented default in each plugin's option docs.

  Docs metadata fixes in the same pass: `@kubb/plugin-zod` documents that `importPath` defaults to `'zod/mini'` when `mini` is enabled, and `@kubb/plugin-swr` documents the `parser` default as the boolean `false` instead of the string `'false'`.

- [#362](https://github.com/kubb-labs/plugins/pull/362) [`efee68f`](https://github.com/kubb-labs/plugins/commit/efee68f7c6c750e6197f00714473a60746093d06) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix type mismatch when `parser: 'zod'` is used with request schemas that have transforms. The generated `request<>` call now uses `z.output<typeof schema>` for the request body generic instead of the TypeScript input type, so schemas with transforms (e.g. date coercion: `Date` → `string`) no longer raise `Type 'string' is not assignable to type 'Date'`. Generated files that inline a Zod request schema now include `import type { z } from 'zod'`.

- [#365](https://github.com/kubb-labs/plugins/pull/365) [`ed2c8ae`](https://github.com/kubb-labs/plugins/commit/ed2c8ae14591e546ec27f52690180a7334821662) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - **plugin-client**: extend `parser` option to support per-direction Zod validation.

  The `parser` option now accepts an object form `{ request?: 'zod'; response?: 'zod' }` in addition to the existing `false | 'zod'` shorthand.

  - `parser: 'zod'` keeps existing behavior, validating response bodies and request bodies via `@kubb/plugin-zod` schemas.
  - `parser: { request: 'zod' }` validates the request body and query parameters before the call. Use this for coercion (`z.coerce.number()` converts stringified query parameters to numbers).
  - `parser: { response: 'zod' }` validates response bodies only.
  - `parser: { request: 'zod', response: 'zod' }` validates all directions, including query parameters.

  Generated call site with `parser: { request: 'zod', response: 'zod' }`:

  ```ts
  const requestData = createVehicleDataSchema.parse(data)
  const requestParams = listVehiclesQueryParamsSchema.parse(params)
  const res = await request({ data: requestData, params: requestParams, ... })
  return listVehiclesResponseSchema.parse(res.data)
  ```

  Operations without query params skip the `requestParams` line.

  plugin-react-query, plugin-swr, and plugin-vue-query pass the new option shape through unchanged.

- [#398](https://github.com/kubb-labs/plugins/pull/398) [`d7b6152`](https://github.com/kubb-labs/plugins/commit/d7b615277ffc94c157471a39f92cfd0c4f60e42f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Stop shipping `extension.yaml` in the npm packages and remove the yaml generator (`plugins/` sources and `scripts/build-extension-yaml.ts`). Extension metadata now lives in the platform repo (`kubb-labs/platform`, `extensions/` at the repo root) and the options are documented on each plugin's kubb.dev page.

- [#374](https://github.com/kubb-labs/plugins/pull/374) [`83db03f`](https://github.com/kubb-labs/plugins/commit/83db03ffe3c93d961ae54e052e908e462d46608a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Drop the `'group'` value from the documented `output.mode` option. `output.mode` now accepts `'directory' | 'file'`, and the `group` option organizes `'directory'` output into per-tag or per-path subdirectories. This tracks the removal of the per-group consolidation mode in `@kubb/core`.

- Updated dependencies [[`696e974`](https://github.com/kubb-labs/plugins/commit/696e974fecfc1efcb48f88a1f1c19da7e20bfbb5), [`47713fa`](https://github.com/kubb-labs/plugins/commit/47713fa4d933484fd4661782025e098be2300889), [`efee68f`](https://github.com/kubb-labs/plugins/commit/efee68f7c6c750e6197f00714473a60746093d06), [`35a600d`](https://github.com/kubb-labs/plugins/commit/35a600d7516f11270afbda25ed89e5bb8a9c9603), [`fdd85ac`](https://github.com/kubb-labs/plugins/commit/fdd85acb9f6989dbf332eee204e4a8da238d0a74), [`d5ee139`](https://github.com/kubb-labs/plugins/commit/d5ee1391ea1f66b27f8c37fc89b14bb3895af920), [`501899f`](https://github.com/kubb-labs/plugins/commit/501899fc2445f3cbb302d4126142d45818b62986), [`414e204`](https://github.com/kubb-labs/plugins/commit/414e204f71a21a5b093b2a60278a5298f3cd1d00), [`ed2c8ae`](https://github.com/kubb-labs/plugins/commit/ed2c8ae14591e546ec27f52690180a7334821662), [`4458b2f`](https://github.com/kubb-labs/plugins/commit/4458b2fe9f69860351f1ba8ca03ff83f37ff5f36), [`d7b6152`](https://github.com/kubb-labs/plugins/commit/d7b615277ffc94c157471a39f92cfd0c4f60e42f), [`83db03f`](https://github.com/kubb-labs/plugins/commit/83db03ffe3c93d961ae54e052e908e462d46608a), [`1de83e0`](https://github.com/kubb-labs/plugins/commit/1de83e076bf302b82a3ecbb8b63808016f01d268)]:
  - @kubb/plugin-client@5.0.0-beta.56
  - @kubb/plugin-ts@5.0.0-beta.56
  - @kubb/plugin-zod@5.0.0-beta.56

## 5.0.0-beta.44

### Minor Changes

- [#323](https://github.com/kubb-labs/plugins/pull/323) [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Assemble generated schemas and query options so they read cleanly before any formatter runs. Object schemas use the shared `ast.buildObject` helper (two-space indentation, closing brace at column zero, unquoted keys when valid, trailing commas), and `z.union`/`z.discriminatedUnion`/`z.tuple` use `ast.buildList` so object members nest one level deeper instead of sitting inline. The infinite-query option bodies in `@kubb/plugin-react-query` and `@kubb/plugin-vue-query` are re-authored with consistent two-space indentation so their options no longer drop to column zero. Requires the `@kubb/ast` release that adds `buildObject`/`buildList`/`objectKey`.

### Patch Changes

- [#319](https://github.com/kubb-labs/plugins/pull/319) [`27fbf2f`](https://github.com/kubb-labs/plugins/commit/27fbf2f16bf4da0aba6e0966f521bb350c675681) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import the renderer as `jsxRenderer` from `@kubb/renderer-jsx`. The `jsxRendererSync` and `jsxRenderer` exports were the same function behind two names, and the next `@kubb/renderer-jsx` major keeps only `jsxRenderer`. Generated output is unchanged.

- [#323](https://github.com/kubb-labs/plugins/pull/323) [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Consume the shared codegen helpers (`stringify`, `trimQuotes`, `jsStringEscape`, `toRegExpString`,
  `stringifyObject`, `getNestedAccessor`, `buildJSDoc`) from `@kubb/ast/utils` instead of keeping
  local copies in `@internals/utils`. Generated output is unchanged.

- [#319](https://github.com/kubb-labs/plugins/pull/319) [`27fbf2f`](https://github.com/kubb-labs/plugins/commit/27fbf2f16bf4da0aba6e0966f521bb350c675681) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Share the query-options parameter builder across the TanStack plugins. The duplicated `getQueryOptionsParams` body now lives in `@internals/tanstack-query` as `buildQueryOptionsParams`, and each plugin delegates to it (vue-query keeps its `MaybeRefOrGetter` wrapping). No change to generated output.

- Updated dependencies [[`27fbf2f`](https://github.com/kubb-labs/plugins/commit/27fbf2f16bf4da0aba6e0966f521bb350c675681), [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75), [`27fbf2f`](https://github.com/kubb-labs/plugins/commit/27fbf2f16bf4da0aba6e0966f521bb350c675681), [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75), [`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75)]:
  - @kubb/plugin-client@5.0.0-beta.44
  - @kubb/plugin-ts@5.0.0-beta.44
  - @kubb/plugin-zod@5.0.0-beta.44

## 5.0.0-beta.42

### Patch Changes

- [#310](https://github.com/kubb-labs/plugins/pull/310) [`e2e83ad`](https://github.com/kubb-labs/plugins/commit/e2e83ada993bcc02f2a382862cf2fb3a930fc405) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Adopt native Node 22 features and drop the `remeda` dependency. The query and mutation generators now resolve their HTTP methods through a `Set` instead of `remeda`'s `difference`, `plugin-ts` sorts imports and exports with `Array.prototype.toSorted` and a local numeric guard, and `plugin-redoc` resolves its template path through `import.meta.dirname`. The shared TypeScript config moves to an ES2024 target with the ES2025 collection and iterator libraries.

- Updated dependencies [[`e2e83ad`](https://github.com/kubb-labs/plugins/commit/e2e83ada993bcc02f2a382862cf2fb3a930fc405), [`7075bff`](https://github.com/kubb-labs/plugins/commit/7075bffb7c06f6b04c8470c0761ef808615f45eb)]:
  - @kubb/plugin-ts@5.0.0-beta.42
  - @kubb/plugin-zod@5.0.0-beta.42
  - @kubb/plugin-client@5.0.0-beta.42

## 5.0.0-beta.36

### Patch Changes

- Updated dependencies [[`9f9e0fa`](https://github.com/kubb-labs/plugins/commit/9f9e0fae5d361ad1fd1465af2f34b4876b89ad0b)]:
  - @kubb/plugin-ts@5.0.0-beta.36
  - @kubb/plugin-zod@5.0.0-beta.36
  - @kubb/plugin-client@5.0.0-beta.36

## 5.0.0-beta.35

### Patch Changes

- [`0aa1ff1`](https://github.com/kubb-labs/plugins/commit/0aa1ff1b9e74790931889a4569d91e66e47fabb1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - sync packages with Kubb core

- Updated dependencies [[`0aa1ff1`](https://github.com/kubb-labs/plugins/commit/0aa1ff1b9e74790931889a4569d91e66e47fabb1)]:
  - @kubb/plugin-client@5.0.0-beta.35
  - @kubb/plugin-zod@5.0.0-beta.35
  - @kubb/plugin-ts@5.0.0-beta.35

## 5.0.0-beta.33

### Patch Changes

- Updated dependencies []:
  - @kubb/plugin-client@5.0.0-beta.33
  - @kubb/plugin-ts@5.0.0-beta.33
  - @kubb/plugin-zod@5.0.0-beta.33

## 5.0.0-beta.31

### Minor Changes

- [#223](https://github.com/kubb-labs/plugins/pull/223) [`682b463`](https://github.com/kubb-labs/plugins/commit/682b4634ffcff48d8e1c6622e514ab49f2eae381) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rename the client `parser` option value `'client'` to `false`. The client has no runtime parser — it returns the response cast to the generated TypeScript type — so `false` (no validator) is clearer than `'client'`. `parser: 'zod'` is unchanged.

  Migration: replace `parser: 'client'` with `parser: false` (or drop it, since `false` is the default) in `pluginClient`, `pluginReactQuery`, and `pluginVueQuery`.

### Patch Changes

- [#238](https://github.com/kubb-labs/plugins/pull/238) [`12084a7`](https://github.com/kubb-labs/plugins/commit/12084a75e4539c9c416a33657c86b699f885c374) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Adopt `@kubb/ast`'s `HttpOperationNode` union. Each operation generator narrows the incoming node with `ast.isHttpOperationNode` (HTTP-only plugins), and shared helpers/components accept `ast.HttpOperationNode`, so `method`/`path` are non-nullable without manual assertions. OpenAPI output is unchanged.

- [#251](https://github.com/kubb-labs/plugins/pull/251) [`2e69cfa`](https://github.com/kubb-labs/plugins/commit/2e69cfae618a561321518ac8bc2d826054dec844) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Don't emit an `enabled` guard in generated suspense query options.

  `useSuspenseQuery`/`useSuspenseInfiniteQuery` always run, and TanStack Query
  types `UseSuspenseQueryOptions` as `Omit<UseQueryOptions, 'enabled' | ...>`, so
  an `enabled` option is invalid for suspense hooks. The generated
  `<op>SuspenseQueryOptions` and `<op>SuspenseInfiniteQueryOptions` functions no
  longer include `enabled`. Regular `useQuery`/`useInfiniteQuery` options are
  unchanged.

- [#241](https://github.com/kubb-labs/plugins/pull/241) [`7bf4c87`](https://github.com/kubb-labs/plugins/commit/7bf4c87304143708f7c7619b4af5013f40fb81cf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the per-plugin `group` naming block (duplicated verbatim across nine plugins) with a shared `createGroupConfig` helper from `@internals/shared`. Each plugin's grouping behavior is preserved exactly — the `Controller`/`Requests` suffix and whether a user-provided `group.name` is honored are passed as options — so generated output is unchanged. Internal refactor only.

- [#241](https://github.com/kubb-labs/plugins/pull/241) [`0ca63ab`](https://github.com/kubb-labs/plugins/commit/0ca63ab8f6c34a51936d355969a3d1b6f6c98708) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Replace the `resolver.resolveFile` entry object — duplicated 44 times across the client and query operation generators — with a shared `operationFileEntry(node, name)` helper from `@internals/shared`. The helper returns the same `{ name, extname: '.ts', tag, path }` params, so generated output is unchanged. Internal refactor only.

- [#253](https://github.com/kubb-labs/plugins/pull/253) [`99c0ec9`](https://github.com/kubb-labs/plugins/commit/99c0ec9ef9fb2036cdf63eadd7e388cc23d3870b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Make `enabled`-guarded params optional in generated query signatures (type-only).

  Query and infinite-query options emit an `enabled` guard derived from the required
  path/query params (`enabled: !!petId`), but those params stayed required in the
  type, so callers could never pass `undefined` to reach the disabled state the guard
  already implements (kubb-labs/plugins#60).

  Those params are now optional in the generated `queryKey`, `queryOptions`, and hook
  signatures, and the `queryFn` calls the client with a non-null assertion (`petId!`).
  The `enabled` guard is unchanged, and since `?`/`!` are erased at compile time the
  emitted runtime is identical — this is a type-only change. Suspense hooks (which
  cannot be disabled) keep their params required.

  ```ts
  // now type-checks; the query stays disabled until petId is defined
  useGetPetById({ petId: route.params.petId });
  ```

- Updated dependencies [[`682b463`](https://github.com/kubb-labs/plugins/commit/682b4634ffcff48d8e1c6622e514ab49f2eae381), [`8a5e800`](https://github.com/kubb-labs/plugins/commit/8a5e8004e49d2125e9b89598e09d47645b7ad8ea), [`12084a7`](https://github.com/kubb-labs/plugins/commit/12084a75e4539c9c416a33657c86b699f885c374), [`7bf4c87`](https://github.com/kubb-labs/plugins/commit/7bf4c87304143708f7c7619b4af5013f40fb81cf), [`0ca63ab`](https://github.com/kubb-labs/plugins/commit/0ca63ab8f6c34a51936d355969a3d1b6f6c98708), [`4c08e4c`](https://github.com/kubb-labs/plugins/commit/4c08e4c5082410871e0ccb7274343738d1f7b3ff)]:
  - @kubb/plugin-client@5.0.0-beta.31
  - @kubb/plugin-ts@5.0.0-beta.31
  - @kubb/plugin-zod@5.0.0-beta.31

## 5.0.0-beta.30

### Patch Changes

- Updated dependencies [[`21accf1`](https://github.com/kubb-labs/plugins/commit/21accf11be058a252aded049a5d98e30eb6b4c32)]:
  - @kubb/plugin-ts@5.0.0-beta.30
  - @kubb/plugin-client@5.0.0-beta.30
  - @kubb/plugin-zod@5.0.0-beta.30

## 5.0.0-beta.29

### Patch Changes

- [#226](https://github.com/kubb-labs/plugins/pull/226) [`299eede`](https://github.com/kubb-labs/plugins/commit/299eede6647b12684459c503addff704a1ead55a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Align plugin release flow with the beta.29 core dependency update.

- Updated dependencies [[`299eede`](https://github.com/kubb-labs/plugins/commit/299eede6647b12684459c503addff704a1ead55a)]:
  - @kubb/plugin-client@5.0.0-beta.29
  - @kubb/plugin-ts@5.0.0-beta.29
  - @kubb/plugin-zod@5.0.0-beta.29

## 5.0.0-beta.28

### Minor Changes

- [#218](https://github.com/kubb-labs/plugins/pull/218) [`c97c8cf`](https://github.com/kubb-labs/plugins/commit/c97c8cf7b8e5c3d29293056f586d4591f8414a9d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Forward per-file context to `output.banner`/`output.footer` so a directive like `'use server'` can be skipped on re-export files.

  Every generator now passes the file it renders into (`filePath`, `baseName`) to the banner/footer resolver, and the grouped client generator (`@kubb/plugin-client`) flags its group `[dir]/[dir].ts` files as `isAggregation`. Combined with the `BannerMeta` context added in `@kubb/core`, a banner function can branch per file:

  ```ts
  pluginClient({
    output: {
      banner: (meta) =>
        meta.isBarrel || meta.isAggregation ? "" : "'use server'",
    },
  });
  ```

  Requires `@kubb/core` with `BannerMeta` per-file banner context.

### Patch Changes

- [#212](https://github.com/kubb-labs/plugins/pull/212) [`7209687`](https://github.com/kubb-labs/plugins/commit/720968712147d1483682471dd5557082d0ff41fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Standardize the generated HTTP-client runtime on the export name `client`.

  Previously the request function was exported under mismatched names (`fetch` in some places, `client` in others), so with `bundle: true` the generated root barrel emitted `export { client } from './.kubb/client.ts'` while the runtime only exported `fetch`, causing `TS2724`. The runtime now consistently exports `client` across the `fetch` and `axios` adapters, and the bundled client file is always written to `.kubb/client.ts` (react-query, vue-query, and mcp previously wrote `.kubb/fetch.ts`). Generated code imports and calls `client` accordingly.

- Updated dependencies [[`c97c8cf`](https://github.com/kubb-labs/plugins/commit/c97c8cf7b8e5c3d29293056f586d4591f8414a9d), [`7209687`](https://github.com/kubb-labs/plugins/commit/720968712147d1483682471dd5557082d0ff41fd)]:
  - @kubb/plugin-client@5.0.0-beta.28
  - @kubb/plugin-ts@5.0.0-beta.28
  - @kubb/plugin-zod@5.0.0-beta.28

## 5.0.0-beta.27

### Minor Changes

- [#204](https://github.com/kubb-labs/plugins/pull/204) [`0e96b81`](https://github.com/kubb-labs/plugins/commit/0e96b81e861bd2e07340fda3a17c3a72b020317c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - **Breaking:** Client functions and TanStack mutation/query `TData` now reference the union of `2xx` response types only (e.g. `AddPetStatus200`) instead of the full response alias (`AddPetMutation` / `AddPetQueryResponse`), which previously also included `4xx`/`5xx` shapes.

  This aligns the generated code with TanStack Query's contract that `TData` is the resolved success value while errors flow through `TError`. The previous behavior forced `as` casts at call sites because the success body was unioned with error bodies.

  If your HTTP client returns non-`2xx` bodies as resolved data instead of throwing, narrow with a type guard at the call site or wrap the client to throw on error responses. Fixes [#16](https://github.com/kubb-labs/plugins/issues/16).

### Patch Changes

- Updated dependencies [[`84af283`](https://github.com/kubb-labs/plugins/commit/84af2838968a34c764655280622ed68ad63b84d7), [`3871c83`](https://github.com/kubb-labs/plugins/commit/3871c83f4d949335915ede38efd8b3474e252877), [`0e96b81`](https://github.com/kubb-labs/plugins/commit/0e96b81e861bd2e07340fda3a17c3a72b020317c)]:
  - @kubb/plugin-client@5.0.0-beta.27
  - @kubb/plugin-ts@5.0.0-beta.27
  - @kubb/plugin-zod@5.0.0-beta.27

## 5.0.0-beta.25

### Patch Changes

- [#195](https://github.com/kubb-labs/plugins/pull/195) [`0446ce8`](https://github.com/kubb-labs/plugins/commit/0446ce881472c49bc66886c13066c8ae246e9a65) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Enforce `Array<T>` syntax (over `T[]`) via the oxlint `typescript/array-type` rule. Internal-only change; no runtime or API impact.

- [#188](https://github.com/kubb-labs/plugins/pull/188) [`57d79a2`](https://github.com/kubb-labs/plugins/commit/57d79a23ca628abad86c65ecca4aa282fa170aac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Align plugin release flow with the beta.23 core dependency update.

- [#192](https://github.com/kubb-labs/plugins/pull/192) [`4ae19db`](https://github.com/kubb-labs/plugins/commit/4ae19db071d08514ff5f9c153d3c9adea30a253c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Align plugin release flow with the beta.24 core dependency update.

- [`e7670fa`](https://github.com/kubb-labs/plugins/commit/e7670fadf2a822c71299ad9a827fd4226eaae55b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - sync with kubb

- Updated dependencies [[`0446ce8`](https://github.com/kubb-labs/plugins/commit/0446ce881472c49bc66886c13066c8ae246e9a65), [`57d79a2`](https://github.com/kubb-labs/plugins/commit/57d79a23ca628abad86c65ecca4aa282fa170aac), [`4ae19db`](https://github.com/kubb-labs/plugins/commit/4ae19db071d08514ff5f9c153d3c9adea30a253c), [`e7670fa`](https://github.com/kubb-labs/plugins/commit/e7670fadf2a822c71299ad9a827fd4226eaae55b), [`9de6534`](https://github.com/kubb-labs/plugins/commit/9de653476daefd588633ec4b12551c72b8c88965), [`eeefb2b`](https://github.com/kubb-labs/plugins/commit/eeefb2beb38ffe294bea771907baea026d2879b3)]:
  - @kubb/plugin-client@5.0.0-beta.25
  - @kubb/plugin-ts@5.0.0-beta.25
  - @kubb/plugin-zod@5.0.0-beta.25

## 5.0.0-beta.22

### Patch Changes

- [`b528b32`](https://github.com/kubb-labs/plugins/commit/b528b3226d796a6aab5f1f6d45b575921da1341b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - sync between core with same version

- Updated dependencies [[`b528b32`](https://github.com/kubb-labs/plugins/commit/b528b3226d796a6aab5f1f6d45b575921da1341b)]:
  - @kubb/plugin-client@5.0.0-beta.22
  - @kubb/plugin-ts@5.0.0-beta.22
  - @kubb/plugin-zod@5.0.0-beta.22

## 5.0.0-beta.15

### Patch Changes

- [#163](https://github.com/kubb-labs/plugins/pull/163) [`234a4d7`](https://github.com/kubb-labs/plugins/commit/234a4d7c9dccb1f756447e8d70d4a5bec4dcf72f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Align plugin release flow with the beta.12 core dependency update and run E2E CI against all schemas by default except isolated heavy schemas.

- Updated dependencies [[`234a4d7`](https://github.com/kubb-labs/plugins/commit/234a4d7c9dccb1f756447e8d70d4a5bec4dcf72f)]:
  - @kubb/plugin-client@5.0.0-beta.15
  - @kubb/plugin-ts@5.0.0-beta.15
  - @kubb/plugin-zod@5.0.0-beta.15

## 5.0.0-beta.10

### Patch Changes

- Updated dependencies []:
  - @kubb/plugin-client@5.0.0-beta.10
  - @kubb/plugin-ts@5.0.0-beta.10
  - @kubb/plugin-zod@5.0.0-beta.10

## 5.0.0-beta.4

### Minor Changes

- [#125](https://github.com/kubb-labs/plugins/pull/125) [`3be0fc5`](https://github.com/kubb-labs/plugins/commit/3be0fc5fba830d6dae6f37e134f29e7191f480f2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Each plugin package now ships an `extension.yaml` file describing its options and metadata.

  The file is self-contained — no `extends:` references — so third-party plugin authors can follow the same pattern in their own packages without access to this monorepo. Add `extension.yaml` to the `files` array in `package.json` and reference the unified schema for IDE validation:

  ```yaml
  $schema: "https://kubb.dev/schemas/extension.json"
  kind: plugin
  ```

  A `build:plugin-yaml` script resolves shared authoring templates and regenerates all ten files:

  ```bash
  pnpm build:plugin-yaml
  ```

### Patch Changes

- Updated dependencies [[`3be0fc5`](https://github.com/kubb-labs/plugins/commit/3be0fc5fba830d6dae6f37e134f29e7191f480f2)]:
  - @kubb/plugin-client@5.0.0-beta.4
  - @kubb/plugin-ts@5.0.0-beta.4
  - @kubb/plugin-zod@5.0.0-beta.4

## 5.0.0-beta.3

### Patch Changes

- Updated dependencies []:
  - @kubb/plugin-client@5.0.0-beta.3
  - @kubb/plugin-ts@5.0.0-beta.3
  - @kubb/plugin-zod@5.0.0-beta.3

## 5.0.0-alpha.56

### Patch Changes

- Updated dependencies [[`436abe3`](https://github.com/kubb-labs/plugins/commit/436abe33c34c1db8078c8df3f96e8c93414c168b)]:
  - @kubb/plugin-client@5.0.0-alpha.56
  - @kubb/plugin-ts@5.0.0-alpha.56
  - @kubb/plugin-zod@5.0.0-alpha.56

## 5.0.0-alpha.55

### Patch Changes

- Updated dependencies [[`dd9c91a`](https://github.com/kubb-labs/plugins/commit/dd9c91a7c4deba02b6751e9965455674bfacc703)]:
  - @kubb/plugin-zod@5.0.0-alpha.55
  - @kubb/plugin-client@5.0.0-alpha.55
  - @kubb/plugin-ts@5.0.0-alpha.55

## 5.0.0-alpha.54

### Patch Changes

- Updated dependencies [[`825007c`](https://github.com/kubb-labs/plugins/commit/825007cf4e79baa63d846f59859587a233d5f1d4)]:
  - @kubb/plugin-zod@5.0.0-alpha.54
  - @kubb/plugin-client@5.0.0-alpha.54
  - @kubb/plugin-ts@5.0.0-alpha.54

## 5.0.0-alpha.52

### Minor Changes

- [#51](https://github.com/kubb-labs/plugins/pull/51) [`ad69c52`](https://github.com/kubb-labs/plugins/commit/ad69c52cfb1a1f0c15aecd771af9ae883d617133) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove unused `TContext` and `TResolvePathOptions` generics from each plugin's `PluginFactoryOptions` type alias.

  Follows the `@kubb/core` cleanup — all plugins previously passed `never, object` for those positions.

  **Before**

  ```ts
  type PluginZod = PluginFactoryOptions<
    "plugin-zod",
    Options,
    ResolvedOptions,
    never,
    object,
    ResolverZod
  >;
  ```

  **After**

  ```ts
  type PluginZod = PluginFactoryOptions<
    "plugin-zod",
    Options,
    ResolvedOptions,
    ResolverZod
  >;
  ```

### Patch Changes

- [#49](https://github.com/kubb-labs/plugins/pull/49) [`af627c2`](https://github.com/kubb-labs/plugins/commit/af627c21674dcf9afe2c3b9e74dee092cb9a2ae5) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `tip` and `values` metadata to union-typed options in all plugin YAML descriptors.

  Each option with a `'foo' | 'bar'` type now ships a `values` array documenting what each literal value does, along with a TypeScript code example showing the generated output. Options whose behaviour depends on another option (e.g. `paramsType`/`pathParamsType`) also include a `tip` callout explaining the relationship.

  Affected options per plugin:
  - **plugin-client**: `client`, `clientType`, `dataReturnType`, `parser`, `paramsType`, `pathParamsType`
  - **plugin-ts**: `syntaxType`, `optionalType`, `arrayType`, `enumType`, `enumKeyCasing`
  - **plugin-react-query**: `paramsType`, `pathParamsType`, `parser`, `client.clientType`, `client.dataReturnType`
  - **plugin-vue-query**: `paramsType`, `pathParamsType`, `parser`, `client.clientType`, `client.dataReturnType`
  - **plugin-msw**: `parser`
  - **plugin-cypress**: `dataReturnType`, `paramsType`, `pathParamsType`
  - **plugin-faker**: `dateParser`, `regexGenerator`
  - **plugin-zod**: `importPath`, `dateType`, `guidType`

- Updated dependencies [[`af627c2`](https://github.com/kubb-labs/plugins/commit/af627c21674dcf9afe2c3b9e74dee092cb9a2ae5), [`ad69c52`](https://github.com/kubb-labs/plugins/commit/ad69c52cfb1a1f0c15aecd771af9ae883d617133)]:
  - @kubb/plugin-client@5.0.0-alpha.52
  - @kubb/plugin-ts@5.0.0-alpha.52
  - @kubb/plugin-zod@5.0.0-alpha.52

## 5.0.0-alpha.35

### Patch Changes

- [#3025](https://github.com/kubb-labs/kubb/pull/3025) [`964067f`](https://github.com/kubb-labs/kubb/commit/964067ff1a21713af2b2c86795ff2ec59a12d0d6) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - ## Replace `pre`/`post` with `dependencies` on plugins

  The `pre` and `post` ordering fields on plugins have been replaced by a single `dependencies` array.

  `dependencies` declares which plugins the current plugin depends on (i.e. must run before it), which is equivalent to the old `pre` field but with a clearer name.

  ### Migration

  ```ts
  // Before
  pluginClient({
    pre: ["@kubb/plugin-ts", "@kubb/plugin-zod"],
  });

  // After
  pluginClient({
    dependencies: ["@kubb/plugin-ts", "@kubb/plugin-zod"],
  });
  ```

  All built-in plugins have been updated automatically. If you were setting `pre` or `post` directly on a custom plugin, update them to use `dependencies` instead.

- Updated dependencies [[`c8a1efb`](https://github.com/kubb-labs/kubb/commit/c8a1efb4e71d475eb383a93ebf02da9afda33f79), [`25db26e`](https://github.com/kubb-labs/kubb/commit/25db26eb9a91ab8e43f83df8b94a912067e46ce5), [`964067f`](https://github.com/kubb-labs/kubb/commit/964067ff1a21713af2b2c86795ff2ec59a12d0d6), [`e877926`](https://github.com/kubb-labs/kubb/commit/e877926222b4e3d56c7ccf07caaf7cdaba71bcd6)]:
  - @kubb/core@5.0.0-alpha.35
  - @kubb/plugin-oas@5.0.0-alpha.35
  - @kubb/plugin-client@5.0.0-alpha.35
  - @kubb/oas@5.0.0-alpha.35
  - @kubb/plugin-ts@5.0.0-alpha.35
  - @kubb/plugin-zod@5.0.0-alpha.35
  - @kubb/renderer-jsx@5.0.0-alpha.35

## 5.0.0-alpha.34

### Patch Changes

- Updated dependencies []:
  - @kubb/ast@5.0.0-alpha.34
  - @kubb/core@5.0.0-alpha.34
  - @kubb/oas@5.0.0-alpha.34
  - @kubb/plugin-client@5.0.0-alpha.34
  - @kubb/plugin-oas@5.0.0-alpha.34
  - @kubb/plugin-ts@5.0.0-alpha.34
  - @kubb/plugin-zod@5.0.0-alpha.34
  - @kubb/renderer-jsx@5.0.0-alpha.34

## 5.0.0-alpha.33

### Patch Changes

- Updated dependencies [[`3ac7d1f`](https://github.com/kubb-labs/kubb/commit/3ac7d1f9b75099bfe793e35152e5c322e65aa6ad), [`9e6a772`](https://github.com/kubb-labs/kubb/commit/9e6a772c7ca1ee54e931d2dbf0f2448f67707c0e)]:
  - @kubb/core@5.0.0-alpha.33
  - @kubb/renderer-jsx@5.0.0-alpha.33
  - @kubb/oas@5.0.0-alpha.33
  - @kubb/plugin-client@5.0.0-alpha.33
  - @kubb/plugin-oas@5.0.0-alpha.33
  - @kubb/plugin-ts@5.0.0-alpha.33
  - @kubb/plugin-zod@5.0.0-alpha.33
  - @kubb/ast@5.0.0-alpha.33

## 5.0.0-alpha.32

### Patch Changes

- Updated dependencies [[`6c6d2b6`](https://github.com/kubb-labs/kubb/commit/6c6d2b6b9f0dcfc7826cf9000ed835f274a6a7af)]:
  - @kubb/ast@5.0.0-alpha.32
  - @kubb/plugin-ts@5.0.0-alpha.32
  - @kubb/plugin-client@5.0.0-alpha.32
  - @kubb/core@5.0.0-alpha.32
  - @kubb/oas@5.0.0-alpha.32
  - @kubb/plugin-oas@5.0.0-alpha.32
  - @kubb/plugin-zod@5.0.0-alpha.32

## 5.0.0-alpha.31

### Patch Changes

- Updated dependencies [[`6c49d8d`](https://github.com/kubb-labs/kubb/commit/6c49d8d02d7c4bf5341fb6f0114f6aa2ee735e1e)]:
  - @kubb/core@5.0.0-alpha.31
  - @kubb/oas@5.0.0-alpha.31
  - @kubb/plugin-client@5.0.0-alpha.31
  - @kubb/plugin-oas@5.0.0-alpha.31
  - @kubb/plugin-ts@5.0.0-alpha.31
  - @kubb/plugin-zod@5.0.0-alpha.31

## 5.0.0-alpha.30

### Patch Changes

- [#2966](https://github.com/kubb-labs/kubb/pull/2966) [`e2bc27f`](https://github.com/kubb-labs/kubb/commit/e2bc27f59382a0771c08774933f70c5316636bd7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - ## Generator API v5

  ### New: `GeneratorContext<TOptions>`

  Generators now receive a typed `this` context that guarantees `adapter` and `rootNode` are always present (non-optional). Use it instead of the raw `PluginContext` to avoid null-checks in every hook:

  ```ts
  import { defineGenerator } from "@kubb/core";

  export const myGenerator = defineGenerator<PluginMyPlugin>({
    async schema(node, options) {
      const { adapter, rootNode } = this; // always present, no null-check needed
      // ...
    },
  });
  ```

  ### New: `mergeGenerators(generators)`

  Combines an array of generators into a single merged generator. Each hook runs in sequence and applies its result via `applyHookResult`. Use this inside plugin hooks to delegate to all generators in the preset:

  ```ts
  import { mergeGenerators } from "@kubb/core";

  export const myPlugin = createPlugin<MyPlugin>((options) => {
    const generators = [generatorA, generatorB];
    const mergedGenerator = mergeGenerators(generators);

    return {
      name: "my-plugin",
      async schema(node, opts) {
        return mergedGenerator.schema?.call(this, node, opts);
      },
      async operation(node, opts) {
        return mergedGenerator.operation?.call(this, node, opts);
      },
      async operations(nodes, opts) {
        return mergedGenerator.operations?.call(this, nodes, opts);
      },
    };
  });
  ```

  ### New: `PluginRegistry` augmentation

  Every plugin now augments the global `Kubb.PluginRegistry` interface, enabling automatic typing for `getPlugin` and `requirePlugin`:

  ```ts
  const tsPlugin = context.getPlugin("plugin-ts");
  // tsPlugin is typed as PluginTs automatically
  ```

  ### New: `version` field on plugins

  All plugins now expose their package version via the `version` field on the plugin object. This is used in diagnostic messages and version-conflict detection.

  ### Renamed: `renderHookResult` → `applyHookResult`

  The internal helper for dispatching generator return values has been renamed to better reflect its purpose. If you were importing it directly, update your imports.

  ### Renamed: `install` → `buildStart`

  The per-plugin lifecycle hook `install` has been renamed to `buildStart`, aligning with Rollup/Vite naming conventions. Update all plugins that define this hook:

  ```ts
  // Before
  async install() {
    await this.getOas()
  }

  // After
  async buildStart() {
    await this.getOas()
  }
  ```

  ### New: `buildEnd` hook

  A new optional `buildEnd` hook is now available on every plugin. It is called once per plugin **after all files have been written to disk** — ideal for post-processing, copying assets, or generating summary reports:

  ```ts
  async buildEnd() {
    this.info('All files written, running post-processing...')
  }
  ```

- Updated dependencies [[`e2bc27f`](https://github.com/kubb-labs/kubb/commit/e2bc27f59382a0771c08774933f70c5316636bd7)]:
  - @kubb/core@5.0.0-alpha.30
  - @kubb/plugin-ts@5.0.0-alpha.30
  - @kubb/plugin-zod@5.0.0-alpha.30
  - @kubb/plugin-client@5.0.0-alpha.30
  - @kubb/plugin-oas@5.0.0-alpha.30
  - @kubb/oas@5.0.0-alpha.30

## 5.0.0-alpha.29

### Patch Changes

- Updated dependencies [[`62551ae`](https://github.com/kubb-labs/kubb/commit/62551ae7de327e2a502e5365d5bf56ecb8f21b47)]:
  - @kubb/plugin-client@5.0.0-alpha.29
  - @kubb/core@5.0.0-alpha.29
  - @kubb/oas@5.0.0-alpha.29
  - @kubb/plugin-oas@5.0.0-alpha.29
  - @kubb/plugin-ts@5.0.0-alpha.29
  - @kubb/plugin-zod@5.0.0-alpha.29

## 5.0.0-alpha.28

### Patch Changes

- Updated dependencies [[`d46e725`](https://github.com/kubb-labs/kubb/commit/d46e7255c2419e412ace2e090205d552a885c6ca)]:
  - @kubb/plugin-ts@5.0.0-alpha.28
  - @kubb/plugin-client@5.0.0-alpha.28
  - @kubb/core@5.0.0-alpha.28
  - @kubb/oas@5.0.0-alpha.28
  - @kubb/plugin-oas@5.0.0-alpha.28
  - @kubb/plugin-zod@5.0.0-alpha.28

## 5.0.0-alpha.27

### Patch Changes

- Updated dependencies [[`795cac8`](https://github.com/kubb-labs/kubb/commit/795cac8edd6dd456185b7da90db9fd422c2b8330)]:
  - @kubb/core@5.0.0-alpha.27
  - @kubb/plugin-ts@5.0.0-alpha.27
  - @kubb/plugin-zod@5.0.0-alpha.27
  - @kubb/oas@5.0.0-alpha.27
  - @kubb/plugin-client@5.0.0-alpha.27
  - @kubb/plugin-oas@5.0.0-alpha.27

## 5.0.0-alpha.26

### Patch Changes

- Updated dependencies [[`035a2ea`](https://github.com/kubb-labs/kubb/commit/035a2ea01b88246c8642fead92029a955599f9cd)]:
  - @kubb/plugin-client@5.0.0-alpha.26
  - @kubb/core@5.0.0-alpha.26
  - @kubb/oas@5.0.0-alpha.26
  - @kubb/plugin-oas@5.0.0-alpha.26
  - @kubb/plugin-ts@5.0.0-alpha.26
  - @kubb/plugin-zod@5.0.0-alpha.26

## 5.0.0-alpha.25

### Patch Changes

- Updated dependencies [[`7b34c72`](https://github.com/kubb-labs/kubb/commit/7b34c7255a51ea0ababe6ca285703287193e702c), [`c1e9257`](https://github.com/kubb-labs/kubb/commit/c1e92572c04cf82ddb4df2e9e72e1551287a21fa)]:
  - @kubb/plugin-zod@5.0.0-alpha.25
  - @kubb/core@5.0.0-alpha.25
  - @kubb/plugin-ts@5.0.0-alpha.25
  - @kubb/plugin-client@5.0.0-alpha.25
  - @kubb/oas@5.0.0-alpha.25
  - @kubb/plugin-oas@5.0.0-alpha.25

## 5.0.0-alpha.24

### Patch Changes

- Updated dependencies []:
  - @kubb/core@5.0.0-alpha.24
  - @kubb/oas@5.0.0-alpha.24
  - @kubb/plugin-client@5.0.0-alpha.24
  - @kubb/plugin-oas@5.0.0-alpha.24
  - @kubb/plugin-ts@5.0.0-alpha.24
  - @kubb/plugin-zod@5.0.0-alpha.24

## 5.0.0-alpha.23

### Patch Changes

- Updated dependencies [[`8cfa19a`](https://github.com/kubb-labs/kubb/commit/8cfa19adbe681d4466f0ff97a8c14ece8ba1e5d8)]:
  - @kubb/plugin-ts@5.0.0-alpha.23
  - @kubb/core@5.0.0-alpha.23
  - @kubb/oas@5.0.0-alpha.23
  - @kubb/plugin-client@5.0.0-alpha.23
  - @kubb/plugin-zod@5.0.0-alpha.23
  - @kubb/plugin-oas@5.0.0-alpha.23

## 5.0.0-alpha.22

### Patch Changes

- Updated dependencies [[`1792af2`](https://github.com/kubb-labs/kubb/commit/1792af257ef9c7399959319aa4be28a46cb730fe)]:
  - @kubb/plugin-ts@5.0.0-alpha.22
  - @kubb/plugin-client@5.0.0-alpha.22
  - @kubb/plugin-zod@5.0.0-alpha.22
  - @kubb/core@5.0.0-alpha.22
  - @kubb/oas@5.0.0-alpha.22
  - @kubb/plugin-oas@5.0.0-alpha.22

## 5.0.0-alpha.21

### Patch Changes

- Updated dependencies []:
  - @kubb/core@5.0.0-alpha.21
  - @kubb/oas@5.0.0-alpha.21
  - @kubb/plugin-client@5.0.0-alpha.21
  - @kubb/plugin-oas@5.0.0-alpha.21
  - @kubb/plugin-ts@5.0.0-alpha.21
  - @kubb/plugin-zod@5.0.0-alpha.21

## 5.0.0-alpha.20

### Patch Changes

- Updated dependencies [[`f596e47`](https://github.com/kubb-labs/kubb/commit/f596e47e353c18ef11c4531acd12641c52c00435)]:
  - @kubb/core@5.0.0-alpha.20
  - @kubb/oas@5.0.0-alpha.20
  - @kubb/plugin-client@5.0.0-alpha.20
  - @kubb/plugin-oas@5.0.0-alpha.20
  - @kubb/plugin-ts@5.0.0-alpha.20
  - @kubb/plugin-zod@5.0.0-alpha.20

## 5.0.0-alpha.19

### Patch Changes

- Updated dependencies []:
  - @kubb/core@5.0.0-alpha.19
  - @kubb/oas@5.0.0-alpha.19
  - @kubb/plugin-client@5.0.0-alpha.19
  - @kubb/plugin-oas@5.0.0-alpha.19
  - @kubb/plugin-ts@5.0.0-alpha.19
  - @kubb/plugin-zod@5.0.0-alpha.19

## 5.0.0-alpha.18

### Minor Changes

- [#2893](https://github.com/kubb-labs/kubb/pull/2893) [`fa7f554`](https://github.com/kubb-labs/kubb/commit/fa7f55423e9d81773a2f168954bf682a866de65c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update to TypeScript v6

### Patch Changes

- Updated dependencies [[`fa7f554`](https://github.com/kubb-labs/kubb/commit/fa7f55423e9d81773a2f168954bf682a866de65c)]:
  - @kubb/plugin-client@5.0.0-alpha.18
  - @kubb/plugin-oas@5.0.0-alpha.18
  - @kubb/plugin-ts@5.0.0-alpha.18
  - @kubb/core@5.0.0-alpha.18
  - @kubb/oas@5.0.0-alpha.18
  - @kubb/plugin-zod@5.0.0-alpha.18

## 5.0.0-alpha.17

### Patch Changes

- Updated dependencies []:
  - @kubb/core@5.0.0-alpha.17
  - @kubb/oas@5.0.0-alpha.17
  - @kubb/plugin-ts@5.0.0-alpha.17
  - @kubb/plugin-client@5.0.0-alpha.17
  - @kubb/plugin-oas@5.0.0-alpha.17
  - @kubb/plugin-zod@5.0.0-alpha.17

## 5.0.0-alpha.16

### Patch Changes

- Updated dependencies [[`f1b2596`](https://github.com/kubb-labs/kubb/commit/f1b2596a36adc73de6aeea6f0843786dfc630426)]:
  - @kubb/plugin-ts@5.0.0-alpha.16
  - @kubb/plugin-client@5.0.0-alpha.16
  - @kubb/plugin-zod@5.0.0-alpha.16
  - @kubb/core@5.0.0-alpha.16
  - @kubb/oas@5.0.0-alpha.16
  - @kubb/plugin-oas@5.0.0-alpha.16

## 5.0.0-alpha.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@5.0.0-alpha.15
  - @kubb/oas@5.0.0-alpha.15
  - @kubb/plugin-client@5.0.0-alpha.15
  - @kubb/plugin-oas@5.0.0-alpha.15
  - @kubb/plugin-ts@5.0.0-alpha.15
  - @kubb/plugin-zod@5.0.0-alpha.15

## 5.0.0-alpha.14

### Patch Changes

- Updated dependencies [[`591977c`](https://github.com/kubb-labs/kubb/commit/591977c5c2f167736d6e43126ed0387a1e5e0ce5)]:
  - @kubb/core@5.0.0-alpha.14
  - @kubb/plugin-ts@5.0.0-alpha.14
  - @kubb/oas@5.0.0-alpha.14
  - @kubb/plugin-client@5.0.0-alpha.14
  - @kubb/plugin-oas@5.0.0-alpha.14
  - @kubb/plugin-zod@5.0.0-alpha.14

## 5.0.0-alpha.13

### Patch Changes

- Updated dependencies [[`975717e`](https://github.com/kubb-labs/kubb/commit/975717e2c8cf8d33f5d9d641be4bb164fd36f423), [`b5d83e2`](https://github.com/kubb-labs/kubb/commit/b5d83e2a2c8a325f953b9e353bdb1b730dbdd305), [`33d0507`](https://github.com/kubb-labs/kubb/commit/33d050714fa24ae6aa1042a8aa12fc4925399007), [`ed7a2cb`](https://github.com/kubb-labs/kubb/commit/ed7a2cb6d008e880a955e8fefc1eee6859c06240), [`68a3bdd`](https://github.com/kubb-labs/kubb/commit/68a3bdd2eb85b3bd78e278ba9e4a0b691b580c7e), [`9968516`](https://github.com/kubb-labs/kubb/commit/99685169dc85f4f23fae6af0872dbd2f13e8012e)]:
  - @kubb/plugin-ts@5.0.0-alpha.13
  - @kubb/core@5.0.0-alpha.13
  - @kubb/oas@5.0.0-alpha.13
  - @kubb/plugin-client@5.0.0-alpha.13
  - @kubb/plugin-zod@5.0.0-alpha.13
  - @kubb/plugin-oas@5.0.0-alpha.13

## 5.0.0-alpha.12

### Patch Changes

- Updated dependencies [[`d97bf00`](https://github.com/kubb-labs/kubb/commit/d97bf007db4fa3a5341463dab0e891afeaf82fff), [`ebe0774`](https://github.com/kubb-labs/kubb/commit/ebe07749c5e3ef16d0e53daf11dd3954a582216b), [`f4105fe`](https://github.com/kubb-labs/kubb/commit/f4105fe44e46ec2846e665fd6079290e6d6ce6c6), [`ebe0774`](https://github.com/kubb-labs/kubb/commit/ebe07749c5e3ef16d0e53daf11dd3954a582216b)]:
  - @kubb/plugin-ts@5.0.0-alpha.12
  - @kubb/plugin-client@5.0.0-alpha.12
  - @kubb/plugin-zod@5.0.0-alpha.12
  - @kubb/core@5.0.0-alpha.12
  - @kubb/oas@5.0.0-alpha.12
  - @kubb/plugin-oas@5.0.0-alpha.12

## 5.0.0-alpha.11

### Patch Changes

- Updated dependencies [[`4cfcb62`](https://github.com/kubb-labs/kubb/commit/4cfcb6290ffa11c93f19345c93906af65ec18339), [`4cfcb62`](https://github.com/kubb-labs/kubb/commit/4cfcb6290ffa11c93f19345c93906af65ec18339)]:
  - @kubb/core@5.0.0-alpha.11
  - @kubb/plugin-oas@5.0.0-alpha.11
  - @kubb/oas@5.0.0-alpha.11
  - @kubb/plugin-ts@5.0.0-alpha.11
  - @kubb/plugin-client@5.0.0-alpha.11
  - @kubb/plugin-zod@5.0.0-alpha.11

## 5.0.0-alpha.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@5.0.0-alpha.10
  - @kubb/oas@5.0.0-alpha.10
  - @kubb/plugin-ts@5.0.0-alpha.10
  - @kubb/plugin-client@5.0.0-alpha.10
  - @kubb/plugin-oas@5.0.0-alpha.10
  - @kubb/plugin-zod@5.0.0-alpha.10

## 5.0.0-alpha.9

### Patch Changes

- Updated dependencies [[`617aa20`](https://github.com/kubb-labs/kubb/commit/617aa203608222aba2a022ab998ced16f4216ed3)]:
  - @kubb/core@5.0.0-alpha.9
  - @kubb/oas@5.0.0-alpha.9
  - @kubb/plugin-client@5.0.0-alpha.9
  - @kubb/plugin-oas@5.0.0-alpha.9
  - @kubb/plugin-ts@5.0.0-alpha.9
  - @kubb/plugin-zod@5.0.0-alpha.9

## 5.0.0-alpha.8

### Major Changes

- [#2803](https://github.com/kubb-labs/kubb/pull/2803) [`978b0d1`](https://github.com/kubb-labs/kubb/commit/978b0d1cb6fadcb08dd71b65bbd1542a02a7a517) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Rename factory functions from `define*` to `create*` to align with Vite ecosystem conventions.

  **Rule:** `define*` is reserved for pure identity/type helpers (no runtime behavior — removing the call doesn't change the value, only loses type inference). `create*` is used for functions that produce instances, wrap builders, or apply logic.

  `defineConfig` is unchanged — it is a pure identity helper.

  | Before            | After             |
  | ----------------- | ----------------- |
  | `definePlugin`    | `createPlugin`    |
  | `defineAdapter`   | `createAdapter`   |
  | `defineGenerator` | `createGenerator` |
  | `defineLogger`    | `createLogger`    |
  | `defineStorage`   | `createStorage`   |

### Patch Changes

- Updated dependencies [[`978b0d1`](https://github.com/kubb-labs/kubb/commit/978b0d1cb6fadcb08dd71b65bbd1542a02a7a517)]:
  - @kubb/core@5.0.0-alpha.8
  - @kubb/plugin-oas@5.0.0-alpha.8
  - @kubb/plugin-ts@5.0.0-alpha.8
  - @kubb/plugin-client@5.0.0-alpha.8
  - @kubb/plugin-zod@5.0.0-alpha.8
  - @kubb/oas@5.0.0-alpha.8

## 5.0.0-alpha.7

### Major Changes

- [#2794](https://github.com/kubb-labs/kubb/pull/2794) [`bf5f955`](https://github.com/kubb-labs/kubb/commit/bf5f955ec285badb0d99a3950b0a880622180ec2) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Rename `PluginManager` to `PluginDriver`. The `pluginManager` property in context/meta is now `driver`. The hook `usePluginManager` is now `usePluginDriver`.

### Patch Changes

- Updated dependencies [[`bf5f955`](https://github.com/kubb-labs/kubb/commit/bf5f955ec285badb0d99a3950b0a880622180ec2)]:
  - @kubb/core@5.0.0-alpha.7
  - @kubb/plugin-oas@5.0.0-alpha.7
  - @kubb/plugin-ts@5.0.0-alpha.7
  - @kubb/plugin-client@5.0.0-alpha.7
  - @kubb/plugin-zod@5.0.0-alpha.7
  - @kubb/oas@5.0.0-alpha.7

## 5.0.0-alpha.6

### Patch Changes

- Updated dependencies [[`0aba63f`](https://github.com/kubb-labs/kubb/commit/0aba63f026e7e93bf1057b7a3740bbfe9ee07c00)]:
  - @kubb/plugin-ts@5.0.0-alpha.6
  - @kubb/plugin-client@5.0.0-alpha.6
  - @kubb/plugin-zod@5.0.0-alpha.6
  - @kubb/core@5.0.0-alpha.6
  - @kubb/oas@5.0.0-alpha.6
  - @kubb/plugin-oas@5.0.0-alpha.6

## 5.0.0-alpha.5

### Patch Changes

- Updated dependencies [[`f373168`](https://github.com/kubb-labs/kubb/commit/f37316845ef3f8753a93e04a946b333ee4e42073)]:
  - @kubb/core@5.0.0-alpha.5
  - @kubb/plugin-ts@5.0.0-alpha.5
  - @kubb/oas@5.0.0-alpha.5
  - @kubb/plugin-client@5.0.0-alpha.5
  - @kubb/plugin-oas@5.0.0-alpha.5
  - @kubb/plugin-zod@5.0.0-alpha.5

## 5.0.0-alpha.4

### Patch Changes

- Updated dependencies [[`64e3d85`](https://github.com/kubb-labs/kubb/commit/64e3d8583c50c073bfe8945dcda5e700d262d9d9)]:
  - @kubb/plugin-oas@5.0.0-alpha.4
  - @kubb/plugin-ts@5.0.0-alpha.4
  - @kubb/core@5.0.0-alpha.4
  - @kubb/oas@5.0.0-alpha.4
  - @kubb/plugin-client@5.0.0-alpha.4
  - @kubb/plugin-zod@5.0.0-alpha.4

## 5.0.0-alpha.3

### Patch Changes

- Updated dependencies [[`827b444`](https://github.com/kubb-labs/kubb/commit/827b444e7c7c62d36ba9eaed7303ed0d18a7fa45)]:
  - @kubb/plugin-ts@5.0.0-alpha.3
  - @kubb/core@5.0.0-alpha.3
  - @kubb/oas@5.0.0-alpha.3
  - @kubb/plugin-client@5.0.0-alpha.3
  - @kubb/plugin-zod@5.0.0-alpha.3
  - @kubb/plugin-oas@5.0.0-alpha.3

## 5.0.0-alpha.2

### Major Changes

- [#2768](https://github.com/kubb-labs/kubb/pull/2768) [`4f5a4ef`](https://github.com/kubb-labs/kubb/commit/4f5a4efc6169e9e5ef2cfd629a8ed7ff5714727b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `pluginKey` in favour of `pluginName`. Each plugin can now only be used once, adding duplicate plugins throws an error.

### Patch Changes

- Updated dependencies [[`4f5a4ef`](https://github.com/kubb-labs/kubb/commit/4f5a4efc6169e9e5ef2cfd629a8ed7ff5714727b)]:
  - @kubb/core@5.0.0-alpha.2
  - @kubb/plugin-oas@5.0.0-alpha.2
  - @kubb/plugin-ts@5.0.0-alpha.2
  - @kubb/plugin-client@5.0.0-alpha.2
  - @kubb/plugin-zod@5.0.0-alpha.2
  - @kubb/oas@5.0.0-alpha.2

## 5.0.0-alpha.1

### Major Changes

- [`a4682ea`](https://github.com/kubb-labs/kubb/commit/a4682ea8896ef7d9ccae1b6e9abd6ed7bcaac073) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The minimum required Node.js version is 22.

### Patch Changes

- Updated dependencies [[`a4682ea`](https://github.com/kubb-labs/kubb/commit/a4682ea8896ef7d9ccae1b6e9abd6ed7bcaac073)]:
  - @kubb/plugin-client@5.0.0-alpha.1
  - @kubb/plugin-oas@5.0.0-alpha.1
  - @kubb/plugin-zod@5.0.0-alpha.1
  - @kubb/plugin-ts@5.0.0-alpha.1
  - @kubb/core@5.0.0-alpha.1
  - @kubb/oas@5.0.0-alpha.1

## 5.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`2d474ef`](https://github.com/kubb-labs/kubb/commit/2d474ef68bad43e13ec34e762194048cd2a194d9)]:
  - @kubb/core@5.0.0-alpha.0
  - @kubb/oas@5.0.0-alpha.0
  - @kubb/plugin-client@5.0.0-alpha.0
  - @kubb/plugin-oas@5.0.0-alpha.0
  - @kubb/plugin-ts@5.0.0-alpha.0
  - @kubb/plugin-zod@5.0.0-alpha.0

## 4.36.1

### Patch Changes

- Updated dependencies [[`a4ac8d2`](https://github.com/kubb-labs/kubb/commit/a4ac8d28d4b17f5275c3fbe3dedfff0ac3bc3357)]:
  - @kubb/core@4.36.1
  - @kubb/oas@4.36.1
  - @kubb/plugin-client@4.36.1
  - @kubb/plugin-oas@4.36.1
  - @kubb/plugin-ts@4.36.1
  - @kubb/plugin-zod@4.36.1

## 4.36.0

### Patch Changes

- Updated dependencies [[`4e06911`](https://github.com/kubb-labs/kubb/commit/4e0691160314ff3b9054fbba3efcaeb4c9b10008)]:
  - @kubb/core@4.36.0
  - @kubb/oas@4.36.0
  - @kubb/plugin-client@4.36.0
  - @kubb/plugin-oas@4.36.0
  - @kubb/plugin-ts@4.36.0
  - @kubb/plugin-zod@4.36.0

## 4.35.1

### Patch Changes

- Updated dependencies [[`e24fe13`](https://github.com/kubb-labs/kubb/commit/e24fe135aba61f56d3ff218735cb616a627027b9)]:
  - @kubb/plugin-ts@4.35.1
  - @kubb/plugin-client@4.35.1
  - @kubb/plugin-zod@4.35.1
  - @kubb/core@4.35.1
  - @kubb/oas@4.35.1
  - @kubb/plugin-oas@4.35.1

## 4.35.0

### Patch Changes

- Updated dependencies [[`4d8616c`](https://github.com/kubb-labs/kubb/commit/4d8616c7120acea5deb057a2e8fd337bdab6b26d)]:
  - @kubb/plugin-client@4.35.0
  - @kubb/core@4.35.0
  - @kubb/oas@4.35.0
  - @kubb/plugin-oas@4.35.0
  - @kubb/plugin-ts@4.35.0
  - @kubb/plugin-zod@4.35.0

## 4.34.0

### Patch Changes

- Updated dependencies []:
  - @kubb/oas@4.34.0
  - @kubb/plugin-client@4.34.0
  - @kubb/plugin-oas@4.34.0
  - @kubb/plugin-ts@4.34.0
  - @kubb/plugin-zod@4.34.0
  - @kubb/core@4.34.0

## 4.33.5

### Patch Changes

- Updated dependencies [[`45b7dc7`](https://github.com/kubb-labs/kubb/commit/45b7dc7939621a29a342af36db34c5f9bee3e155)]:
  - @kubb/oas@4.33.5
  - @kubb/plugin-oas@4.33.5
  - @kubb/plugin-client@4.33.5
  - @kubb/plugin-ts@4.33.5
  - @kubb/plugin-zod@4.33.5
  - @kubb/core@4.33.5

## 4.33.4

### Patch Changes

- Updated dependencies [[`711e6a3`](https://github.com/kubb-labs/kubb/commit/711e6a3fe4373dba49c2dbdbfaa38e0c1bce0d8c)]:
  - @kubb/core@4.33.4
  - @kubb/oas@4.33.4
  - @kubb/plugin-client@4.33.4
  - @kubb/plugin-oas@4.33.4
  - @kubb/plugin-ts@4.33.4
  - @kubb/plugin-zod@4.33.4

## 4.33.3

### Patch Changes

- Updated dependencies [[`b221f9a`](https://github.com/kubb-labs/kubb/commit/b221f9aac6b94a725b86349cf8e8009c337ed23b)]:
  - @kubb/oas@4.33.3
  - @kubb/plugin-client@4.33.3
  - @kubb/plugin-oas@4.33.3
  - @kubb/plugin-ts@4.33.3
  - @kubb/plugin-zod@4.33.3
  - @kubb/core@4.33.3

## 4.33.2

### Patch Changes

- Updated dependencies [[`29f6d1b`](https://github.com/kubb-labs/kubb/commit/29f6d1b31e0bc922eb5b0ba8e5149241a3a37305)]:
  - @kubb/plugin-oas@4.33.2
  - @kubb/plugin-zod@4.33.2
  - @kubb/plugin-client@4.33.2
  - @kubb/plugin-ts@4.33.2
  - @kubb/core@4.33.2
  - @kubb/oas@4.33.2

## 4.33.1

### Patch Changes

- Updated dependencies [[`856fa78`](https://github.com/kubb-labs/kubb/commit/856fa78e5cc281ef3cd1b66a38e2deeca69f1b6e)]:
  - @kubb/core@4.33.1
  - @kubb/oas@4.33.1
  - @kubb/plugin-oas@4.33.1
  - @kubb/plugin-client@4.33.1
  - @kubb/plugin-ts@4.33.1
  - @kubb/plugin-zod@4.33.1

## 4.33.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.33.0
  - @kubb/oas@4.33.0
  - @kubb/plugin-client@4.33.0
  - @kubb/plugin-oas@4.33.0
  - @kubb/plugin-ts@4.33.0
  - @kubb/plugin-zod@4.33.0

## 4.32.4

### Patch Changes

- Updated dependencies [[`1f51e6e`](https://github.com/kubb-labs/kubb/commit/1f51e6e4cd8982653c4992929eae009cee1ec2db)]:
  - @kubb/plugin-zod@4.32.4
  - @kubb/plugin-client@4.32.4
  - @kubb/core@4.32.4
  - @kubb/oas@4.32.4
  - @kubb/plugin-oas@4.32.4
  - @kubb/plugin-ts@4.32.4

## 4.32.3

### Patch Changes

- [#2666](https://github.com/kubb-labs/kubb/pull/2666) [`86ab977`](https://github.com/kubb-labs/kubb/commit/86ab977e360cd9a98746ecc744682b772854cfc4) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix user-provided query options (e.g. `enabled`) not being applied in generated hooks.

  The local destructured variable `queryOptions` in generated hook code was shadowing the imported `queryOptions` function from TanStack Query. This caused options like `enabled: false` passed at the call site to be silently ignored in certain environments.

  The fix renames the local variable to `resolvedOptions` and ensures user options are spread before the explicit `queryKey` in the query call, so call-site overrides are always respected.

- Updated dependencies []:
  - @kubb/core@4.32.3
  - @kubb/oas@4.32.3
  - @kubb/plugin-client@4.32.3
  - @kubb/plugin-oas@4.32.3
  - @kubb/plugin-ts@4.32.3
  - @kubb/plugin-zod@4.32.3

## 4.32.2

### Patch Changes

- Updated dependencies [[`7346e64`](https://github.com/kubb-labs/kubb/commit/7346e645de64892abe4fcd06310639333dbd1f9f)]:
  - @kubb/core@4.32.2
  - @kubb/oas@4.32.2
  - @kubb/plugin-client@4.32.2
  - @kubb/plugin-oas@4.32.2
  - @kubb/plugin-ts@4.32.2
  - @kubb/plugin-zod@4.32.2

## 4.32.1

### Patch Changes

- Updated dependencies [[`df6dba6`](https://github.com/kubb-labs/kubb/commit/df6dba6f16ba62fed751baebb6dec74baae6cae1)]:
  - @kubb/plugin-client@4.32.1
  - @kubb/core@4.32.1
  - @kubb/oas@4.32.1
  - @kubb/plugin-oas@4.32.1
  - @kubb/plugin-ts@4.32.1
  - @kubb/plugin-zod@4.32.1

## 4.32.0

### Patch Changes

- Updated dependencies [[`95c4649`](https://github.com/kubb-labs/kubb/commit/95c4649eb01a0348424c779046d8312a6af09d51)]:
  - @kubb/plugin-oas@4.32.0
  - @kubb/plugin-client@4.32.0
  - @kubb/plugin-ts@4.32.0
  - @kubb/plugin-zod@4.32.0
  - @kubb/core@4.32.0
  - @kubb/oas@4.32.0

## 4.31.6

### Patch Changes

- Updated dependencies [[`4e151b7`](https://github.com/kubb-labs/kubb/commit/4e151b7182393d870d51fe5377610e05928ccf14), [`edfa8fe`](https://github.com/kubb-labs/kubb/commit/edfa8fe016c0ea5bbc4535c68e4cfaeb3a29217b)]:
  - @kubb/plugin-ts@4.31.6
  - @kubb/plugin-zod@4.31.6
  - @kubb/plugin-client@4.31.6
  - @kubb/core@4.31.6
  - @kubb/oas@4.31.6
  - @kubb/plugin-oas@4.31.6

## 4.31.5

### Patch Changes

- Updated dependencies [[`b81718f`](https://github.com/kubb-labs/kubb/commit/b81718fa2410275227fe07345ffa41a4811e0459)]:
  - @kubb/plugin-oas@4.31.5
  - @kubb/plugin-client@4.31.5
  - @kubb/plugin-ts@4.31.5
  - @kubb/plugin-zod@4.31.5
  - @kubb/core@4.31.5
  - @kubb/oas@4.31.5

## 4.31.4

### Patch Changes

- Updated dependencies [[`0a873dd`](https://github.com/kubb-labs/kubb/commit/0a873dd1b37d42167288970aa8f819e8ad5a78a5)]:
  - @kubb/plugin-oas@4.31.4
  - @kubb/plugin-client@4.31.4
  - @kubb/plugin-ts@4.31.4
  - @kubb/plugin-zod@4.31.4
  - @kubb/core@4.31.4
  - @kubb/oas@4.31.4

## 4.31.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.31.3
  - @kubb/oas@4.31.3
  - @kubb/plugin-client@4.31.3
  - @kubb/plugin-oas@4.31.3
  - @kubb/plugin-ts@4.31.3
  - @kubb/plugin-zod@4.31.3

## 4.31.2

### Patch Changes

- Updated dependencies [[`adadc15`](https://github.com/kubb-labs/kubb/commit/adadc1536f0fafdc15f095a8e42cc92977c2139a)]:
  - @kubb/oas@4.31.2
  - @kubb/plugin-client@4.31.2
  - @kubb/plugin-oas@4.31.2
  - @kubb/plugin-ts@4.31.2
  - @kubb/plugin-zod@4.31.2
  - @kubb/core@4.31.2

## 4.31.1

### Patch Changes

- Updated dependencies [[`fa031c4`](https://github.com/kubb-labs/kubb/commit/fa031c4f8d0a259478848f251c771f5aa834610d)]:
  - @kubb/plugin-client@4.31.1
  - @kubb/core@4.31.1
  - @kubb/oas@4.31.1
  - @kubb/plugin-oas@4.31.1
  - @kubb/plugin-ts@4.31.1
  - @kubb/plugin-zod@4.31.1

## 4.31.0

### Patch Changes

- Updated dependencies [[`43626b4`](https://github.com/kubb-labs/kubb/commit/43626b4a7d5e8420bc441b90de06a804a5c9efe1)]:
  - @kubb/plugin-oas@4.31.0
  - @kubb/plugin-client@4.31.0
  - @kubb/plugin-ts@4.31.0
  - @kubb/plugin-zod@4.31.0
  - @kubb/core@4.31.0
  - @kubb/oas@4.31.0

## 4.30.0

### Minor Changes

- [#2599](https://github.com/kubb-labs/kubb/pull/2599) [`22e1bc5`](https://github.com/kubb-labs/kubb/commit/22e1bc515b5179b41ca63c9b316bf6f041a2a818) Thanks [@EricPierlotIdmog](https://github.com/EricPierlotIdmog)! - Remove unused fetch import when client plugin is active

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.30.0
  - @kubb/oas@4.30.0
  - @kubb/plugin-client@4.30.0
  - @kubb/plugin-oas@4.30.0
  - @kubb/plugin-ts@4.30.0
  - @kubb/plugin-zod@4.30.0

## 4.29.1

### Patch Changes

- Updated dependencies [[`d6fc5ad`](https://github.com/kubb-labs/kubb/commit/d6fc5ad851195330367ebecbc08e19ec1658ca40)]:
  - @kubb/plugin-ts@4.29.1
  - @kubb/plugin-client@4.29.1
  - @kubb/plugin-zod@4.29.1
  - @kubb/core@4.29.1
  - @kubb/oas@4.29.1
  - @kubb/plugin-oas@4.29.1

## 4.29.0

### Minor Changes

- [#2577](https://github.com/kubb-labs/kubb/pull/2577) [`bb6f915`](https://github.com/kubb-labs/kubb/commit/bb6f915e0c0d59a417b0891b8bcf7bbfe9db502e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of less packages and/or tiny libraries

### Patch Changes

- [#2577](https://github.com/kubb-labs/kubb/pull/2577) [`9529af1`](https://github.com/kubb-labs/kubb/commit/9529af145dca72991fe7d2a529c717cce0993ea3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Total size change: -6.7 MB

- Updated dependencies [[`bb6f915`](https://github.com/kubb-labs/kubb/commit/bb6f915e0c0d59a417b0891b8bcf7bbfe9db502e), [`9529af1`](https://github.com/kubb-labs/kubb/commit/9529af145dca72991fe7d2a529c717cce0993ea3)]:
  - @kubb/plugin-client@4.29.0
  - @kubb/plugin-oas@4.29.0
  - @kubb/plugin-ts@4.29.0
  - @kubb/core@4.29.0
  - @kubb/oas@4.29.0
  - @kubb/plugin-zod@4.29.0

## 4.28.1

### Patch Changes

- Updated dependencies [[`e9ddbf0`](https://github.com/kubb-labs/kubb/commit/e9ddbf05d3c29ac293a0402e7678c6c02beef3f8)]:
  - @kubb/oas@4.28.1
  - @kubb/plugin-client@4.28.1
  - @kubb/plugin-oas@4.28.1
  - @kubb/plugin-ts@4.28.1
  - @kubb/plugin-zod@4.28.1
  - @kubb/core@4.28.1

## 4.28.0

### Patch Changes

- [#2572](https://github.com/kubb-labs/kubb/pull/2572) [`ff5ead8`](https://github.com/kubb-labs/kubb/commit/ff5ead845548b7e695f4f77528113a1b1964c819) Thanks [@jay-babu](https://github.com/jay-babu)! - fix: do not override client signal if specified

- Updated dependencies [[`d34236f`](https://github.com/kubb-labs/kubb/commit/d34236fae3f46f6f0a79b7792898421f5f5a4d9d)]:
  - @kubb/plugin-oas@4.28.0
  - @kubb/plugin-ts@4.28.0
  - @kubb/plugin-client@4.28.0
  - @kubb/plugin-zod@4.28.0
  - @kubb/core@4.28.0
  - @kubb/oas@4.28.0

## 4.27.4

### Patch Changes

- Updated dependencies [[`3690d37`](https://github.com/kubb-labs/kubb/commit/3690d3778cb8e2c48841bf13b73c82c165242ef4)]:
  - @kubb/core@4.27.4
  - @kubb/plugin-client@4.27.4
  - @kubb/plugin-zod@4.27.4
  - @kubb/oas@4.27.4
  - @kubb/plugin-oas@4.27.4
  - @kubb/plugin-ts@4.27.4

## 4.27.3

### Patch Changes

- Updated dependencies [[`2213d3a`](https://github.com/kubb-labs/kubb/commit/2213d3ab14894c96e1f69780ea480b5e3457bf6b), [`669b07e`](https://github.com/kubb-labs/kubb/commit/669b07ed66f0dded0e028a3dfe1c5e669c53e53a)]:
  - @kubb/plugin-client@4.27.3
  - @kubb/oas@4.27.3
  - @kubb/plugin-oas@4.27.3
  - @kubb/plugin-ts@4.27.3
  - @kubb/plugin-zod@4.27.3
  - @kubb/core@4.27.3

## 4.27.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.2
  - @kubb/oas@4.27.2
  - @kubb/plugin-client@4.27.2
  - @kubb/plugin-oas@4.27.2
  - @kubb/plugin-ts@4.27.2
  - @kubb/plugin-zod@4.27.2

## 4.27.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.1
  - @kubb/oas@4.27.1
  - @kubb/plugin-client@4.27.1
  - @kubb/plugin-oas@4.27.1
  - @kubb/plugin-ts@4.27.1
  - @kubb/plugin-zod@4.27.1

## 4.27.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.0
  - @kubb/oas@4.27.0
  - @kubb/plugin-client@4.27.0
  - @kubb/plugin-oas@4.27.0
  - @kubb/plugin-ts@4.27.0
  - @kubb/plugin-zod@4.27.0

## 4.26.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.26.1
  - @kubb/oas@4.26.1
  - @kubb/plugin-client@4.26.1
  - @kubb/plugin-oas@4.26.1
  - @kubb/plugin-ts@4.26.1
  - @kubb/plugin-zod@4.26.1

## 4.26.0

### Patch Changes

- Updated dependencies [[`af65cde`](https://github.com/kubb-labs/kubb/commit/af65cde624a74e68bfb5dede871e8d9324499114), [`0f8235c`](https://github.com/kubb-labs/kubb/commit/0f8235cf1dfbcdd436172752c9f94ff953732f3f)]:
  - @kubb/plugin-zod@4.26.0
  - @kubb/plugin-client@4.26.0
  - @kubb/core@4.26.0
  - @kubb/oas@4.26.0
  - @kubb/plugin-oas@4.26.0
  - @kubb/plugin-ts@4.26.0

## 4.25.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.2
  - @kubb/oas@4.25.2
  - @kubb/plugin-client@4.25.2
  - @kubb/plugin-oas@4.25.2
  - @kubb/plugin-ts@4.25.2
  - @kubb/plugin-zod@4.25.2

## 4.25.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.1
  - @kubb/oas@4.25.1
  - @kubb/plugin-client@4.25.1
  - @kubb/plugin-oas@4.25.1
  - @kubb/plugin-ts@4.25.1
  - @kubb/plugin-zod@4.25.1

## 4.25.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.0
  - @kubb/oas@4.25.0
  - @kubb/plugin-client@4.25.0
  - @kubb/plugin-oas@4.25.0
  - @kubb/plugin-ts@4.25.0
  - @kubb/plugin-zod@4.25.0

## 4.24.1

### Patch Changes

- Updated dependencies [[`d260f9a`](https://github.com/kubb-labs/kubb/commit/d260f9a1f8a24ad2f1999fbdb918bb47cca078d0)]:
  - @kubb/plugin-ts@4.24.1
  - @kubb/plugin-client@4.24.1
  - @kubb/plugin-zod@4.24.1
  - @kubb/core@4.24.1
  - @kubb/oas@4.24.1
  - @kubb/plugin-oas@4.24.1

## 4.24.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.24.0
  - @kubb/oas@4.24.0
  - @kubb/plugin-client@4.24.0
  - @kubb/plugin-oas@4.24.0
  - @kubb/plugin-ts@4.24.0
  - @kubb/plugin-zod@4.24.0

## 4.23.0

### Patch Changes

- Updated dependencies [[`d4f746b`](https://github.com/kubb-labs/kubb/commit/d4f746b33334e6d8379d45ccc09658c8d210e5cc)]:
  - @kubb/plugin-client@4.23.0
  - @kubb/core@4.23.0
  - @kubb/oas@4.23.0
  - @kubb/plugin-oas@4.23.0
  - @kubb/plugin-ts@4.23.0
  - @kubb/plugin-zod@4.23.0

## 4.22.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.22.3
  - @kubb/oas@4.22.3
  - @kubb/plugin-client@4.22.3
  - @kubb/plugin-oas@4.22.3
  - @kubb/plugin-ts@4.22.3
  - @kubb/plugin-zod@4.22.3

## 4.22.2

### Patch Changes

- Updated dependencies [[`b8630dc`](https://github.com/kubb-labs/kubb/commit/b8630dcb3fa43665305ca8b782a43307325dfe34)]:
  - @kubb/plugin-ts@4.22.2
  - @kubb/plugin-client@4.22.2
  - @kubb/plugin-zod@4.22.2
  - @kubb/core@4.22.2
  - @kubb/oas@4.22.2
  - @kubb/plugin-oas@4.22.2

## 4.22.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.22.1
  - @kubb/oas@4.22.1
  - @kubb/plugin-client@4.22.1
  - @kubb/plugin-oas@4.22.1
  - @kubb/plugin-ts@4.22.1
  - @kubb/plugin-zod@4.22.1

## 4.22.0

### Patch Changes

- [#2450](https://github.com/kubb-labs/kubb/pull/2450) [`5e475f2`](https://github.com/kubb-labs/kubb/commit/5e475f222fdfcebf74a7c82c5adf84cf970dcb8c) Thanks [@icholy](https://github.com/icholy)! - Externalize all @kubb/\* packages in tsdown configs to prevent duplicate type declarations across packages, fixing TypeScript type incompatibility errors caused by inlined #private class fields.

- Updated dependencies [[`68640ed`](https://github.com/kubb-labs/kubb/commit/68640ed75f1501887f913181bd268f3ea22a3fd4), [`5e475f2`](https://github.com/kubb-labs/kubb/commit/5e475f222fdfcebf74a7c82c5adf84cf970dcb8c), [`4486916`](https://github.com/kubb-labs/kubb/commit/4486916b59257c0ca41a440b0d09f6f7742c1b5e)]:
  - @kubb/plugin-client@4.22.0
  - @kubb/oas@4.22.0
  - @kubb/plugin-oas@4.22.0
  - @kubb/plugin-ts@4.22.0
  - @kubb/plugin-zod@4.22.0
  - @kubb/core@4.22.0

## 4.21.2

### Patch Changes

- Updated dependencies [[`99097c8`](https://github.com/kubb-labs/kubb/commit/99097c8d8401d2135dece43877223029137cf6a6)]:
  - @kubb/plugin-ts@4.21.2
  - @kubb/core@4.21.2
  - @kubb/plugin-client@4.21.2
  - @kubb/plugin-zod@4.21.2
  - @kubb/oas@4.21.2
  - @kubb/plugin-oas@4.21.2

## 4.21.1

### Patch Changes

- Updated dependencies [[`9592063`](https://github.com/kubb-labs/kubb/commit/9592063f91bf9d3604b508774fb7d8f7a09e47f8)]:
  - @kubb/plugin-ts@4.21.1
  - @kubb/plugin-client@4.21.1
  - @kubb/plugin-zod@4.21.1
  - @kubb/core@4.21.1
  - @kubb/oas@4.21.1
  - @kubb/plugin-oas@4.21.1

## 4.21.0

### Minor Changes

- [#2323](https://github.com/kubb-labs/kubb/pull/2323) [`f1dd5bf`](https://github.com/kubb-labs/kubb/commit/f1dd5bf3aebb73ba4c13ee48aea24284a62b2bd3) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `paramsCasing` support to transform parameter names to camelCase across all generated code.

  **New Feature: Parameter Casing**

  You can now transform API parameter names (path, query, and header parameters) to developer-friendly camelCase while maintaining full compatibility with your OpenAPI specification.

  **What's Changed:**
  - Added `paramsCasing: 'camelcase'` option to transform parameter names
  - Supported in: `@kubb/plugin-ts`, `@kubb/plugin-client`, all query plugins (`react-query`, `swr`, `solid-query`, `svelte-query`, `vue-query`), `@kubb/plugin-faker`, and `@kubb/plugin-mcp`
  - Client plugins automatically map camelCase names back to original API parameter names in HTTP requests
  - Only affects pathParams, queryParams, and headerParams (request/response bodies remain unchanged)

  **Usage:**

  ```typescript
  import { defineConfig } from "@kubb/core";
  import { pluginTs } from "@kubb/plugin-ts";
  import { pluginClient } from "@kubb/plugin-client";

  export default defineConfig({
    plugins: [
      pluginTs({
        paramsCasing: "camelcase", // Transform types
      }),
      pluginClient({
        paramsCasing: "camelcase", // Transform client code
      }),
    ],
  });
  ```

  **Example:**

  ```typescript
  // Before (original API naming)
  export async function findPet(pet_id: string) { ... }

  // After (with paramsCasing: 'camelcase')
  export async function findPet(petId: string) {
    const pet_id = petId // Automatically mapped
    ...
  }
  ```

  See the [Parameter Casing guide](/guide/parameter-casing) for detailed documentation.

### Patch Changes

- Updated dependencies [[`f1dd5bf`](https://github.com/kubb-labs/kubb/commit/f1dd5bf3aebb73ba4c13ee48aea24284a62b2bd3)]:
  - @kubb/plugin-ts@4.21.0
  - @kubb/plugin-client@4.21.0
  - @kubb/plugin-oas@4.21.0
  - @kubb/plugin-zod@4.21.0
  - @kubb/core@4.21.0
  - @kubb/oas@4.21.0

## 4.20.5

### Patch Changes

- [#2427](https://github.com/kubb-labs/kubb/pull/2427) [`f2bab83`](https://github.com/kubb-labs/kubb/commit/f2bab8381871b7c73e3b1bcdd29ddc5fd24fe2e6) Thanks [@icholy](https://github.com/icholy)! - Externalize @kubb/core in tsdown configs to prevent duplicate type declarations across packages, fixing TypeScript type incompatibility errors when using custom generators with pluginClient.

- Updated dependencies [[`f2bab83`](https://github.com/kubb-labs/kubb/commit/f2bab8381871b7c73e3b1bcdd29ddc5fd24fe2e6)]:
  - @kubb/oas@4.20.5
  - @kubb/plugin-client@4.20.5
  - @kubb/plugin-oas@4.20.5
  - @kubb/plugin-ts@4.20.5
  - @kubb/plugin-zod@4.20.5
  - @kubb/core@4.20.5

## 4.20.4

### Patch Changes

- Updated dependencies [[`fb12978`](https://github.com/kubb-labs/kubb/commit/fb12978c20634f3f849e62fbcae409000a6f90de)]:
  - @kubb/plugin-ts@4.20.4
  - @kubb/plugin-client@4.20.4
  - @kubb/plugin-zod@4.20.4
  - @kubb/core@4.20.4
  - @kubb/oas@4.20.4
  - @kubb/plugin-oas@4.20.4

## 4.20.3

### Patch Changes

- Updated dependencies [[`be8e4e6`](https://github.com/kubb-labs/kubb/commit/be8e4e68d57b161d592e646657dfddc52c2de133)]:
  - @kubb/plugin-zod@4.20.3
  - @kubb/plugin-client@4.20.3
  - @kubb/core@4.20.3
  - @kubb/oas@4.20.3
  - @kubb/plugin-oas@4.20.3
  - @kubb/plugin-ts@4.20.3

## 4.20.2

### Patch Changes

- Updated dependencies [[`6006dc3`](https://github.com/kubb-labs/kubb/commit/6006dc335d62dd9c1254bd31ecc90a5ccb70a116)]:
  - @kubb/core@4.20.2
  - @kubb/oas@4.20.2
  - @kubb/plugin-client@4.20.2
  - @kubb/plugin-oas@4.20.2
  - @kubb/plugin-ts@4.20.2
  - @kubb/plugin-zod@4.20.2

## 4.20.1

### Patch Changes

- Updated dependencies [[`5c50613`](https://github.com/kubb-labs/kubb/commit/5c50613504f05d1f5484dea4969182ecc7961cfb)]:
  - @kubb/core@4.20.1
  - @kubb/plugin-oas@4.20.1
  - @kubb/oas@4.20.1
  - @kubb/plugin-client@4.20.1
  - @kubb/plugin-ts@4.20.1
  - @kubb/plugin-zod@4.20.1

## 4.20.0

### Patch Changes

- [#2387](https://github.com/kubb-labs/kubb/pull/2387) [`d3acf9e`](https://github.com/kubb-labs/kubb/commit/d3acf9eb2b018595fadcc06380ef8419d8bbea8f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update fabric

- Updated dependencies [[`d3acf9e`](https://github.com/kubb-labs/kubb/commit/d3acf9eb2b018595fadcc06380ef8419d8bbea8f)]:
  - @kubb/plugin-client@4.20.0
  - @kubb/plugin-oas@4.20.0
  - @kubb/plugin-zod@4.20.0
  - @kubb/plugin-ts@4.20.0
  - @kubb/core@4.20.0
  - @kubb/oas@4.20.0

## 4.19.2

### Patch Changes

- Updated dependencies [[`d91549b`](https://github.com/kubb-labs/kubb/commit/d91549b906e0c8e37e1e06795e13daeaa9562682)]:
  - @kubb/plugin-zod@4.19.2
  - @kubb/plugin-client@4.19.2
  - @kubb/core@4.19.2
  - @kubb/oas@4.19.2
  - @kubb/plugin-oas@4.19.2
  - @kubb/plugin-ts@4.19.2

## 4.19.1

### Patch Changes

- Updated dependencies [[`996f3b2`](https://github.com/kubb-labs/kubb/commit/996f3b26d8c2167c3e77b734275c204e6c1b159c)]:
  - @kubb/plugin-oas@4.19.1
  - @kubb/plugin-ts@4.19.1
  - @kubb/plugin-zod@4.19.1
  - @kubb/plugin-client@4.19.1
  - @kubb/core@4.19.1
  - @kubb/oas@4.19.1

## 4.19.0

### Patch Changes

- Updated dependencies [[`f5f2dc1`](https://github.com/kubb-labs/kubb/commit/f5f2dc162556c9c1c05d97e29cb28cf79830885a)]:
  - @kubb/oas@4.19.0
  - @kubb/plugin-oas@4.19.0
  - @kubb/plugin-client@4.19.0
  - @kubb/plugin-ts@4.19.0
  - @kubb/plugin-zod@4.19.0
  - @kubb/core@4.19.0

## 4.18.5

### Patch Changes

- Updated dependencies [[`ea23bb4`](https://github.com/kubb-labs/kubb/commit/ea23bb4a2f5a121dd1192b05f0f4cf4207093dc5), [`77ec2fd`](https://github.com/kubb-labs/kubb/commit/77ec2fd6a2e9346667b70f31dc714ea1925fa68d)]:
  - @kubb/plugin-oas@4.18.5
  - @kubb/plugin-zod@4.18.5
  - @kubb/oas@4.18.5
  - @kubb/plugin-client@4.18.5
  - @kubb/plugin-ts@4.18.5
  - @kubb/core@4.18.5

## 4.18.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.4
  - @kubb/oas@4.18.4
  - @kubb/plugin-client@4.18.4
  - @kubb/plugin-oas@4.18.4
  - @kubb/plugin-ts@4.18.4
  - @kubb/plugin-zod@4.18.4

## 4.18.3

### Patch Changes

- Updated dependencies [[`5bff082`](https://github.com/kubb-labs/kubb/commit/5bff08211fb72476a6b8ffc703430ae4c6603ba5)]:
  - @kubb/plugin-ts@4.18.3
  - @kubb/plugin-client@4.18.3
  - @kubb/plugin-zod@4.18.3
  - @kubb/core@4.18.3
  - @kubb/oas@4.18.3
  - @kubb/plugin-oas@4.18.3

## 4.18.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.2
  - @kubb/oas@4.18.2
  - @kubb/plugin-client@4.18.2
  - @kubb/plugin-oas@4.18.2
  - @kubb/plugin-ts@4.18.2
  - @kubb/plugin-zod@4.18.2

## 4.18.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.1
  - @kubb/oas@4.18.1
  - @kubb/plugin-client@4.18.1
  - @kubb/plugin-oas@4.18.1
  - @kubb/plugin-ts@4.18.1
  - @kubb/plugin-zod@4.18.1

## 4.18.0

### Minor Changes

- [#2333](https://github.com/kubb-labs/kubb/pull/2333) [`ec5893e`](https://github.com/kubb-labs/kubb/commit/ec5893e056c67df2035f72492f54d1affc8f67b6) Thanks [@sebastianvitterso](https://github.com/sebastianvitterso)! - Add support for `staticClient` clients, with static methods (removing the need to instantiate the client before use)

### Patch Changes

- [#2330](https://github.com/kubb-labs/kubb/pull/2330) [`25f657a`](https://github.com/kubb-labs/kubb/commit/25f657a0076277a24932c2b977db252bd9108d77) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Updated tsdown from 0.18.4 to 0.19.0 and added `keepNames: true` in `outputOptions` for all packages. This preserves function and class names in bundled output, fixing React DevTools component inspection and improving debugging experience.

- Updated dependencies [[`ec5893e`](https://github.com/kubb-labs/kubb/commit/ec5893e056c67df2035f72492f54d1affc8f67b6), [`25f657a`](https://github.com/kubb-labs/kubb/commit/25f657a0076277a24932c2b977db252bd9108d77)]:
  - @kubb/plugin-client@4.18.0
  - @kubb/plugin-oas@4.18.0
  - @kubb/plugin-zod@4.18.0
  - @kubb/plugin-ts@4.18.0
  - @kubb/core@4.18.0
  - @kubb/oas@4.18.0

## 4.17.2

### Patch Changes

- [#2325](https://github.com/kubb-labs/kubb/pull/2325) [`6e15459`](https://github.com/kubb-labs/kubb/commit/6e154590905c6f626abbab35aa506054cccdf5b9) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fixed QueryKey and client function default values for array and union request body types. Previously, generated functions incorrectly used `= {}` as the default value for all optional parameters, causing TypeScript error TS2322 when the schema type was an array or a union with required fields. Now uses type-aware defaults: `[]` for arrays, `{}` for objects, and no default for unions without all-optional variants.

  Added shared `getDefaultValue()` utility function to `@kubb/oas` to determine appropriate default values based on schema type, eliminating code duplication across plugins.

- Updated dependencies [[`6e15459`](https://github.com/kubb-labs/kubb/commit/6e154590905c6f626abbab35aa506054cccdf5b9)]:
  - @kubb/oas@4.17.2
  - @kubb/plugin-client@4.17.2
  - @kubb/plugin-oas@4.17.2
  - @kubb/plugin-ts@4.17.2
  - @kubb/plugin-zod@4.17.2
  - @kubb/core@4.17.2

## 4.17.1

### Patch Changes

- Updated dependencies [[`6d7c8c0`](https://github.com/kubb-labs/kubb/commit/6d7c8c0a21bb88ca4df8637bec5bb017350a8b68)]:
  - @kubb/plugin-oas@4.17.1
  - @kubb/plugin-client@4.17.1
  - @kubb/plugin-ts@4.17.1
  - @kubb/plugin-zod@4.17.1
  - @kubb/core@4.17.1
  - @kubb/oas@4.17.1

## 4.17.0

### Patch Changes

- Updated dependencies [[`18d1a2b`](https://github.com/kubb-labs/kubb/commit/18d1a2b46eb519cdfe9eaa8ef9f4507688975f78), [`e6da3a1`](https://github.com/kubb-labs/kubb/commit/e6da3a18b75a1391b28637e10893d575782b8edb)]:
  - @kubb/core@4.17.0
  - @kubb/plugin-ts@4.17.0
  - @kubb/oas@4.17.0
  - @kubb/plugin-client@4.17.0
  - @kubb/plugin-oas@4.17.0
  - @kubb/plugin-zod@4.17.0

## 4.16.0

### Patch Changes

- Updated dependencies [[`f263a20`](https://github.com/kubb-labs/kubb/commit/f263a20f1f31707092e2aca8058875e979b8517e)]:
  - @kubb/core@4.16.0
  - @kubb/oas@4.16.0
  - @kubb/plugin-client@4.16.0
  - @kubb/plugin-oas@4.16.0
  - @kubb/plugin-ts@4.16.0
  - @kubb/plugin-zod@4.16.0

## 4.15.2

### Patch Changes

- [#2301](https://github.com/kubb-labs/kubb/pull/2301) [`dfcc4fc`](https://github.com/kubb-labs/kubb/commit/dfcc4fcaf80e31fad6e10d886fdf87b79fc2817d) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Standardize optional parameter handling across all query plugins and improve structural optionality detection.

  **Key improvements:**
  1. **Fixed `getASTParams` required field detection** - Now correctly checks parent schema's `required` array instead of calling `isOptional` on individual property schemas.
  2. **Added `isAllOptional` utility** - Recursively checks if a schema has no required fields, including composed schemas (allOf, anyOf, oneOf). Used for pathParams structural optionality detection.
  3. **Unified parameter optionality pattern** - All query plugins now use consistent approach:
     - Object-mode: Uses `optional` field with `allChildrenAreOptional` check
     - Non-object mode: Inlined optionality checks directly in parameter definitions
     - pathParams: Uses `isAllOptional` for complex schema compositions

  **Before:**

  ```typescript
  // Separate const variables
  const pathParamsOptional = typeSchemas.pathParams?.name ? isOptional(...) : false
  const dataOptional = typeSchemas.request?.name ? isOptional(...) : false

  return FunctionParams.factory({
    pathParams: { ..., optional: pathParamsOptional },
    data: { ..., optional: dataOptional },
  })
  ```

  **After:**

  ```typescript
  // Inlined checks with proper structural detection
  return FunctionParams.factory({
    pathParams: typeSchemas.pathParams?.name
      ? {
          mode: pathParamsType === 'object' ? 'object' : 'inlineSpread',
          children: getPathParams(...),
          default: (typeSchemas.pathParams?.name
            ? isAllOptional(typeSchemas.pathParams?.schema)
            : false) ? '{}' : undefined,
        }
      : undefined,
    data: typeSchemas.request?.name
      ? {
          type: typeSchemas.request?.name,
          optional: typeSchemas.request?.name
            ? isOptional(typeSchemas.request?.schema)
            : false,
        }
      : undefined,
  })
  ```

  This ensures consistent behavior across all plugins and better handling of complex OpenAPI schema compositions.

- Updated dependencies [[`dfcc4fc`](https://github.com/kubb-labs/kubb/commit/dfcc4fcaf80e31fad6e10d886fdf87b79fc2817d)]:
  - @kubb/oas@4.15.2
  - @kubb/plugin-client@4.15.2
  - @kubb/plugin-oas@4.15.2
  - @kubb/plugin-ts@4.15.2
  - @kubb/plugin-zod@4.15.2
  - @kubb/core@4.15.2

## 4.15.1

### Patch Changes

- [#2302](https://github.com/kubb-labs/kubb/pull/2302) [`01f095f`](https://github.com/kubb-labs/kubb/commit/01f095f226907b61dff96578f187e487979cc6bf) Thanks [@EricPierlotIdmog](https://github.com/EricPierlotIdmog)! - Add TContext generic to mutationOptions for proper onMutate context typing

- Updated dependencies [[`349a274`](https://github.com/kubb-labs/kubb/commit/349a274390adef38404be4fea5b54376f8d1dc40)]:
  - @kubb/plugin-ts@4.15.1
  - @kubb/plugin-client@4.15.1
  - @kubb/plugin-zod@4.15.1
  - @kubb/core@4.15.1
  - @kubb/oas@4.15.1
  - @kubb/plugin-oas@4.15.1

## 4.15.0

### Minor Changes

- [#2185](https://github.com/kubb-labs/kubb/pull/2185) [`4990f00`](https://github.com/kubb-labs/kubb/commit/4990f00c90367a5f1550ad4d54e76343a9c4d625) Thanks [@JoaoBrlt](https://github.com/JoaoBrlt)! - Add support for custom TanStack Query hook options.

### Patch Changes

- Updated dependencies [[`4990f00`](https://github.com/kubb-labs/kubb/commit/4990f00c90367a5f1550ad4d54e76343a9c4d625)]:
  - @kubb/core@4.15.0
  - @kubb/plugin-oas@4.15.0
  - @kubb/oas@4.15.0
  - @kubb/plugin-client@4.15.0
  - @kubb/plugin-ts@4.15.0
  - @kubb/plugin-zod@4.15.0

## 4.14.1

### Patch Changes

- Updated dependencies [[`f66a49e`](https://github.com/kubb-labs/kubb/commit/f66a49e1a44726a1e8887df59ce531474deec7db)]:
  - @kubb/plugin-ts@4.14.1
  - @kubb/plugin-client@4.14.1
  - @kubb/plugin-zod@4.14.1
  - @kubb/core@4.14.1
  - @kubb/oas@4.14.1
  - @kubb/plugin-oas@4.14.1

## 4.14.0

### Patch Changes

- Updated dependencies [[`092f78c`](https://github.com/kubb-labs/kubb/commit/092f78c7a8432468c57599b156e9b23337a38120)]:
  - @kubb/plugin-ts@4.14.0
  - @kubb/plugin-client@4.14.0
  - @kubb/plugin-zod@4.14.0
  - @kubb/core@4.14.0
  - @kubb/oas@4.14.0
  - @kubb/plugin-oas@4.14.0

## 4.13.1

### Patch Changes

- Updated dependencies [[`77f931f`](https://github.com/kubb-labs/kubb/commit/77f931ff4cfa03fec479e8337b5913acf3c58384)]:
  - @kubb/plugin-ts@4.13.1
  - @kubb/plugin-client@4.13.1
  - @kubb/plugin-zod@4.13.1
  - @kubb/core@4.13.1
  - @kubb/oas@4.13.1
  - @kubb/plugin-oas@4.13.1

## 4.13.0

### Patch Changes

- Updated dependencies [[`f5a38da`](https://github.com/kubb-labs/kubb/commit/f5a38da05b1bf0553ee523628f7bedcccda51d94)]:
  - @kubb/core@4.13.0
  - @kubb/oas@4.13.0
  - @kubb/plugin-client@4.13.0
  - @kubb/plugin-oas@4.13.0
  - @kubb/plugin-ts@4.13.0
  - @kubb/plugin-zod@4.13.0

## 4.12.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.15
  - @kubb/oas@4.12.15
  - @kubb/plugin-client@4.12.15
  - @kubb/plugin-oas@4.12.15
  - @kubb/plugin-ts@4.12.15
  - @kubb/plugin-zod@4.12.15

## 4.12.14

### Patch Changes

- Updated dependencies [[`be95612`](https://github.com/kubb-labs/kubb/commit/be95612729e185d2919f9bf36093a809acb28924)]:
  - @kubb/plugin-zod@4.12.14
  - @kubb/plugin-client@4.12.14
  - @kubb/core@4.12.14
  - @kubb/oas@4.12.14
  - @kubb/plugin-oas@4.12.14
  - @kubb/plugin-ts@4.12.14

## 4.12.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.13
  - @kubb/oas@4.12.13
  - @kubb/plugin-client@4.12.13
  - @kubb/plugin-oas@4.12.13
  - @kubb/plugin-ts@4.12.13
  - @kubb/plugin-zod@4.12.13

## 4.12.12

### Patch Changes

- Updated dependencies [[`6e15732`](https://github.com/kubb-labs/kubb/commit/6e15732cc3fe4a5ae386d3dcff41527930755cb6)]:
  - @kubb/oas@4.12.12
  - @kubb/plugin-client@4.12.12
  - @kubb/plugin-oas@4.12.12
  - @kubb/plugin-ts@4.12.12
  - @kubb/plugin-zod@4.12.12
  - @kubb/core@4.12.12

## 4.12.11

### Patch Changes

- Updated dependencies [[`5334e6e`](https://github.com/kubb-labs/kubb/commit/5334e6eca99856560c46a774e30f4ddc085edbb0)]:
  - @kubb/oas@4.12.11
  - @kubb/plugin-oas@4.12.11
  - @kubb/plugin-client@4.12.11
  - @kubb/plugin-ts@4.12.11
  - @kubb/plugin-zod@4.12.11
  - @kubb/core@4.12.11

## 4.12.10

### Patch Changes

- Updated dependencies [[`028f5e8`](https://github.com/kubb-labs/kubb/commit/028f5e85109853b1d9a10a17ff0d2d269975b61f)]:
  - @kubb/plugin-ts@4.12.10
  - @kubb/plugin-client@4.12.10
  - @kubb/plugin-zod@4.12.10
  - @kubb/core@4.12.10
  - @kubb/oas@4.12.10
  - @kubb/plugin-oas@4.12.10

## 4.12.9

### Patch Changes

- Updated dependencies [[`600053d`](https://github.com/kubb-labs/kubb/commit/600053db677dc6ba1b60c822d6dad23d6da60507)]:
  - @kubb/plugin-oas@4.12.9
  - @kubb/plugin-zod@4.12.9
  - @kubb/plugin-ts@4.12.9
  - @kubb/oas@4.12.9
  - @kubb/plugin-client@4.12.9
  - @kubb/core@4.12.9

## 4.12.8

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.8
  - @kubb/oas@4.12.8
  - @kubb/plugin-client@4.12.8
  - @kubb/plugin-oas@4.12.8
  - @kubb/plugin-ts@4.12.8
  - @kubb/plugin-zod@4.12.8

## 4.12.7

### Patch Changes

- Updated dependencies [[`03babc8`](https://github.com/kubb-labs/kubb/commit/03babc84964e3d5e8a294f8be55cdee55f106ecc), [`93b39af`](https://github.com/kubb-labs/kubb/commit/93b39aff5874c959ce1d3ee1203ea378a0cbe663)]:
  - @kubb/plugin-oas@4.12.7
  - @kubb/core@4.12.7
  - @kubb/plugin-client@4.12.7
  - @kubb/plugin-ts@4.12.7
  - @kubb/plugin-zod@4.12.7
  - @kubb/oas@4.12.7

## 4.12.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.6
  - @kubb/oas@4.12.6
  - @kubb/plugin-client@4.12.6
  - @kubb/plugin-oas@4.12.6
  - @kubb/plugin-ts@4.12.6
  - @kubb/plugin-zod@4.12.6

## 4.12.5

### Patch Changes

- Updated dependencies [[`f6e6ee4`](https://github.com/kubb-labs/kubb/commit/f6e6ee4402c4a0e5b130414ea45210432e20afcc)]:
  - @kubb/oas@4.12.5
  - @kubb/core@4.12.5
  - @kubb/plugin-client@4.12.5
  - @kubb/plugin-oas@4.12.5
  - @kubb/plugin-ts@4.12.5
  - @kubb/plugin-zod@4.12.5

## 4.12.4

### Patch Changes

- Updated dependencies [[`329cf02`](https://github.com/kubb-labs/kubb/commit/329cf021783d3e0f00d2597eefbc20487bfb5e23)]:
  - @kubb/plugin-oas@4.12.4
  - @kubb/plugin-client@4.12.4
  - @kubb/plugin-ts@4.12.4
  - @kubb/plugin-zod@4.12.4
  - @kubb/core@4.12.4
  - @kubb/oas@4.12.4

## 4.12.3

### Patch Changes

- Updated dependencies [[`a7608e0`](https://github.com/kubb-labs/kubb/commit/a7608e00af70dcc22e61eec80d931a94010cde5e)]:
  - @kubb/oas@4.12.3
  - @kubb/plugin-ts@4.12.3
  - @kubb/plugin-zod@4.12.3
  - @kubb/plugin-client@4.12.3
  - @kubb/plugin-oas@4.12.3
  - @kubb/core@4.12.3

## 4.12.2

### Patch Changes

- Updated dependencies [[`ca14aff`](https://github.com/kubb-labs/kubb/commit/ca14affdd51c47eba4012c64ae0528e284012536)]:
  - @kubb/plugin-ts@4.12.2
  - @kubb/plugin-client@4.12.2
  - @kubb/plugin-zod@4.12.2
  - @kubb/core@4.12.2
  - @kubb/oas@4.12.2
  - @kubb/plugin-oas@4.12.2

## 4.12.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.1
  - @kubb/oas@4.12.1
  - @kubb/plugin-client@4.12.1
  - @kubb/plugin-oas@4.12.1
  - @kubb/plugin-ts@4.12.1
  - @kubb/plugin-zod@4.12.1

## 4.12.0

### Patch Changes

- Updated dependencies [[`d16354c`](https://github.com/kubb-labs/kubb/commit/d16354c4afc013e47b0ee935efdc526d908de617)]:
  - @kubb/core@4.12.0
  - @kubb/plugin-client@4.12.0
  - @kubb/plugin-oas@4.12.0
  - @kubb/plugin-ts@4.12.0
  - @kubb/plugin-zod@4.12.0
  - @kubb/oas@4.12.0

## 4.11.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.11.3
  - @kubb/oas@4.11.3
  - @kubb/plugin-client@4.11.3
  - @kubb/plugin-oas@4.11.3
  - @kubb/plugin-ts@4.11.3
  - @kubb/plugin-zod@4.11.3

## 4.11.2

### Patch Changes

- Updated dependencies [[`c71df32`](https://github.com/kubb-labs/kubb/commit/c71df32646b1f4dbfa0d94f2f411ae114e0afac4)]:
  - @kubb/oas@4.11.2
  - @kubb/plugin-client@4.11.2
  - @kubb/plugin-oas@4.11.2
  - @kubb/plugin-ts@4.11.2
  - @kubb/plugin-zod@4.11.2
  - @kubb/core@4.11.2

## 4.11.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.11.1
  - @kubb/oas@4.11.1
  - @kubb/plugin-client@4.11.1
  - @kubb/plugin-oas@4.11.1
  - @kubb/plugin-ts@4.11.1
  - @kubb/plugin-zod@4.11.1

## 4.11.0

### Patch Changes

- Updated dependencies [[`51dd885`](https://github.com/kubb-labs/kubb/commit/51dd88584f6f4f5c572808a62aaf4c197701dbf5), [`c3c210f`](https://github.com/kubb-labs/kubb/commit/c3c210f48c061a0612aec0a8f3f12cd9e50f4483)]:
  - @kubb/plugin-ts@4.11.0
  - @kubb/plugin-oas@4.11.0
  - @kubb/plugin-zod@4.11.0
  - @kubb/plugin-client@4.11.0
  - @kubb/core@4.11.0
  - @kubb/oas@4.11.0

## 4.10.1

### Patch Changes

- Updated dependencies [[`6b6c13d`](https://github.com/kubb-labs/kubb/commit/6b6c13d2cf23ad056879cb66cd81995fd43def11)]:
  - @kubb/core@4.10.1
  - @kubb/plugin-client@4.10.1
  - @kubb/plugin-oas@4.10.1
  - @kubb/plugin-ts@4.10.1
  - @kubb/plugin-zod@4.10.1
  - @kubb/oas@4.10.1

## 4.10.0

### Patch Changes

- Updated dependencies [[`b240890`](https://github.com/kubb-labs/kubb/commit/b240890fde6369293a076f031a826ed7455c73e8)]:
  - @kubb/plugin-ts@4.10.0
  - @kubb/plugin-client@4.10.0
  - @kubb/plugin-zod@4.10.0
  - @kubb/core@4.10.0
  - @kubb/oas@4.10.0
  - @kubb/plugin-oas@4.10.0

## 4.9.4

### Patch Changes

- Updated dependencies [[`e71c931`](https://github.com/kubb-labs/kubb/commit/e71c93110ec19e830a068e8343aaf7cfcce5ef0c)]:
  - @kubb/plugin-oas@4.9.4
  - @kubb/plugin-client@4.9.4
  - @kubb/plugin-ts@4.9.4
  - @kubb/plugin-zod@4.9.4
  - @kubb/core@4.9.4
  - @kubb/oas@4.9.4

## 4.9.3

### Patch Changes

- [#2134](https://github.com/kubb-labs/kubb/pull/2134) [`a090240`](https://github.com/kubb-labs/kubb/commit/a090240c565939609c331d7f74107e53e264b6f3) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix `mutation: false` option being ignored in query plugins

  When `mutation: false` was set in plugin configuration, mutation hooks were still being generated. This has been fixed by:
  - Adding explicit `mutation === false` check in plugin initialization before setting defaults
  - Adding `options.mutation !== false` guard to `isMutation` condition in mutation generators
  - Fixing vitest configs to support `#mocks` import alias via `tsconfigPaths` plugin

  Example:

  ```typescript
  pluginReactQuery({
    mutation: false, // Now properly prevents mutation hook generation
    query: true, // Only generates queryOptions
  });
  ```

- Updated dependencies []:
  - @kubb/core@4.9.3
  - @kubb/oas@4.9.3
  - @kubb/plugin-client@4.9.3
  - @kubb/plugin-oas@4.9.3
  - @kubb/plugin-ts@4.9.3
  - @kubb/plugin-zod@4.9.3

## 4.9.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.2
  - @kubb/oas@4.9.2
  - @kubb/plugin-client@4.9.2
  - @kubb/plugin-oas@4.9.2
  - @kubb/plugin-ts@4.9.2
  - @kubb/plugin-zod@4.9.2

## 4.9.1

### Patch Changes

- [#2125](https://github.com/kubb-labs/kubb/pull/2125) [`d883c78`](https://github.com/kubb-labs/kubb/commit/d883c78d3937bcc697ba4b2663943314b51bc735) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix `clientType: 'class'` compatibility with query plugins. Query plugins now automatically detect when `clientType: 'class'` is set and generate their own inline function-based clients, allowing class-based clients and query hooks to coexist in the same configuration.

  Previously, when `@kubb/plugin-client` was configured with `clientType: 'class'`, query plugins would fail because they expected function-based clients but attempted to import non-existent class methods.

- Updated dependencies []:
  - @kubb/core@4.9.1
  - @kubb/oas@4.9.1
  - @kubb/plugin-client@4.9.1
  - @kubb/plugin-oas@4.9.1
  - @kubb/plugin-ts@4.9.1
  - @kubb/plugin-zod@4.9.1

## 4.9.0

### Patch Changes

- Updated dependencies [[`a1dc709`](https://github.com/kubb-labs/kubb/commit/a1dc709f21c29ad02260c7ac20058010afd1cb09)]:
  - @kubb/plugin-client@4.9.0
  - @kubb/core@4.9.0
  - @kubb/oas@4.9.0
  - @kubb/plugin-oas@4.9.0
  - @kubb/plugin-ts@4.9.0
  - @kubb/plugin-zod@4.9.0

## 4.8.1

### Patch Changes

- Updated dependencies [[`b5a7a43`](https://github.com/kubb-labs/kubb/commit/b5a7a43d444d5b5f678a5b0231f8edfb4aa5d5b9)]:
  - @kubb/plugin-client@4.8.1
  - @kubb/core@4.8.1
  - @kubb/oas@4.8.1
  - @kubb/plugin-oas@4.8.1
  - @kubb/plugin-ts@4.8.1
  - @kubb/plugin-zod@4.8.1

## 4.8.0

### Patch Changes

- Updated dependencies [[`9753dfa`](https://github.com/kubb-labs/kubb/commit/9753dfafc8f468d1f865896ed50341a577dfefba)]:
  - @kubb/plugin-zod@4.8.0
  - @kubb/plugin-client@4.8.0
  - @kubb/core@4.8.0
  - @kubb/oas@4.8.0
  - @kubb/plugin-oas@4.8.0
  - @kubb/plugin-ts@4.8.0

## 4.7.4

### Patch Changes

- Updated dependencies [[`93e6d79`](https://github.com/kubb-labs/kubb/commit/93e6d797f96562c0eda33f2dd99183e861b40934)]:
  - @kubb/plugin-oas@4.7.4
  - @kubb/plugin-client@4.7.4
  - @kubb/plugin-ts@4.7.4
  - @kubb/plugin-zod@4.7.4
  - @kubb/core@4.7.4
  - @kubb/oas@4.7.4

## 4.7.3

### Patch Changes

- Updated dependencies [[`187ae52`](https://github.com/kubb-labs/kubb/commit/187ae520791b14962712a23671952c3ca9c92f3f)]:
  - @kubb/plugin-oas@4.7.3
  - @kubb/plugin-client@4.7.3
  - @kubb/plugin-ts@4.7.3
  - @kubb/plugin-zod@4.7.3
  - @kubb/core@4.7.3
  - @kubb/oas@4.7.3

## 4.7.2

### Patch Changes

- Updated dependencies [[`8ed9785`](https://github.com/kubb-labs/kubb/commit/8ed978504ba3f43494186ea9fc434c082c6558bc)]:
  - @kubb/plugin-client@4.7.2
  - @kubb/core@4.7.2
  - @kubb/oas@4.7.2
  - @kubb/plugin-oas@4.7.2
  - @kubb/plugin-ts@4.7.2
  - @kubb/plugin-zod@4.7.2

## 4.7.1

### Patch Changes

- [#2069](https://github.com/kubb-labs/kubb/pull/2069) [`fc25294`](https://github.com/kubb-labs/kubb/commit/fc252940ff249bbd201cd620761af56598b021ef) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix `buildFormData` being generated twice in config.ts when using query plugins together with plugin-client. Query plugins now check for plugin-client presence before adding config.ts file to avoid duplication.

- Updated dependencies []:
  - @kubb/core@4.7.1
  - @kubb/oas@4.7.1
  - @kubb/plugin-client@4.7.1
  - @kubb/plugin-oas@4.7.1
  - @kubb/plugin-ts@4.7.1
  - @kubb/plugin-zod@4.7.1

## 4.7.0

### Minor Changes

- [#2049](https://github.com/kubb-labs/kubb/pull/2049) [`e7c2ab9`](https://github.com/kubb-labs/kubb/commit/e7c2ab90297aa62fb723acf432b43c7330798a62) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add support for `nextParam` and `previousParam` in infinite queries with nested field access. This enables independent cursor extraction for bidirectional pagination using dot notation (e.g., `'pagination.next.id'`) or array paths (e.g., `['pagination', 'next', 'id']`). The existing `cursorParam` option is deprecated but remains functional for backward compatibility.

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.0
  - @kubb/oas@4.7.0
  - @kubb/plugin-client@4.7.0
  - @kubb/plugin-oas@4.7.0
  - @kubb/plugin-ts@4.7.0
  - @kubb/plugin-zod@4.7.0

## 4.6.4

### Patch Changes

- Updated dependencies [[`a4de0c4`](https://github.com/kubb-labs/kubb/commit/a4de0c4613fdaff3562e63ba591bc3de465b6e46)]:
  - @kubb/plugin-zod@4.6.4
  - @kubb/plugin-client@4.6.4
  - @kubb/core@4.6.4
  - @kubb/oas@4.6.4
  - @kubb/plugin-oas@4.6.4
  - @kubb/plugin-ts@4.6.4

## 4.6.3

### Patch Changes

- Updated dependencies [[`28bc3f0`](https://github.com/kubb-labs/kubb/commit/28bc3f09198de696ee660a79f03841ad987b0c1d)]:
  - @kubb/plugin-client@4.6.3
  - @kubb/core@4.6.3
  - @kubb/oas@4.6.3
  - @kubb/plugin-oas@4.6.3
  - @kubb/plugin-ts@4.6.3
  - @kubb/plugin-zod@4.6.3

## 4.6.2

### Patch Changes

- Updated dependencies [[`7c8da51`](https://github.com/kubb-labs/kubb/commit/7c8da51bc7ecea48a839aeaff5d3a9848b5c568f)]:
  - @kubb/plugin-zod@4.6.2
  - @kubb/plugin-client@4.6.2
  - @kubb/core@4.6.2
  - @kubb/oas@4.6.2
  - @kubb/plugin-oas@4.6.2
  - @kubb/plugin-ts@4.6.2

## 4.6.1

### Patch Changes

- [#2052](https://github.com/kubb-labs/kubb/pull/2052) [`e344258`](https://github.com/kubb-labs/kubb/commit/e3442583f2272d1ca2bf5e3dd1cc438d19b33879) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix missing `buildFormData` import in query plugin generators when using `multipart/form-data` operations without `plugin-client`

- Updated dependencies []:
  - @kubb/core@4.6.1
  - @kubb/oas@4.6.1
  - @kubb/plugin-client@4.6.1
  - @kubb/plugin-oas@4.6.1
  - @kubb/plugin-ts@4.6.1
  - @kubb/plugin-zod@4.6.1

## 4.6.0

### Minor Changes

- [#2036](https://github.com/kubb-labs/kubb/pull/2036) [`c3e34b7`](https://github.com/kubb-labs/kubb/commit/c3e34b753761beb2a328726341120de361647020) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add support for `useSuspenseInfiniteQuery` hook generation

  This release adds support for generating `useSuspenseInfiniteQuery` hooks, enabling React Suspense with infinite queries in TanStack Query v5+.

  **New Features:**
  - Generate `useSuspenseInfiniteQuery` hooks when both `suspense` and `infinite` options are enabled
  - Support for both cursor-based and offset-based pagination
  - Full TypeScript type safety with proper generics
  - Automatic validation of required query parameters and response fields

  **Usage:**

  ```typescript
  pluginReactQuery({
    suspense: {},
    infinite: {
      queryParam: "pageSize",
      initialPageParam: 0,
      cursorParam: "nextCursor", // optional
    },
  });
  ```

  This will generate hooks like `useFindPetsByTagsSuspenseInfinite` alongside the existing query hooks.

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.0
  - @kubb/oas@4.6.0
  - @kubb/plugin-client@4.6.0
  - @kubb/plugin-oas@4.6.0
  - @kubb/plugin-ts@4.6.0
  - @kubb/plugin-zod@4.6.0

## 4.5.15

### Patch Changes

- Updated dependencies [[`ea8c36e`](https://github.com/kubb-labs/kubb/commit/ea8c36e4af652726676ff10d2bfbdc4a3b6a9a38)]:
  - @kubb/plugin-client@4.5.15
  - @kubb/core@4.5.15
  - @kubb/oas@4.5.15
  - @kubb/plugin-oas@4.5.15
  - @kubb/plugin-ts@4.5.15
  - @kubb/plugin-zod@4.5.15

## 4.5.14

### Patch Changes

- [#2035](https://github.com/kubb-labs/kubb/pull/2035) [`c09550b`](https://github.com/kubb-labs/kubb/commit/c09550bc68baf001a82df1b130f6144c665f238c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support arrays in multipart/form-data
  - Added `buildFormData` utility function to properly handle arrays in multipart/form-data requests
  - Fixed array iteration to use `for...of` instead of `for...in` to correctly iterate over array values
  - Added Date object handling with automatic ISO string conversion
  - Filter out null/undefined array elements to prevent them from becoming string literals in FormData
  - Improved type safety with early returns in appendData function
  - Added `upsertFile` method to PluginContext for idempotent file operations
  - Ensured consistent use of `upsertFile` across all query plugins for better file regeneration

- Updated dependencies [[`c09550b`](https://github.com/kubb-labs/kubb/commit/c09550bc68baf001a82df1b130f6144c665f238c)]:
  - @kubb/plugin-client@4.5.14
  - @kubb/core@4.5.14
  - @kubb/plugin-oas@4.5.14
  - @kubb/plugin-ts@4.5.14
  - @kubb/plugin-zod@4.5.14
  - @kubb/oas@4.5.14

## 4.5.13

### Patch Changes

- Updated dependencies [[`e33380f`](https://github.com/kubb-labs/kubb/commit/e33380f50fd377da057e260021261c9907269573)]:
  - @kubb/plugin-client@4.5.13
  - @kubb/core@4.5.13
  - @kubb/oas@4.5.13
  - @kubb/plugin-oas@4.5.13
  - @kubb/plugin-ts@4.5.13
  - @kubb/plugin-zod@4.5.13

## 4.5.12

### Patch Changes

- Updated dependencies [[`5018d73`](https://github.com/kubb-labs/kubb/commit/5018d73af605982bbcb76151fad560a102309a47), [`4e54238`](https://github.com/kubb-labs/kubb/commit/4e54238868b2e44aa98e3f3ef495a130e7d259dc), [`a9d1d7b`](https://github.com/kubb-labs/kubb/commit/a9d1d7be78d0d4d7d63831a287c6a13b254b6b91)]:
  - @kubb/plugin-client@4.5.12
  - @kubb/plugin-zod@4.5.12
  - @kubb/core@4.5.12
  - @kubb/oas@4.5.12
  - @kubb/plugin-oas@4.5.12
  - @kubb/plugin-ts@4.5.12

## 4.5.11

### Patch Changes

- [#2021](https://github.com/kubb-labs/kubb/pull/2021) [`8dd9b83`](https://github.com/kubb-labs/kubb/commit/8dd9b833a84c6984a8056f0f4170fe60360b9ca7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - upgrade to have latest react-fabric version

- Updated dependencies [[`8dd9b83`](https://github.com/kubb-labs/kubb/commit/8dd9b833a84c6984a8056f0f4170fe60360b9ca7)]:
  - @kubb/plugin-client@4.5.11
  - @kubb/plugin-oas@4.5.11
  - @kubb/plugin-ts@4.5.11
  - @kubb/core@4.5.11
  - @kubb/plugin-zod@4.5.11
  - @kubb/oas@4.5.11

## 4.5.10

### Patch Changes

- Updated dependencies [[`77e00a5`](https://github.com/kubb-labs/kubb/commit/77e00a5ab689d38e432ed06f3c56aaa3019686d5)]:
  - @kubb/plugin-client@4.5.10
  - @kubb/core@4.5.10
  - @kubb/oas@4.5.10
  - @kubb/plugin-oas@4.5.10
  - @kubb/plugin-ts@4.5.10
  - @kubb/plugin-zod@4.5.10

## 4.5.9

### Patch Changes

- Updated dependencies [[`b334be1`](https://github.com/kubb-labs/kubb/commit/b334be118a3e54f3e76713edc6bfe6a562b10084)]:
  - @kubb/plugin-oas@4.5.9
  - @kubb/plugin-ts@4.5.9
  - @kubb/oas@4.5.9
  - @kubb/plugin-client@4.5.9
  - @kubb/plugin-zod@4.5.9
  - @kubb/core@4.5.9

## 4.5.8

### Patch Changes

- [#1997](https://github.com/kubb-labs/kubb/pull/1997) [`3fb940e`](https://github.com/kubb-labs/kubb/commit/3fb940e71db28d548fe60bbcb1d5282276098129) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - - add configurable `bundle` option defaulting to false so generated clients re-use `@kubb/plugin-client/clients/*` by default
  - keep `.kubb/fetch.ts` bundling available when explicitly enabling the option for Kubb v4.5 compatibility
  - align `@kubb/plugin-{react,vue,solid,svelte}-query` and `@kubb/plugin-swr` defaults to the shared runtime while exposing the same opt-in bundling flag
- Updated dependencies [[`3fb940e`](https://github.com/kubb-labs/kubb/commit/3fb940e71db28d548fe60bbcb1d5282276098129)]:
  - @kubb/plugin-client@4.5.8
  - @kubb/core@4.5.8
  - @kubb/oas@4.5.8
  - @kubb/plugin-oas@4.5.8
  - @kubb/plugin-ts@4.5.8
  - @kubb/plugin-zod@4.5.8

## 4.5.7

### Patch Changes

- [`40e29ca`](https://github.com/kubb-labs/kubb/commit/40e29ca67ab79e15523cfda8ae648cb0aa2712f9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of fixed fabric version

- Updated dependencies [[`40e29ca`](https://github.com/kubb-labs/kubb/commit/40e29ca67ab79e15523cfda8ae648cb0aa2712f9)]:
  - @kubb/plugin-client@4.5.7
  - @kubb/plugin-oas@4.5.7
  - @kubb/plugin-zod@4.5.7
  - @kubb/plugin-ts@4.5.7
  - @kubb/core@4.5.7
  - @kubb/oas@4.5.7

## 4.5.6

### Patch Changes

- Updated dependencies [[`613ad38`](https://github.com/kubb-labs/kubb/commit/613ad381a8d73dd3815eb72d7cd32da2290d3203)]:
  - @kubb/core@4.5.6
  - @kubb/plugin-client@4.5.6
  - @kubb/plugin-oas@4.5.6
  - @kubb/plugin-ts@4.5.6
  - @kubb/plugin-zod@4.5.6
  - @kubb/oas@4.5.6

## 4.5.5

### Patch Changes

- Updated dependencies [[`ec21400`](https://github.com/kubb-labs/kubb/commit/ec21400d90c7e6cdf93485db30ca23624d652ec8)]:
  - @kubb/core@4.5.5
  - @kubb/plugin-client@4.5.5
  - @kubb/plugin-oas@4.5.5
  - @kubb/plugin-ts@4.5.5
  - @kubb/plugin-zod@4.5.5
  - @kubb/oas@4.5.5

## 4.5.4

### Patch Changes

- Updated dependencies [[`f81d4f1`](https://github.com/kubb-labs/kubb/commit/f81d4f133b302e6fbc03787fa4be40806066acc7)]:
  - @kubb/core@4.5.4
  - @kubb/plugin-client@4.5.4
  - @kubb/plugin-oas@4.5.4
  - @kubb/plugin-ts@4.5.4
  - @kubb/plugin-zod@4.5.4
  - @kubb/oas@4.5.4

## 4.5.3

### Patch Changes

- Updated dependencies [[`7c6235d`](https://github.com/kubb-labs/kubb/commit/7c6235da0bdd6a61091ef296f80f9bc136fcf7d2)]:
  - @kubb/plugin-oas@4.5.3
  - @kubb/plugin-client@4.5.3
  - @kubb/plugin-ts@4.5.3
  - @kubb/plugin-zod@4.5.3
  - @kubb/core@4.5.3
  - @kubb/oas@4.5.3

## 4.5.2

### Patch Changes

- Updated dependencies [[`56207b9`](https://github.com/kubb-labs/kubb/commit/56207b9b36cad9ccef190fe68716c3d78bb257c8)]:
  - @kubb/core@4.5.2
  - @kubb/plugin-client@4.5.2
  - @kubb/plugin-oas@4.5.2
  - @kubb/plugin-ts@4.5.2
  - @kubb/plugin-zod@4.5.2
  - @kubb/oas@4.5.2

## 4.5.1

### Patch Changes

- Updated dependencies [[`39b713a`](https://github.com/kubb-labs/kubb/commit/39b713aaa9917a5d9def277a0215f14e28f3c67f)]:
  - @kubb/plugin-zod@4.5.1
  - @kubb/plugin-client@4.5.1
  - @kubb/core@4.5.1
  - @kubb/oas@4.5.1
  - @kubb/plugin-oas@4.5.1
  - @kubb/plugin-ts@4.5.1

## 4.5.0

### Minor Changes

- [#1970](https://github.com/kubb-labs/kubb/pull/1970) [`7152039`](https://github.com/kubb-labs/kubb/commit/71520392cde27ff58bcbead3930e8f3e38b3be86) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove @kubb dependencies

### Patch Changes

- Updated dependencies [[`2512b5f`](https://github.com/kubb-labs/kubb/commit/2512b5f8a8216e35886cf4aede9311150f6ba0e8), [`4c964fa`](https://github.com/kubb-labs/kubb/commit/4c964fa89bf0b9dceae615895a6153d4fe777974), [`2fc52bb`](https://github.com/kubb-labs/kubb/commit/2fc52bba8d537d8a50de1fd57656cdcf4aadbda1), [`7152039`](https://github.com/kubb-labs/kubb/commit/71520392cde27ff58bcbead3930e8f3e38b3be86)]:
  - @kubb/plugin-oas@4.5.0
  - @kubb/plugin-zod@4.5.0
  - @kubb/core@4.5.0
  - @kubb/plugin-client@4.5.0
  - @kubb/plugin-ts@4.5.0
  - @kubb/oas@4.5.0

## 4.4.1

### Patch Changes

- [#1963](https://github.com/kubb-labs/kubb/pull/1963) [`75d0730`](https://github.com/kubb-labs/kubb/commit/75d0730ac261332442a70ee056a0b91acc56db6d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Fabric to get latest changes

- Updated dependencies [[`75d0730`](https://github.com/kubb-labs/kubb/commit/75d0730ac261332442a70ee056a0b91acc56db6d)]:
  - @kubb/plugin-client@4.4.1
  - @kubb/plugin-oas@4.4.1
  - @kubb/plugin-zod@4.4.1
  - @kubb/plugin-ts@4.4.1
  - @kubb/core@4.4.1
  - @kubb/oas@4.4.1

## 4.4.0

### Minor Changes

- [#1961](https://github.com/kubb-labs/kubb/pull/1961) [`bed6f9c`](https://github.com/kubb-labs/kubb/commit/bed6f9cf482ad4bbd2119c9de38f1184227b82cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of Kubb react in favor of using `@kubb/react-fabric`

### Patch Changes

- Updated dependencies [[`25bf2e7`](https://github.com/kubb-labs/kubb/commit/25bf2e7f54feeaf2341701fee2a2a819ae8d143d), [`bed6f9c`](https://github.com/kubb-labs/kubb/commit/bed6f9cf482ad4bbd2119c9de38f1184227b82cc)]:
  - @kubb/core@4.4.0
  - @kubb/plugin-client@4.4.0
  - @kubb/plugin-oas@4.4.0
  - @kubb/plugin-zod@4.4.0
  - @kubb/plugin-ts@4.4.0
  - @kubb/oas@4.4.0

## 4.3.1

### Patch Changes

- [#1953](https://github.com/kubb-labs/kubb/pull/1953) [`6b6f5b0`](https://github.com/kubb-labs/kubb/commit/6b6f5b0d20ddc7b42b2fd9daf8cb1483d2c3af92) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - update PeerDependencies @kubb/react

- Updated dependencies [[`6b6f5b0`](https://github.com/kubb-labs/kubb/commit/6b6f5b0d20ddc7b42b2fd9daf8cb1483d2c3af92)]:
  - @kubb/plugin-client@4.3.1
  - @kubb/plugin-oas@4.3.1
  - @kubb/plugin-zod@4.3.1
  - @kubb/plugin-ts@4.3.1
  - @kubb/core@4.3.1
  - @kubb/oas@4.3.1
  - @kubb/react@4.3.1

## 4.3.0

### Patch Changes

- Updated dependencies [[`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c), [`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c), [`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c)]:
  - @kubb/plugin-oas@4.3.0
  - @kubb/plugin-zod@4.3.0
  - @kubb/plugin-ts@4.3.0
  - @kubb/plugin-client@4.3.0
  - @kubb/core@4.3.0
  - @kubb/oas@4.3.0
  - @kubb/react@4.3.0

## 4.2.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.2.2
  - @kubb/oas@4.2.2
  - @kubb/plugin-client@4.2.2
  - @kubb/plugin-oas@4.2.2
  - @kubb/plugin-ts@4.2.2
  - @kubb/plugin-zod@4.2.2
  - @kubb/react@4.2.2

## 4.2.1

### Patch Changes

- Updated dependencies [[`945f689`](https://github.com/kubb-labs/kubb/commit/945f689c64371fa06aaa5772974420d712f17619)]:
  - @kubb/core@4.2.1
  - @kubb/plugin-client@4.2.1
  - @kubb/plugin-oas@4.2.1
  - @kubb/plugin-ts@4.2.1
  - @kubb/plugin-zod@4.2.1
  - @kubb/oas@4.2.1
  - @kubb/react@4.2.1

## 4.2.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.2.0
  - @kubb/oas@4.2.0
  - @kubb/plugin-client@4.2.0
  - @kubb/plugin-oas@4.2.0
  - @kubb/plugin-ts@4.2.0
  - @kubb/plugin-zod@4.2.0
  - @kubb/react@4.2.0

## 4.1.4

### Patch Changes

- Updated dependencies [[`8d7367d`](https://github.com/kubb-labs/kubb/commit/8d7367daa86b4cf7f9907cccf7cc5331b1eceb17)]:
  - @kubb/plugin-client@4.1.4
  - @kubb/core@4.1.4
  - @kubb/oas@4.1.4
  - @kubb/plugin-oas@4.1.4
  - @kubb/plugin-ts@4.1.4
  - @kubb/plugin-zod@4.1.4
  - @kubb/react@4.1.4

## 4.1.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.3
  - @kubb/oas@4.1.3
  - @kubb/plugin-client@4.1.3
  - @kubb/plugin-oas@4.1.3
  - @kubb/plugin-ts@4.1.3
  - @kubb/plugin-zod@4.1.3
  - @kubb/react@4.1.3

## 4.1.2

### Patch Changes

- [`acf033c`](https://github.com/kubb-labs/kubb/commit/acf033c7a2540741e57ab130c6ad94bcdbcf354c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - guard infinite hooks and streamline mutation typings

- Updated dependencies [[`0754cdb`](https://github.com/kubb-labs/kubb/commit/0754cdbcfba08b6de3940f26e265206a6597527a), [`acf033c`](https://github.com/kubb-labs/kubb/commit/acf033c7a2540741e57ab130c6ad94bcdbcf354c)]:
  - @kubb/plugin-zod@4.1.2
  - @kubb/core@4.1.2
  - @kubb/plugin-client@4.1.2
  - @kubb/plugin-oas@4.1.2
  - @kubb/plugin-ts@4.1.2
  - @kubb/react@4.1.2
  - @kubb/oas@4.1.2

## 4.1.1

### Patch Changes

- Updated dependencies [[`2c8882b`](https://github.com/kubb-labs/kubb/commit/2c8882ba3652dabc662660578072d9c0b9abd071)]:
  - @kubb/plugin-zod@4.1.1
  - @kubb/plugin-client@4.1.1
  - @kubb/core@4.1.1
  - @kubb/oas@4.1.1
  - @kubb/plugin-oas@4.1.1
  - @kubb/plugin-ts@4.1.1
  - @kubb/react@4.1.1

## 4.1.0

### Minor Changes

- [#1898](https://github.com/kubb-labs/kubb/pull/1898) [`3d037cc`](https://github.com/kubb-labs/kubb/commit/3d037cca86b7c8ae5ef21b816ff8a6e6e813d47f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add mutationOptions to react-query

### Patch Changes

- Updated dependencies [[`c70ef78`](https://github.com/kubb-labs/kubb/commit/c70ef78d1dd9479f9459a5dcb710505515e2c7c6)]:
  - @kubb/plugin-zod@4.1.0
  - @kubb/plugin-client@4.1.0
  - @kubb/core@4.1.0
  - @kubb/oas@4.1.0
  - @kubb/plugin-oas@4.1.0
  - @kubb/plugin-ts@4.1.0
  - @kubb/react@4.1.0

## 4.0.2

### Patch Changes

- Updated dependencies [[`fe675c6`](https://github.com/kubb-labs/kubb/commit/fe675c66ba624339bccfbba3ab75c8acadeca239)]:
  - @kubb/plugin-zod@4.0.2
  - @kubb/plugin-client@4.0.2
  - @kubb/core@4.0.2
  - @kubb/oas@4.0.2
  - @kubb/plugin-oas@4.0.2
  - @kubb/plugin-ts@4.0.2
  - @kubb/react@4.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [[`c531bb9`](https://github.com/kubb-labs/kubb/commit/c531bb9c898c8974c74a80e3c65ac3ea7229538b)]:
  - @kubb/plugin-ts@4.0.1
  - @kubb/plugin-client@4.0.1
  - @kubb/plugin-zod@4.0.1
  - @kubb/core@4.0.1
  - @kubb/oas@4.0.1
  - @kubb/plugin-oas@4.0.1
  - @kubb/react@4.0.1

## 4.0.0

### Patch Changes

- Updated dependencies [[`1468999`](https://github.com/kubb-labs/kubb/commit/1468999cbf23df2d4e7ab6debcaa9a7421b88bbb)]:
  - @kubb/core@4.0.0
  - @kubb/plugin-ts@4.0.0
  - @kubb/plugin-client@4.0.0
  - @kubb/plugin-oas@4.0.0
  - @kubb/plugin-zod@4.0.0
  - @kubb/react@4.0.0
  - @kubb/oas@4.0.0

## 3.18.3

### Patch Changes

- [#1858](https://github.com/kubb-labs/kubb/pull/1858) [`233ec07`](https://github.com/kubb-labs/kubb/commit/233ec076b12efca7feaf8e6f0df3d86bf103efb7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct generic for infiniteQuery(issue #1790)

- Updated dependencies []:
  - @kubb/core@3.18.3
  - @kubb/oas@3.18.3
  - @kubb/plugin-client@3.18.3
  - @kubb/plugin-oas@3.18.3
  - @kubb/plugin-ts@3.18.3
  - @kubb/plugin-zod@3.18.3
  - @kubb/react@3.18.3

## 3.18.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.18.2
  - @kubb/oas@3.18.2
  - @kubb/plugin-client@3.18.2
  - @kubb/plugin-oas@3.18.2
  - @kubb/plugin-ts@3.18.2
  - @kubb/plugin-zod@3.18.2
  - @kubb/react@3.18.2

## 3.18.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.18.1
  - @kubb/plugin-ts@3.18.1
  - @kubb/plugin-zod@3.18.1
  - @kubb/react@3.18.1
  - @kubb/plugin-client@3.18.1
  - @kubb/plugin-oas@3.18.1
  - @kubb/oas@3.18.1

## 3.17.1

### Patch Changes

- [`bc32858`](https://github.com/kubb-labs/kubb/commit/bc32858345c1c9a2ace82c64681443bf6ebc5352) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - resolve typescript error related to `queryClient` not having a default value

- Updated dependencies [[`5362b0f`](https://github.com/kubb-labs/kubb/commit/5362b0f93ee9fa2ca68d58de57c03d3573d2cdfb)]:
  - @kubb/core@3.17.1
  - @kubb/plugin-zod@3.17.1
  - @kubb/plugin-client@3.17.1
  - @kubb/plugin-oas@3.17.1
  - @kubb/plugin-ts@3.17.1
  - @kubb/react@3.17.1
  - @kubb/oas@3.17.1

## 3.17.0

### Patch Changes

- Updated dependencies [[`3352fae`](https://github.com/kubb-labs/kubb/commit/3352faebffe9f74e4cab58bb8e7e0bd3ef204227)]:
  - @kubb/plugin-client@3.17.0
  - @kubb/core@3.17.0
  - @kubb/oas@3.17.0
  - @kubb/plugin-oas@3.17.0
  - @kubb/plugin-ts@3.17.0
  - @kubb/plugin-zod@3.17.0
  - @kubb/react@3.17.0

## 3.16.4

### Patch Changes

- Updated dependencies [[`ce6ebfc`](https://github.com/kubb-labs/kubb/commit/ce6ebfc959229a92b9f779744d9f6556861a5ba1)]:
  - @kubb/plugin-zod@3.16.4
  - @kubb/plugin-client@3.16.4
  - @kubb/core@3.16.4
  - @kubb/oas@3.16.4
  - @kubb/plugin-oas@3.16.4
  - @kubb/plugin-ts@3.16.4
  - @kubb/react@3.16.4

## 3.16.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.16.3
  - @kubb/oas@3.16.3
  - @kubb/plugin-client@3.16.3
  - @kubb/plugin-oas@3.16.3
  - @kubb/plugin-ts@3.16.3
  - @kubb/plugin-zod@3.16.3
  - @kubb/react@3.16.3

## 3.16.2

### Patch Changes

- Updated dependencies [[`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7), [`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7), [`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7)]:
  - @kubb/plugin-client@3.16.2
  - @kubb/plugin-ts@3.16.2
  - @kubb/plugin-zod@3.16.2
  - @kubb/core@3.16.2
  - @kubb/oas@3.16.2
  - @kubb/plugin-oas@3.16.2
  - @kubb/react@3.16.2

## 3.16.1

### Patch Changes

- Updated dependencies [[`e51db4c`](https://github.com/kubb-labs/kubb/commit/e51db4c77b3bb7e044382d2b19400262e927cd3a)]:
  - @kubb/plugin-oas@3.16.1
  - @kubb/plugin-ts@3.16.1
  - @kubb/plugin-client@3.16.1
  - @kubb/plugin-zod@3.16.1
  - @kubb/core@3.16.1
  - @kubb/oas@3.16.1
  - @kubb/react@3.16.1

## 3.16.0

### Patch Changes

- Updated dependencies [[`c7360e8`](https://github.com/kubb-labs/kubb/commit/c7360e879436d035229ade7afc2f2870e0538a89)]:
  - @kubb/core@3.16.0
  - @kubb/oas@3.16.0
  - @kubb/plugin-oas@3.16.0
  - @kubb/plugin-client@3.16.0
  - @kubb/plugin-ts@3.16.0
  - @kubb/plugin-zod@3.16.0
  - @kubb/react@3.16.0

## 3.15.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.15.1
  - @kubb/oas@3.15.1
  - @kubb/plugin-client@3.15.1
  - @kubb/plugin-oas@3.15.1
  - @kubb/plugin-ts@3.15.1
  - @kubb/plugin-zod@3.15.1
  - @kubb/react@3.15.1

## 3.15.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.15.0
  - @kubb/oas@3.15.0
  - @kubb/plugin-client@3.15.0
  - @kubb/plugin-oas@3.15.0
  - @kubb/plugin-ts@3.15.0
  - @kubb/plugin-zod@3.15.0
  - @kubb/react@3.15.0

## 3.14.4

### Patch Changes

- Updated dependencies [[`18572ff`](https://github.com/kubb-labs/kubb/commit/18572ff28378e8ac9bee5157a71ab2cc7d89d612)]:
  - @kubb/plugin-oas@3.14.4
  - @kubb/plugin-client@3.14.4
  - @kubb/plugin-ts@3.14.4
  - @kubb/plugin-zod@3.14.4
  - @kubb/core@3.14.4
  - @kubb/oas@3.14.4
  - @kubb/react@3.14.4

## 3.14.3

### Patch Changes

- Updated dependencies [[`2376899`](https://github.com/kubb-labs/kubb/commit/2376899898e92483945e48c7bbca2398d3b8ac9c), [`2376899`](https://github.com/kubb-labs/kubb/commit/2376899898e92483945e48c7bbca2398d3b8ac9c), [`991249c`](https://github.com/kubb-labs/kubb/commit/991249c18e86c6ebdfef3912de44cbfaa81b6891)]:
  - @kubb/plugin-oas@3.14.3
  - @kubb/core@3.14.3
  - @kubb/plugin-client@3.14.3
  - @kubb/plugin-ts@3.14.3
  - @kubb/plugin-zod@3.14.3
  - @kubb/react@3.14.3
  - @kubb/oas@3.14.3

## 3.14.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.14.2
  - @kubb/oas@3.14.2
  - @kubb/plugin-client@3.14.2
  - @kubb/plugin-oas@3.14.2
  - @kubb/plugin-ts@3.14.2
  - @kubb/plugin-zod@3.14.2
  - @kubb/react@3.14.2

## 3.14.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.14.1
  - @kubb/plugin-ts@3.14.1
  - @kubb/plugin-zod@3.14.1
  - @kubb/react@3.14.1
  - @kubb/plugin-client@3.14.1
  - @kubb/plugin-oas@3.14.1
  - @kubb/oas@3.14.1

## 3.14.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.14.0
  - @kubb/oas@3.14.0
  - @kubb/plugin-client@3.14.0
  - @kubb/plugin-oas@3.14.0
  - @kubb/plugin-ts@3.14.0
  - @kubb/plugin-zod@3.14.0
  - @kubb/react@3.14.0

## 3.13.2

### Patch Changes

- Shadowed variables error when using `client`, use of `fetch` instead when an import to `@kubb/plugin-client/clients/axios` is needed.

- Updated dependencies []:
  - @kubb/plugin-client@3.13.2
  - @kubb/core@3.13.2
  - @kubb/plugin-oas@3.13.2
  - @kubb/plugin-ts@3.13.2
  - @kubb/plugin-zod@3.13.2
  - @kubb/react@3.13.2
  - @kubb/oas@3.13.2

## 3.13.1

### Patch Changes

- Updated dependencies [[`92e3e8c`](https://github.com/kubb-labs/kubb/commit/92e3e8c58e80cc36e4a2dc8fc83a089635e36562)]:
  - @kubb/plugin-client@3.13.1
  - @kubb/core@3.13.1
  - @kubb/oas@3.13.1
  - @kubb/plugin-oas@3.13.1
  - @kubb/plugin-ts@3.13.1
  - @kubb/plugin-zod@3.13.1
  - @kubb/react@3.13.1

## 3.13.0

### Patch Changes

- Updated dependencies [[`d875cd8`](https://github.com/kubb-labs/kubb/commit/d875cd81d443cb6258011b7f5fd918e220deaf53)]:
  - @kubb/plugin-zod@3.13.0
  - @kubb/plugin-ts@3.13.0
  - @kubb/plugin-client@3.13.0
  - @kubb/core@3.13.0
  - @kubb/oas@3.13.0
  - @kubb/plugin-oas@3.13.0
  - @kubb/react@3.13.0

## 3.12.2

### Patch Changes

- Updated dependencies [[`74e2203`](https://github.com/kubb-labs/kubb/commit/74e2203a91becf5728b18c979247075332dcb660)]:
  - @kubb/core@3.12.2
  - @kubb/plugin-client@3.12.2
  - @kubb/plugin-oas@3.12.2
  - @kubb/plugin-ts@3.12.2
  - @kubb/plugin-zod@3.12.2
  - @kubb/react@3.12.2
  - @kubb/oas@3.12.2

## 3.12.1

### Patch Changes

- Updated dependencies [[`517fedc`](https://github.com/kubb-labs/kubb/commit/517fedc6e1adc748ae1768072bc6823c243bcde5)]:
  - @kubb/plugin-zod@3.12.1
  - @kubb/plugin-client@3.12.1
  - @kubb/core@3.12.1
  - @kubb/oas@3.12.1
  - @kubb/plugin-oas@3.12.1
  - @kubb/plugin-ts@3.12.1
  - @kubb/react@3.12.1

## 3.12.0

### Patch Changes

- Updated dependencies [[`7a9e6e7`](https://github.com/kubb-labs/kubb/commit/7a9e6e7b6bffa233c3c573ec5116e4c0dda7cce2), [`2ba42c5`](https://github.com/kubb-labs/kubb/commit/2ba42c5603e037b0a324c3b720e7b6505daf9acf)]:
  - @kubb/plugin-client@3.12.0
  - @kubb/plugin-zod@3.12.0
  - @kubb/core@3.12.0
  - @kubb/oas@3.12.0
  - @kubb/plugin-oas@3.12.0
  - @kubb/plugin-ts@3.12.0
  - @kubb/react@3.12.0

## 3.11.1

### Patch Changes

- Updated dependencies [[`5400e56`](https://github.com/kubb-labs/kubb/commit/5400e56fd866dbee721cd2dcbdb288088c58d990)]:
  - @kubb/plugin-zod@3.11.1
  - @kubb/plugin-client@3.11.1
  - @kubb/core@3.11.1
  - @kubb/oas@3.11.1
  - @kubb/plugin-oas@3.11.1
  - @kubb/plugin-ts@3.11.1
  - @kubb/react@3.11.1

## 3.11.0

### Patch Changes

- Updated dependencies [[`13189ee`](https://github.com/kubb-labs/kubb/commit/13189ee0c7b297cc42cf9a7d476780ff7e357efe), [`55de3d2`](https://github.com/kubb-labs/kubb/commit/55de3d2758ce4957882243ad70d3168d3c41ff40)]:
  - @kubb/plugin-zod@3.11.0
  - @kubb/plugin-oas@3.11.0
  - @kubb/plugin-client@3.11.0
  - @kubb/plugin-ts@3.11.0
  - @kubb/core@3.11.0
  - @kubb/oas@3.11.0
  - @kubb/react@3.11.0

## 3.10.15

### Patch Changes

- Updated dependencies [[`db73926`](https://github.com/kubb-labs/kubb/commit/db73926f46739e598244bedc52f466591b2d7320)]:
  - @kubb/plugin-ts@3.10.15
  - @kubb/plugin-client@3.10.15
  - @kubb/plugin-zod@3.10.15
  - @kubb/core@3.10.15
  - @kubb/oas@3.10.15
  - @kubb/plugin-oas@3.10.15
  - @kubb/react@3.10.15

## 3.10.14

### Patch Changes

- Updated dependencies [[`17ebfce`](https://github.com/kubb-labs/kubb/commit/17ebfce849874784aa0625310eae17c8574528b3)]:
  - @kubb/plugin-ts@3.10.14
  - @kubb/plugin-client@3.10.14
  - @kubb/plugin-zod@3.10.14
  - @kubb/core@3.10.14
  - @kubb/oas@3.10.14
  - @kubb/plugin-oas@3.10.14
  - @kubb/react@3.10.14

## 3.10.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.13
  - @kubb/oas@3.10.13
  - @kubb/plugin-client@3.10.13
  - @kubb/plugin-oas@3.10.13
  - @kubb/plugin-ts@3.10.13
  - @kubb/plugin-zod@3.10.13
  - @kubb/react@3.10.13

## 3.10.12

### Patch Changes

- Updated dependencies [[`90f78c2`](https://github.com/kubb-labs/kubb/commit/90f78c2bfbc77ec8838e8e82bc521e7b24cecf65)]:
  - @kubb/plugin-zod@3.10.12
  - @kubb/plugin-client@3.10.12
  - @kubb/core@3.10.12
  - @kubb/oas@3.10.12
  - @kubb/plugin-oas@3.10.12
  - @kubb/plugin-ts@3.10.12
  - @kubb/react@3.10.12

## 3.10.11

### Patch Changes

- Updated dependencies [[`bec329e`](https://github.com/kubb-labs/kubb/commit/bec329e79b7ff25f9b5289211e412b52b2a23492), [`e666e9a`](https://github.com/kubb-labs/kubb/commit/e666e9a4a038864f1d9e87a916108b291028b42b)]:
  - @kubb/plugin-zod@3.10.11
  - @kubb/plugin-oas@3.10.11
  - @kubb/plugin-client@3.10.11
  - @kubb/plugin-ts@3.10.11
  - @kubb/core@3.10.11
  - @kubb/oas@3.10.11
  - @kubb/react@3.10.11

## 3.10.10

### Patch Changes

- [`f76d641`](https://github.com/kubb-labs/kubb/commit/f76d6417341549e3800a5964561271c8cfd7b72b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - resolve typescript error

- Updated dependencies []:
  - @kubb/core@3.10.10
  - @kubb/oas@3.10.10
  - @kubb/plugin-oas@3.10.10
  - @kubb/plugin-ts@3.10.10
  - @kubb/plugin-zod@3.10.10
  - @kubb/react@3.10.10

## 3.10.9

### Patch Changes

- Updated dependencies [[`be0b8c2`](https://github.com/kubb-labs/kubb/commit/be0b8c27aee3f86bd29320fc008afe24f78856c4)]:
  - @kubb/plugin-zod@3.10.9
  - @kubb/core@3.10.9
  - @kubb/oas@3.10.9
  - @kubb/plugin-oas@3.10.9
  - @kubb/plugin-ts@3.10.9
  - @kubb/react@3.10.9

## 3.10.8

### Patch Changes

- Updated dependencies [[`23a6e72`](https://github.com/kubb-labs/kubb/commit/23a6e72c7288bb8385707f98ef5da6d4b0339016)]:
  - @kubb/plugin-oas@3.10.8
  - @kubb/plugin-ts@3.10.8
  - @kubb/plugin-zod@3.10.8
  - @kubb/core@3.10.8
  - @kubb/oas@3.10.8
  - @kubb/react@3.10.8

## 3.10.7

### Patch Changes

- Updated dependencies [[`f7d5447`](https://github.com/kubb-labs/kubb/commit/f7d54477b8d504a8f5237b70ff7978699556500f)]:
  - @kubb/core@3.10.7
  - @kubb/plugin-oas@3.10.7
  - @kubb/plugin-ts@3.10.7
  - @kubb/plugin-zod@3.10.7
  - @kubb/react@3.10.7
  - @kubb/oas@3.10.7

## 3.10.6

### Patch Changes

- Updated dependencies [[`7be571a`](https://github.com/kubb-labs/kubb/commit/7be571aa4ceffb2e18dff1e81b81efa37fef0cc3)]:
  - @kubb/plugin-oas@3.10.6
  - @kubb/plugin-ts@3.10.6
  - @kubb/plugin-zod@3.10.6
  - @kubb/core@3.10.6
  - @kubb/react@3.10.6
  - @kubb/fs@3.10.6
  - @kubb/oas@3.10.6

## 3.10.5

### Patch Changes

- Updated dependencies [[`4eba848`](https://github.com/kubb-labs/kubb/commit/4eba848da4ab06dbe6abd6f601a4963613db6339)]:
  - @kubb/plugin-oas@3.10.5
  - @kubb/plugin-ts@3.10.5
  - @kubb/plugin-zod@3.10.5
  - @kubb/core@3.10.5
  - @kubb/fs@3.10.5
  - @kubb/oas@3.10.5
  - @kubb/react@3.10.5

## 3.10.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.4
  - @kubb/fs@3.10.4
  - @kubb/oas@3.10.4
  - @kubb/plugin-oas@3.10.4
  - @kubb/plugin-ts@3.10.4
  - @kubb/plugin-zod@3.10.4
  - @kubb/react@3.10.4

## 3.10.3

### Patch Changes

- Updated dependencies [[`da564ab`](https://github.com/kubb-labs/kubb/commit/da564abbf8f8e830b42f3ea39f69bc3494e796c2)]:
  - @kubb/plugin-oas@3.10.3
  - @kubb/plugin-ts@3.10.3
  - @kubb/plugin-zod@3.10.3
  - @kubb/core@3.10.3
  - @kubb/fs@3.10.3
  - @kubb/oas@3.10.3
  - @kubb/react@3.10.3

## 3.10.2

### Patch Changes

- [#1679](https://github.com/kubb-labs/kubb/pull/1679) [`1d69719`](https://github.com/kubb-labs/kubb/commit/1d697190f5c698de985e499172904b4a85f44ee5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove generic TQueryData when using suspense

- Updated dependencies []:
  - @kubb/core@3.10.2
  - @kubb/fs@3.10.2
  - @kubb/oas@3.10.2
  - @kubb/plugin-oas@3.10.2
  - @kubb/plugin-ts@3.10.2
  - @kubb/plugin-zod@3.10.2
  - @kubb/react@3.10.2

## 3.10.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.1
  - @kubb/fs@3.10.1
  - @kubb/oas@3.10.1
  - @kubb/plugin-oas@3.10.1
  - @kubb/plugin-ts@3.10.1
  - @kubb/plugin-zod@3.10.1
  - @kubb/react@3.10.1

## 3.10.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.0
  - @kubb/fs@3.10.0
  - @kubb/oas@3.10.0
  - @kubb/plugin-oas@3.10.0
  - @kubb/plugin-ts@3.10.0
  - @kubb/plugin-zod@3.10.0
  - @kubb/react@3.10.0

## 3.9.5

### Patch Changes

- Updated dependencies [[`cd36453`](https://github.com/kubb-labs/kubb/commit/cd364531aff4fa0956584234bf04ad105c27baa7)]:
  - @kubb/plugin-oas@3.9.5
  - @kubb/plugin-ts@3.9.5
  - @kubb/plugin-zod@3.9.5
  - @kubb/core@3.9.5
  - @kubb/fs@3.9.5
  - @kubb/oas@3.9.5
  - @kubb/react@3.9.5

## 3.9.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.9.4
  - @kubb/fs@3.9.4
  - @kubb/oas@3.9.4
  - @kubb/plugin-oas@3.9.4
  - @kubb/plugin-ts@3.9.4
  - @kubb/plugin-zod@3.9.4
  - @kubb/react@3.9.4

## 3.9.3

### Patch Changes

- Updated dependencies [[`208da32`](https://github.com/kubb-labs/kubb/commit/208da32045557dbb32a739ea0031d67848e59928)]:
  - @kubb/plugin-ts@3.9.3
  - @kubb/plugin-zod@3.9.3
  - @kubb/core@3.9.3
  - @kubb/fs@3.9.3
  - @kubb/oas@3.9.3
  - @kubb/plugin-oas@3.9.3
  - @kubb/react@3.9.3

## 3.9.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.9.2
  - @kubb/fs@3.9.2
  - @kubb/oas@3.9.2
  - @kubb/plugin-oas@3.9.2
  - @kubb/plugin-ts@3.9.2
  - @kubb/plugin-zod@3.9.2
  - @kubb/react@3.9.2

## 3.9.1

### Patch Changes

- Updated dependencies [[`ea3f531`](https://github.com/kubb-labs/kubb/commit/ea3f531f9abacbfb4f046c48f927fab67c882253)]:
  - @kubb/plugin-zod@3.9.1
  - @kubb/plugin-ts@3.9.1
  - @kubb/core@3.9.1
  - @kubb/fs@3.9.1
  - @kubb/oas@3.9.1
  - @kubb/plugin-oas@3.9.1
  - @kubb/react@3.9.1

## 3.9.0

### Patch Changes

- Updated dependencies [[`f8cfede`](https://github.com/kubb-labs/kubb/commit/f8cfedee78bb3ff81ba0dcc8e68dc9172913dbe0)]:
  - @kubb/plugin-oas@3.9.0
  - @kubb/plugin-ts@3.9.0
  - @kubb/core@3.9.0
  - @kubb/plugin-zod@3.9.0
  - @kubb/react@3.9.0
  - @kubb/fs@3.9.0
  - @kubb/oas@3.9.0

## 3.8.1

### Patch Changes

- Updated dependencies [[`b6df4d9`](https://github.com/kubb-labs/kubb/commit/b6df4d90d28e310755fd282495426f035470a7d3)]:
  - @kubb/plugin-zod@3.8.1
  - @kubb/core@3.8.1
  - @kubb/fs@3.8.1
  - @kubb/oas@3.8.1
  - @kubb/plugin-oas@3.8.1
  - @kubb/plugin-ts@3.8.1
  - @kubb/react@3.8.1

## 3.8.0

### Patch Changes

- Updated dependencies [[`f7c5bb8`](https://github.com/kubb-labs/kubb/commit/f7c5bb8992c47333d8529e4494591c2029abd28a)]:
  - @kubb/react@3.8.0
  - @kubb/plugin-oas@3.8.0
  - @kubb/plugin-ts@3.8.0
  - @kubb/plugin-zod@3.8.0
  - @kubb/core@3.8.0
  - @kubb/fs@3.8.0
  - @kubb/oas@3.8.0

## 3.7.7

### Patch Changes

- Updated dependencies [[`1d415d7`](https://github.com/kubb-labs/kubb/commit/1d415d77370125c9110ea478850c7e8f4e36c13f)]:
  - @kubb/plugin-oas@3.7.7
  - @kubb/plugin-ts@3.7.7
  - @kubb/plugin-zod@3.7.7
  - @kubb/core@3.7.7
  - @kubb/fs@3.7.7
  - @kubb/oas@3.7.7
  - @kubb/react@3.7.7

## 3.7.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.6
  - @kubb/fs@3.7.6
  - @kubb/oas@3.7.6
  - @kubb/plugin-oas@3.7.6
  - @kubb/plugin-ts@3.7.6
  - @kubb/plugin-zod@3.7.6
  - @kubb/react@3.7.6

## 3.7.5

### Patch Changes

- [#1636](https://github.com/kubb-labs/kubb/pull/1636) [`de65de0`](https://github.com/kubb-labs/kubb/commit/de65de0f11faca9733f340b43875d7c72e048948) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support for custom QueryClient

- Updated dependencies []:
  - @kubb/core@3.7.5
  - @kubb/fs@3.7.5
  - @kubb/oas@3.7.5
  - @kubb/plugin-oas@3.7.5
  - @kubb/plugin-ts@3.7.5
  - @kubb/plugin-zod@3.7.5
  - @kubb/react@3.7.5

## 3.7.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.4
  - @kubb/fs@3.7.4
  - @kubb/oas@3.7.4
  - @kubb/plugin-oas@3.7.4
  - @kubb/plugin-ts@3.7.4
  - @kubb/plugin-zod@3.7.4
  - @kubb/react@3.7.4

## 3.7.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.3
  - @kubb/fs@3.7.3
  - @kubb/oas@3.7.3
  - @kubb/plugin-oas@3.7.3
  - @kubb/plugin-ts@3.7.3
  - @kubb/plugin-zod@3.7.3
  - @kubb/react@3.7.3

## 3.7.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.2
  - @kubb/fs@3.7.2
  - @kubb/oas@3.7.2
  - @kubb/plugin-oas@3.7.2
  - @kubb/plugin-ts@3.7.2
  - @kubb/plugin-zod@3.7.2
  - @kubb/react@3.7.2

## 3.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.1
  - @kubb/fs@3.7.1
  - @kubb/oas@3.7.1
  - @kubb/plugin-oas@3.7.1
  - @kubb/plugin-ts@3.7.1
  - @kubb/plugin-zod@3.7.1
  - @kubb/react@3.7.1

## 3.7.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.0
  - @kubb/fs@3.7.0
  - @kubb/oas@3.7.0
  - @kubb/plugin-oas@3.7.0
  - @kubb/plugin-ts@3.7.0
  - @kubb/plugin-zod@3.7.0
  - @kubb/react@3.7.0

## 3.6.5

### Patch Changes

- [`58b36f3`](https://github.com/kubb-labs/kubb/commit/58b36f3a82a3fa9178c1dafc5a15a9585de45802) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - TVariables set to void as default

- Updated dependencies [[`27739c3`](https://github.com/kubb-labs/kubb/commit/27739c350cd9406cb86fbe58e308ccd628e5635c)]:
  - @kubb/plugin-zod@3.6.5
  - @kubb/core@3.6.5
  - @kubb/fs@3.6.5
  - @kubb/oas@3.6.5
  - @kubb/plugin-oas@3.6.5
  - @kubb/plugin-ts@3.6.5
  - @kubb/react@3.6.5

## 3.6.4

### Patch Changes

- Updated dependencies [[`114716a`](https://github.com/kubb-labs/kubb/commit/114716ae2a4e93f8e41f8c7c03cd6b5d71620cec)]:
  - @kubb/oas@3.6.4
  - @kubb/plugin-oas@3.6.4
  - @kubb/plugin-ts@3.6.4
  - @kubb/plugin-zod@3.6.4
  - @kubb/core@3.6.4
  - @kubb/fs@3.6.4
  - @kubb/react@3.6.4

## 3.6.3

### Patch Changes

- [#1598](https://github.com/kubb-labs/kubb/pull/1598) [`3f1412d`](https://github.com/kubb-labs/kubb/commit/3f1412df21e6268ab1f701c9b77d6e31270a2abd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - allow override of mutation context with TypeScript generic

- Updated dependencies []:
  - @kubb/core@3.6.3
  - @kubb/fs@3.6.3
  - @kubb/oas@3.6.3
  - @kubb/plugin-oas@3.6.3
  - @kubb/plugin-ts@3.6.3
  - @kubb/plugin-zod@3.6.3
  - @kubb/react@3.6.3

## 3.6.2

### Patch Changes

- Updated dependencies [[`3069971`](https://github.com/kubb-labs/kubb/commit/3069971677df4c07da161e94eececf697e4f39d6)]:
  - @kubb/plugin-zod@3.6.2
  - @kubb/core@3.6.2
  - @kubb/fs@3.6.2
  - @kubb/oas@3.6.2
  - @kubb/plugin-oas@3.6.2
  - @kubb/plugin-ts@3.6.2
  - @kubb/react@3.6.2

## 3.6.1

### Patch Changes

- [#1582](https://github.com/kubb-labs/kubb/pull/1582) [`55170e1`](https://github.com/kubb-labs/kubb/commit/55170e1a2774331166516e0b969a70915883eea3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - validating the request using zod before making the HTTP call

- Updated dependencies []:
  - @kubb/core@3.6.1
  - @kubb/fs@3.6.1
  - @kubb/oas@3.6.1
  - @kubb/plugin-oas@3.6.1
  - @kubb/plugin-ts@3.6.1
  - @kubb/plugin-zod@3.6.1
  - @kubb/react@3.6.1

## 3.6.0

### Patch Changes

- Updated dependencies [[`a528a46`](https://github.com/kubb-labs/kubb/commit/a528a460dfaecba6b24f9411826942f1cb813e8b), [`e48aa64`](https://github.com/kubb-labs/kubb/commit/e48aa6483c023ac988f71a6642a797b09f67d177)]:
  - @kubb/plugin-zod@3.6.0
  - @kubb/oas@3.6.0
  - @kubb/plugin-oas@3.6.0
  - @kubb/plugin-ts@3.6.0
  - @kubb/core@3.6.0
  - @kubb/fs@3.6.0
  - @kubb/react@3.6.0

## 3.5.13

### Patch Changes

- Updated dependencies [[`09ed7ba`](https://github.com/kubb-labs/kubb/commit/09ed7ba9d585dabca249a0cddd18c8a0dce6f5e1)]:
  - @kubb/plugin-ts@3.5.13
  - @kubb/oas@3.5.13
  - @kubb/core@3.5.13
  - @kubb/plugin-zod@3.5.13
  - @kubb/react@3.5.13
  - @kubb/plugin-oas@3.5.13
  - @kubb/fs@3.5.13

## 3.5.12

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.12
  - @kubb/fs@3.5.12
  - @kubb/oas@3.5.12
  - @kubb/plugin-oas@3.5.12
  - @kubb/plugin-ts@3.5.12
  - @kubb/plugin-zod@3.5.12
  - @kubb/react@3.5.12

## 3.5.11

### Patch Changes

- [#1557](https://github.com/kubb-labs/kubb/pull/1557) [`860aeae`](https://github.com/kubb-labs/kubb/commit/860aeae0ed57d05a03d08560292bbddc26b83ba5) Thanks [@nicholaschiang](https://github.com/nicholaschiang)! - Including and excluding tags now matches any tag, instead of just the first one.

- Updated dependencies [[`860aeae`](https://github.com/kubb-labs/kubb/commit/860aeae0ed57d05a03d08560292bbddc26b83ba5)]:
  - @kubb/core@3.5.11
  - @kubb/fs@3.5.11
  - @kubb/oas@3.5.11
  - @kubb/plugin-oas@3.5.11
  - @kubb/plugin-ts@3.5.11
  - @kubb/plugin-zod@3.5.11
  - @kubb/react@3.5.11

## 3.5.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.10
  - @kubb/fs@3.5.10
  - @kubb/oas@3.5.10
  - @kubb/plugin-oas@3.5.10
  - @kubb/plugin-ts@3.5.10
  - @kubb/plugin-zod@3.5.10
  - @kubb/react@3.5.10

## 3.5.9

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.9
  - @kubb/fs@3.5.9
  - @kubb/oas@3.5.9
  - @kubb/plugin-oas@3.5.9
  - @kubb/plugin-ts@3.5.9
  - @kubb/plugin-zod@3.5.9
  - @kubb/react@3.5.9

## 3.5.8

### Patch Changes

- [`24d9e13`](https://github.com/kubb-labs/kubb/commit/24d9e131e360dcb31e16f8978f0c0cc226002288) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support custom `contentType` per plugin

- Updated dependencies [[`24d9e13`](https://github.com/kubb-labs/kubb/commit/24d9e131e360dcb31e16f8978f0c0cc226002288)]:
  - @kubb/plugin-oas@3.5.8
  - @kubb/plugin-zod@3.5.8
  - @kubb/plugin-ts@3.5.8
  - @kubb/core@3.5.8
  - @kubb/fs@3.5.8
  - @kubb/oas@3.5.8
  - @kubb/react@3.5.8

## 3.5.7

### Patch Changes

- Updated dependencies [[`3dec170`](https://github.com/kubb-labs/kubb/commit/3dec170dc38013bbcff625eff9de0a75da05f80e)]:
  - @kubb/react@3.5.7
  - @kubb/core@3.5.7
  - @kubb/fs@3.5.7
  - @kubb/oas@3.5.7
  - @kubb/plugin-oas@3.5.7
  - @kubb/plugin-ts@3.5.7
  - @kubb/plugin-zod@3.5.7

## 3.5.6

### Patch Changes

- [`76322c1`](https://github.com/kubb-labs/kubb/commit/76322c11d64e2be7d1b9d3dbf351f1f7cb322f48) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support custom client in options

- Updated dependencies []:
  - @kubb/core@3.5.6
  - @kubb/fs@3.5.6
  - @kubb/oas@3.5.6
  - @kubb/plugin-oas@3.5.6
  - @kubb/plugin-ts@3.5.6
  - @kubb/plugin-zod@3.5.6
  - @kubb/react@3.5.6

## 3.5.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.5
  - @kubb/fs@3.5.5
  - @kubb/oas@3.5.5
  - @kubb/plugin-oas@3.5.5
  - @kubb/plugin-ts@3.5.5
  - @kubb/plugin-zod@3.5.5
  - @kubb/react@3.5.5

## 3.5.4

### Patch Changes

- Updated dependencies [[`ce201f0`](https://github.com/kubb-labs/kubb/commit/ce201f0e4cac2236ba10dc020c29741ea62b28a5)]:
  - @kubb/plugin-zod@3.5.4
  - @kubb/core@3.5.4
  - @kubb/fs@3.5.4
  - @kubb/oas@3.5.4
  - @kubb/plugin-oas@3.5.4
  - @kubb/plugin-ts@3.5.4
  - @kubb/react@3.5.4

## 3.5.3

### Patch Changes

- [#1530](https://github.com/kubb-labs/kubb/pull/1530) [`babf1d5`](https://github.com/kubb-labs/kubb/commit/babf1d5a3feccdde43a3e28778f1f475f231dc9d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - allow exporting custom client fetch function in react-query

- Updated dependencies []:
  - @kubb/core@3.5.3
  - @kubb/fs@3.5.3
  - @kubb/oas@3.5.3
  - @kubb/plugin-oas@3.5.3
  - @kubb/plugin-ts@3.5.3
  - @kubb/plugin-zod@3.5.3
  - @kubb/react@3.5.3

## 3.5.2

### Patch Changes

- Updated dependencies [[`f5bae0d`](https://github.com/kubb-labs/kubb/commit/f5bae0db77f50fc11c504ab81bd077883346fd7e)]:
  - @kubb/plugin-oas@3.5.2
  - @kubb/plugin-ts@3.5.2
  - @kubb/plugin-zod@3.5.2
  - @kubb/core@3.5.2
  - @kubb/fs@3.5.2
  - @kubb/oas@3.5.2
  - @kubb/react@3.5.2

## 3.5.1

### Patch Changes

- Updated dependencies [[`967efeb`](https://github.com/kubb-labs/kubb/commit/967efeb16ced9eac0d2b1fb493b39d9b25afbafa), [`cd539c4`](https://github.com/kubb-labs/kubb/commit/cd539c403d8de72502ab49d51a63a58a76a5c2a2)]:
  - @kubb/core@3.5.1
  - @kubb/plugin-oas@3.5.1
  - @kubb/plugin-ts@3.5.1
  - @kubb/plugin-zod@3.5.1
  - @kubb/react@3.5.1
  - @kubb/fs@3.5.1
  - @kubb/oas@3.5.1

## 3.5.0

### Minor Changes

- [#1510](https://github.com/kubb-labs/kubb/pull/1510) [`d2b9643`](https://github.com/kubb-labs/kubb/commit/d2b96434da7b168f085d774f839c4ae32ab93977) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support banner with context for Oas

### Patch Changes

- Updated dependencies [[`d2b9643`](https://github.com/kubb-labs/kubb/commit/d2b96434da7b168f085d774f839c4ae32ab93977)]:
  - @kubb/plugin-oas@3.5.0
  - @kubb/plugin-zod@3.5.0
  - @kubb/plugin-ts@3.5.0
  - @kubb/core@3.5.0
  - @kubb/react@3.5.0
  - @kubb/fs@3.5.0
  - @kubb/oas@3.5.0

## 3.4.5

### Patch Changes

- Updated dependencies [[`b678aba`](https://github.com/kubb-labs/kubb/commit/b678abae84d0e0e17af1eaa818c47e15341cf67b)]:
  - @kubb/core@3.4.5
  - @kubb/plugin-oas@3.4.5
  - @kubb/plugin-ts@3.4.5
  - @kubb/plugin-zod@3.4.5
  - @kubb/react@3.4.5
  - @kubb/fs@3.4.5
  - @kubb/oas@3.4.5

## 3.4.4

### Patch Changes

- Updated dependencies [[`4f571fa`](https://github.com/kubb-labs/kubb/commit/4f571fa94b1dc39dbffd4c27496585843e2bbb7f)]:
  - @kubb/plugin-zod@3.4.4
  - @kubb/core@3.4.4
  - @kubb/fs@3.4.4
  - @kubb/oas@3.4.4
  - @kubb/plugin-oas@3.4.4
  - @kubb/plugin-ts@3.4.4
  - @kubb/react@3.4.4

## 3.4.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.3
  - @kubb/fs@3.4.3
  - @kubb/oas@3.4.3
  - @kubb/plugin-oas@3.4.3
  - @kubb/plugin-ts@3.4.3
  - @kubb/plugin-zod@3.4.3
  - @kubb/react@3.4.3

## 3.4.2

### Patch Changes

- [`c98130b`](https://github.com/kubb-labs/kubb/commit/c98130b1d79c9f38b214785f9950ee34376d18c5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - correct use of grouping for path and tags

- Updated dependencies [[`c98130b`](https://github.com/kubb-labs/kubb/commit/c98130b1d79c9f38b214785f9950ee34376d18c5), [`5febbe5`](https://github.com/kubb-labs/kubb/commit/5febbe5e6cd6e03b43ad2ef5da35ba25a7eb7559)]:
  - @kubb/plugin-oas@3.4.2
  - @kubb/plugin-zod@3.4.2
  - @kubb/plugin-ts@3.4.2
  - @kubb/core@3.4.2
  - @kubb/react@3.4.2
  - @kubb/fs@3.4.2
  - @kubb/oas@3.4.2

## 3.4.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.1
  - @kubb/fs@3.4.1
  - @kubb/oas@3.4.1
  - @kubb/plugin-oas@3.4.1
  - @kubb/plugin-ts@3.4.1
  - @kubb/plugin-zod@3.4.1
  - @kubb/react@3.4.1

## 3.4.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.0
  - @kubb/fs@3.4.0
  - @kubb/oas@3.4.0
  - @kubb/plugin-oas@3.4.0
  - @kubb/plugin-ts@3.4.0
  - @kubb/plugin-zod@3.4.0
  - @kubb/react@3.4.0

## 3.3.5

### Patch Changes

- [#1489](https://github.com/kubb-labs/kubb/pull/1489) [`fba76b6`](https://github.com/kubb-labs/kubb/commit/fba76b6e8cea2956bb11506b874e461d433493c0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - queryOptions with custom Error type

- Updated dependencies []:
  - @kubb/core@3.3.5
  - @kubb/fs@3.3.5
  - @kubb/oas@3.3.5
  - @kubb/plugin-oas@3.3.5
  - @kubb/plugin-ts@3.3.5
  - @kubb/plugin-zod@3.3.5
  - @kubb/react@3.3.5

## 3.3.4

### Patch Changes

- Updated dependencies [[`d8ffbfd`](https://github.com/kubb-labs/kubb/commit/d8ffbfdef7edf5ae7b4d3fd57e0a9388757d6c63)]:
  - @kubb/plugin-ts@3.3.4
  - @kubb/plugin-zod@3.3.4
  - @kubb/core@3.3.4
  - @kubb/fs@3.3.4
  - @kubb/oas@3.3.4
  - @kubb/plugin-oas@3.3.4
  - @kubb/react@3.3.4

## 3.3.3

### Patch Changes

- Updated dependencies [[`17011c8`](https://github.com/kubb-labs/kubb/commit/17011c80c60fd79c5b00b4f260fde27acb93f97f)]:
  - @kubb/react@3.3.3
  - @kubb/plugin-oas@3.3.3
  - @kubb/plugin-ts@3.3.3
  - @kubb/plugin-zod@3.3.3
  - @kubb/core@3.3.3
  - @kubb/fs@3.3.3
  - @kubb/oas@3.3.3

## 3.3.2

### Patch Changes

- Updated dependencies [[`fd3831e`](https://github.com/kubb-labs/kubb/commit/fd3831e090c0356280a3c17e9e1878e843705e60)]:
  - @kubb/react@3.3.2
  - @kubb/plugin-oas@3.3.2
  - @kubb/plugin-ts@3.3.2
  - @kubb/plugin-zod@3.3.2
  - @kubb/core@3.3.2
  - @kubb/fs@3.3.2
  - @kubb/oas@3.3.2

## 3.3.1

### Patch Changes

- Updated dependencies [[`9399093`](https://github.com/kubb-labs/kubb/commit/939909354c4413a4ac7ba9b68963e31230992006)]:
  - @kubb/plugin-zod@3.3.1
  - @kubb/core@3.3.1
  - @kubb/fs@3.3.1
  - @kubb/oas@3.3.1
  - @kubb/plugin-oas@3.3.1
  - @kubb/plugin-ts@3.3.1
  - @kubb/react@3.3.1

## 3.3.0

### Patch Changes

- Updated dependencies [[`ed08de3`](https://github.com/kubb-labs/kubb/commit/ed08de333ffc4a6de61707b3a0c2c9d647cd16fd), [`7de9eeb`](https://github.com/kubb-labs/kubb/commit/7de9eeb59a69a9cff6377ce3c7887d5641300749)]:
  - @kubb/plugin-ts@3.3.0
  - @kubb/plugin-zod@3.3.0
  - @kubb/core@3.3.0
  - @kubb/fs@3.3.0
  - @kubb/oas@3.3.0
  - @kubb/plugin-oas@3.3.0
  - @kubb/react@3.3.0

## 3.2.0

### Minor Changes

- [#1444](https://github.com/kubb-labs/kubb/pull/1444) [`d9c16d0`](https://github.com/kubb-labs/kubb/commit/d9c16d0086bf6f1e3590de01912f9b7d3ef430f8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `paramsCasing` to define casing for params

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.2.0
  - @kubb/fs@3.2.0
  - @kubb/oas@3.2.0
  - @kubb/plugin-oas@3.2.0
  - @kubb/plugin-ts@3.2.0
  - @kubb/plugin-zod@3.2.0
  - @kubb/react@3.2.0

## 3.1.0

### Minor Changes

- [#1441](https://github.com/kubb-labs/kubb/pull/1441) [`55cbb62`](https://github.com/kubb-labs/kubb/commit/55cbb62d9d7a4e08886dfb91b52e275254c2c4b1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Group API clients by path structure

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.1.0
  - @kubb/fs@3.1.0
  - @kubb/oas@3.1.0
  - @kubb/plugin-oas@3.1.0
  - @kubb/plugin-ts@3.1.0
  - @kubb/plugin-zod@3.1.0
  - @kubb/react@3.1.0

## 3.0.14

### Patch Changes

- Updated dependencies [[`c94ebdc`](https://github.com/kubb-labs/kubb/commit/c94ebdc08587eea345ae17e545168e4497999f4e)]:
  - @kubb/plugin-oas@3.0.14
  - @kubb/plugin-ts@3.0.14
  - @kubb/plugin-zod@3.0.14
  - @kubb/core@3.0.14
  - @kubb/fs@3.0.14
  - @kubb/oas@3.0.14
  - @kubb/react@3.0.14

## 3.0.13

### Patch Changes

- [`d2a69a3`](https://github.com/kubb-labs/kubb/commit/d2a69a3b11c02d2836081202c07954f8e49aef83) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - upgrade packges

- Updated dependencies [[`d2a69a3`](https://github.com/kubb-labs/kubb/commit/d2a69a3b11c02d2836081202c07954f8e49aef83)]:
  - @kubb/plugin-oas@3.0.13
  - @kubb/core@3.0.13
  - @kubb/oas@3.0.13
  - @kubb/fs@3.0.13
  - @kubb/plugin-ts@3.0.13
  - @kubb/plugin-zod@3.0.13
  - @kubb/react@3.0.13

## 3.0.12

### Patch Changes

- Updated dependencies [[`9f6de42`](https://github.com/kubb-labs/kubb/commit/9f6de4201b503f060a8c856be26918f8e07a84a6)]:
  - @kubb/plugin-zod@3.0.12
  - @kubb/core@3.0.12
  - @kubb/fs@3.0.12
  - @kubb/oas@3.0.12
  - @kubb/plugin-oas@3.0.12
  - @kubb/plugin-ts@3.0.12
  - @kubb/react@3.0.12

## 3.0.11

### Patch Changes

- Updated dependencies [[`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2), [`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2), [`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2)]:
  - @kubb/core@3.0.11
  - @kubb/plugin-oas@3.0.11
  - @kubb/plugin-ts@3.0.11
  - @kubb/plugin-zod@3.0.11
  - @kubb/react@3.0.11
  - @kubb/fs@3.0.11
  - @kubb/oas@3.0.11

## 3.0.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.10
  - @kubb/fs@3.0.10
  - @kubb/oas@3.0.10
  - @kubb/plugin-oas@3.0.10
  - @kubb/plugin-ts@3.0.10
  - @kubb/plugin-zod@3.0.10
  - @kubb/react@3.0.10

## 3.0.9

### Patch Changes

- Updated dependencies [[`260801e`](https://github.com/kubb-labs/kubb/commit/260801eb69155e25c28e7166e8f820d16e93ca96), [`260801e`](https://github.com/kubb-labs/kubb/commit/260801eb69155e25c28e7166e8f820d16e93ca96)]:
  - @kubb/core@3.0.9
  - @kubb/oas@3.0.9
  - @kubb/plugin-oas@3.0.9
  - @kubb/plugin-ts@3.0.9
  - @kubb/plugin-zod@3.0.9
  - @kubb/react@3.0.9
  - @kubb/fs@3.0.9

## 3.0.8

### Patch Changes

- Updated dependencies [[`569cff0`](https://github.com/kubb-labs/kubb/commit/569cff0a6402830870c3aab7210acdb123b17c48)]:
  - @kubb/plugin-zod@3.0.8
  - @kubb/core@3.0.8
  - @kubb/fs@3.0.8
  - @kubb/oas@3.0.8
  - @kubb/plugin-oas@3.0.8
  - @kubb/plugin-ts@3.0.8
  - @kubb/react@3.0.8

## 3.0.7

### Patch Changes

- Updated dependencies [[`ca3b862`](https://github.com/kubb-labs/kubb/commit/ca3b8624acd5a58b2a206362c943f549d7d778b3)]:
  - @kubb/core@3.0.7
  - @kubb/plugin-oas@3.0.7
  - @kubb/plugin-ts@3.0.7
  - @kubb/plugin-zod@3.0.7
  - @kubb/react@3.0.7
  - @kubb/fs@3.0.7
  - @kubb/oas@3.0.7

## 3.0.6

### Patch Changes

- Updated dependencies [[`fa04933`](https://github.com/kubb-labs/kubb/commit/fa049330f3c41fd148169b6483ca1bdaa223c715), [`b634bc9`](https://github.com/kubb-labs/kubb/commit/b634bc905fc660e270908d6ee09b01b7f3811bf5), [`a12aa73`](https://github.com/kubb-labs/kubb/commit/a12aa737cf9e5fe63f1b5347cde151de2a6e405e), [`a12aa73`](https://github.com/kubb-labs/kubb/commit/a12aa737cf9e5fe63f1b5347cde151de2a6e405e)]:
  - @kubb/react@3.0.6
  - @kubb/oas@3.0.6
  - @kubb/core@3.0.6
  - @kubb/plugin-oas@3.0.6
  - @kubb/plugin-ts@3.0.6
  - @kubb/plugin-zod@3.0.6
  - @kubb/fs@3.0.6

## 3.0.5

### Patch Changes

- Updated dependencies [[`23b8137`](https://github.com/kubb-labs/kubb/commit/23b8137bd69cbc896046a497dc4cbf7bf23d70ec)]:
  - @kubb/react@3.0.5
  - @kubb/plugin-oas@3.0.5
  - @kubb/plugin-ts@3.0.5
  - @kubb/plugin-zod@3.0.5
  - @kubb/core@3.0.5
  - @kubb/fs@3.0.5
  - @kubb/oas@3.0.5

## 3.0.4

### Patch Changes

- Updated dependencies [[`87f83c1`](https://github.com/kubb-labs/kubb/commit/87f83c191aed01ae4f46da797ba94090778f37a9)]:
  - @kubb/plugin-zod@3.0.4
  - @kubb/core@3.0.4
  - @kubb/fs@3.0.4
  - @kubb/oas@3.0.4
  - @kubb/plugin-oas@3.0.4
  - @kubb/plugin-ts@3.0.4
  - @kubb/react@3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [[`b3540fe`](https://github.com/kubb-labs/kubb/commit/b3540fe67e682bc367c2f39ca7595decab94a6aa)]:
  - @kubb/plugin-oas@3.0.3
  - @kubb/plugin-ts@3.0.3
  - @kubb/plugin-zod@3.0.3
  - @kubb/core@3.0.3
  - @kubb/fs@3.0.3
  - @kubb/oas@3.0.3
  - @kubb/react@3.0.3

## 3.0.2

### Patch Changes

- [#1382](https://github.com/kubb-labs/kubb/pull/1382) [`154e5d2`](https://github.com/kubb-labs/kubb/commit/154e5d2e00c0aaccb66d64b67a96cde53717cad9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove the requirement of `@kubb/plugin-client`

- Updated dependencies []:
  - @kubb/core@3.0.2
  - @kubb/fs@3.0.2
  - @kubb/oas@3.0.2
  - @kubb/plugin-oas@3.0.2
  - @kubb/plugin-ts@3.0.2
  - @kubb/plugin-zod@3.0.2
  - @kubb/react@3.0.2

## 3.0.1

### Patch Changes

- [#1374](https://github.com/kubb-labs/kubb/pull/1374) [`487d135`](https://github.com/kubb-labs/kubb/commit/487d135609b6279946931460dfd68432a5922f44) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - InfiniteData for react-query v5(disabled for v4)

- [#1374](https://github.com/kubb-labs/kubb/pull/1374) [`487d135`](https://github.com/kubb-labs/kubb/commit/487d135609b6279946931460dfd68432a5922f44) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - allow disabling `useQuery`

- Updated dependencies []:
  - @kubb/core@3.0.1
  - @kubb/fs@3.0.1
  - @kubb/oas@3.0.1
  - @kubb/plugin-oas@3.0.1
  - @kubb/plugin-ts@3.0.1
  - @kubb/plugin-zod@3.0.1
  - @kubb/react@3.0.1

## 3.0.0

### Major Changes

- [#1118](https://github.com/kubb-labs/kubb/pull/1118) [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Minimal support of node 20

- [#1274](https://github.com/kubb-labs/kubb/pull/1274) [`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of `extName` in every plugin in favour of one `output.extension`

- [#1276](https://github.com/kubb-labs/kubb/pull/1276) [`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of `group.output` in favour of `group.name`(no need to specify the output/root)

- [#1118](https://github.com/kubb-labs/kubb/pull/1118) [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of support of v4

- [#1118](https://github.com/kubb-labs/kubb/pull/1118) [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of swagger prefix packages in favour of @kubb/plugin-x

### Minor Changes

- [#1365](https://github.com/kubb-labs/kubb/pull/1365) [`a8d645c`](https://github.com/kubb-labs/kubb/commit/a8d645c6a2e1b823f28679d5d27c8166c44cc7e2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - allow to disable the generation of useQuery or createQuery hooks

- [`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - banner and footer for every file

- [#1259](https://github.com/kubb-labs/kubb/pull/1259) [`2c860f2`](https://github.com/kubb-labs/kubb/commit/2c860f2b8c49cda8ad08540cd3cbfbdd7c12632a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - 'generators' option for all plugins

- [#1183](https://github.com/kubb-labs/kubb/pull/1183) [`428f700`](https://github.com/kubb-labs/kubb/commit/428f700f2ef5527904cb0c7e9db5238fdcf1a3ca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support for TypeScript `strict` mode and use of data object for `mutationFn: async(data: {})`

- [#1205](https://github.com/kubb-labs/kubb/pull/1205) [`de16d9d`](https://github.com/kubb-labs/kubb/commit/de16d9dd7321199378058d6e33a07536db80c6c5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of 'variablesType'

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - output option for all plugins(KubbPlugin) to track the barrel exportType or the output root of every plugin

- [#1268](https://github.com/kubb-labs/kubb/pull/1268) [`3a756a6`](https://github.com/kubb-labs/kubb/commit/3a756a61a3000d642637a30fb342239d05a5e275) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of `enabled` based on optional params

- [`622073d`](https://github.com/kubb-labs/kubb/commit/622073d5223180f0945ef0919dc3df841359019f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of `baseURL` to override the default baseURL in every call

- [#1358](https://github.com/kubb-labs/kubb/pull/1358) [`4db1509`](https://github.com/kubb-labs/kubb/commit/4db150923c5fee6dc952779880a13c8d4c0245b5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `paramsType` to change the amount of parameters when calling a query

- [#1247](https://github.com/kubb-labs/kubb/pull/1247) [`be4ef89`](https://github.com/kubb-labs/kubb/commit/be4ef897a6b5501ba5064ff1b0b21d7191479122) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of MutationKeys for `useMutation`

- [`a0d31a7`](https://github.com/kubb-labs/kubb/commit/a0d31a7bd390f7fe96a6ec03735150049672f02f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support for cancellation of queries with the help of `signal`

### Patch Changes

- [#1127](https://github.com/kubb-labs/kubb/pull/1127) [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove declare module(not being used)

- [#1129](https://github.com/kubb-labs/kubb/pull/1129) [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove load, transform and writeFile in the plugin context

- [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Reduce package size

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite of generation for exportType 'barrelNamed'

- Updated dependencies [[`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310), [`c8cb50d`](https://github.com/kubb-labs/kubb/commit/c8cb50d1e4a13669a05ca11a18352b86a558bce1), [`0bcb15b`](https://github.com/kubb-labs/kubb/commit/0bcb15b5502c1ced18205077c0b2e23811660033), [`8ad561d`](https://github.com/kubb-labs/kubb/commit/8ad561d3ff79b0e3dac21bc970106049a2338fba), [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba), [`833da08`](https://github.com/kubb-labs/kubb/commit/833da0820d3b91051d829e53ea2b981a74d37e84), [`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310), [`8413897`](https://github.com/kubb-labs/kubb/commit/8413897bdc8511090cfdebd7783ad4823a6abf30), [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf), [`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac), [`b5bccfa`](https://github.com/kubb-labs/kubb/commit/b5bccfaa79064f74925692966b12ae7906f2eed7), [`a8d645c`](https://github.com/kubb-labs/kubb/commit/a8d645c6a2e1b823f28679d5d27c8166c44cc7e2), [`0fc2205`](https://github.com/kubb-labs/kubb/commit/0fc22058bf79cf8ad543428fbd938cccd604d15c), [`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`3a9859a`](https://github.com/kubb-labs/kubb/commit/3a9859a5f383f6832a9f056136665f1f7ca6fb72), [`3afc193`](https://github.com/kubb-labs/kubb/commit/3afc1935af6c5ad5233c22ad7c9a135693f0a850), [`2c860f2`](https://github.com/kubb-labs/kubb/commit/2c860f2b8c49cda8ad08540cd3cbfbdd7c12632a), [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`a5b8d9e`](https://github.com/kubb-labs/kubb/commit/a5b8d9e396e2b4a61126696309c0d6dbf6d3b990), [`e8e5e03`](https://github.com/kubb-labs/kubb/commit/e8e5e039b413680f4420eb74b2f00c4ef7ed306f), [`622073d`](https://github.com/kubb-labs/kubb/commit/622073d5223180f0945ef0919dc3df841359019f), [`ede86d6`](https://github.com/kubb-labs/kubb/commit/ede86d69e5083252d80f1b1e2f1c18c55e245937), [`81b3a78`](https://github.com/kubb-labs/kubb/commit/81b3a78474b3e53446d98db88571a31a452384e0), [`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059), [`962e2d6`](https://github.com/kubb-labs/kubb/commit/962e2d6d49dff55563be13b1ded832d10743ec29), [`d70bdfc`](https://github.com/kubb-labs/kubb/commit/d70bdfc40aeeee4389123c2fb175a6c34ec94489), [`4d5f8d3`](https://github.com/kubb-labs/kubb/commit/4d5f8d3dae94e2cbe82fbbb6578532bdf41bee0d), [`4b02d38`](https://github.com/kubb-labs/kubb/commit/4b02d38f1d169887f29934d616fb889373ae410d), [`4ae54c7`](https://github.com/kubb-labs/kubb/commit/4ae54c7b0a2ab52701b1215f341595a9d1e7903d), [`ebfcb48`](https://github.com/kubb-labs/kubb/commit/ebfcb48dd59e0dc5ec28582b94035d8e25c9ea8d), [`e8c2a7f`](https://github.com/kubb-labs/kubb/commit/e8c2a7f3ef6c41e74acaa6ba6bf7b78a9de00769), [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf)]:
  - @kubb/plugin-zod@3.0.0
  - @kubb/plugin-oas@3.0.0
  - @kubb/plugin-ts@3.0.0
  - @kubb/oas@3.0.0
  - @kubb/core@3.0.0
  - @kubb/react@3.0.0
  - @kubb/fs@3.0.0

## 3.0.0-beta.12

### Minor Changes

- [#1365](https://github.com/kubb-labs/kubb/pull/1365) [`a8d645c`](https://github.com/kubb-labs/kubb/commit/a8d645c6a2e1b823f28679d5d27c8166c44cc7e2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - allow to disable the generation of useQuery or createQuery hooks

### Patch Changes

- Updated dependencies [[`a8d645c`](https://github.com/kubb-labs/kubb/commit/a8d645c6a2e1b823f28679d5d27c8166c44cc7e2)]:
  - @kubb/core@3.0.0-beta.12
  - @kubb/plugin-oas@3.0.0-beta.12
  - @kubb/plugin-ts@3.0.0-beta.12
  - @kubb/plugin-zod@3.0.0-beta.12
  - @kubb/react@3.0.0-beta.12
  - @kubb/fs@3.0.0-beta.12
  - @kubb/oas@3.0.0-beta.12

## 3.0.0-beta.11

### Minor Changes

- [`622073d`](https://github.com/kubb-labs/kubb/commit/622073d5223180f0945ef0919dc3df841359019f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of `baseURL` to override the default baseURL in every call

### Patch Changes

- Updated dependencies [[`622073d`](https://github.com/kubb-labs/kubb/commit/622073d5223180f0945ef0919dc3df841359019f), [`4d5f8d3`](https://github.com/kubb-labs/kubb/commit/4d5f8d3dae94e2cbe82fbbb6578532bdf41bee0d)]:
  - @kubb/plugin-oas@3.0.0-beta.11
  - @kubb/plugin-ts@3.0.0-beta.11
  - @kubb/plugin-zod@3.0.0-beta.11
  - @kubb/core@3.0.0-beta.11
  - @kubb/fs@3.0.0-beta.11
  - @kubb/oas@3.0.0-beta.11
  - @kubb/react@3.0.0-beta.11

## 3.0.0-beta.10

### Minor Changes

- [#1358](https://github.com/kubb-labs/kubb/pull/1358) [`4db1509`](https://github.com/kubb-labs/kubb/commit/4db150923c5fee6dc952779880a13c8d4c0245b5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `paramsType` to change the amount of parameters when calling a query

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-beta.10
  - @kubb/fs@3.0.0-beta.10
  - @kubb/oas@3.0.0-beta.10
  - @kubb/plugin-oas@3.0.0-beta.10
  - @kubb/plugin-ts@3.0.0-beta.10
  - @kubb/plugin-zod@3.0.0-beta.10
  - @kubb/react@3.0.0-beta.10

## 3.0.0-beta.9

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-beta.9
  - @kubb/fs@3.0.0-beta.9
  - @kubb/oas@3.0.0-beta.9
  - @kubb/plugin-oas@3.0.0-beta.9
  - @kubb/plugin-ts@3.0.0-beta.9
  - @kubb/plugin-zod@3.0.0-beta.9
  - @kubb/react@3.0.0-beta.9

## 3.0.0-beta.8

### Patch Changes

- Updated dependencies [[`e8c2a7f`](https://github.com/kubb-labs/kubb/commit/e8c2a7f3ef6c41e74acaa6ba6bf7b78a9de00769)]:
  - @kubb/plugin-zod@3.0.0-beta.8
  - @kubb/core@3.0.0-beta.8
  - @kubb/fs@3.0.0-beta.8
  - @kubb/oas@3.0.0-beta.8
  - @kubb/plugin-oas@3.0.0-beta.8
  - @kubb/plugin-ts@3.0.0-beta.8
  - @kubb/react@3.0.0-beta.8

## 3.0.0-beta.7

### Patch Changes

- Updated dependencies [[`e8e5e03`](https://github.com/kubb-labs/kubb/commit/e8e5e039b413680f4420eb74b2f00c4ef7ed306f)]:
  - @kubb/plugin-oas@3.0.0-beta.7
  - @kubb/plugin-ts@3.0.0-beta.7
  - @kubb/plugin-zod@3.0.0-beta.7
  - @kubb/core@3.0.0-beta.7
  - @kubb/fs@3.0.0-beta.7
  - @kubb/oas@3.0.0-beta.7
  - @kubb/react@3.0.0-beta.7

## 3.0.0-beta.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-beta.6
  - @kubb/fs@3.0.0-beta.6
  - @kubb/oas@3.0.0-beta.6
  - @kubb/plugin-oas@3.0.0-beta.6
  - @kubb/plugin-ts@3.0.0-beta.6
  - @kubb/plugin-zod@3.0.0-beta.6
  - @kubb/react@3.0.0-beta.6

## 3.0.0-beta.5

### Patch Changes

- Updated dependencies [[`d70bdfc`](https://github.com/kubb-labs/kubb/commit/d70bdfc40aeeee4389123c2fb175a6c34ec94489)]:
  - @kubb/plugin-zod@3.0.0-beta.5
  - @kubb/core@3.0.0-beta.5
  - @kubb/fs@3.0.0-beta.5
  - @kubb/oas@3.0.0-beta.5
  - @kubb/plugin-oas@3.0.0-beta.5
  - @kubb/plugin-ts@3.0.0-beta.5
  - @kubb/react@3.0.0-beta.5

## 3.0.0-beta.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-beta.4
  - @kubb/fs@3.0.0-beta.4
  - @kubb/oas@3.0.0-beta.4
  - @kubb/plugin-oas@3.0.0-beta.4
  - @kubb/plugin-ts@3.0.0-beta.4
  - @kubb/plugin-zod@3.0.0-beta.4
  - @kubb/react@3.0.0-beta.4

## 3.0.0-beta.3

### Patch Changes

- Updated dependencies [[`4b02d38`](https://github.com/kubb-labs/kubb/commit/4b02d38f1d169887f29934d616fb889373ae410d)]:
  - @kubb/plugin-zod@3.0.0-beta.3
  - @kubb/core@3.0.0-beta.3
  - @kubb/fs@3.0.0-beta.3
  - @kubb/oas@3.0.0-beta.3
  - @kubb/plugin-oas@3.0.0-beta.3
  - @kubb/plugin-ts@3.0.0-beta.3
  - @kubb/react@3.0.0-beta.3

## 3.0.0-beta.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-beta.2
  - @kubb/plugin-ts@3.0.0-beta.2
  - @kubb/plugin-zod@3.0.0-beta.2
  - @kubb/react@3.0.0-beta.2
  - @kubb/plugin-oas@3.0.0-beta.2
  - @kubb/fs@3.0.0-beta.2
  - @kubb/oas@3.0.0-beta.2

## 3.0.0-beta.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-beta.1
  - @kubb/fs@3.0.0-beta.1
  - @kubb/oas@3.0.0-beta.1
  - @kubb/plugin-oas@3.0.0-beta.1
  - @kubb/plugin-ts@3.0.0-beta.1
  - @kubb/plugin-zod@3.0.0-beta.1
  - @kubb/react@3.0.0-beta.1

## 3.0.0-alpha.31

### Major Changes

- [#1276](https://github.com/kubb-labs/kubb/pull/1276) [`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of `group.output` in favour of `group.name`(no need to specify the output/root)

### Patch Changes

- Updated dependencies [[`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059)]:
  - @kubb/plugin-oas@3.0.0-alpha.31
  - @kubb/plugin-zod@3.0.0-alpha.31
  - @kubb/plugin-ts@3.0.0-alpha.31
  - @kubb/react@3.0.0-alpha.31
  - @kubb/core@3.0.0-alpha.31
  - @kubb/fs@3.0.0-alpha.31
  - @kubb/oas@3.0.0-alpha.31

## 3.0.0-alpha.30

### Major Changes

- [#1274](https://github.com/kubb-labs/kubb/pull/1274) [`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of `extName` in every plugin in favour of one `output.extension`

### Patch Changes

- Updated dependencies [[`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac)]:
  - @kubb/plugin-oas@3.0.0-alpha.30
  - @kubb/plugin-zod@3.0.0-alpha.30
  - @kubb/plugin-ts@3.0.0-alpha.30
  - @kubb/react@3.0.0-alpha.30
  - @kubb/core@3.0.0-alpha.30
  - @kubb/fs@3.0.0-alpha.30
  - @kubb/oas@3.0.0-alpha.30

## 3.0.0-alpha.29

### Minor Changes

- [#1268](https://github.com/kubb-labs/kubb/pull/1268) [`3a756a6`](https://github.com/kubb-labs/kubb/commit/3a756a61a3000d642637a30fb342239d05a5e275) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of `enabled` based on optional params

- [`a0d31a7`](https://github.com/kubb-labs/kubb/commit/a0d31a7bd390f7fe96a6ec03735150049672f02f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support for cancellation of queries with the help of `signal`

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.29
  - @kubb/fs@3.0.0-alpha.29
  - @kubb/oas@3.0.0-alpha.29
  - @kubb/plugin-oas@3.0.0-alpha.29
  - @kubb/plugin-ts@3.0.0-alpha.29
  - @kubb/plugin-zod@3.0.0-alpha.29
  - @kubb/react@3.0.0-alpha.29

## 3.0.0-alpha.28

### Patch Changes

- Updated dependencies [[`0bcb15b`](https://github.com/kubb-labs/kubb/commit/0bcb15b5502c1ced18205077c0b2e23811660033)]:
  - @kubb/plugin-zod@3.0.0-alpha.28
  - @kubb/core@3.0.0-alpha.28
  - @kubb/fs@3.0.0-alpha.28
  - @kubb/oas@3.0.0-alpha.28
  - @kubb/plugin-oas@3.0.0-alpha.28
  - @kubb/plugin-ts@3.0.0-alpha.28
  - @kubb/react@3.0.0-alpha.28

## 3.0.0-alpha.27

### Minor Changes

- [#1183](https://github.com/kubb-labs/kubb/pull/1183) [`428f700`](https://github.com/kubb-labs/kubb/commit/428f700f2ef5527904cb0c7e9db5238fdcf1a3ca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support for TypeScript `strict` mode and use of data object for `mutationFn: async(data: {})`

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.27
  - @kubb/fs@3.0.0-alpha.27
  - @kubb/oas@3.0.0-alpha.27
  - @kubb/plugin-oas@3.0.0-alpha.27
  - @kubb/plugin-ts@3.0.0-alpha.27
  - @kubb/plugin-zod@3.0.0-alpha.27
  - @kubb/react@3.0.0-alpha.27

## 3.0.0-alpha.26

### Minor Changes

- [#1259](https://github.com/kubb-labs/kubb/pull/1259) [`2c860f2`](https://github.com/kubb-labs/kubb/commit/2c860f2b8c49cda8ad08540cd3cbfbdd7c12632a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - 'generators' option for all plugins

### Patch Changes

- Updated dependencies [[`2c860f2`](https://github.com/kubb-labs/kubb/commit/2c860f2b8c49cda8ad08540cd3cbfbdd7c12632a)]:
  - @kubb/plugin-zod@3.0.0-alpha.26
  - @kubb/plugin-ts@3.0.0-alpha.26
  - @kubb/core@3.0.0-alpha.26
  - @kubb/fs@3.0.0-alpha.26
  - @kubb/oas@3.0.0-alpha.26
  - @kubb/plugin-oas@3.0.0-alpha.26
  - @kubb/react@3.0.0-alpha.26

## 3.0.0-alpha.25

### Minor Changes

- [#1247](https://github.com/kubb-labs/kubb/pull/1247) [`be4ef89`](https://github.com/kubb-labs/kubb/commit/be4ef897a6b5501ba5064ff1b0b21d7191479122) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of MutationKeys for `useMutation`

### Patch Changes

- Updated dependencies [[`c8cb50d`](https://github.com/kubb-labs/kubb/commit/c8cb50d1e4a13669a05ca11a18352b86a558bce1)]:
  - @kubb/plugin-oas@3.0.0-alpha.25
  - @kubb/plugin-zod@3.0.0-alpha.25
  - @kubb/plugin-ts@3.0.0-alpha.25
  - @kubb/oas@3.0.0-alpha.25
  - @kubb/core@3.0.0-alpha.25
  - @kubb/fs@3.0.0-alpha.25
  - @kubb/react@3.0.0-alpha.25

## 3.0.0-alpha.24

### Patch Changes

- Updated dependencies [[`a5b8d9e`](https://github.com/kubb-labs/kubb/commit/a5b8d9e396e2b4a61126696309c0d6dbf6d3b990)]:
  - @kubb/plugin-oas@3.0.0-alpha.24
  - @kubb/plugin-ts@3.0.0-alpha.24
  - @kubb/plugin-zod@3.0.0-alpha.24
  - @kubb/core@3.0.0-alpha.24
  - @kubb/fs@3.0.0-alpha.24
  - @kubb/oas@3.0.0-alpha.24
  - @kubb/react@3.0.0-alpha.24

## 3.0.0-alpha.23

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.23
  - @kubb/fs@3.0.0-alpha.23
  - @kubb/oas@3.0.0-alpha.23
  - @kubb/plugin-oas@3.0.0-alpha.23
  - @kubb/plugin-ts@3.0.0-alpha.23
  - @kubb/plugin-zod@3.0.0-alpha.23
  - @kubb/react@3.0.0-alpha.23

## 3.0.0-alpha.22

### Patch Changes

- Updated dependencies [[`8413897`](https://github.com/kubb-labs/kubb/commit/8413897bdc8511090cfdebd7783ad4823a6abf30), [`b5bccfa`](https://github.com/kubb-labs/kubb/commit/b5bccfaa79064f74925692966b12ae7906f2eed7), [`ebfcb48`](https://github.com/kubb-labs/kubb/commit/ebfcb48dd59e0dc5ec28582b94035d8e25c9ea8d)]:
  - @kubb/plugin-oas@3.0.0-alpha.22
  - @kubb/plugin-ts@3.0.0-alpha.22
  - @kubb/plugin-zod@3.0.0-alpha.22
  - @kubb/core@3.0.0-alpha.22
  - @kubb/fs@3.0.0-alpha.22
  - @kubb/oas@3.0.0-alpha.22
  - @kubb/react@3.0.0-alpha.22

## 3.0.0-alpha.21

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.21
  - @kubb/fs@3.0.0-alpha.21
  - @kubb/oas@3.0.0-alpha.21
  - @kubb/plugin-oas@3.0.0-alpha.21
  - @kubb/plugin-ts@3.0.0-alpha.21
  - @kubb/plugin-zod@3.0.0-alpha.21
  - @kubb/react@3.0.0-alpha.21

## 3.0.0-alpha.20

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.20
  - @kubb/fs@3.0.0-alpha.20
  - @kubb/oas@3.0.0-alpha.20
  - @kubb/plugin-oas@3.0.0-alpha.20
  - @kubb/plugin-ts@3.0.0-alpha.20
  - @kubb/plugin-zod@3.0.0-alpha.20
  - @kubb/react@3.0.0-alpha.20

## 3.0.0-alpha.19

### Minor Changes

- [`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - banner and footer for every file

### Patch Changes

- Updated dependencies [[`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069)]:
  - @kubb/plugin-oas@3.0.0-alpha.19
  - @kubb/plugin-zod@3.0.0-alpha.19
  - @kubb/plugin-ts@3.0.0-alpha.19
  - @kubb/react@3.0.0-alpha.19
  - @kubb/core@3.0.0-alpha.19
  - @kubb/oas@3.0.0-alpha.19
  - @kubb/fs@3.0.0-alpha.19

## 3.0.0-alpha.18

### Patch Changes

- [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Reduce package size

- Updated dependencies [[`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c)]:
  - @kubb/core@3.0.0-alpha.18
  - @kubb/fs@3.0.0-alpha.18
  - @kubb/oas@3.0.0-alpha.18
  - @kubb/plugin-oas@3.0.0-alpha.18
  - @kubb/plugin-ts@3.0.0-alpha.18
  - @kubb/plugin-zod@3.0.0-alpha.18
  - @kubb/react@3.0.0-alpha.18

## 3.0.0-alpha.17

### Patch Changes

- Updated dependencies [[`4ae54c7`](https://github.com/kubb-labs/kubb/commit/4ae54c7b0a2ab52701b1215f341595a9d1e7903d)]:
  - @kubb/plugin-oas@3.0.0-alpha.17
  - @kubb/plugin-faker@3.0.0-alpha.17
  - @kubb/plugin-ts@3.0.0-alpha.17
  - @kubb/plugin-zod@3.0.0-alpha.17
  - @kubb/core@3.0.0-alpha.17
  - @kubb/fs@3.0.0-alpha.17
  - @kubb/oas@3.0.0-alpha.17
  - @kubb/parser-ts@3.0.0-alpha.17
  - @kubb/react@3.0.0-alpha.17

## 3.0.0-alpha.16

### Minor Changes

- [#1205](https://github.com/kubb-labs/kubb/pull/1205) [`de16d9d`](https://github.com/kubb-labs/kubb/commit/de16d9dd7321199378058d6e33a07536db80c6c5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of 'variablesType'

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.16
  - @kubb/fs@3.0.0-alpha.16
  - @kubb/oas@3.0.0-alpha.16
  - @kubb/parser-ts@3.0.0-alpha.16
  - @kubb/plugin-faker@3.0.0-alpha.16
  - @kubb/plugin-oas@3.0.0-alpha.16
  - @kubb/plugin-ts@3.0.0-alpha.16
  - @kubb/plugin-zod@3.0.0-alpha.16
  - @kubb/react@3.0.0-alpha.16

## 3.0.0-alpha.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.15
  - @kubb/fs@3.0.0-alpha.15
  - @kubb/oas@3.0.0-alpha.15
  - @kubb/parser-ts@3.0.0-alpha.15
  - @kubb/plugin-faker@3.0.0-alpha.15
  - @kubb/plugin-oas@3.0.0-alpha.15
  - @kubb/plugin-ts@3.0.0-alpha.15
  - @kubb/plugin-zod@3.0.0-alpha.15
  - @kubb/react@3.0.0-alpha.15

## 3.0.0-alpha.14

### Patch Changes

- Updated dependencies [[`ede86d6`](https://github.com/kubb-labs/kubb/commit/ede86d69e5083252d80f1b1e2f1c18c55e245937)]:
  - @kubb/plugin-oas@3.0.0-alpha.14
  - @kubb/plugin-faker@3.0.0-alpha.14
  - @kubb/plugin-ts@3.0.0-alpha.14
  - @kubb/plugin-zod@3.0.0-alpha.14
  - @kubb/core@3.0.0-alpha.14
  - @kubb/fs@3.0.0-alpha.14
  - @kubb/oas@3.0.0-alpha.14
  - @kubb/parser-ts@3.0.0-alpha.14
  - @kubb/react@3.0.0-alpha.14

## 3.0.0-alpha.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.0-alpha.13
  - @kubb/fs@3.0.0-alpha.13
  - @kubb/oas@3.0.0-alpha.13
  - @kubb/parser-ts@3.0.0-alpha.13
  - @kubb/plugin-faker@3.0.0-alpha.13
  - @kubb/plugin-oas@3.0.0-alpha.13
  - @kubb/plugin-ts@3.0.0-alpha.13
  - @kubb/plugin-zod@3.0.0-alpha.13
  - @kubb/react@3.0.0-alpha.13

## 3.0.0-alpha.12

### Patch Changes

- Updated dependencies [[`833da08`](https://github.com/kubb-labs/kubb/commit/833da0820d3b91051d829e53ea2b981a74d37e84)]:
  - @kubb/react@3.0.0-alpha.12
  - @kubb/core@3.0.0-alpha.12
  - @kubb/plugin-faker@3.0.0-alpha.12
  - @kubb/plugin-oas@3.0.0-alpha.12
  - @kubb/plugin-ts@3.0.0-alpha.12
  - @kubb/plugin-zod@3.0.0-alpha.12
  - @kubb/fs@3.0.0-alpha.12
  - @kubb/oas@3.0.0-alpha.12
  - @kubb/parser-ts@3.0.0-alpha.12

## 3.0.0-alpha.11

### Patch Changes

- Updated dependencies [[`81b3a78`](https://github.com/kubb-labs/kubb/commit/81b3a78474b3e53446d98db88571a31a452384e0)]:
  - @kubb/react@3.0.0-alpha.11
  - @kubb/plugin-faker@3.0.0-alpha.11
  - @kubb/plugin-oas@3.0.0-alpha.11
  - @kubb/plugin-ts@3.0.0-alpha.11
  - @kubb/plugin-zod@3.0.0-alpha.11
  - @kubb/core@3.0.0-alpha.11
  - @kubb/fs@3.0.0-alpha.11
  - @kubb/oas@3.0.0-alpha.11
  - @kubb/parser-ts@3.0.0-alpha.11

## 3.0.0-alpha.10

### Patch Changes

- Updated dependencies [[`3afc193`](https://github.com/kubb-labs/kubb/commit/3afc1935af6c5ad5233c22ad7c9a135693f0a850)]:
  - @kubb/core@3.0.0-alpha.10
  - @kubb/plugin-faker@3.0.0-alpha.10
  - @kubb/plugin-oas@3.0.0-alpha.10
  - @kubb/plugin-ts@3.0.0-alpha.10
  - @kubb/plugin-zod@3.0.0-alpha.10
  - @kubb/react@3.0.0-alpha.10
  - @kubb/fs@3.0.0-alpha.10
  - @kubb/oas@3.0.0-alpha.10
  - @kubb/parser-ts@3.0.0-alpha.10

## 3.0.0-alpha.9

### Patch Changes

- Updated dependencies [[`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310), [`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310)]:
  - @kubb/plugin-zod@3.0.0-alpha.9
  - @kubb/plugin-oas@3.0.0-alpha.9
  - @kubb/plugin-faker@3.0.0-alpha.9
  - @kubb/plugin-ts@3.0.0-alpha.9
  - @kubb/core@3.0.0-alpha.9
  - @kubb/fs@3.0.0-alpha.9
  - @kubb/oas@3.0.0-alpha.9
  - @kubb/parser-ts@3.0.0-alpha.9
  - @kubb/react@3.0.0-alpha.9

## 3.0.0-alpha.8

### Patch Changes

- Updated dependencies [[`962e2d6`](https://github.com/kubb-labs/kubb/commit/962e2d6d49dff55563be13b1ded832d10743ec29)]:
  - @kubb/react@3.0.0-alpha.8
  - @kubb/core@3.0.0-alpha.8
  - @kubb/fs@3.0.0-alpha.8
  - @kubb/plugin-faker@3.0.0-alpha.8
  - @kubb/plugin-oas@3.0.0-alpha.8
  - @kubb/plugin-ts@3.0.0-alpha.8
  - @kubb/plugin-zod@3.0.0-alpha.8
  - @kubb/oas@3.0.0-alpha.8
  - @kubb/parser-ts@3.0.0-alpha.8

## 3.0.0-alpha.7

### Minor Changes

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - output option for all plugins(KubbPlugin) to track the barrel exportType or the output root of every plugin

### Patch Changes

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite of generation for exportType 'barrelNamed'

- Updated dependencies [[`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b)]:
  - @kubb/plugin-faker@3.0.0-alpha.7
  - @kubb/plugin-oas@3.0.0-alpha.7
  - @kubb/plugin-zod@3.0.0-alpha.7
  - @kubb/plugin-ts@3.0.0-alpha.7
  - @kubb/core@3.0.0-alpha.7
  - @kubb/oas@3.0.0-alpha.7
  - @kubb/parser-ts@3.0.0-alpha.7
  - @kubb/react@3.0.0-alpha.7
  - @kubb/fs@3.0.0-alpha.7

## 3.0.0-alpha.6

### Patch Changes

- Updated dependencies [[`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0)]:
  - @kubb/react@3.0.0-alpha.6
  - @kubb/core@3.0.0-alpha.6
  - @kubb/plugin-faker@3.0.0-alpha.6
  - @kubb/plugin-oas@3.0.0-alpha.6
  - @kubb/plugin-ts@3.0.0-alpha.6
  - @kubb/plugin-zod@3.0.0-alpha.6
  - @kubb/fs@3.0.0-alpha.6
  - @kubb/oas@3.0.0-alpha.6
  - @kubb/parser-ts@3.0.0-alpha.6

## 3.0.0-alpha.5

### Patch Changes

- Updated dependencies [[`3a9859a`](https://github.com/kubb-labs/kubb/commit/3a9859a5f383f6832a9f056136665f1f7ca6fb72)]:
  - @kubb/core@3.0.0-alpha.5
  - @kubb/plugin-faker@3.0.0-alpha.5
  - @kubb/plugin-oas@3.0.0-alpha.5
  - @kubb/plugin-ts@3.0.0-alpha.5
  - @kubb/plugin-zod@3.0.0-alpha.5
  - @kubb/react@3.0.0-alpha.5
  - @kubb/fs@3.0.0-alpha.5
  - @kubb/oas@3.0.0-alpha.5
  - @kubb/parser-ts@3.0.0-alpha.5

## 3.0.0-alpha.4

### Patch Changes

- Updated dependencies [[`0fc2205`](https://github.com/kubb-labs/kubb/commit/0fc22058bf79cf8ad543428fbd938cccd604d15c)]:
  - @kubb/core@3.0.0-alpha.4
  - @kubb/plugin-faker@3.0.0-alpha.4
  - @kubb/plugin-oas@3.0.0-alpha.4
  - @kubb/plugin-ts@3.0.0-alpha.4
  - @kubb/plugin-zod@3.0.0-alpha.4
  - @kubb/react@3.0.0-alpha.4
  - @kubb/fs@3.0.0-alpha.4
  - @kubb/oas@3.0.0-alpha.4
  - @kubb/parser-ts@3.0.0-alpha.4

## 3.0.0-alpha.3

### Patch Changes

- Updated dependencies [[`8ad561d`](https://github.com/kubb-labs/kubb/commit/8ad561d3ff79b0e3dac21bc970106049a2338fba)]:
  - @kubb/plugin-oas@3.0.0-alpha.3
  - @kubb/plugin-faker@3.0.0-alpha.3
  - @kubb/plugin-ts@3.0.0-alpha.3
  - @kubb/plugin-zod@3.0.0-alpha.3
  - @kubb/core@3.0.0-alpha.3
  - @kubb/fs@3.0.0-alpha.3
  - @kubb/oas@3.0.0-alpha.3
  - @kubb/parser-ts@3.0.0-alpha.3
  - @kubb/react@3.0.0-alpha.3

## 3.0.0-alpha.2

### Patch Changes

- [#1129](https://github.com/kubb-labs/kubb/pull/1129) [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove load, transform and writeFile in the plugin context

- Updated dependencies [[`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94)]:
  - @kubb/plugin-faker@3.0.0-alpha.2
  - @kubb/plugin-oas@3.0.0-alpha.2
  - @kubb/plugin-zod@3.0.0-alpha.2
  - @kubb/plugin-ts@3.0.0-alpha.2
  - @kubb/core@3.0.0-alpha.2
  - @kubb/react@3.0.0-alpha.2
  - @kubb/fs@3.0.0-alpha.2
  - @kubb/oas@3.0.0-alpha.2
  - @kubb/parser-ts@3.0.0-alpha.2

## 3.0.0-alpha.1

### Patch Changes

- [#1127](https://github.com/kubb-labs/kubb/pull/1127) [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove declare module(not being used)

- Updated dependencies [[`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba)]:
  - @kubb/plugin-faker@3.0.0-alpha.1
  - @kubb/plugin-oas@3.0.0-alpha.1
  - @kubb/plugin-zod@3.0.0-alpha.1
  - @kubb/plugin-ts@3.0.0-alpha.1
  - @kubb/core@3.0.0-alpha.1
  - @kubb/react@3.0.0-alpha.1
  - @kubb/fs@3.0.0-alpha.1
  - @kubb/oas@3.0.0-alpha.1
  - @kubb/parser-ts@3.0.0-alpha.1

## 3.0.0-alpha.0

### Major Changes

- [`73d008c`](https://github.com/kubb-labs/kubb/commit/73d008c72521cc7f7f367b1951758da3919d5c67) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Minimal support of node 20

- [`73d008c`](https://github.com/kubb-labs/kubb/commit/73d008c72521cc7f7f367b1951758da3919d5c67) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of support of v4

- [`c105cf1`](https://github.com/kubb-labs/kubb/commit/c105cf1a9ecc572d053daa794ceaba69e227dda4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of swagger prefix packages in favour of @kubb/plugin-x

### Patch Changes

- Updated dependencies [[`73d008c`](https://github.com/kubb-labs/kubb/commit/73d008c72521cc7f7f367b1951758da3919d5c67), [`c105cf1`](https://github.com/kubb-labs/kubb/commit/c105cf1a9ecc572d053daa794ceaba69e227dda4)]:
  - @kubb/core@3.0.0-alpha.0
  - @kubb/fs@3.0.0-alpha.0
  - @kubb/oas@3.0.0-alpha.0
  - @kubb/parser-ts@3.0.0-alpha.0
  - @kubb/plugin-faker@3.0.0-alpha.0
  - @kubb/plugin-oas@3.0.0-alpha.0
  - @kubb/plugin-ts@3.0.0-alpha.0
  - @kubb/plugin-zod@3.0.0-alpha.0
  - @kubb/react@3.0.0-alpha.0
