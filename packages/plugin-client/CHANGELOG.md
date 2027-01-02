# @kubb/plugin-client

## 6.9.7

### Patch Changes

- [#1838](https://github.com/kubb-labs/plugins/pull/1838) [`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the lowest supported Kubb versions to 5.46.0 and 6.0.0-beta.4. The plugins now report warnings with `Diagnostics.warn`, which those versions add, because Kubb v6 removes `ctx.warn`. The warnings and the generated code stay the same.

- [#1829](https://github.com/kubb-labs/plugins/pull/1829) [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The optional peers and `compatibility.kubb` now accept Kubb v6 from `6.0.0-beta.4` on. Earlier v6 betas are no longer accepted.

- [#1836](https://github.com/kubb-labs/plugins/pull/1836) [`de3c937`](https://github.com/kubb-labs/plugins/commit/de3c9371ffa54f322baa624e1cdceb99a526112f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Split `serializeStyledQuery` in the generated `.kubb/serializers/queryStyles.ts`, so a project that checks its generated code with Fallow no longer fails on its cognitive complexity of 18, above the limit of 15. The query string stays the same for every OpenAPI style and `explode` value.

- [#1832](https://github.com/kubb-labs/plugins/pull/1832) [`471ad3c`](https://github.com/kubb-labs/plugins/commit/471ad3c4ae027bfba56a0df91d38858f4dd2a64f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read operation types from the plugin itself instead of the shared name `types`, which Kubb v6 removes. Your config and the generated code stay the same: `pluginZod({ inferred: 'codec' })` still wins, then `pluginTs()`, then types inferred by `pluginZod()` or `pluginValibot()`.
- Updated dependencies [[`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd), [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914)]:
  - @kubb/plugin-ts@6.0.20

## 6.9.6

### Patch Changes

- [#1811](https://github.com/kubb-labs/plugins/pull/1811) [`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `provides` and `requires` from `kubb-extension.json`, which Kubb v6 no longer reads.
  
  On v5, `kubb init` and `kubb add` no longer warn when no plugin provides types. `kubb generate` still fails without one, and names the plugins to add.

- [#1814](https://github.com/kubb-labs/plugins/pull/1814) [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Show an example value in the empty option fields of Kubb Studio, and accept several lines in Banner and Footer.
- Updated dependencies [[`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925), [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6), [`0e3b14e`](https://github.com/kubb-labs/plugins/commit/0e3b14e660b84673543877364dc9490abb4744d0)]:
  - @kubb/plugin-ts@6.0.19

## 6.9.5

### Patch Changes

- [#1808](https://github.com/kubb-labs/plugins/pull/1808) [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Send each multipart part with the `encoding.contentType` of its property, such as `text/csv`, not only JSON parts.
  
  - Labels every item of an array, and a `Blob` or `File` without a type of its own.
  - Sends plain fields for a list of types or a wildcard, and for text with `text/plain`.
  
  ```diff
  - Content-Disposition: form-data; name="rows"
  + Content-Disposition: form-data; name="rows"; filename="blob"
  + Content-Type: text/csv
  ```

- [#1808](https://github.com/kubb-labs/plugins/pull/1808) [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Re-export `sse.ts` from `.kubb/client.ts` with the extension that `output.extension` sets.
  
  - Type-checks without `allowImportingTsExtensions` when the spec has an event stream.
  
  ```diff
  - export * from './sse.ts'
  + export * from './sse'
  ```

- [#1808](https://github.com/kubb-labs/plugins/pull/1808) [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type-check the generated client with TypeScript 5.0 to 5.5, which reported errors in `.kubb/core.ts` and `.kubb/sse.ts`.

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

## 6.9.4

### Patch Changes

- [#1799](https://github.com/kubb-labs/plugins/pull/1799) [`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.2, and try the plugins on Kubb v6 with the npm tag `beta`.
  
  - The generated code is the same.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@beta
  ```
- Updated dependencies [[`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226), [`6b2e1b3`](https://github.com/kubb-labs/plugins/commit/6b2e1b343675cba9784853c40d594fd4aa780125)]:
  - @kubb/plugin-ts@6.0.17

## 6.9.3

### Patch Changes

- [#1790](https://github.com/kubb-labs/plugins/pull/1790) [`ea04d88`](https://github.com/kubb-labs/plugins/commit/ea04d88ed3dadfe3cfba0b4e3fc95ea2a288c45c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `clientParts`, which returns everything a client plugin registers. It replaces `setupClient`, which works until v6.
  
  ```diff
  - setupClient({ resolved, client })
  - setOptions(resolved)
  + return clientParts({ config, resolved, client })
  ```

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.0, which every plugin now requires.
  
  - Return everything a plugin registers from `setup`, so none of them warns about an API that v6 removes.
  - Print Faker, TypeScript, Valibot and Zod output with Kubb's `definePrinter`.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin crashes, the error now links to where to report it.
- Updated dependencies [[`e9fe00b`](https://github.com/kubb-labs/plugins/commit/e9fe00b4f0e127bd93843856c1797d219aa35523), [`739be0c`](https://github.com/kubb-labs/plugins/commit/739be0ce48ae5dd1660f7b7d4441a0608b4a877b), [`dd29498`](https://github.com/kubb-labs/plugins/commit/dd2949815998b08f62294c7161c8e5756a8bac00), [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370), [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370), [`d9aa1d2`](https://github.com/kubb-labs/plugins/commit/d9aa1d2905267f52c4605d72c89b73f3a4ef4913)]:
  - @kubb/plugin-ts@6.0.16

## 6.9.2

### Patch Changes

- [#1753](https://github.com/kubb-labs/plugins/pull/1753) [`3af2241`](https://github.com/kubb-labs/plugins/commit/3af22417df08ce430c480dabba1eee1f0ae19c4f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginValibot({ inferred: true })` now provides operation types, so `pluginFetch`, `pluginAxios`, `pluginKy`, and the query plugins work without `pluginTs()`. Before, the build failed with `Plugin "plugin-fetch" has no source for operation types.` When `pluginTs()` is in the pipeline, its types still win.

## 6.9.1

### Patch Changes

- [#1748](https://github.com/kubb-labs/plugins/pull/1748) [`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.42.0.

- [#1751](https://github.com/kubb-labs/plugins/pull/1751) [`8f56787`](https://github.com/kubb-labs/plugins/commit/8f5678725819253f78c1ffd28441cfcdeb619ada) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Leave `signal` out of `toRequestInit` when the request has none, instead of setting it to `null`. React Native types `RequestInit.signal` without `null`, so the generated client failed type checking there.
- Updated dependencies [[`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9), [`dd63c9b`](https://github.com/kubb-labs/plugins/commit/dd63c9b8df1643076d2cd446e63fd24226fca0ed)]:
  - @kubb/plugin-ts@6.0.15

## 6.9.0

### Minor Changes

- [#1734](https://github.com/kubb-labs/plugins/pull/1734) [`fde2b48`](https://github.com/kubb-labs/plugins/commit/fde2b485eef3ab9d094dfa08d18831ca535765c4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `extend()` now follows the parent's config. The child keeps only its own overrides and merges them over the parent's current config on each request, so a `baseURL` or `auth` set on the parent later reaches the child. The child's `setConfig()` changes only the child, and a key set to `undefined` falls back to the parent. Use `createClient()` for a copy that does not follow the parent.
  
  `setConfig()` now matches header names case-insensitively, and the later spelling wins. Regenerate to get the new `.kubb/core.ts`.
  
  ```ts
  export const uploads = client.extend({ validate: { response: false } })
  
  client.setConfig({ baseURL: 'https://api.example.com', auth: () => getAccessToken() })
  
  uploads.getConfig().baseURL // 'https://api.example.com'
  ```

## 6.8.1

### Patch Changes

- [#1729](https://github.com/kubb-labs/plugins/pull/1729) [`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.2. In `preserve` mode, a discriminated union member that already pins the discriminator is no longer intersected with the same literal, such as `export type OrderEvent = OrderPlacedEvent | OrderShippedEvent | PingEvent`.

- [#1733](https://github.com/kubb-labs/plugins/pull/1733) [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.5.
- Updated dependencies [[`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11), [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27), [`85248a4`](https://github.com/kubb-labs/plugins/commit/85248a414a2542799ea220ec9b48ef3b13110b41)]:
  - @kubb/plugin-ts@6.0.14

## 6.8.0

### Minor Changes

- [#1726](https://github.com/kubb-labs/plugins/pull/1726) [`43ef8ef`](https://github.com/kubb-labs/plugins/commit/43ef8ef2d6c9162e64914bb7ac97eb4859146b53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginFetch`, `pluginAxios`, and `pluginKy` no longer write `.kubb/` when `importPath` is set, so configs can share one client without each writing a copy. Point `importPath` at the `.kubb/client` of a config without it, or keep a module that re-exports it. The spec's `servers` and `securitySchemes` go to `spec.ts` in the output folder.

### Patch Changes

- [#1720](https://github.com/kubb-labs/plugins/pull/1720) [`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev now match the code: examples type-check and use Petstore operations, the claims about generated imports and response bodies are corrected, and the axios `credentials` behavior and Ky's default transport are documented.

- [#1722](https://github.com/kubb-labs/plugins/pull/1722) [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev are about a quarter shorter and share one layout: the fetch, ky, and axios guides use the same sections, and content every client shares now lives once in the `@kubb/plugin-client` docs.

- [#1717](https://github.com/kubb-labs/plugins/pull/1717) [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifests say who provides operation types and who needs them. `kubb-extension.json` of `@kubb/plugin-ts` lists `provides: [{ "name": "types" }]`, and `@kubb/plugin-zod` provides `types` when `inferred` is on. The client, query, and MCP plugins list `requires: ["types"]`, so Kubb Studio can warn before a run fails with `KUBB_MISSING_DEPENDENCY`.

- [#1723](https://github.com/kubb-labs/plugins/pull/1723) [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifest now declares Kubb `>=5.27.1`, the version the plugins already require. It said `>=5.19.0`, so an older Kubb passed the compatibility check and failed later.
- Updated dependencies [[`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c), [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53), [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683), [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef), [`6652702`](https://github.com/kubb-labs/plugins/commit/6652702d42a6f4d50b4d095fd7527febaa8439e6)]:
  - @kubb/plugin-ts@6.0.13

## 6.7.11

### Patch Changes

- [#1705](https://github.com/kubb-labs/plugins/pull/1705) [`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.0. The generated code is the same.

- [#1710](https://github.com/kubb-labs/plugins/pull/1710) [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.1. The generated code is the same.

- [#1711](https://github.com/kubb-labs/plugins/pull/1711) [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.40.0. The generated code is the same.
- Updated dependencies [[`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5), [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69), [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5), [`4ecceb9`](https://github.com/kubb-labs/plugins/commit/4ecceb94e1af9df07d290c12450b2b827e9d936e)]:
  - @kubb/plugin-ts@6.0.12

## 6.7.10

### Patch Changes

- [#1699](https://github.com/kubb-labs/plugins/pull/1699) [`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.34.0. The generated code is the same.
- Updated dependencies [[`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a)]:
  - @kubb/plugin-ts@6.0.11

## 6.7.9

### Patch Changes

- [#1697](https://github.com/kubb-labs/plugins/pull/1697) [`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.33.0. The generated code is the same.

- [#1693](https://github.com/kubb-labs/plugins/pull/1693) [`e42a07b`](https://github.com/kubb-labs/plugins/commit/e42a07b5f23a9e9fefef311de8906b50ebaec17e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Speed up naming on large specs. The generated output does not change.
- Updated dependencies [[`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55), [`e42a07b`](https://github.com/kubb-labs/plugins/commit/e42a07b5f23a9e9fefef311de8906b50ebaec17e)]:
  - @kubb/plugin-ts@6.0.10

## 6.7.8

### Patch Changes

- [#1688](https://github.com/kubb-labs/plugins/pull/1688) [`8ad4aed`](https://github.com/kubb-labs/plugins/commit/8ad4aed26d4af150e912bacf924d0c1d4f95b7e8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Kubb Studio and `kubb add` now offer `valibot` for the `validator` option. The manifest lists `@kubb/plugin-valibot` as an optional dependency next to `@kubb/plugin-zod`.

- [#1685](https://github.com/kubb-labs/plugins/pull/1685) [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Shorter docs pages, with a corrected validator dependency.
  
  - Name `@kubb/plugin-valibot` as the dependency for `validator: 'valibot'`.
- Updated dependencies [[`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a)]:
  - @kubb/plugin-ts@6.0.9

## 6.7.7

### Patch Changes

- [#1681](https://github.com/kubb-labs/plugins/pull/1681) [`1963059`](https://github.com/kubb-labs/plugins/commit/1963059f682ab2eeab39c1156dd1ce36d656ecb5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `createFetch`, `createAxios`, and `createKy` to the generated `.kubb/client.ts`. Each returns a client that starts from `.kubb/config.ts` and takes nothing from the shared `client`. `createClient` copies the shared config instead.
  
  ```ts
  import { createFetch } from './gen/.kubb/client'
  import { getPetById } from './gen/clients/getPetById'
  
  const api = createFetch({ baseURL: 'https://petstore.swagger.io/v2' })
  await getPetById({ path: { petId: 1 }, client: api })
  ```
  
  `.kubb/core.ts` changes on the next generate. `createClient` and `createClientCore` return the same callable client as before, so generated operations and custom clients need no change.

- [#1684](https://github.com/kubb-labs/plugins/pull/1684) [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.32.0. The generated code is the same.
- Updated dependencies [[`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b)]:
  - @kubb/plugin-ts@6.0.8

## 6.7.6

### Patch Changes

- [#1679](https://github.com/kubb-labs/plugins/pull/1679) [`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.30.1. The generated code is the same.
- Updated dependencies [[`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc), [`ac77e95`](https://github.com/kubb-labs/plugins/commit/ac77e95a912c0374279ee720d25530ab33f50e87)]:
  - @kubb/plugin-ts@6.0.7

## 6.7.5

### Patch Changes

- [#1645](https://github.com/kubb-labs/plugins/pull/1645) [`60a8306`](https://github.com/kubb-labs/plugins/commit/60a83061f6bdd48b6625f27849e1d58c5f81c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `isResponseError` and `ResponseError` from the generated index without a bundler conflict.
  
  ```diff
  - import { isResponseError } from './gen/.kubb/client'
  + import { isResponseError } from './gen'
  ```

## 6.7.4

### Patch Changes

- [#1637](https://github.com/kubb-labs/plugins/pull/1637) [`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.29.0. The generated code is the same.
- Updated dependencies [[`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5), [`50730b6`](https://github.com/kubb-labs/plugins/commit/50730b66377d7f47b31aa4ed6113a0827a97d1dc)]:
  - @kubb/plugin-ts@6.0.4

## 6.7.3

### Patch Changes

- [#1635](https://github.com/kubb-labs/plugins/pull/1635) [`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.2. An `allOf` with more than one `pattern` now keeps all of them, so a value must match every pattern.
- Updated dependencies [[`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871)]:
  - @kubb/plugin-ts@6.0.3

## 6.7.2

### Patch Changes

- [#1631](https://github.com/kubb-labs/plugins/pull/1631) [`d855536`](https://github.com/kubb-labs/plugins/commit/d855536c496d3e11b55a5adde209741e972d6ed3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated clients type-check faster. An operation's per-status response headers map is now declared once in its file, such as `type AddPetResponseHeaders = { '201': AddPetStatus201Headers }`, and `withUnwrap` gets its result type as a type argument. On the DigitalOcean spec with `pluginFetch()`, this cuts TypeScript instantiations from 450,746 to 195,122 and check time by about a third. The generated types are unchanged.

- [#1628](https://github.com/kubb-labs/plugins/pull/1628) [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.0. With `operations: 'inline'`, a type a generated file uses more than once is now declared once in that file instead of being repeated at each use.
- Updated dependencies [[`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b)]:
  - @kubb/plugin-ts@6.0.1

## 6.7.1

### Patch Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.1`, which aliases an inlined import that clashes with a name the file already uses.
- Updated dependencies [[`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0), [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0)]:
  - @kubb/plugin-ts@6.0.0

## 6.7.0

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

## 6.6.0

### Minor Changes

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The generated client throws a `TypeError` for a path parameter it cannot send safely. Regenerate to get the new `.kubb/core.ts`.
  
  - A missing path parameter throws `Missing path parameter petId.` Before, `/pets/{petId}` was sent as `/pets/`, which is another endpoint.
  - A path parameter of `.` or `..` throws, because a URL parser resolves it against the path.
  - An API key sent as a cookie throws when it holds a character a cookie cannot carry, such as `;`, which would start another cookie.
  - A JSON Lines record that is not valid JSON throws a `ValidationError`, like every other JSON body. It was a `SyntaxError`.
  - `onValidationError` gets the URL template for a response failure, as it does for a request failure. The resolved URL could carry an API key in its query.

### Patch Changes

- [#1604](https://github.com/kubb-labs/plugins/pull/1604) [`0810d30`](https://github.com/kubb-labs/plugins/commit/0810d30ac91f276516e057db0c4c07ded38ff692) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix two client runtime types that rejected code the runtime accepts. The client config `headers` now takes a `Headers` instance, and a request or response interceptor may return nothing to keep the value. Regenerate to get the new types.

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Escape text from the OpenAPI document before it reaches generated code.
  
  - A description or summary with `*/` no longer closes the JSDoc block of an SDK class method, and a line that starts with `@` no longer becomes a JSDoc tag.
  - A path with a backtick, a backslash or `$` stays text in the MSW handler URL and the Cypress request URL.
  - A property name with a quote is quoted in the `.omit()` mask of a zod schema.
  - A parameter `style`, a response status key and the `nextParam`, `cursorParam` and `queryParam` keys are quoted. An `explode` or `allowReserved` that is not a boolean is left out.
  - A faker enum whose values are objects lists them as JSON, not as `[object Object]`.
  - A faker import that is renamed after a name collision only renames its calls, so a property key of the same name stays.

- [#1594](https://github.com/kubb-labs/plugins/pull/1594) [`473e23b`](https://github.com/kubb-labs/plugins/commit/473e23ba2b3368069f38010a0df6db77ac18b3f3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Split the generated `.kubb/core.ts` into `core.ts`, `types.ts`, `auth.ts` and `retry.ts`. `.kubb/client.ts` exports the same names as before, so imports from it keep working. Regenerate to get the new files.

- [#1593](https://github.com/kubb-labs/plugins/pull/1593) [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove stale package metadata: `typesVersions` entries for files that are not built, a `files` entry for a folder that does not exist, and unused dependencies. `@kubb/*` dependencies now read their range from the workspace catalog. The published range is unchanged.
- Updated dependencies [[`473e23b`](https://github.com/kubb-labs/plugins/commit/473e23ba2b3368069f38010a0df6db77ac18b3f3), [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac), [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc), [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc)]:
  - @kubb/plugin-valibot@0.4.0
  - @kubb/plugin-ts@5.7.3

## 6.5.1

### Patch Changes

- [#1583](https://github.com/kubb-labs/plugins/pull/1583) [`7e90893`](https://github.com/kubb-labs/plugins/commit/7e9089313953c4b4c97c49f0c2a2fac8a51c5027) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Quote values from the OpenAPI document with `text.quote` from `@kubb/kit`. A path, content type, operation ID or property name that holds a `'` no longer breaks the generated code.
  
  `@kubb/plugin-ts` now quotes an object-type key that is not an identifier with single quotes, the same as the other plugins: `{ 'content-type': string }` instead of `{ "content-type": string }`.
- Updated dependencies [[`7e90893`](https://github.com/kubb-labs/plugins/commit/7e9089313953c4b4c97c49f0c2a2fac8a51c5027)]:
  - @kubb/plugin-ts@5.7.1

## 6.5.0

### Minor Changes

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write files with kit templates instead of generators, and stop using deprecated kit APIs. Generated output does not change.
  
  - Each plugin registers its templates with `addTemplate`. The exported ones are `typeSchema` and `typeOperation` (plugin-ts), `fakerSchema` and `fakerOperation`, `valibotSchema` and `valibotOperation`, `cypressOperation`, and `mcpOperation` and `serverOperations` (plugin-mcp). Another plugin can register them or call their `render`.
  - `typeGenerator`, `fakerGenerator`, `valibotGenerator`, `cypressGenerator`, `mcpGenerator` and `serverGenerator` are removed. Register the templates above with `addTemplate` instead.
  - `setupClient` no longer takes `name`.
  - The user's `macros` option goes to `addMacro` instead of the deprecated `setMacros`.
  - Each plugin keeps its templates in `src/templates/`.

- [#1582](https://github.com/kubb-labs/plugins/pull/1582) [`f12f161`](https://github.com/kubb-labs/plugins/commit/f12f1611f249b32ca278cfa37d3fc891396d167b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `importPath` to `pluginFetch`, `pluginAxios`, and `pluginKy`. The generated operations, SDK classes, and query hooks import the client from that module, and Kubb still writes the full `.kubb/` runtime, including `config.ts`. The module re-exports `.kubb/client.ts` and overrides what it needs, such as a pre-configured `client`. Typed response headers and `securitySchemes` stay, also in the query hooks, and the headers validator helper still comes from `.kubb/standardSchema.ts`.

### Patch Changes

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Pick an operation's or a path's own server with `meta.serverIndex` instead of reading `server.index` from the `@kubb/adapter-oas` options. The generated `baseURL` is the same. An adapter other than `adapterOas` can now choose the server too, by setting `serverIndex`.

- [#1561](https://github.com/kubb-labs/plugins/pull/1561) [`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write each module's imports as one `File.Import` with `names`, in place of the deprecated `name`, `isTypeOnly` and `isNameSpace`. The generated code is unchanged.
- Updated dependencies [[`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8), [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f), [`f69034b`](https://github.com/kubb-labs/plugins/commit/f69034b24cab26d72cbe0c992fac53db35ca0107)]:
  - @kubb/plugin-ts@5.7.0
  - @kubb/plugin-valibot@0.3.0

## 6.4.1

### Patch Changes

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins find their files with kit's `ctx.file` and import each other's names with `from`, `provide` and `code`, instead of looking up each other's paths.
  
  - A resolver `name` override renames TanStack hooks (react-query, vue-query, swr) and msw handlers, but no longer their files. Those files are named from the `operationId`.
  - Named imports list their names in alphabetical order.
  - A query or MCP plugin without its client plugin in the config reports `KUBB_PLUGIN_NOT_FOUND`.
  - Operation types come from plugin-ts, or from `pluginZod({ inferred })`, in the same order as before: codec types first, then plugin-ts, then plain inferred types.

- [#1560](https://github.com/kubb-labs/plugins/pull/1560) [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.23.3`, which adds `Code`, `Raw`, `Origin`, `<File inline>` and `ctx.getFile`. These plugins use them.

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Build the path, banner and footer of files that hold many operations, such as msw `handlers.ts` and the SDK classes, with one shared helper. Generated output is unchanged.
- Updated dependencies [[`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308), [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432), [`79b3347`](https://github.com/kubb-labs/plugins/commit/79b334729d0401fee832841337ac57cd1bf3742e), [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308), [`d2af69c`](https://github.com/kubb-labs/plugins/commit/d2af69c51d29ada2f3cf6bc0c9f7bddbc0425db9)]:
  - @kubb/plugin-ts@5.6.1

## 6.4.0

### Minor Changes

- [#1540](https://github.com/kubb-labs/plugins/pull/1540) [`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `resolver` option now takes an array of resolver parts as well as one patch. The parts merge left to right over the plugin's default resolver.
  
  ```ts
  import { casing, resolverCasedFile } from '@kubb/kit'
  
  pluginTs({ resolver: [resolverCasedFile(casing.camel), { name: (name) => `Api${name}` }] })
  ```

### Patch Changes

- Updated dependencies [[`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32)]:
  - @kubb/plugin-ts@5.6.0
  - @kubb/plugin-valibot@0.2.0

## 6.3.1

### Patch Changes

- [#1537](https://github.com/kubb-labs/plugins/pull/1537) [`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on `@kubb/ast` directly, at the same version as `@kubb/kit`. Generated code does not change.

- [#1535](https://github.com/kubb-labs/plugins/pull/1535) [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-msw` handlers import `MswBody` from a shared `.kubb/mswBody.ts` instead of declaring it in each file.
- Updated dependencies [[`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b), [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb)]:
  - @kubb/plugin-ts@5.5.7

## 6.3.0

### Minor Changes

- [#1516](https://github.com/kubb-labs/plugins/pull/1516) [`88228cd`](https://github.com/kubb-labs/plugins/commit/88228cd562165a1bd90ac9a94ab1f7fb8dee00dc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add an opt-in `retry` setting to the generated client, on `client.setConfig` and on each call. It retries a transport error and the statuses 408, 429, 500, 502, 503, and 504, and works the same on fetch, axios, and ky.
  
  ```ts
  client.setConfig({ retry: 2 })
  
  await createOrder({ body, retry: { methods: ['POST'] } })
  await chargeCard({ body, retry: false })
  ```
  
  Retries are off unless you set `retry`. `POST` and `PATCH` are retried only when `retry.methods` names them. A streaming call with `retry` reopens a dropped Server-Sent Events stream with its `Last-Event-ID`. On the Ky client, a call with `retry` on switches Ky's own retry off.

- [#1513](https://github.com/kubb-labs/plugins/pull/1513) [`4a23069`](https://github.com/kubb-labs/plugins/commit/4a23069f87f2d89d72fb77ea4ff5a6524d05f063) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rename `ParseError` to `ValidationError`, to match `onValidationError`. `ParseError` is still exported as a deprecated alias, so existing imports and `instanceof ParseError` checks keep working. `error.name` is now `'ValidationError'`: update any check on `error.name === 'ParseError'`.

### Patch Changes

- [#1513](https://github.com/kubb-labs/plugins/pull/1513) [`4a23069`](https://github.com/kubb-labs/plugins/commit/4a23069f87f2d89d72fb77ea4ff5a6524d05f063) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep the HTTP status when a response body fails its schema. A `ValidationError` thrown inside a call now carries `status`, `method`, `direction`, and `source`, so `error.status === 404` works when a non-2xx body does not match its error schema.

## 6.2.0

### Minor Changes

- [#1498](https://github.com/kubb-labs/plugins/pull/1498) [`4dea353`](https://github.com/kubb-labs/plugins/commit/4dea353d0898f9fcf640199d467a004653cf86c0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Accept `'valibot'` in the `validator` option, next to `'zod'`. The client then validates with the schemas of `@kubb/plugin-valibot`.
  
  ```ts
  export default defineConfig({
    plugins: [pluginTs(), pluginValibot(), pluginFetch({ validator: { request: 'valibot', params: 'valibot', response: 'valibot' } })],
  })
  ```
  
  `@kubb/plugin-zod` and `@kubb/plugin-valibot` are now optional peer dependencies of `@kubb/plugin-client`, so it no longer installs them for you. Install the one your `validator` names.

### Patch Changes

- [#1491](https://github.com/kubb-labs/plugins/pull/1491) [`a1b4efe`](https://github.com/kubb-labs/plugins/commit/a1b4efe774ac02112c77bb1b84195c5f923b8f5b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `@kubb/plugin-ky`, which generates a type-safe HTTP client that sends with [Ky](https://github.com/sindresorhus/ky). Pass Ky options such as `retry`, `timeout`, and `hooks` in `options`, on a call or with `client.setConfig`. A call is sent once unless you set `retry`, as with the fetch and axios clients. The query and MCP plugins accept `client: 'ky'`.
  
  ```ts
  import { pluginKy } from '@kubb/plugin-ky'
  
  export default defineConfig({
    plugins: [pluginTs(), pluginKy({ baseURL: 'https://petstore.swagger.io/v2' })],
  })
  ```
  
  The `@kubb/plugin-fetch` and `@kubb/plugin-client` docs now point to `@kubb/plugin-ky`.

- [#1506](https://github.com/kubb-labs/plugins/pull/1506) [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.21.2.
- Updated dependencies [[`9cc713f`](https://github.com/kubb-labs/plugins/commit/9cc713f66aac9a216570c2e31d6019980f670d93), [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04), [`e47b1e9`](https://github.com/kubb-labs/plugins/commit/e47b1e9fbd0de17b9146afbc30775e2ab4dbd2ca)]:
  - @kubb/plugin-valibot@0.1.0
  - @kubb/plugin-ts@5.5.6

## 6.1.1

### Patch Changes

- [#1481](https://github.com/kubb-labs/plugins/pull/1481) [`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.2.
- Updated dependencies [[`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca)]:
  - @kubb/plugin-ts@5.5.5
  - @kubb/plugin-zod@5.9.5

## 6.1.0

### Minor Changes

- [#1479](https://github.com/kubb-labs/plugins/pull/1479) [`f868cb2`](https://github.com/kubb-labs/plugins/commit/f868cb26b8ce9d1e92d9ddf9c79d6f4c53bda790) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the `auth` option. With `auth: { mode: 'required' }`, a generated function whose operation needs a security scheme takes `auth` as a required option, so a call without a token fails to compile. Operations without `security`, or that allow `{}`, keep `auth` optional.

## 6.0.4

### Patch Changes

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite the docs each plugin ships for kubb.dev to lead with tables, steps, and examples instead of long prose. The axios and fetch plugins merge their base URL, authentication, and interceptor guides into one `configure-requests` guide, and the client plugin's authentication guide moves into `write-your-client`. Option types and defaults are checked against the code.

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare Kubb 5.19.0 or later in `kubb-extension.json`. The plugins have needed 5.19.0 since they started using the store form of `memo`, but the manifest still allowed 5.18.4, so `kubb add` and the compatibility check accepted a Kubb version the plugins fail on.
- Updated dependencies [[`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb), [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb)]:
  - @kubb/plugin-ts@5.5.4
  - @kubb/plugin-zod@5.9.4

## 6.0.3

### Patch Changes

- [#1467](https://github.com/kubb-labs/plugins/pull/1467) [`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.1.
- Updated dependencies [[`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4)]:
  - @kubb/plugin-ts@5.5.3
  - @kubb/plugin-zod@5.9.3

## 6.0.2

### Patch Changes

- [#1463](https://github.com/kubb-labs/plugins/pull/1463) [`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.19.0. Most plugins use the store form of `memo` from `@kubb/kit`, which 5.19.0 added.

- [#1466](https://github.com/kubb-labs/plugins/pull/1466) [`f552d00`](https://github.com/kubb-labs/plugins/commit/f552d00a05a44583c4731e0ce18e7e8fc226ebb8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Document `pathParamsCasing: 'camelcase'` from `@kubb/adapter-oas`, which turns a `{pet-id}` path key into `petId`.
- Updated dependencies [[`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937)]:
  - @kubb/plugin-ts@5.5.2
  - @kubb/plugin-zod@5.9.2

## 6.0.1

### Patch Changes

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the docs each plugin ships for kubb.dev. Examples now run and typecheck against the generated output, and option types, defaults, and generated names match the code.

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-react-query`: the `customOptions` starter file imports `HookOptions` from the generated `HookOptions.ts` file, so it no longer needs a root barrel.
  
  `@kubb/plugin-fetch` and `@kubb/plugin-axios`: `returnType: 'plain'` is no longer accepted or offered, because it generated code that did not typecheck. It stays available on `@kubb/plugin-client`.
  
  `kubb-extension.json` now matches the code: `query.methods` defaults to `GET` and `QUERY`, `client` offers `client`, `@kubb/plugin-ts` is an optional dependency, `@kubb/plugin-client` lists `returnType`, and `@kubb/plugin-redoc` no longer lists `banner` and `footer`.
- Updated dependencies [[`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982), [`96cd58f`](https://github.com/kubb-labs/plugins/commit/96cd58f40103c9ccbf2fef6e624efa2c1a3c1eed), [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982)]:
  - @kubb/plugin-ts@5.5.1
  - @kubb/plugin-zod@5.9.1

## 6.0.0

### Major Changes

- [#1350](https://github.com/kubb-labs/plugins/pull/1350) [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Run the fetch and axios clients on one core with the same interceptors and client factory.
  
  - Import types from `templates/client.ts` and the runtime from `@kubb/plugin-client/templates/*`. `templates/fetch.ts` and `templates/axios.ts` are gone.
  - `FetchOptions` and `AxiosOptions` are now `NativeOptions`.
  - Rename `codecs` to `mediaTypes`, `serialize` to `encode`, and `deserialize` to `decode`, and move a custom `serializer.body` into a `mediaTypes` entry.
  - Replace `responseType` with `parseAs`, and catch the `ParseError` that invalid JSON now throws.
  - Replace `toEventStream(call, { shape })` with `client.stream({ ...config, eventShape })`, and name its result `StreamResult` with the event type, such as `StreamResult<Responses, true, ServerSentEvent<Pet>>`. `EventStreamResult` is gone.
  - Return a web `Response` from a custom transport, built with `toRequestInit(request)`.
  - Narrow `client.interceptors.error` handlers with `ResponseError.is`, since they now also get network and validation errors.
  - On axios, `client.interceptors` handlers get the core objects. Put native handlers on `getAxiosInstance().interceptors`. `validateStatus`, `AxiosTransport`, `InterceptorFn`, and `InterceptorChannel` are gone.
  - Make a custom client (`importPath`) generic and add a `stream` method.
  - With `sdk` tag classes, rename `new pet(config)` to `new PetClient(config)`.
  - Use the `servers` entry on a path or operation as that operation's default `baseURL`. A `baseURL` on the call still wins.
  
  ```diff
  - import { client, defaultTransport } from './gen/.kubb/client'
  + import { client, createAxiosTransport, getAxiosInstance } from './gen/.kubb/client'
  
  - defaultTransport.defaults.timeout = 10_000
  - client.setConfig({ transport: axios.create({ baseURL }) })
  + getAxiosInstance().defaults.timeout = 10_000
  + client.setConfig({ transport: createAxiosTransport(axios.create({ baseURL })) })
  ```
  
  To upgrade, regenerate, run `tsc --noEmit`, and follow your plugin's "Migrate to v6" guide. The query plugins work with v5 and v6.

### Minor Changes

- [#1392](https://github.com/kubb-labs/plugins/pull/1392) [`f003a3a`](https://github.com/kubb-labs/plugins/commit/f003a3aed5056d2447404f08bc3237a67c6a0dd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Export `resolveClientOptions`, `setupClient`, `clientDependencies`, `resolverClient`, and the `ClientOptions` and `ClientResolvedOptions` types from `@kubb/plugin-client`. `@kubb/plugin-fetch` and `@kubb/plugin-axios` now use them, and a transport plugin of your own can too.
  
  Drop the undocumented `clientGenerator` export from `@kubb/plugin-fetch` and `@kubb/plugin-axios`.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write a serializer or form media type into `.kubb/` only when the spec needs it.
  
  - Kubb writes `.kubb/config.ts` with the serializers and media types of the spec, and `setConfig({ serializer })` merges per key.
  - The serializers live in `.kubb/serializers/`. `defaultQuerySerializer`, `defaultPathSerializer` and `applyHeaderStyles` are now `serializeQuery`, `serializePath` and `serializeHeaders`, and `serializer.header` and `serializer.cookie` are new config keys.
  - The form media types live in `.kubb/mediaTypes/` as `multipartFormData` and `urlencoded`. `formMediaTypes` is gone.
  - Each security scheme is written once, as `securitySchemes` in `.kubb/client.ts`.
  - A client built with `createClientCore` needs its serializers passed in `serializer`.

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

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Return the response headers on every result, and support the OpenAPI 3.2 cookie style and named servers.
  
  - Return the response's `Headers` as `headers` on every result and on a thrown `ResponseError`. For a response that declares headers, `headers.get` suggests their names once `status` is narrowed.
  - Type the declared headers of a `text/event-stream` or JSON Lines response too. Such a call returns `StreamResultWithHeaders`, or `UnwrappedStreamResultWithHeaders` with `returnType: 'data'`, and `StreamResult`, `UnwrappedStreamResult` and `client.stream` take the headers record as an optional last type argument.
  - Send a `style: cookie` parameter without percent-encoding, with `explode` on by default. A value it cannot send, such as one with `;`, throws a `TypeError`.
  - Pass an `oauth2` scheme's `flows` and `metadataUrl`, and an `openIdConnect` scheme's `url`, to the `auth` resolver.
  - Export the servers that have a `name` as `servers` from `.kubb/client.ts`.
  
  ```ts
  import { client, servers } from './gen/.kubb/client'
  
  client.setConfig({ baseURL: servers.staging })
  ```
  
  `server.index` no longer counts a server without a `url`. A custom client (`importPath`) gets no typed headers. It must accept `flows`, `metadataUrl` and `url` in a `security` entry and `style: 'cookie'` in `styles`, as the "Write your client" guide shows.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read the OpenAPI 3.1 and 3.2 fields that Kubb 5.18 adds, which needs Kubb 5.18.4 or later.
  
  - Treat a status range such as `2XX` as a success response.
  - Write a range in lower case: `ListPetsStatus2XX` becomes `ListPetsStatus2xx`, and the `'2XX'` key becomes `'2xx'`.
  - Add `@see` from an operation's `externalDocs` to its JSDoc.
  
  After you regenerate, rename imports of the `…Status2XX` names. An upper-case range key such as `'2XX'` or `'5XX'` in a hand-written responses record or `validator.error` map is no longer read, so write it in lower case.

- [#1449](https://github.com/kubb-labs/plugins/pull/1449) [`73a7053`](https://github.com/kubb-labs/plugins/commit/73a7053c25e73212b12d1107a8cac38f5a7e1408) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the `returnType` option to `@kubb/plugin-client`. Set it to `'full'` to wrap generated operations in `withUnwrap` from your `importPath` module, so callers can use `.unwrap()`, or to `'data'` to resolve to the body. The default stays `'plain'`.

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

- [#1452](https://github.com/kubb-labs/plugins/pull/1452) [`298daf9`](https://github.com/kubb-labs/plugins/commit/298daf9e415bfd047202f1df0848089a8ce00fb7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite the "Migrate to v6" guides for the client, fetch, and axios plugins from the changes on `main`. They now cover JSON Lines streams, response headers, cookie styles, the new serializer and media type files, generated file paths, and error validators per status, and drop exports that 5.x never had.

- [#1350](https://github.com/kubb-labs/plugins/pull/1350) [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Make the fetch and axios clients handle headers, bodies, errors and streams the same way.
  
  - Send an object query parameter without a `style` as `name=odie&age=3` and an array header as `X-Ids: 3,4`, the OpenAPI defaults. Set `style: deepObject` to keep `filter[name]=odie`.
  - Send `body: null` as the JSON document `null`, return `undefined` for an empty body, and report `{ status, statusText }` as `error` for a failed call without a body.
  - Check an error body against the schema of its own status with a `validator.error` map, such as `{ 404: getPetStatus404Schema, '5xx': getPetStatus5xxSchema }`. A status the document leaves out resolves with its body as `error`.
  - Send `Accept: text/event-stream` on a stream call, and reject an aborted call or stream with the signal's reason.
  - Type-check the `.kubb/` runtime with `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, `isolatedDeclarations` and `@total-typescript/ts-reset`.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix request serialization that did not match the OpenAPI style examples.
  
  - Send an array of objects with `style: deepObject` as indexed keys, such as `items[0][price]=p_1`, instead of `items=[object Object]`.
  - Default `explode` to `false` for `spaceDelimited` and `pipeDelimited`, so an array goes out as `ids=1%7C2`.
  - Keep `#`, `&`, `+` and `%20` intact with `allowReserved`, and send a space as `%20` instead of `+`.
  - Follow the `encoding` of a form body property: a JSON `contentType` sends one JSON value, and `explode: false` sends a multipart array as one part.
  - Stop writing `//` before the path when `baseURL` ends in `/`.
  
  The serialization guides now list how each `style` and `explode` combination is encoded.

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
- Updated dependencies [[`65c6ba1`](https://github.com/kubb-labs/plugins/commit/65c6ba11a703783fd35f3511b0683a1391a47b43), [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237)]:
  - @kubb/plugin-ts@5.5.0
  - @kubb/plugin-zod@5.9.0

## 5.11.1

### Patch Changes

- [#1368](https://github.com/kubb-labs/plugins/pull/1368) [`821265a`](https://github.com/kubb-labs/plugins/commit/821265a374d1431288b745f863c28d2dc5d9ac63) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - An operation whose `requestBody` is not `required: true` now types `body` as optional in its options, as OpenAPI defines. A call such as petstore's `updateUser({ path: { username } })` typechecks without a body. When the operation has no required parameter either, the generated client takes no argument at all, such as `createUser()`. A body marked `required: true` stays required.
- Updated dependencies [[`6fadb07`](https://github.com/kubb-labs/plugins/commit/6fadb07c0e99de2732115486c2139060bd82d5e5), [`821265a`](https://github.com/kubb-labs/plugins/commit/821265a374d1431288b745f863c28d2dc5d9ac63), [`6fadb07`](https://github.com/kubb-labs/plugins/commit/6fadb07c0e99de2732115486c2139060bd82d5e5)]:
  - @kubb/plugin-ts@5.4.2
  - @kubb/plugin-zod@5.8.3

## 5.11.0

### Minor Changes

- [#1332](https://github.com/kubb-labs/plugins/pull/1332) [`d52d796`](https://github.com/kubb-labs/plugins/commit/d52d796bde29fed3f99e87438f410bbbec092b2a) Thanks [@tombeckenham](https://github.com/tombeckenham)! - Choose the response parser from each content type when one success response declares more than one. A binary body such as `audio/mpeg` stays a `Blob` when the same response also returns `text/event-stream`, including media types Kubb only knows are binary from `format: binary`.
  
  Custom clients: `responseType` can now be a map from content type to parser, such as `{ 'audio/mpeg': 'blob', 'text/event-stream': 'stream' }`. Widen its type to `string | Record<string, string>` and pick the parser from the response `Content-Type`.

## 5.10.0

### Minor Changes

- [#1340](https://github.com/kubb-labs/plugins/pull/1340) [`6714ffe`](https://github.com/kubb-labs/plugins/commit/6714ffea747595ce37fd90455c5507fed545991e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship the client runtime once. `@kubb/plugin-client` now holds the templates every client plugin copies: `core.ts` (the request pipeline, interceptors, validation, and result types), `serializers.ts`, `standardSchema.ts`, and `sse.ts`. `@kubb/plugin-fetch` and `@kubb/plugin-axios` depend on it, copy those files into `.kubb/`, and keep one template of their own, `client.ts`, with the transport and the types bound to its native request and response.
  
  - Generated output gains `.kubb/core.ts`, which `.kubb/client.ts` re-exports with the result types bound to the transport's native request and response.
  - `.kubb/sse.ts` is still written only for a document with a `text/event-stream` operation. `.kubb/client.ts` then re-exports it, so `ServerSentEvent` and `toEventStream` stay importable from the client.

- [#1345](https://github.com/kubb-labs/plugins/pull/1345) [`0a5a254`](https://github.com/kubb-labs/plugins/commit/0a5a2546d50ae159e87e09e7ff7017140309013a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Iterate a stream call's result directly. `EventStreamResult` is now an `AsyncIterable` of its events, so `for await (const event of await streamChat(...))` works, and the call can go to anything that reads an `AsyncIterable` without `.stream`. The `stream` property stays and yields the same events.

- [#1338](https://github.com/kubb-labs/plugins/pull/1338) [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type server-sent events by name from OpenAPI 3.2 `itemSchema` and validate them one by one.
  
  - Import `ServerSentEvent` and `toEventStream` from the new `.kubb/sse.ts` instead of `.kubb/client.ts`.
  - Narrow `event.data` with `switch (event.event)` when the `itemSchema` names each event.
  - Validate each event with `validator: 'zod'`, map it first with `transform`, and end the stream on a sentinel with `terminator`.
  - Read `lastEventId` on the result to resume a dropped stream with a `Last-Event-ID` header on a new call.
  - Export `TypedEvent` from a custom `@kubb/plugin-client` module.
  
  ```ts
  const { stream } = await streamChat({ body, terminator: '[DONE]' })
  
  for await (const event of stream) {
    if (event.event === 'message_delta') render(event.data)
  }
  ```

- [#1345](https://github.com/kubb-labs/plugins/pull/1345) [`0a5a254`](https://github.com/kubb-labs/plugins/commit/0a5a2546d50ae159e87e09e7ff7017140309013a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give stream calls the same shape as regular calls. A stream operation now takes `StreamOptions<TData, ThrowOnError>` and returns `StreamResult<TResponses, ThrowOnError>`, the stream versions of `Options` and `RequestResult`. The result also carries `status`, `error`, `contentType`, and `request`, and checking `status` narrows `error` to the declared error body, as on a regular call. With `throwOnError: false`, a failed stream call now returns its `status` and `error` body. It used to return an empty stream and drop the error. The events are also the result's `data`, so `.unwrap()` resolves to them, and with `returnType: 'data'` a stream call now returns only its events, as a regular call returns only its body. It used to return the full result. `EventStreamOptions` is unchanged. `EventStreamResult` keeps its type parameters and gains `data`, `status`, `error`, `contentType`, `request`, and `[Symbol.asyncIterator]`, so a hand-built `EventStreamResult`, such as a test mock, needs those members to typecheck.

- [#1348](https://github.com/kubb-labs/plugins/pull/1348) [`0560f5d`](https://github.com/kubb-labs/plugins/commit/0560f5d823833980831fffef39378324c7302ae0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Make a stream call fail loudly on an answer that is not an event stream.
  
  - A successful answer with a body that is not a stream, such as a JSON body, now throws a `TypeError` with the decoded body as its `cause`. It used to return an empty stream and lose the body. A successful answer with no body still returns an empty stream.
  - A streamed body is parsed as server-sent events whatever its content type says, as in earlier releases, so a server or proxy that drops the `text/event-stream` header still delivers its events.
  - An event the server ends without a blank line is now dropped, as the WHATWG event stream specification and browser `EventSource` do. End each event with a blank line, including the last one.

### Patch Changes

- [#1343](https://github.com/kubb-labs/plugins/pull/1343) [`eb2069f`](https://github.com/kubb-labs/plugins/commit/eb2069fc108d0d70b6fbae36bf63dad26ccc6a8d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate a shorter `.kubb/client.ts`. The shared `core.ts` now reads `NativeRequest` and `NativeResponse` from the `client.ts` next to it and uses them as its type defaults, so the client no longer re-declares `RequestResult`, `UnwrappedResult`, `Transport`, `TransportResult`, `CallResult`, and `ResponseErrorConfig` only to bind them. Every name is still exported from `.kubb/client.ts` with the same type.

- [#1338](https://github.com/kubb-labs/plugins/pull/1338) [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read an OpenAPI 3.2 `in: querystring` parameter as the operation's whole query string. A form-encoded object spreads into `query`, so its keys are typed and serialized like query parameters. A JSON one stays one value, sent as the whole query string without its name.
- Updated dependencies [[`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6)]:
  - @kubb/plugin-ts@5.4.1
  - @kubb/plugin-zod@5.8.2

## 5.9.0

### Minor Changes

- [#1314](https://github.com/kubb-labs/plugins/pull/1314) [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins no longer need the `kubb` package. They import `@kubb/kit` and `@kubb/renderer-jsx` directly and list them as dependencies instead of a peer on `kubb`. A project that runs Kubb from code with `createKubb` from `@kubb/core` no longer installs the CLI, MCP server, Studio, and bundler integrations that `kubb` brings. This works with npm, pnpm, Yarn (including Plug'n'Play), and Bun without extra installs. If you use the `kubb` CLI, nothing changes.
  
  `@kubb/plugin-ts` no longer installs `@kubb/parser-ts`. It is now an optional peer dependency, needed only when a `printer.nodes` handler returns a TypeScript compiler node, which is deprecated. If that happens and `@kubb/parser-ts` is missing, the build fails with `KUBB_MISSING_DEPENDENCY` and tells you to run `npm i -D @kubb/parser-ts`. Return a string from the handler instead to avoid the dependency.
  
  `@kubb/plugin-redoc` lists `@kubb/adapter-oas` as a peer dependency instead of a dependency, so it uses your project's copy.
  
  A project that pins an older Kubb version keeps one `@kubb/core` with npm and Bun. With pnpm or Yarn, pin `@kubb/kit` and `@kubb/renderer-jsx` to your Kubb version in `overrides` or `resolutions` to get the same.

### Patch Changes

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.15.2`: `@kubb/kit` and `@kubb/renderer-jsx` for every plugin, `@kubb/parser-ts` as the optional peer of `@kubb/plugin-ts`, and `@kubb/adapter-oas` as the peer of `@kubb/plugin-redoc`.

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache each operation's client and dependency file with `ctx.memo` instead of `ctx.cache`. This keeps the plugins working once `@kubb/core` drops `ctx.cache`. Generated output does not change.

- [#1304](https://github.com/kubb-labs/plugins/pull/1304) [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Compute build-constant work once per build through `memo` instead of once per schema or operation node: the Zod printers, the operation type source a client or hook takes its types from, the `TData` and `TError` expressions of each hook, and the circular and enum name sets. Each key prefix is registered in `Kubb.MemoRegistry`.
- Updated dependencies [[`1fd420e`](https://github.com/kubb-labs/plugins/commit/1fd420edfc2d479808b8af6d48526ea923aa6a41), [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612), [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8), [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77), [`b4c30d3`](https://github.com/kubb-labs/plugins/commit/b4c30d3ae240548e0d5ab69f5f3a06fba8ebf49d), [`5d013e3`](https://github.com/kubb-labs/plugins/commit/5d013e3d8a747780f81b7eb67be603695ac9c0bb)]:
  - @kubb/plugin-ts@5.4.0
  - @kubb/plugin-zod@5.8.0

## 5.8.1

### Patch Changes

- [#1299](https://github.com/kubb-labs/plugins/pull/1299) [`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `camelCase` and `pascalCase` from `kubb/kit` instead of a copy bundled into each plugin, and compute each resolved name once per build through `this.memo`, with the key prefixes registered in `Kubb.MemoRegistry`. A grouped SDK class whose tag starts with a digit now gets a valid class name. Needs kubb 5.15 or later.
- Updated dependencies [[`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f)]:
  - @kubb/plugin-ts@5.3.3
  - @kubb/plugin-zod@5.7.4

## 5.8.0

### Minor Changes

- [#1257](https://github.com/kubb-labs/plugins/pull/1257) [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A request body offered in several media types now pairs each body variant with its `contentType.request`. The first media type stays the default; any other variant must pass `contentType`, so sending the JSON body of a multipart-first operation as multipart is a type error.

### Patch Changes

- [#1251](https://github.com/kubb-labs/plugins/pull/1251) [`4c5d703`](https://github.com/kubb-labs/plugins/commit/4c5d70327c9517c39ae16851f973ccf508d7a09e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated clients now pass the `encoding` of a form or multipart request body as `styles.body`.

- [#1259](https://github.com/kubb-labs/plugins/pull/1259) [`73b2ee4`](https://github.com/kubb-labs/plugins/commit/73b2ee42f4b4c6e04331237f2e17d81c299aa2fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Emit the declared request media type for JSON bodies and JSON-encode string bodies in the Fetch and Axios clients.

- [#1255](https://github.com/kubb-labs/plugins/pull/1255) [`970e6a1`](https://github.com/kubb-labs/plugins/commit/970e6a1d640f5c4e1872fe7fc8deb6434558756a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Path parameter styles are keyed by the spec name of the parameter, so `style` and `explode` now apply to path parameters that are not camelCase, such as `pet_id` and `scope.id`.

- [#1288](https://github.com/kubb-labs/plugins/pull/1288) [`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Avoid duplicate exports when operations, components, or inline TypeScript enums produce the same name. Requires Kubb 5.14.6.

- [#1258](https://github.com/kubb-labs/plugins/pull/1258) [`e6b99b9`](https://github.com/kubb-labs/plugins/commit/e6b99b9ac8a0b965a881194b2ecc37f5921cfc38) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Prefix reserved-word operation names with `_` so generated functions and their references compile.
- Updated dependencies [[`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d), [`cbcac52`](https://github.com/kubb-labs/plugins/commit/cbcac52e9e8f1b6fa65b871c68ea1d5a6b15f761), [`fa27169`](https://github.com/kubb-labs/plugins/commit/fa27169ee15653a3cfd58f89ec30028bb96eb54c), [`6c53ce3`](https://github.com/kubb-labs/plugins/commit/6c53ce350efbca1cfc0836a41e9d297b3f7ff1af), [`758aec3`](https://github.com/kubb-labs/plugins/commit/758aec3d5b4044de9e1d2981c3c02ea1955cd143), [`11389cd`](https://github.com/kubb-labs/plugins/commit/11389cd80f2dae489ba7dfc6df2b4843f6e6ee69), [`cc0a2af`](https://github.com/kubb-labs/plugins/commit/cc0a2af243030248e9735f180561b7bc0c60e6df), [`df86551`](https://github.com/kubb-labs/plugins/commit/df86551b33bac4aa83430cb4ff72c6f47bd090c2), [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9), [`44bee8e`](https://github.com/kubb-labs/plugins/commit/44bee8e50f4f46935957e9b53614a789e402c8d0), [`aa8b947`](https://github.com/kubb-labs/plugins/commit/aa8b947f15c459ff4d3068c5853e999b05fda7c9), [`754fac6`](https://github.com/kubb-labs/plugins/commit/754fac619734a3edcaea3fbd7b7fd07c1b34243a)]:
  - @kubb/plugin-ts@5.3.0
  - @kubb/plugin-zod@5.7.3

## 5.7.2

### Patch Changes

- [#1218](https://github.com/kubb-labs/plugins/pull/1218) [`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.13.1 or later.
- Updated dependencies [[`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436), [`a117810`](https://github.com/kubb-labs/plugins/commit/a117810f9a7f5ec489bc842119f023e918565d83), [`16a4fb8`](https://github.com/kubb-labs/plugins/commit/16a4fb8712c41a5b86324509a3da81171876f43e)]:
  - @kubb/plugin-ts@5.2.0
  - @kubb/plugin-zod@5.7.2

## 5.7.1

### Patch Changes

- [#1210](https://github.com/kubb-labs/plugins/pull/1210) [`0ecc416`](https://github.com/kubb-labs/plugins/commit/0ecc4169c2a5a5d36489c52e7c3d0daec12d6222) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type clients, query hooks, and MCP handlers from `pluginZod({ inferred: 'codec' })` when it is set, so a custom codec param takes its domain value.
  
  - Types a codec param such as a `URL` with the value the encode schema accepts, instead of the wire `string`, also next to `pluginTs()`.
  - Types the decoded response, such as a `URL` or `bigint`, in `data`.
  - Makes `pluginTs()` optional for React Query, SWR, Vue Query, and MCP when `pluginZod({ inferred })` supplies the types.
  - Renames `inferred: 'direction'` to `inferred: 'codec'`. `'direction'` still works as a deprecated alias.
- Updated dependencies [[`0ecc416`](https://github.com/kubb-labs/plugins/commit/0ecc4169c2a5a5d36489c52e7c3d0daec12d6222)]:
  - @kubb/plugin-zod@5.7.1

## 5.7.0

### Minor Changes

- [#1208](https://github.com/kubb-labs/plugins/pull/1208) [`01c618d`](https://github.com/kubb-labs/plugins/commit/01c618d6f5b0a090abfb834952ec3d7833481bd6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `validator.params: 'zod'` to validate and encode path, query, and header params before a request is sent.
  
  - Sends codec params in their wire form, such as a `Date` as `2026-10-01`, and rejects an invalid param before the request.
  - Merges client and call `headers` case-insensitively, with the call winning.
  - Adds a required `source` field to `ValidationErrorContext`.
  - Narrows `client.getUrl` to a `UrlConfig` instead of a full `RequestConfig`.
  - Requires a custom `@kubb/plugin-client` module to export `toHeadersStandardSchema` when `params` is on.
  
  ```typescript
  pluginZod({ inferred: 'direction' })
  pluginFetch({ validator: { request: 'zod', params: 'zod', response: 'zod' } })
  ```

### Patch Changes

- [#1205](https://github.com/kubb-labs/plugins/pull/1205) [`e50c36e`](https://github.com/kubb-labs/plugins/commit/e50c36e4f9a2a13993fd3271fe161666c12f9ace) Thanks [@xeoneux](https://github.com/xeoneux)! - Pass the operation's OAuth scopes to the `auth` resolver via `Auth.scopes`.
- Updated dependencies [[`01c618d`](https://github.com/kubb-labs/plugins/commit/01c618d6f5b0a090abfb834952ec3d7833481bd6)]:
  - @kubb/plugin-zod@5.7.0

## 5.6.0

### Minor Changes

- [#1201](https://github.com/kubb-labs/plugins/pull/1201) [`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.22 or newer, to match `kubb` and `@kubb/core`.

### Patch Changes

- Updated dependencies [[`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e), [`9f72b82`](https://github.com/kubb-labs/plugins/commit/9f72b82802e28766433316475dcffdee7916046a), [`726eb48`](https://github.com/kubb-labs/plugins/commit/726eb481716135048c03de79d264ae0472e563c6)]:
  - @kubb/plugin-ts@5.1.0
  - @kubb/plugin-zod@5.6.0

## 5.5.16

### Patch Changes

- [#1165](https://github.com/kubb-labs/plugins/pull/1165) [`5d76f27`](https://github.com/kubb-labs/plugins/commit/5d76f2736eabb43ab72b5b7cc6880d54f09e5712) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Studio can now edit more plugin options, because each `kubb-extension.json` lists them:
  
  - Every plugin: `output.banner` and `output.footer` as text.
  - `@kubb/plugin-axios` and `@kubb/plugin-fetch`: `returnType` and `throwOnErrorDefault`.
  - `@kubb/plugin-client`: `throwOnErrorDefault`.
  - `@kubb/plugin-faker`: `typeMode`.
  - `@kubb/plugin-zod`: `compile` and `typeGuards` as on or off.
  - `@kubb/plugin-react-query`: `customOptions.importPath` and `customOptions.name`.
- Updated dependencies [[`ccce85d`](https://github.com/kubb-labs/plugins/commit/ccce85d735d2ac92c42011d4bdf11431de12a7c1), [`5d76f27`](https://github.com/kubb-labs/plugins/commit/5d76f2736eabb43ab72b5b7cc6880d54f09e5712), [`07c62dd`](https://github.com/kubb-labs/plugins/commit/07c62dd57990afbfb12e0c937d446710fbcdc009), [`60cc33e`](https://github.com/kubb-labs/plugins/commit/60cc33e99e72bcf5408738d207434d25ebb6dbdb)]:
  - @kubb/plugin-ts@5.0.15
  - @kubb/plugin-zod@5.4.13

## 5.5.15

### Patch Changes

- [#1124](https://github.com/kubb-labs/plugins/pull/1124) [`d7faeeb`](https://github.com/kubb-labs/plugins/commit/d7faeeb2771132e3cee2c5b17076d95b0a432d62) Thanks [@mohammad-naji7](https://github.com/mohammad-naji7)! - Emit `allowReserved` for query parameters in the generated `styles`, so the runtime keeps reserved characters in those values unencoded.

## 5.5.14

### Patch Changes

- [#1139](https://github.com/kubb-labs/plugins/pull/1139) [`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.12 or higher.
- Updated dependencies [[`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414)]:
  - @kubb/plugin-ts@5.0.14
  - @kubb/plugin-zod@5.4.12

## 5.5.13

### Patch Changes

- [#1135](https://github.com/kubb-labs/plugins/pull/1135) [`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship separate CommonJS type declarations, so `require` consumers get correct types under `moduleResolution: node16` and `nodenext`.
  
  - Points the `require` condition at new `.d.cts` files. It used to reuse the ESM `.d.ts`, which TypeScript then read as ESM.
  - Removes the untyped `rolldown-runtime` import from the published declarations, which failed under `skipLibCheck: false`.
- Updated dependencies [[`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19)]:
  - @kubb/plugin-ts@5.0.13
  - @kubb/plugin-zod@5.4.11

## 5.5.12

### Patch Changes

- [#1131](https://github.com/kubb-labs/plugins/pull/1131) [`5c9ae77`](https://github.com/kubb-labs/plugins/commit/5c9ae772af531103fd2584cdac0475dbf9c7dea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Config mistakes now fail with a diagnostic code and a fix instead of a plugin crash. A client plugin without `pluginTs()` or `pluginZod({ inferred: true })` now fails instead of generating nothing.
- Updated dependencies [[`5c9ae77`](https://github.com/kubb-labs/plugins/commit/5c9ae772af531103fd2584cdac0475dbf9c7dea6), [`d333749`](https://github.com/kubb-labs/plugins/commit/d33374925860b5b3dfe0762eb4b3926c4f9fef59), [`94dcb86`](https://github.com/kubb-labs/plugins/commit/94dcb86a6625f98305da7bbbd747ac36ff460673), [`be793ae`](https://github.com/kubb-labs/plugins/commit/be793ae1f9c73c3a3a6723733564c8f0cb2c0cf2), [`e69f6db`](https://github.com/kubb-labs/plugins/commit/e69f6db78c460f5cf1abe25acd560c3e00901485)]:
  - @kubb/plugin-zod@5.4.10
  - @kubb/plugin-ts@5.0.12

## 5.5.11

### Patch Changes

- [#1113](https://github.com/kubb-labs/plugins/pull/1113) [`6d660cc`](https://github.com/kubb-labs/plugins/commit/6d660cce26b29f80d6e86ad846b4252747dfdde2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Accept `@kubb/plugin-client` as the client plugin. The `client` option now also takes `'client'`, a lone registered `@kubb/plugin-client` is auto-detected, and the generated hooks and handlers call its operations and import `RequestConfig` and `ResponseErrorConfig` from your `importPath` module.

## 5.5.10

### Patch Changes

- [#1093](https://github.com/kubb-labs/plugins/pull/1093) [`6dff4fe`](https://github.com/kubb-labs/plugins/commit/6dff4fe783ae851205baa226cb411bf4cbccceba) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - List `optionalDependencies` in `kubb-extension.json`.

- [#1098](https://github.com/kubb-labs/plugins/pull/1098) [`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type each plugin with `PluginType` from `kubb/kit`, the new name of `PluginFactoryOptions`.
- Updated dependencies [[`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e)]:
  - @kubb/plugin-ts@5.0.11
  - @kubb/plugin-zod@5.4.9

## 5.5.9

### Patch Changes

- [#1086](https://github.com/kubb-labs/plugins/pull/1086) [`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give each extension page on kubb.dev the same sections (Setup, Options worth knowing, and Example), and fix claims that did not match the code.
  
  - List the peer versions the generated code needs, such as `@tanstack/react-query` 5.82, `swr` 2.2, `@faker-js/faker` v10, and `cypress` v15 or v16.
  - Say that `validator: 'zod'` validates response bodies only, and that `{ request: 'zod', response: 'zod' }` also validates request bodies.
  - Say which React Query and Vue Query options need `hooks: true`.
  - Say that the MCP server starts through `startServer()` and that the generated `.mcp.json` runs `npx tsx`.
- Updated dependencies [[`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005)]:
  - @kubb/plugin-ts@5.0.10
  - @kubb/plugin-zod@5.4.8

## 5.5.8

### Patch Changes

- [#1077](https://github.com/kubb-labs/plugins/pull/1077) [`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define each plugin with `defineExtension` instead of the deprecated `definePlugin`. The plugins now require Kubb 5.8.3 or later.

- [#1081](https://github.com/kubb-labs/plugins/pull/1081) [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship the overview, options page, and how-to guides in a `docs/` folder instead of `OVERVIEW.md`.
- Updated dependencies [[`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e), [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a)]:
  - @kubb/plugin-ts@5.0.9
  - @kubb/plugin-zod@5.4.7

## 5.5.7

### Patch Changes

- [#1071](https://github.com/kubb-labs/plugins/pull/1071) [`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship `kubb-extension.json` and `OVERVIEW.md`. The plugin reads its `meta` from the manifest, and Kubb Studio renders its options from it.

- [#1074](https://github.com/kubb-labs/plugins/pull/1074) [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Kubb to 5.8.1.
- Updated dependencies [[`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d), [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc)]:
  - @kubb/plugin-ts@5.0.8
  - @kubb/plugin-zod@5.4.6

## 5.5.6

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
  - @kubb/plugin-zod@5.4.5

## 5.5.5

### Patch Changes

- [#1063](https://github.com/kubb-labs/plugins/pull/1063) [`3276489`](https://github.com/kubb-labs/plugins/commit/3276489fa7fe2023707221671ed822bd4403a1c9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fail with a clear error on a missing required plugin or an invalid option value, instead of silently generating different output.
  
  - Require `@kubb/plugin-zod` in `@kubb/plugin-mcp`, and `@kubb/plugin-faker` in `@kubb/plugin-msw` when `parser: 'faker'` is set.
  - Require `@kubb/plugin-ts` in cypress, faker, mcp, msw, react-query, swr, and vue-query. A config without it now fails at setup instead of generating nothing.
  - Reject unknown `enum.type`, `syntaxType`, `arrayType`, and `optionalType` values in `@kubb/plugin-ts`, and an unknown `client` in react-query, vue-query, swr, and mcp.
  - Apply `coercion` in `@kubb/plugin-zod` when `mini: true` is set.
  - Keep an object factory's signature and body together in `@kubb/plugin-faker` output.
  - Correct the `baseURL` docs in msw, cypress, fetch, and axios, which claimed a fallback to the adapter's server URL that no plugin implements.
- Updated dependencies [[`3276489`](https://github.com/kubb-labs/plugins/commit/3276489fa7fe2023707221671ed822bd4403a1c9), [`e4f599f`](https://github.com/kubb-labs/plugins/commit/e4f599fb5f516054a8faa12873296f9245733da2), [`e0244ed`](https://github.com/kubb-labs/plugins/commit/e0244ed55ef48bb15e1fc6d356d9629355a7ac01)]:
  - @kubb/plugin-zod@5.4.4
  - @kubb/plugin-ts@5.0.6

## 5.5.4

### Patch Changes

- [#1028](https://github.com/kubb-labs/plugins/pull/1028) [`c163489`](https://github.com/kubb-labs/plugins/commit/c1634894a264547489d41a57fd9b7078101536e6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update the supported Kubb version to 5.5.2.
- Updated dependencies [[`bbcfb10`](https://github.com/kubb-labs/plugins/commit/bbcfb108b91956edd27fc70932d4d8493a7a21c7), [`c163489`](https://github.com/kubb-labs/plugins/commit/c1634894a264547489d41a57fd9b7078101536e6)]:
  - @kubb/plugin-ts@5.0.4
  - @kubb/plugin-zod@5.4.3

## 5.5.3

### Patch Changes

- [#1011](https://github.com/kubb-labs/plugins/pull/1011) [`0621506`](https://github.com/kubb-labs/plugins/commit/0621506e03d13ff0b8112f5a089d2180a63f5ea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.4.2 or later in plugin peer dependencies.
- Updated dependencies [[`0621506`](https://github.com/kubb-labs/plugins/commit/0621506e03d13ff0b8112f5a089d2180a63f5ea6)]:
  - @kubb/plugin-ts@5.0.3
  - @kubb/plugin-zod@5.4.2

## 5.5.2

### Minor Changes

- [#999](https://github.com/kubb-labs/plugins/pull/999) [`e7caab0`](https://github.com/kubb-labs/plugins/commit/e7caab06c311c2013a8c0c9218ad0b2a6b1d14b4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a client plugin that generates typed operations against a user-provided client module.

### Patch Changes

- Updated dependencies [[`928ea0a`](https://github.com/kubb-labs/plugins/commit/928ea0a1efa3317f1e3d424c1f88d0142c70bcb3)]:
  - @kubb/plugin-zod@5.4.1
