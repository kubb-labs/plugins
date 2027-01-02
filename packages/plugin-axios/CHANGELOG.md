# @kubb/plugin-axios

## 6.10.6

### Patch Changes

- [#1838](https://github.com/kubb-labs/plugins/pull/1838) [`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the lowest supported Kubb versions to 5.46.0 and 6.0.0-beta.4. The plugins now report warnings with `Diagnostics.warn`, which those versions add, because Kubb v6 removes `ctx.warn`. The warnings and the generated code stay the same.

- [#1829](https://github.com/kubb-labs/plugins/pull/1829) [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The optional peers and `compatibility.kubb` now accept Kubb v6 from `6.0.0-beta.4` on. Earlier v6 betas are no longer accepted.

- [#1836](https://github.com/kubb-labs/plugins/pull/1836) [`de3c937`](https://github.com/kubb-labs/plugins/commit/de3c9371ffa54f322baa624e1cdceb99a526112f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Split `serializeStyledQuery` in the generated `.kubb/serializers/queryStyles.ts`, so a project that checks its generated code with Fallow no longer fails on its cognitive complexity of 18, above the limit of 15. The query string stays the same for every OpenAPI style and `explode` value.

- [#1832](https://github.com/kubb-labs/plugins/pull/1832) [`471ad3c`](https://github.com/kubb-labs/plugins/commit/471ad3c4ae027bfba56a0df91d38858f4dd2a64f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read operation types from the plugin itself instead of the shared name `types`, which Kubb v6 removes. Your config and the generated code stay the same: `pluginZod({ inferred: 'codec' })` still wins, then `pluginTs()`, then types inferred by `pluginZod()` or `pluginValibot()`.
- Updated dependencies [[`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd), [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914), [`de3c937`](https://github.com/kubb-labs/plugins/commit/de3c9371ffa54f322baa624e1cdceb99a526112f), [`471ad3c`](https://github.com/kubb-labs/plugins/commit/471ad3c4ae027bfba56a0df91d38858f4dd2a64f)]:
  - @kubb/plugin-client@6.9.7

## 6.10.5

### Patch Changes

- [#1811](https://github.com/kubb-labs/plugins/pull/1811) [`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `provides` and `requires` from `kubb-extension.json`, which Kubb v6 no longer reads.
  
  On v5, `kubb init` and `kubb add` no longer warn when no plugin provides types. `kubb generate` still fails without one, and names the plugins to add.

- [#1814](https://github.com/kubb-labs/plugins/pull/1814) [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Show an example value in the empty option fields of Kubb Studio, and accept several lines in Banner and Footer.
- Updated dependencies [[`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925), [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6)]:
  - @kubb/plugin-client@6.9.6

## 6.10.4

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
- Updated dependencies [[`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd), [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd), [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd), [`f4eb6c1`](https://github.com/kubb-labs/plugins/commit/f4eb6c18d5c87428347d395ffca22e1354421f82)]:
  - @kubb/plugin-client@6.9.5

## 6.10.3

### Patch Changes

- [#1799](https://github.com/kubb-labs/plugins/pull/1799) [`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.2, and try the plugins on Kubb v6 with the npm tag `beta`.
  
  - The generated code is the same.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@beta
  ```
- Updated dependencies [[`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226)]:
  - @kubb/plugin-client@6.9.4

## 6.10.2

### Patch Changes

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.0, which every plugin now requires.
  
  - Return everything a plugin registers from `setup`, so none of them warns about an API that v6 removes.
  - Print Faker, TypeScript, Valibot and Zod output with Kubb's `definePrinter`.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin crashes, the error now links to where to report it.
- Updated dependencies [[`ea04d88`](https://github.com/kubb-labs/plugins/commit/ea04d88ed3dadfe3cfba0b4e3fc95ea2a288c45c), [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370), [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370)]:
  - @kubb/plugin-client@6.9.3

## 6.10.1

### Patch Changes

- [#1748](https://github.com/kubb-labs/plugins/pull/1748) [`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.42.0.
- Updated dependencies [[`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9), [`8f56787`](https://github.com/kubb-labs/plugins/commit/8f5678725819253f78c1ffd28441cfcdeb619ada)]:
  - @kubb/plugin-client@6.9.1

## 6.10.0

### Minor Changes

- [#1734](https://github.com/kubb-labs/plugins/pull/1734) [`fde2b48`](https://github.com/kubb-labs/plugins/commit/fde2b485eef3ab9d094dfa08d18831ca535765c4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `extend()` now follows the parent's config. The child keeps only its own overrides and merges them over the parent's current config on each request, so a `baseURL` or `auth` set on the parent later reaches the child. The child's `setConfig()` changes only the child, and a key set to `undefined` falls back to the parent. Use `createClient()` for a copy that does not follow the parent.
  
  `setConfig()` now matches header names case-insensitively, and the later spelling wins. Regenerate to get the new `.kubb/core.ts`.
  
  ```ts
  export const uploads = client.extend({ validate: { response: false } })
  
  client.setConfig({ baseURL: 'https://api.example.com', auth: () => getAccessToken() })
  
  uploads.getConfig().baseURL // 'https://api.example.com'
  ```

### Patch Changes

- Updated dependencies [[`fde2b48`](https://github.com/kubb-labs/plugins/commit/fde2b485eef3ab9d094dfa08d18831ca535765c4)]:
  - @kubb/plugin-client@6.9.0

## 6.9.1

### Patch Changes

- [#1729](https://github.com/kubb-labs/plugins/pull/1729) [`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.2. In `preserve` mode, a discriminated union member that already pins the discriminator is no longer intersected with the same literal, such as `export type OrderEvent = OrderPlacedEvent | OrderShippedEvent | PingEvent`.

- [#1733](https://github.com/kubb-labs/plugins/pull/1733) [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.5.
- Updated dependencies [[`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11), [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27)]:
  - @kubb/plugin-client@6.8.1

## 6.9.0

### Minor Changes

- [#1726](https://github.com/kubb-labs/plugins/pull/1726) [`43ef8ef`](https://github.com/kubb-labs/plugins/commit/43ef8ef2d6c9162e64914bb7ac97eb4859146b53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `pluginFetch`, `pluginAxios`, and `pluginKy` no longer write `.kubb/` when `importPath` is set, so configs can share one client without each writing a copy. Point `importPath` at the `.kubb/client` of a config without it, or keep a module that re-exports it. The spec's `servers` and `securitySchemes` go to `spec.ts` in the output folder.

### Patch Changes

- [#1720](https://github.com/kubb-labs/plugins/pull/1720) [`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev now match the code: examples type-check and use Petstore operations, the claims about generated imports and response bodies are corrected, and the axios `credentials` behavior and Ky's default transport are documented.

- [#1722](https://github.com/kubb-labs/plugins/pull/1722) [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev are about a quarter shorter and share one layout: the fetch, ky, and axios guides use the same sections, and content every client shares now lives once in the `@kubb/plugin-client` docs.

- [#1717](https://github.com/kubb-labs/plugins/pull/1717) [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifests say who provides operation types and who needs them. `kubb-extension.json` of `@kubb/plugin-ts` lists `provides: [{ "name": "types" }]`, and `@kubb/plugin-zod` provides `types` when `inferred` is on. The client, query, and MCP plugins list `requires: ["types"]`, so Kubb Studio can warn before a run fails with `KUBB_MISSING_DEPENDENCY`.

- [#1723](https://github.com/kubb-labs/plugins/pull/1723) [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifest now declares Kubb `>=5.27.1`, the version the plugins already require. It said `>=5.19.0`, so an older Kubb passed the compatibility check and failed later.
- Updated dependencies [[`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c), [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53), [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683), [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef), [`43ef8ef`](https://github.com/kubb-labs/plugins/commit/43ef8ef2d6c9162e64914bb7ac97eb4859146b53)]:
  - @kubb/plugin-client@6.8.0

## 6.8.4

### Patch Changes

- [#1705](https://github.com/kubb-labs/plugins/pull/1705) [`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.0. The generated code is the same.

- [#1710](https://github.com/kubb-labs/plugins/pull/1710) [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.1. The generated code is the same.

- [#1711](https://github.com/kubb-labs/plugins/pull/1711) [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.40.0. The generated code is the same.
- Updated dependencies [[`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5), [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69), [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5)]:
  - @kubb/plugin-client@6.7.11

## 6.8.3

### Patch Changes

- [#1699](https://github.com/kubb-labs/plugins/pull/1699) [`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.34.0. The generated code is the same.
- Updated dependencies [[`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a)]:
  - @kubb/plugin-client@6.7.10

## 6.8.2

### Patch Changes

- [#1697](https://github.com/kubb-labs/plugins/pull/1697) [`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.33.0. The generated code is the same.

- [#1690](https://github.com/kubb-labs/plugins/pull/1690) [`789027f`](https://github.com/kubb-labs/plugins/commit/789027f1799dcdea07ff067629f47c7adbd1446c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `kubb add`, `kubb init`, and `kubb update` install the library the generated code imports, such as `zod` for `@kubb/plugin-zod`, when the project's `package.json` lacks it.
  
  - Update `kubb` to get this. Older releases install nothing extra.
  
  ```diff
    "dependencies": {
  +   "zod": "^4.0.0"
    }
  ```
- Updated dependencies [[`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55), [`e42a07b`](https://github.com/kubb-labs/plugins/commit/e42a07b5f23a9e9fefef311de8906b50ebaec17e)]:
  - @kubb/plugin-client@6.7.9

## 6.8.1

### Patch Changes

- [#1688](https://github.com/kubb-labs/plugins/pull/1688) [`8ad4aed`](https://github.com/kubb-labs/plugins/commit/8ad4aed26d4af150e912bacf924d0c1d4f95b7e8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Kubb Studio and `kubb add` now offer `valibot` for the `validator` option. The manifest lists `@kubb/plugin-valibot` as an optional dependency next to `@kubb/plugin-zod`.

- [#1685](https://github.com/kubb-labs/plugins/pull/1685) [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Shorter docs pages, with corrected notes on validators, stream errors, and request content types.
  
  - Name `@kubb/plugin-valibot` as the dependency for `validator: 'valibot'`.
  - Say that a `retry` reopen that gets an error status or a non-stream body runs `client.interceptors.error`, and that the stream types live in `.kubb/types.ts`.
  - Say that an operation with several request content types sends the first one unless `contentType` overrides it.
- Updated dependencies [[`8ad4aed`](https://github.com/kubb-labs/plugins/commit/8ad4aed26d4af150e912bacf924d0c1d4f95b7e8), [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a)]:
  - @kubb/plugin-client@6.7.8

## 6.8.0

### Minor Changes

- [#1681](https://github.com/kubb-labs/plugins/pull/1681) [`1963059`](https://github.com/kubb-labs/plugins/commit/1963059f682ab2eeab39c1156dd1ce36d656ecb5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `createFetch`, `createAxios`, and `createKy` to the generated `.kubb/client.ts`. Each returns a client that starts from `.kubb/config.ts` and takes nothing from the shared `client`. `createClient` copies the shared config instead.
  
  ```ts
  import { createFetch } from './gen/.kubb/client'
  import { getPetById } from './gen/clients/getPetById'
  
  const api = createFetch({ baseURL: 'https://petstore.swagger.io/v2' })
  await getPetById({ path: { petId: 1 }, client: api })
  ```
  
  `.kubb/core.ts` changes on the next generate. `createClient` and `createClientCore` return the same callable client as before, so generated operations and custom clients need no change.

### Patch Changes

- [#1684](https://github.com/kubb-labs/plugins/pull/1684) [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.32.0. The generated code is the same.
- Updated dependencies [[`1963059`](https://github.com/kubb-labs/plugins/commit/1963059f682ab2eeab39c1156dd1ce36d656ecb5), [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b)]:
  - @kubb/plugin-client@6.7.7

## 6.7.7

### Patch Changes

- [#1679](https://github.com/kubb-labs/plugins/pull/1679) [`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.30.1. The generated code is the same.

- [#1672](https://github.com/kubb-labs/plugins/pull/1672) [`ac77e95`](https://github.com/kubb-labs/plugins/commit/ac77e95a912c0374279ee720d25530ab33f50e87) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.30.1` instead of the `0.0.0-canary-20261202080329` canary. The previous release pinned `@kubb/ast`, `@kubb/kit`, `@kubb/renderer-jsx`, and `@kubb/parser-ts` to that canary, so installing it pulled canary builds next to a stable `kubb`.
- Updated dependencies [[`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc)]:
  - @kubb/plugin-client@6.7.6

## 6.7.6

### Patch Changes

- [#1659](https://github.com/kubb-labs/plugins/pull/1659) [`996b15d`](https://github.com/kubb-labs/plugins/commit/996b15ddcc55807d748d7e96148f4d253deb3870) Thanks [@Beehtrix](https://github.com/Beehtrix)! - Fix the generated axios client failing to type-check in Node-only projects (`@types/node` without the `dom` lib). `.kubb/client.ts` no longer references the global `XMLHttpRequest` and `BodyInit` names. It now checks `typeof (globalThis as { XMLHttpRequest?: unknown }).XMLHttpRequest !== 'undefined'` and casts the response body as `NonNullable<RequestInit['body']>`.

## 6.7.5

### Patch Changes

- [#1645](https://github.com/kubb-labs/plugins/pull/1645) [`60a8306`](https://github.com/kubb-labs/plugins/commit/60a83061f6bdd48b6625f27849e1d58c5f81c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `isResponseError` and `ResponseError` from the generated index without a bundler conflict.
  
  ```diff
  - import { isResponseError } from './gen/.kubb/client'
  + import { isResponseError } from './gen'
  ```
- Updated dependencies [[`60a8306`](https://github.com/kubb-labs/plugins/commit/60a83061f6bdd48b6625f27849e1d58c5f81c914)]:
  - @kubb/plugin-client@6.7.5

## 6.7.4

### Patch Changes

- [#1637](https://github.com/kubb-labs/plugins/pull/1637) [`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.29.0. The generated code is the same.
- Updated dependencies [[`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5)]:
  - @kubb/plugin-client@6.7.4

## 6.7.3

### Patch Changes

- [#1635](https://github.com/kubb-labs/plugins/pull/1635) [`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.2. An `allOf` with more than one `pattern` now keeps all of them, so a value must match every pattern.
- Updated dependencies [[`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871)]:
  - @kubb/plugin-client@6.7.3

## 6.7.2

### Patch Changes

- [#1628](https://github.com/kubb-labs/plugins/pull/1628) [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.0. With `operations: 'inline'`, a type a generated file uses more than once is now declared once in that file instead of being repeated at each use.
- Updated dependencies [[`d855536`](https://github.com/kubb-labs/plugins/commit/d855536c496d3e11b55a5adde209741e972d6ed3), [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b)]:
  - @kubb/plugin-client@6.7.2

## 6.7.1

### Patch Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.1`, which aliases an inlined import that clashes with a name the file already uses.
- Updated dependencies [[`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0)]:
  - @kubb/plugin-client@6.7.1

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
- Updated dependencies [[`9d42761`](https://github.com/kubb-labs/plugins/commit/9d42761deac1eb840523ae201db7b4eb4649fcdd), [`e7b74b9`](https://github.com/kubb-labs/plugins/commit/e7b74b9137da6c8a42e44ab0a08a93d0e0958f6b), [`3e41f0d`](https://github.com/kubb-labs/plugins/commit/3e41f0d892098a391a8471971926a642b0ba7f3d)]:
  - @kubb/plugin-client@6.7.0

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

- [#1594](https://github.com/kubb-labs/plugins/pull/1594) [`473e23b`](https://github.com/kubb-labs/plugins/commit/473e23ba2b3368069f38010a0df6db77ac18b3f3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Split the generated `.kubb/core.ts` into `core.ts`, `types.ts`, `auth.ts` and `retry.ts`. `.kubb/client.ts` exports the same names as before, so imports from it keep working. Regenerate to get the new files.

- [#1593](https://github.com/kubb-labs/plugins/pull/1593) [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove stale package metadata: `typesVersions` entries for files that are not built, a `files` entry for a folder that does not exist, and unused dependencies. `@kubb/*` dependencies now read their range from the workspace catalog. The published range is unchanged.
- Updated dependencies [[`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc), [`0810d30`](https://github.com/kubb-labs/plugins/commit/0810d30ac91f276516e057db0c4c07ded38ff692), [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc), [`473e23b`](https://github.com/kubb-labs/plugins/commit/473e23ba2b3368069f38010a0df6db77ac18b3f3), [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac)]:
  - @kubb/plugin-client@6.6.0

## 6.5.0

### Minor Changes

- [#1582](https://github.com/kubb-labs/plugins/pull/1582) [`f12f161`](https://github.com/kubb-labs/plugins/commit/f12f1611f249b32ca278cfa37d3fc891396d167b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `importPath` to `pluginFetch`, `pluginAxios`, and `pluginKy`. The generated operations, SDK classes, and query hooks import the client from that module, and Kubb still writes the full `.kubb/` runtime, including `config.ts`. The module re-exports `.kubb/client.ts` and overrides what it needs, such as a pre-configured `client`. Typed response headers and `securitySchemes` stay, also in the query hooks, and the headers validator helper still comes from `.kubb/standardSchema.ts`.

### Patch Changes

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write files with kit templates instead of generators, and stop using deprecated kit APIs. Generated output does not change.
  
  - Each plugin registers its templates with `addTemplate`. The exported ones are `typeSchema` and `typeOperation` (plugin-ts), `fakerSchema` and `fakerOperation`, `valibotSchema` and `valibotOperation`, `cypressOperation`, and `mcpOperation` and `serverOperations` (plugin-mcp). Another plugin can register them or call their `render`.
  - `typeGenerator`, `fakerGenerator`, `valibotGenerator`, `cypressGenerator`, `mcpGenerator` and `serverGenerator` are removed. Register the templates above with `addTemplate` instead.
  - `setupClient` no longer takes `name`.
  - The user's `macros` option goes to `addMacro` instead of the deprecated `setMacros`.
  - Each plugin keeps its templates in `src/templates/`.

- [#1579](https://github.com/kubb-labs/plugins/pull/1579) [`a49a20d`](https://github.com/kubb-labs/plugins/commit/a49a20d97df981c4d990846af71866ce18b029a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The template types of `@kubb/plugin-fetch`, `@kubb/plugin-axios`, and `@kubb/plugin-ky` now use the plugin's own `NativeOptions`, so they match the generated `.kubb/` runtime. `import.meta.resolve('@kubb/plugin-fetch/templates/client.ts')` resolves to the template file again, and so do the same paths in `@kubb/plugin-axios` and `@kubb/plugin-ky`.
- Updated dependencies [[`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f), [`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8), [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f), [`f12f161`](https://github.com/kubb-labs/plugins/commit/f12f1611f249b32ca278cfa37d3fc891396d167b)]:
  - @kubb/plugin-client@6.5.0

## 6.4.1

### Patch Changes

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins find their files with kit's `ctx.file` and import each other's names with `from`, `provide` and `code`, instead of looking up each other's paths.
  
  - A resolver `name` override renames TanStack hooks (react-query, vue-query, swr) and msw handlers, but no longer their files. Those files are named from the `operationId`.
  - Named imports list their names in alphabetical order.
  - A query or MCP plugin without its client plugin in the config reports `KUBB_PLUGIN_NOT_FOUND`.
  - Operation types come from plugin-ts, or from `pluginZod({ inferred })`, in the same order as before: codec types first, then plugin-ts, then plain inferred types.

- [#1560](https://github.com/kubb-labs/plugins/pull/1560) [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.23.3`, which adds `Code`, `Raw`, `Origin`, `<File inline>` and `ctx.getFile`. These plugins use them.
- Updated dependencies [[`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308), [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432), [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308)]:
  - @kubb/plugin-client@6.4.1

## 6.4.0

### Minor Changes

- [#1540](https://github.com/kubb-labs/plugins/pull/1540) [`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `resolver` option now takes an array of resolver parts as well as one patch. The parts merge left to right over the plugin's default resolver.
  
  ```ts
  import { casing, resolverCasedFile } from '@kubb/kit'
  
  pluginTs({ resolver: [resolverCasedFile(casing.camel), { name: (name) => `Api${name}` }] })
  ```

### Patch Changes

- Updated dependencies [[`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32)]:
  - @kubb/plugin-client@6.4.0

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
- Updated dependencies [[`88228cd`](https://github.com/kubb-labs/plugins/commit/88228cd562165a1bd90ac9a94ab1f7fb8dee00dc), [`4a23069`](https://github.com/kubb-labs/plugins/commit/4a23069f87f2d89d72fb77ea4ff5a6524d05f063), [`4a23069`](https://github.com/kubb-labs/plugins/commit/4a23069f87f2d89d72fb77ea4ff5a6524d05f063)]:
  - @kubb/plugin-client@6.3.0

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

- [#1506](https://github.com/kubb-labs/plugins/pull/1506) [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.21.2.

- [#1495](https://github.com/kubb-labs/plugins/pull/1495) [`54df1a0`](https://github.com/kubb-labs/plugins/commit/54df1a04112d0a3bed1981b369087b5eca296ab1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix the streaming guides: the resume example now retries a failed reconnect, rethrows the last failure, and no longer skips an event after a validation or render error. The manual `client.stream` example for JSON Lines sets `contentType.response`, and the typed event schema no longer contradicts itself.
- Updated dependencies [[`a1b4efe`](https://github.com/kubb-labs/plugins/commit/a1b4efe774ac02112c77bb1b84195c5f923b8f5b), [`4dea353`](https://github.com/kubb-labs/plugins/commit/4dea353d0898f9fcf640199d467a004653cf86c0), [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04)]:
  - @kubb/plugin-client@6.2.0

## 6.1.1

### Patch Changes

- [#1481](https://github.com/kubb-labs/plugins/pull/1481) [`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.2.
- Updated dependencies [[`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca)]:
  - @kubb/plugin-client@6.1.1

## 6.1.0

### Minor Changes

- [#1479](https://github.com/kubb-labs/plugins/pull/1479) [`f868cb2`](https://github.com/kubb-labs/plugins/commit/f868cb26b8ce9d1e92d9ddf9c79d6f4c53bda790) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the `auth` option. With `auth: { mode: 'required' }`, a generated function whose operation needs a security scheme takes `auth` as a required option, so a call without a token fails to compile. Operations without `security`, or that allow `{}`, keep `auth` optional.

### Patch Changes

- [#1477](https://github.com/kubb-labs/plugins/pull/1477) [`a6ba0c1`](https://github.com/kubb-labs/plugins/commit/a6ba0c11463ff79fc583d8087b4fbb4ac8718d92) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Distinguish Axios and Fetch guide descriptions in search results.
- Updated dependencies [[`f868cb2`](https://github.com/kubb-labs/plugins/commit/f868cb26b8ce9d1e92d9ddf9c79d6f4c53bda790)]:
  - @kubb/plugin-client@6.1.0

## 6.0.4

### Patch Changes

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite the docs each plugin ships for kubb.dev to lead with tables, steps, and examples instead of long prose. The axios and fetch plugins merge their base URL, authentication, and interceptor guides into one `configure-requests` guide, and the client plugin's authentication guide moves into `write-your-client`. Option types and defaults are checked against the code.

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare Kubb 5.19.0 or later in `kubb-extension.json`. The plugins have needed 5.19.0 since they started using the store form of `memo`, but the manifest still allowed 5.18.4, so `kubb add` and the compatibility check accepted a Kubb version the plugins fail on.
- Updated dependencies [[`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb), [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb)]:
  - @kubb/plugin-client@6.0.4

## 6.0.3

### Patch Changes

- [#1467](https://github.com/kubb-labs/plugins/pull/1467) [`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.1.
- Updated dependencies [[`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4)]:
  - @kubb/plugin-client@6.0.3

## 6.0.2

### Patch Changes

- [#1463](https://github.com/kubb-labs/plugins/pull/1463) [`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.19.0. Most plugins use the store form of `memo` from `@kubb/kit`, which 5.19.0 added.

- [#1466](https://github.com/kubb-labs/plugins/pull/1466) [`f552d00`](https://github.com/kubb-labs/plugins/commit/f552d00a05a44583c4731e0ce18e7e8fc226ebb8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Document `pathParamsCasing: 'camelcase'` from `@kubb/adapter-oas`, which turns a `{pet-id}` path key into `petId`.
- Updated dependencies [[`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937), [`f552d00`](https://github.com/kubb-labs/plugins/commit/f552d00a05a44583c4731e0ce18e7e8fc226ebb8)]:
  - @kubb/plugin-client@6.0.2

## 6.0.1

### Patch Changes

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the docs each plugin ships for kubb.dev. Examples now run and typecheck against the generated output, and option types, defaults, and generated names match the code.

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-react-query`: the `customOptions` starter file imports `HookOptions` from the generated `HookOptions.ts` file, so it no longer needs a root barrel.
  
  `@kubb/plugin-fetch` and `@kubb/plugin-axios`: `returnType: 'plain'` is no longer accepted or offered, because it generated code that did not typecheck. It stays available on `@kubb/plugin-client`.
  
  `kubb-extension.json` now matches the code: `query.methods` defaults to `GET` and `QUERY`, `client` offers `client`, `@kubb/plugin-ts` is an optional dependency, `@kubb/plugin-client` lists `returnType`, and `@kubb/plugin-redoc` no longer lists `banner` and `footer`.
- Updated dependencies [[`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982), [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982)]:
  - @kubb/plugin-client@6.0.1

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

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Nest a tag group in the folders of its OpenAPI 3.2 `parent` tags.
  
  With `group: { type: 'tag' }`, a `payment` tag whose `parent` is `store` now writes to `store/payment/` instead of `payment/`. Tags without a `parent` keep their folder.
  
  ```diff
  - import { listPayments } from './gen/clients/payment/listPayments'
  + import { listPayments } from './gen/clients/store/payment/listPayments'
  ```
  
  Pass `group.name` to keep one folder per tag: `group: { type: 'tag', name: ({ group }) => group }`.

### Patch Changes

- [#1392](https://github.com/kubb-labs/plugins/pull/1392) [`f003a3a`](https://github.com/kubb-labs/plugins/commit/f003a3aed5056d2447404f08bc3237a67c6a0dd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Export `resolveClientOptions`, `setupClient`, `clientDependencies`, `resolverClient`, and the `ClientOptions` and `ClientResolvedOptions` types from `@kubb/plugin-client`. `@kubb/plugin-fetch` and `@kubb/plugin-axios` now use them, and a transport plugin of your own can too.
  
  Drop the undocumented `clientGenerator` export from `@kubb/plugin-fetch` and `@kubb/plugin-axios`.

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
- Updated dependencies [[`65c6ba1`](https://github.com/kubb-labs/plugins/commit/65c6ba11a703783fd35f3511b0683a1391a47b43), [`f003a3a`](https://github.com/kubb-labs/plugins/commit/f003a3aed5056d2447404f08bc3237a67c6a0dd9), [`298daf9`](https://github.com/kubb-labs/plugins/commit/298daf9e415bfd047202f1df0848089a8ce00fb7), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7), [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`00cfe4e`](https://github.com/kubb-labs/plugins/commit/00cfe4edfaa752c6d67491dd45cb83bc9d867ea7), [`a48c2ee`](https://github.com/kubb-labs/plugins/commit/a48c2ee9c3b1e949287d0aca5160727df43d66ac), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`73a7053`](https://github.com/kubb-labs/plugins/commit/73a7053c25e73212b12d1107a8cac38f5a7e1408), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237), [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237)]:
  - @kubb/plugin-client@6.0.0

## 5.13.2

### Patch Changes

- [#1368](https://github.com/kubb-labs/plugins/pull/1368) [`821265a`](https://github.com/kubb-labs/plugins/commit/821265a374d1431288b745f863c28d2dc5d9ac63) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - An operation whose `requestBody` is not `required: true` now types `body` as optional in its options, as OpenAPI defines. A call such as petstore's `updateUser({ path: { username } })` typechecks without a body. When the operation has no required parameter either, the generated client takes no argument at all, such as `createUser()`. A body marked `required: true` stays required.
- Updated dependencies [[`6fadb07`](https://github.com/kubb-labs/plugins/commit/6fadb07c0e99de2732115486c2139060bd82d5e5), [`821265a`](https://github.com/kubb-labs/plugins/commit/821265a374d1431288b745f863c28d2dc5d9ac63), [`6fadb07`](https://github.com/kubb-labs/plugins/commit/6fadb07c0e99de2732115486c2139060bd82d5e5)]:
  - @kubb/plugin-ts@5.4.2
  - @kubb/plugin-zod@5.8.3
  - @kubb/plugin-client@5.11.1

## 5.13.1

### Patch Changes

- [#1332](https://github.com/kubb-labs/plugins/pull/1332) [`d52d796`](https://github.com/kubb-labs/plugins/commit/d52d796bde29fed3f99e87438f410bbbec092b2a) Thanks [@tombeckenham](https://github.com/tombeckenham)! - Choose the response parser from each content type when one success response declares more than one. A binary body such as `audio/mpeg` stays a `Blob` when the same response also returns `text/event-stream`, including media types Kubb only knows are binary from `format: binary`.
  
  Custom clients: `responseType` can now be a map from content type to parser, such as `{ 'audio/mpeg': 'blob', 'text/event-stream': 'stream' }`. Widen its type to `string | Record<string, string>` and pick the parser from the response `Content-Type`.
- Updated dependencies [[`d52d796`](https://github.com/kubb-labs/plugins/commit/d52d796bde29fed3f99e87438f410bbbec092b2a)]:
  - @kubb/plugin-client@5.11.0

## 5.13.0

### Minor Changes

- [#1340](https://github.com/kubb-labs/plugins/pull/1340) [`6714ffe`](https://github.com/kubb-labs/plugins/commit/6714ffea747595ce37fd90455c5507fed545991e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Run the axios client on the same core as the fetch client, with axios as a transport.
  
  - `transport` takes an `AxiosInstance`, as before, or a function that receives the resolved request, as in `@kubb/plugin-fetch`. `createAxiosTransport(instance)` turns an instance into that function, and `createClientCore({ defaultTransport })` keeps taking an instance.
  - `client.interceptors` keeps handing native axios objects to its handlers and registers them on `defaultTransport`. They no longer follow an instance set later with `setConfig({ transport })`, and the `requestConfig` argument they received is always `undefined`.
  - `validateStatus` is deprecated and has no effect: the client splits success from error by status, so axios never throws on a status.
  - The client templates ship as `templates/client.ts`. `templates/fetch.ts` and `templates/axios.ts` re-export them.
  
  ```ts
  import axios from 'axios'
  import { client } from './gen/.kubb/client'
  
  client.setConfig({ transport: axios.create({ timeout: 10_000 }) })
  ```

- [#1335](https://github.com/kubb-labs/plugins/pull/1335) [`2f53466`](https://github.com/kubb-labs/plugins/commit/2f53466cbde2a99eaa73054d2c3e20c41715c76a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Parse server-sent events in linear time and cap how large one event may grow before its terminating blank line.
  
  - Add a per-call `maxEventSize` option, defaulting to 16,777,216 characters. A larger event throws a `RangeError` and cancels the stream.
  - Pass `Infinity` to turn the limit off.
  
  ```ts
  const { stream } = await streamEvents({ maxEventSize: 64 * 1024 * 1024 })
  ```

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

- [#1348](https://github.com/kubb-labs/plugins/pull/1348) [`0560f5d`](https://github.com/kubb-labs/plugins/commit/0560f5d823833980831fffef39378324c7302ae0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep the axios adapter of a stream call. Only a browser call with the default adapters switches to the fetch adapter, because XHR buffers the whole body. An adapter set on the instance, such as a mock adapter in tests, and the Node http adapter with its proxy and agent settings now apply to `text/event-stream` calls too.

- [#1343](https://github.com/kubb-labs/plugins/pull/1343) [`eb2069f`](https://github.com/kubb-labs/plugins/commit/eb2069fc108d0d70b6fbae36bf63dad26ccc6a8d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate a shorter `.kubb/client.ts`. The shared `core.ts` now reads `NativeRequest` and `NativeResponse` from the `client.ts` next to it and uses them as its type defaults, so the client no longer re-declares `RequestResult`, `UnwrappedResult`, `Transport`, `TransportResult`, `CallResult`, and `ResponseErrorConfig` only to bind them. Every name is still exported from `.kubb/client.ts` with the same type.

- [#1338](https://github.com/kubb-labs/plugins/pull/1338) [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read an OpenAPI 3.2 `in: querystring` parameter as the operation's whole query string. A form-encoded object spreads into `query`, so its keys are typed and serialized like query parameters. A JSON one stays one value, sent as the whole query string without its name.

- [#1334](https://github.com/kubb-labs/plugins/pull/1334) [`852b865`](https://github.com/kubb-labs/plugins/commit/852b8652e30c809f69cff1e0ed17763dc9aa9e83) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix `parseEventStream` splitting one Server-Sent Event in two when a `\r\n` line ending falls across two reads.
- Updated dependencies [[`eb2069f`](https://github.com/kubb-labs/plugins/commit/eb2069fc108d0d70b6fbae36bf63dad26ccc6a8d), [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6), [`6714ffe`](https://github.com/kubb-labs/plugins/commit/6714ffea747595ce37fd90455c5507fed545991e), [`0a5a254`](https://github.com/kubb-labs/plugins/commit/0a5a2546d50ae159e87e09e7ff7017140309013a), [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6), [`0a5a254`](https://github.com/kubb-labs/plugins/commit/0a5a2546d50ae159e87e09e7ff7017140309013a), [`0560f5d`](https://github.com/kubb-labs/plugins/commit/0560f5d823833980831fffef39378324c7302ae0)]:
  - @kubb/plugin-client@5.10.0
  - @kubb/plugin-ts@5.4.1
  - @kubb/plugin-zod@5.8.2

## 5.12.0

### Minor Changes

- [#1329](https://github.com/kubb-labs/plugins/pull/1329) [`4db9c80`](https://github.com/kubb-labs/plugins/commit/4db9c8073a4c37822ddb8b410491a2c51e4c39c7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `validate` setting to the generated client, so `client.setConfig({ validate: false })` skips generated validation at runtime. An object such as `{ response: false }` skips only those directions, and a per-call `validate` overrides the client setting. The default stays `true`.

## 5.11.0

### Minor Changes

- [#1314](https://github.com/kubb-labs/plugins/pull/1314) [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins no longer need the `kubb` package. They import `@kubb/kit` and `@kubb/renderer-jsx` directly and list them as dependencies instead of a peer on `kubb`. A project that runs Kubb from code with `createKubb` from `@kubb/core` no longer installs the CLI, MCP server, Studio, and bundler integrations that `kubb` brings. This works with npm, pnpm, Yarn (including Plug'n'Play), and Bun without extra installs. If you use the `kubb` CLI, nothing changes.
  
  `@kubb/plugin-ts` no longer installs `@kubb/parser-ts`. It is now an optional peer dependency, needed only when a `printer.nodes` handler returns a TypeScript compiler node, which is deprecated. If that happens and `@kubb/parser-ts` is missing, the build fails with `KUBB_MISSING_DEPENDENCY` and tells you to run `npm i -D @kubb/parser-ts`. Return a string from the handler instead to avoid the dependency.
  
  `@kubb/plugin-redoc` lists `@kubb/adapter-oas` as a peer dependency instead of a dependency, so it uses your project's copy.
  
  A project that pins an older Kubb version keeps one `@kubb/core` with npm and Bun. With pnpm or Yarn, pin `@kubb/kit` and `@kubb/renderer-jsx` to your Kubb version in `overrides` or `resolutions` to get the same.

### Patch Changes

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.15.2`: `@kubb/kit` and `@kubb/renderer-jsx` for every plugin, `@kubb/parser-ts` as the optional peer of `@kubb/plugin-ts`, and `@kubb/adapter-oas` as the peer of `@kubb/plugin-redoc`.

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache each operation's client and dependency file with `ctx.memo` instead of `ctx.cache`. This keeps the plugins working once `@kubb/core` drops `ctx.cache`. Generated output does not change.

- [#1304](https://github.com/kubb-labs/plugins/pull/1304) [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Compute build-constant work once per build through `memo` instead of once per schema or operation node: the Zod printers, the operation type source a client or hook takes its types from, the `TData` and `TError` expressions of each hook, and the circular and enum name sets. Each key prefix is registered in `Kubb.MemoRegistry`.

- [#1307](https://github.com/kubb-labs/plugins/pull/1307) [`5d013e3`](https://github.com/kubb-labs/plugins/commit/5d013e3d8a747780f81b7eb67be603695ac9c0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - SDK methods now build their call config the same way as the standalone functions. They now pass parameter `styles`, the `responseType`, and the `validator.error` hook, and a `text/event-stream` operation now returns a typed event stream.
- Updated dependencies [[`1fd420e`](https://github.com/kubb-labs/plugins/commit/1fd420edfc2d479808b8af6d48526ea923aa6a41), [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612), [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8), [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77), [`b4c30d3`](https://github.com/kubb-labs/plugins/commit/b4c30d3ae240548e0d5ab69f5f3a06fba8ebf49d), [`5d013e3`](https://github.com/kubb-labs/plugins/commit/5d013e3d8a747780f81b7eb67be603695ac9c0bb)]:
  - @kubb/plugin-ts@5.4.0
  - @kubb/plugin-zod@5.8.0

## 5.10.1

### Patch Changes

- [#1299](https://github.com/kubb-labs/plugins/pull/1299) [`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `camelCase` and `pascalCase` from `kubb/kit` instead of a copy bundled into each plugin, and compute each resolved name once per build through `this.memo`, with the key prefixes registered in `Kubb.MemoRegistry`. A grouped SDK class whose tag starts with a digit now gets a valid class name. Needs kubb 5.15 or later.
- Updated dependencies [[`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f)]:
  - @kubb/plugin-ts@5.3.3
  - @kubb/plugin-zod@5.7.4

## 5.10.0

### Minor Changes

- [#1257](https://github.com/kubb-labs/plugins/pull/1257) [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A request body offered in several media types now pairs each body variant with its `contentType.request`. The first media type stays the default; any other variant must pass `contentType`, so sending the JSON body of a multipart-first operation as multipart is a type error.

### Patch Changes

- [#1268](https://github.com/kubb-labs/plugins/pull/1268) [`3b37a18`](https://github.com/kubb-labs/plugins/commit/3b37a18ce0bbe81939188b70c9e5e70f5d0d006d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Encode HTTP Basic credentials as UTF-8 so non-ASCII usernames and passwords are sent correctly without throwing.

- [#1251](https://github.com/kubb-labs/plugins/pull/1251) [`4c5d703`](https://github.com/kubb-labs/plugins/commit/4c5d70327c9517c39ae16851f973ccf508d7a09e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated clients now pass the `encoding` of a form or multipart request body as `styles.body`.

- [#1261](https://github.com/kubb-labs/plugins/pull/1261) [`324bd89`](https://github.com/kubb-labs/plugins/commit/324bd890ef0884c48d1d3ad15a6f38695f5651f0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Serialize multipart and URL-encoded request bodies correctly when their media types use mixed case or uppercase.

- [#1259](https://github.com/kubb-labs/plugins/pull/1259) [`73b2ee4`](https://github.com/kubb-labs/plugins/commit/73b2ee42f4b4c6e04331237f2e17d81c299aa2fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Emit the declared request media type for JSON bodies and JSON-encode string bodies in the Fetch and Axios clients.

- [#1255](https://github.com/kubb-labs/plugins/pull/1255) [`970e6a1`](https://github.com/kubb-labs/plugins/commit/970e6a1d640f5c4e1872fe7fc8deb6434558756a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Path parameter styles are keyed by the spec name of the parameter, so `style` and `explode` now apply to path parameters that are not camelCase, such as `pet_id` and `scope.id`.

- [#1288](https://github.com/kubb-labs/plugins/pull/1288) [`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Avoid duplicate exports when operations, components, or inline TypeScript enums produce the same name. Requires Kubb 5.14.6.

- [#1258](https://github.com/kubb-labs/plugins/pull/1258) [`e6b99b9`](https://github.com/kubb-labs/plugins/commit/e6b99b9ac8a0b965a881194b2ecc37f5921cfc38) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Prefix reserved-word operation names with `_` so generated functions and their references compile.

- [#1266](https://github.com/kubb-labs/plugins/pull/1266) [`f9fd2b1`](https://github.com/kubb-labs/plugins/commit/f9fd2b141a9679988f1678c9cf9576a888b47c3e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Serialize dates, nested objects, and arrays correctly in URL-encoded request bodies without encoding metadata, and omit null and undefined properties.
- Updated dependencies [[`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d), [`cbcac52`](https://github.com/kubb-labs/plugins/commit/cbcac52e9e8f1b6fa65b871c68ea1d5a6b15f761), [`fa27169`](https://github.com/kubb-labs/plugins/commit/fa27169ee15653a3cfd58f89ec30028bb96eb54c), [`6c53ce3`](https://github.com/kubb-labs/plugins/commit/6c53ce350efbca1cfc0836a41e9d297b3f7ff1af), [`758aec3`](https://github.com/kubb-labs/plugins/commit/758aec3d5b4044de9e1d2981c3c02ea1955cd143), [`11389cd`](https://github.com/kubb-labs/plugins/commit/11389cd80f2dae489ba7dfc6df2b4843f6e6ee69), [`cc0a2af`](https://github.com/kubb-labs/plugins/commit/cc0a2af243030248e9735f180561b7bc0c60e6df), [`df86551`](https://github.com/kubb-labs/plugins/commit/df86551b33bac4aa83430cb4ff72c6f47bd090c2), [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9), [`44bee8e`](https://github.com/kubb-labs/plugins/commit/44bee8e50f4f46935957e9b53614a789e402c8d0), [`aa8b947`](https://github.com/kubb-labs/plugins/commit/aa8b947f15c459ff4d3068c5853e999b05fda7c9), [`754fac6`](https://github.com/kubb-labs/plugins/commit/754fac619734a3edcaea3fbd7b7fd07c1b34243a)]:
  - @kubb/plugin-ts@5.3.0
  - @kubb/plugin-zod@5.7.3

## 5.9.2

### Patch Changes

- [#1218](https://github.com/kubb-labs/plugins/pull/1218) [`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.13.1 or later.

- [#1215](https://github.com/kubb-labs/plugins/pull/1215) [`2b9ded7`](https://github.com/kubb-labs/plugins/commit/2b9ded7fe0682763abe8d507a4366209effa5e01) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate smaller fetch and Axios clients by simplifying response handling and interceptor bookkeeping.
- Updated dependencies [[`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436), [`a117810`](https://github.com/kubb-labs/plugins/commit/a117810f9a7f5ec489bc842119f023e918565d83), [`16a4fb8`](https://github.com/kubb-labs/plugins/commit/16a4fb8712c41a5b86324509a3da81171876f43e)]:
  - @kubb/plugin-ts@5.2.0
  - @kubb/plugin-zod@5.7.2

## 5.9.1

### Patch Changes

- [#1210](https://github.com/kubb-labs/plugins/pull/1210) [`0ecc416`](https://github.com/kubb-labs/plugins/commit/0ecc4169c2a5a5d36489c52e7c3d0daec12d6222) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type clients, query hooks, and MCP handlers from `pluginZod({ inferred: 'codec' })` when it is set, so a custom codec param takes its domain value.
  
  - Types a codec param such as a `URL` with the value the encode schema accepts, instead of the wire `string`, also next to `pluginTs()`.
  - Types the decoded response, such as a `URL` or `bigint`, in `data`.
  - Makes `pluginTs()` optional for React Query, SWR, Vue Query, and MCP when `pluginZod({ inferred })` supplies the types.
  - Renames `inferred: 'direction'` to `inferred: 'codec'`. `'direction'` still works as a deprecated alias.
- Updated dependencies [[`0ecc416`](https://github.com/kubb-labs/plugins/commit/0ecc4169c2a5a5d36489c52e7c3d0daec12d6222)]:
  - @kubb/plugin-zod@5.7.1

## 5.9.0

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

- [#1208](https://github.com/kubb-labs/plugins/pull/1208) [`01c618d`](https://github.com/kubb-labs/plugins/commit/01c618d6f5b0a090abfb834952ec3d7833481bd6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep the headers of a `Headers` instance passed to `client.setConfig` or a call, which were dropped before.
- Updated dependencies [[`01c618d`](https://github.com/kubb-labs/plugins/commit/01c618d6f5b0a090abfb834952ec3d7833481bd6)]:
  - @kubb/plugin-zod@5.7.0

## 5.8.0

### Minor Changes

- [#1201](https://github.com/kubb-labs/plugins/pull/1201) [`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.22 or newer, to match `kubb` and `@kubb/core`.

### Patch Changes

- Updated dependencies [[`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e), [`9f72b82`](https://github.com/kubb-labs/plugins/commit/9f72b82802e28766433316475dcffdee7916046a), [`726eb48`](https://github.com/kubb-labs/plugins/commit/726eb481716135048c03de79d264ae0472e563c6)]:
  - @kubb/plugin-ts@5.1.0
  - @kubb/plugin-zod@5.6.0

## 5.7.2

### Patch Changes

- [#1189](https://github.com/kubb-labs/plugins/pull/1189) [`1d40fdf`](https://github.com/kubb-labs/plugins/commit/1d40fdf183ada98abf02da0ad611a1c82e50fe69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the setup checks that threw `KUBB_INVALID_PLUGIN_OPTIONS` when an option such as `returnType`, `syntaxType`, or `parser` held a value outside its allowed list. The option types already reject those values. Checks that depend on another option, such as `sdk.mode: 'tag'` with single-file output, still throw.

- [#1182](https://github.com/kubb-labs/plugins/pull/1182) [`c56998c`](https://github.com/kubb-labs/plugins/commit/c56998ce224e496489fa9739132fd687fdfde2c7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Send parameters described with `content: application/json` (or a `+json` media type) as one JSON-encoded value. A query parameter becomes `?filter=%7B%22status%22%3A%22open%22%7D` instead of the `deepObject` style, a cookie is JSON-encoded and URL-encoded, and a header carries the JSON string. The generated request passes the media type as `contentType` in `styles.query`, `styles.header`, and `styles.cookie`. Requires `@kubb/adapter-oas` with `ParameterNode.contentType` support.
- Updated dependencies [[`1d40fdf`](https://github.com/kubb-labs/plugins/commit/1d40fdf183ada98abf02da0ad611a1c82e50fe69), [`1d40fdf`](https://github.com/kubb-labs/plugins/commit/1d40fdf183ada98abf02da0ad611a1c82e50fe69), [`eb89e09`](https://github.com/kubb-labs/plugins/commit/eb89e0939f50d5cebc65a9b988a7f28baacf6324)]:
  - @kubb/plugin-ts@5.0.16
  - @kubb/plugin-zod@5.5.0

## 5.7.1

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

## 5.7.0

### Minor Changes

- [#1143](https://github.com/kubb-labs/plugins/pull/1143) [`4a2c7ad`](https://github.com/kubb-labs/plugins/commit/4a2c7adac45c328df5839bd98aa10fe03d923af1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Export `defaultTransport` from the generated `.kubb/client.ts`.
  
  With `@kubb/plugin-fetch`, wrap it in a custom transport to add tracing or other behavior and keep the built-in `fetch` send and response parsing:
  
  ```ts
  import { client, defaultTransport } from './gen/.kubb/client'
  
  client.setConfig({
    transport: (request) => withSpan(request, () => defaultTransport(request)),
  })
  ```
  
  With `@kubb/plugin-axios`, `defaultTransport` is the `axios.create()` instance the default `client` sends through. Add axios interceptors or defaults to it directly. `createClientCore` accepts a matching `defaultTransport` option.

## 5.6.5

### Patch Changes

- [#1124](https://github.com/kubb-labs/plugins/pull/1124) [`d7faeeb`](https://github.com/kubb-labs/plugins/commit/d7faeeb2771132e3cee2c5b17076d95b0a432d62) Thanks [@mohammad-naji7](https://github.com/mohammad-naji7)! - Emit `allowReserved` for query parameters in the generated `styles`, so the runtime keeps reserved characters in those values unencoded.

## 5.6.4

### Patch Changes

- [#1139](https://github.com/kubb-labs/plugins/pull/1139) [`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.12 or higher.
- Updated dependencies [[`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414)]:
  - @kubb/plugin-ts@5.0.14
  - @kubb/plugin-zod@5.4.12

## 5.6.3

### Patch Changes

- [#1135](https://github.com/kubb-labs/plugins/pull/1135) [`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship separate CommonJS type declarations, so `require` consumers get correct types under `moduleResolution: node16` and `nodenext`.
  
  - Points the `require` condition at new `.d.cts` files. It used to reuse the ESM `.d.ts`, which TypeScript then read as ESM.
  - Removes the untyped `rolldown-runtime` import from the published declarations, which failed under `skipLibCheck: false`.
- Updated dependencies [[`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19)]:
  - @kubb/plugin-ts@5.0.13
  - @kubb/plugin-zod@5.4.11

## 5.6.2

### Patch Changes

- [#1131](https://github.com/kubb-labs/plugins/pull/1131) [`5c9ae77`](https://github.com/kubb-labs/plugins/commit/5c9ae772af531103fd2584cdac0475dbf9c7dea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Config mistakes now fail with a diagnostic code and a fix instead of a plugin crash. A client plugin without `pluginTs()` or `pluginZod({ inferred: true })` now fails instead of generating nothing.
- Updated dependencies [[`5c9ae77`](https://github.com/kubb-labs/plugins/commit/5c9ae772af531103fd2584cdac0475dbf9c7dea6), [`d333749`](https://github.com/kubb-labs/plugins/commit/d33374925860b5b3dfe0762eb4b3926c4f9fef59), [`94dcb86`](https://github.com/kubb-labs/plugins/commit/94dcb86a6625f98305da7bbbd747ac36ff460673), [`be793ae`](https://github.com/kubb-labs/plugins/commit/be793ae1f9c73c3a3a6723733564c8f0cb2c0cf2), [`e69f6db`](https://github.com/kubb-labs/plugins/commit/e69f6db78c460f5cf1abe25acd560c3e00901485)]:
  - @kubb/plugin-zod@5.4.10
  - @kubb/plugin-ts@5.0.12

## 5.6.1

### Patch Changes

- [#1118](https://github.com/kubb-labs/plugins/pull/1118) [`d056634`](https://github.com/kubb-labs/plugins/commit/d056634db6914ae014b2773c1ad776f431d3e948) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship declaration files for the templates so importing their types from `@kubb/plugin-fetch/templates/*` and `@kubb/plugin-axios/templates/*` no longer requires `allowImportingTsExtensions`.

## 5.6.0

### Minor Changes

- [#1106](https://github.com/kubb-labs/plugins/pull/1106) [`f88d584`](https://github.com/kubb-labs/plugins/commit/f88d5841d5108ad732bba1a6af8e9719d00ccca3) Thanks [@mohammad-naji7](https://github.com/mohammad-naji7)! - Support operations using the HTTP QUERY method (RFC 10008), which `@kubb/adapter-oas` parses from the OpenAPI 3.2 `query` field.
  
  - `@kubb/plugin-fetch` and `@kubb/plugin-axios`: `RequestConfig['method']` accepts `'QUERY'`.
  - `@kubb/plugin-react-query`, `@kubb/plugin-vue-query` and `@kubb/plugin-swr`: `query.methods` defaults to `['GET', 'QUERY']`, so a QUERY operation gets query hooks keyed by its body, like a GET.
  - `@kubb/plugin-msw`: MSW has no `http.query`, so a QUERY handler is registered with `http.all` and answers only QUERY requests, letting other methods on the same path pass through.

## 5.5.13

### Patch Changes

- [#1095](https://github.com/kubb-labs/plugins/pull/1095) [`f8aae34`](https://github.com/kubb-labs/plugins/commit/f8aae34f33f34a21d88bf53f18fc42a2657fefea) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the "See also" sections from the guides. Each guide links what it needs inline.

- [#1093](https://github.com/kubb-labs/plugins/pull/1093) [`6dff4fe`](https://github.com/kubb-labs/plugins/commit/6dff4fe783ae851205baa226cb411bf4cbccceba) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - List `optionalDependencies` in `kubb-extension.json`.

- [#1098](https://github.com/kubb-labs/plugins/pull/1098) [`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type each plugin with `PluginType` from `kubb/kit`, the new name of `PluginFactoryOptions`.
- Updated dependencies [[`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e)]:
  - @kubb/plugin-ts@5.0.11
  - @kubb/plugin-zod@5.4.9

## 5.5.12

### Patch Changes

- [#1091](https://github.com/kubb-labs/plugins/pull/1091) [`b4a1d46`](https://github.com/kubb-labs/plugins/commit/b4a1d467288d653d58f77eaee872c76831a4487d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the `comments` option from the options docs. Neither plugin has this option.

- [#1086](https://github.com/kubb-labs/plugins/pull/1086) [`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give each extension page on kubb.dev the same sections (Setup, Options worth knowing, and Example), and fix claims that did not match the code.
  
  - List the peer versions the generated code needs, such as `@tanstack/react-query` 5.82, `swr` 2.2, `@faker-js/faker` v10, and `cypress` v15 or v16.
  - Say that `validator: 'zod'` validates response bodies only, and that `{ request: 'zod', response: 'zod' }` also validates request bodies.
  - Say which React Query and Vue Query options need `hooks: true`.
  - Say that the MCP server starts through `startServer()` and that the generated `.mcp.json` runs `npx tsx`.
- Updated dependencies [[`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005)]:
  - @kubb/plugin-ts@5.0.10
  - @kubb/plugin-zod@5.4.8

## 5.5.11

### Patch Changes

- [#1077](https://github.com/kubb-labs/plugins/pull/1077) [`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define each plugin with `defineExtension` instead of the deprecated `definePlugin`. The plugins now require Kubb 5.8.3 or later.

- [#1081](https://github.com/kubb-labs/plugins/pull/1081) [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship the overview, options page, and how-to guides in a `docs/` folder instead of `OVERVIEW.md`.
- Updated dependencies [[`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e), [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a)]:
  - @kubb/plugin-ts@5.0.9
  - @kubb/plugin-zod@5.4.7

## 5.5.10

### Patch Changes

- [#1071](https://github.com/kubb-labs/plugins/pull/1071) [`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship `kubb-extension.json` and `OVERVIEW.md`. The plugin reads its `meta` from the manifest, and Kubb Studio renders its options from it.

- [#1074](https://github.com/kubb-labs/plugins/pull/1074) [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Kubb to 5.8.1.
- Updated dependencies [[`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d), [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc)]:
  - @kubb/plugin-ts@5.0.8
  - @kubb/plugin-zod@5.4.6

## 5.5.9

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

## 5.5.8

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

## 5.5.7

### Patch Changes

- [#1046](https://github.com/kubb-labs/plugins/pull/1046) [`8cc1dd4`](https://github.com/kubb-labs/plugins/commit/8cc1dd4b967ca0baca7493abf4f3bf1d12db6fe1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Send `application/x-www-form-urlencoded` bodies on Node. A `URLSearchParams` body is now stringified before axios sends it, and gets the urlencoded `Content-Type` when none is set.

## 5.5.6

### Patch Changes

- [#1041](https://github.com/kubb-labs/plugins/pull/1041) [`a6ec11d`](https://github.com/kubb-labs/plugins/commit/a6ec11db92a62f89655713ed449e62c6361d86e1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep the request `contentType` in generated SDK methods when `sdk.mode` is `'tag'`, so operations with a non-JSON request body such as `application/x-www-form-urlencoded` send the right content type.

## 5.5.5

### Patch Changes

- [#957](https://github.com/kubb-labs/plugins/pull/957) [`9f55bde`](https://github.com/kubb-labs/plugins/commit/9f55bdee0cd558c42b54fac849d92af4bf06def8) Thanks [@xeoneux](https://github.com/xeoneux)! - Interceptors registered through `client.interceptors` now follow a transport set later with `client.setConfig({ transport })`. They were registered on the Axios instance the client started with, while requests went through the new transport, so they silently never ran. Their ids stay valid for `eject` and `update`, and clearing `transport` moves them back to the client's original instance.
  
  ```typescript
  client.interceptors.request.use(addAuthHeader)
  client.setConfig({ transport: sharedAxiosInstance }) // addAuthHeader now runs on sharedAxiosInstance
  ```
  
  A per-call `transport` still bypasses them, since the interceptors live on the client's own instance.
- Updated dependencies [[`1b41106`](https://github.com/kubb-labs/plugins/commit/1b41106399e76d9b1f14bd7ec80da8f461dfe9c1)]:
  - @kubb/plugin-ts@5.0.5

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

### Patch Changes

- [#961](https://github.com/kubb-labs/plugins/pull/961) [`f4d6f5e`](https://github.com/kubb-labs/plugins/commit/f4d6f5ea2202a82b25c5b9d060e0fc91307944ed) Thanks [@xeoneux](https://github.com/xeoneux)! - `ResponseError` names the request in its message and gains a `ResponseError.is` guard.
  
  The message was only `Request failed with status 500`, so logs and test failures that print `error.message` could not tell which call failed. It now reads `GET https://api.example.com/pet/1 failed with status 404 Not Found`. The query string is left out, since an API key can be sent as a query parameter. A `ResponseError` constructed directly without `method` / `url` keeps the old message.
  
  Every generated client bundles its own `ResponseError`, so `instanceof` fails for an error thrown by another client in the same app. `ResponseError.is(error)` matches on `name` instead:
  
  ```typescript
  if (ResponseError.is(error) && error.status === 404) {
    // works for errors from any Kubb-generated client
  }
  ```

- [#978](https://github.com/kubb-labs/plugins/pull/978) [`21bd9a6`](https://github.com/kubb-labs/plugins/commit/21bd9a6d037a98d7225a018809e3ebcc99c8893a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix `sdk.mode: 'tag'` silently collapsing every tag into one class when `output.mode: 'file'`. The generator now throws `KUBB_INVALID_PLUGIN_OPTIONS` instead of merging every tag's operations into whichever controller is built first.
  
  Set `sdk.mode: 'flat'` to emit one class into that file, or give `output.path` an extensionless directory name (or set `output.mode: 'directory'` explicitly) so each tag gets its own file.
- Updated dependencies [[`adaf6c6`](https://github.com/kubb-labs/plugins/commit/adaf6c6674ba309224e01c4c9917ab847b9cc429), [`20cc521`](https://github.com/kubb-labs/plugins/commit/20cc521cc019e9fc501103b0d240856197d9bf18)]:
  - @kubb/plugin-zod@5.4.0

## 5.5.1

### Patch Changes

- [#952](https://github.com/kubb-labs/plugins/pull/952) [`a1593ce`](https://github.com/kubb-labs/plugins/commit/a1593ce7d307d63bd2e424e1df790fe41db46bf2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Emit `.kubb/client.ts` with `copy`, so the parser's `extension` option now reaches the runtime imports through the parser `copy` hook added in kubb 5.3.15, instead of a regex over the template. The generated runtime header follows the same import order as other generated files.

## 5.5.0

### Minor Changes

- [#941](https://github.com/kubb-labs/plugins/pull/941) [`dd521c1`](https://github.com/kubb-labs/plugins/commit/dd521c12d69e5ee35268ea010f60961881a93c2b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Set generated Fetch and Axios operations' error behavior and return types together with `throwOnErrorDefault`.
  Copied Fetch and Axios runtimes now follow the TypeScript parser's import extension setting, including `.ts` for Node's native TypeScript execution.
  
  ```typescript
  pluginFetch({ throwOnErrorDefault: false })
  // or pluginAxios({ throwOnErrorDefault: false })
  
  const result = await getPetById({ path: { petId: 1 } })
  if (result.error) console.error(result.error)
  ```

## 5.4.2

### Patch Changes

- [#935](https://github.com/kubb-labs/plugins/pull/935) [`7215b46`](https://github.com/kubb-labs/plugins/commit/7215b465664eb082a936b0cb6564e3c2f8197c5c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Pass each call's `RequestConfig` to client interceptors and apply the configured TypeScript parser extension to runtime imports.

## 5.4.1

### Patch Changes

- [#888](https://github.com/kubb-labs/plugins/pull/888) [`a892c1e`](https://github.com/kubb-labs/plugins/commit/a892c1eb1434c7165f02efe1002fb62a56a6781c) Thanks [@ghettoDdOS](https://github.com/ghettoDdOS)! - `RequestConfig`'s `path`, `headers`, and `cookies` fields no longer require an index signature.
  With `pluginTs({ syntaxType: 'interface' })`, the generated per-operation `Path`/`Headers`/
  `Cookies` types are `interface`s, which TypeScript never gives an implicit index signature (unlike
  a `type` alias), so passing one to the generated client failed to typecheck (`TS2345`). These
  fields now accept `unknown`, the same treatment `query` already had.

## 5.4.0

### Minor Changes

- [#879](https://github.com/kubb-labs/plugins/pull/879) [`9e292cb`](https://github.com/kubb-labs/plugins/commit/9e292cb1509fb1ba4485edfc10f6f316e75e52a4) Thanks [@rajp33](https://github.com/rajp33)! - Add `onValidationError` to `ClientConfig` and `RequestConfig`, so a body that fails its schema no longer has to throw. The handler receives the `ParseError` plus the failing `value` and the call's `direction` / `method` / `url` / `status`; returning nothing rethrows (the default, unchanged), and returning `{ value }` resolves the call with that value instead. This makes it possible to report a drifted response to your error tracker and still render the page.

### Patch Changes

- [#869](https://github.com/kubb-labs/plugins/pull/869) [`7e936bc`](https://github.com/kubb-labs/plugins/commit/7e936bce055fa8f35de5d53e4354e7fd574b651d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `kubb.dev/sponsors` entry to each package's `funding` field, alongside the existing GitHub
  Sponsors and Open Collective links.
- Updated dependencies [[`1ba9310`](https://github.com/kubb-labs/plugins/commit/1ba9310cd1584b390b94aa53658adf955f79f8e4), [`7e936bc`](https://github.com/kubb-labs/plugins/commit/7e936bce055fa8f35de5d53e4354e7fd574b651d)]:
  - @kubb/plugin-ts@5.0.2
  - @kubb/plugin-zod@5.1.5

## 5.3.0

### Minor Changes

- [#818](https://github.com/kubb-labs/plugins/pull/818) [`353c2f1`](https://github.com/kubb-labs/plugins/commit/353c2f1165d47d5717df90e37fa054b41f8580d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `returnType` option (`'full' | 'data'`, default `'full'`) to the standalone client
  functions and the class-based SDK. `'data'` resolves a call to the bare success body instead of
  the full `{ status, data, error, contentType, request, response }` result, once `throwOnError`
  (on by default) rules out the error branch.
  
  `plugin-react-query`, `plugin-vue-query`, and `plugin-swr` now read this option off the
  registered client plugin, so their generated hooks work with either setting instead of assuming
  the full result.

## 5.2.2

### Patch Changes

- [#839](https://github.com/kubb-labs/plugins/pull/839) [`eddfd39`](https://github.com/kubb-labs/plugins/commit/eddfd39bb78ce48bb7e02e5b50eba82f61919c15) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix the generated client failing to type-check in Node-only projects (`@types/node` without the `dom` lib). The generated `.kubb/client.ts` and `.kubb/serializers.ts` no longer reference the global `BodyInit` name, which such a project never declares. They now use a local `RequestBody` type derived from `RequestInit['body']`.

## 5.2.1

### Patch Changes

- [#835](https://github.com/kubb-labs/plugins/pull/835) [`0e791e1`](https://github.com/kubb-labs/plugins/commit/0e791e1b7c27ee6f75e8ee303dbb86b968bad38d) Thanks [@julian99m](https://github.com/julian99m)! - Explicit `types` fields for each package.json `exports` entry, so that it works with tsconfig.json `moduleResulotion: 'bundler'`
- Updated dependencies [[`0e791e1`](https://github.com/kubb-labs/plugins/commit/0e791e1b7c27ee6f75e8ee303dbb86b968bad38d)]:
  - @kubb/plugin-ts@5.0.1
  - @kubb/plugin-zod@5.1.3

## 5.2.0

### Minor Changes

- [#820](https://github.com/kubb-labs/plugins/pull/820) [`15b789f`](https://github.com/kubb-labs/plugins/commit/15b789fb8a3b8933df5d2415888f0c4d44640a1b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generated calls now return a promise with an extra `unwrap()` method. Calling it gives you the bare
  success body, or rejects with `error` when the call was made with `throwOnError: false`.
  
  ```ts
  const { data, error } = await getPetById({ path: { petId: 1 } })
  const pet = await getPetById({ path: { petId: 1 } }).unwrap()
  ```
  
  Awaiting the call directly still gives the full result, so nothing existing changes.
  
  `plugin-react-query`, `plugin-vue-query`, and `plugin-swr` now build their generated query and
  mutation bodies on top of `unwrap()` too, instead of destructuring the result by hand.

## 5.1.2

### Patch Changes

- [#814](https://github.com/kubb-labs/plugins/pull/814) [`8223e64`](https://github.com/kubb-labs/plugins/commit/8223e64ccac5ecbfb145e3f62d81e1d072b55eca) Thanks [@julian99m](https://github.com/julian99m)! - Changed client template to comply with TypeScript's `noPropertyAccessFromIndexSignature` rule

## 5.1.1

### Patch Changes

- [#800](https://github.com/kubb-labs/plugins/pull/800) [`fc33804`](https://github.com/kubb-labs/plugins/commit/fc338044a0865bdb26fc2449d8b09d6abe82a399) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A request body containing a `format: int64` field threw `TypeError: Do not know how to serialize a BigInt` before the call left the client, because `defaultBodySerializer` passed the body to a bare `JSON.stringify`. Bigints now serialize as JSON numbers.
  
  A value past `Number.MAX_SAFE_INTEGER` still throws, now with a message naming the cause, rather than going out silently truncated. Register a `serializer.body` or a per-content-type codec to send those.
- Updated dependencies [[`bb127d6`](https://github.com/kubb-labs/plugins/commit/bb127d69e996aa9117062129ccae1910706514ad), [`4f97e63`](https://github.com/kubb-labs/plugins/commit/4f97e632b6d3bcb215b95d1c62a1ee9349d762f6)]:
  - @kubb/plugin-zod@5.1.1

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

### Patch Changes

- Updated dependencies [[`86eb5b4`](https://github.com/kubb-labs/plugins/commit/86eb5b4289f8b8857850e76b00d698ef644f4015)]:
  - @kubb/plugin-zod@5.1.0

## 5.0.1

### Patch Changes

- [#779](https://github.com/kubb-labs/plugins/pull/779) [`5a4db35`](https://github.com/kubb-labs/plugins/commit/5a4db35ed57ceb08e28b9ceb79e612431da2d9c4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix the generated `client.ts` importing `./standardSchema.ts` with a `.ts` extension while every other sibling import (`./serializers`) omits it.
  
  Under `"moduleResolution": "nodenext"` an extensioned relative specifier is resolved as CommonJS even in an ESM package, which TypeScript 6 now rejects when the rest of the config expects ESM resolution. Dropping the extension makes the import consistent with the other generated files and compiles under `nodenext`.
  
  ```ts
  // before
  import { type StandardSchemaValidator, validateStandardSchema } from './standardSchema.ts'
  
  // after
  import { type StandardSchemaValidator, validateStandardSchema } from './standardSchema'
  ```
  
  Only the import specifier changes, so regenerating produces a one-line diff in existing `client.ts` files without any behavior change.

- [#779](https://github.com/kubb-labs/plugins/pull/779) [`5a4db35`](https://github.com/kubb-labs/plugins/commit/5a4db35ed57ceb08e28b9ceb79e612431da2d9c4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix `validateStandardSchema` failing to typecheck in the generated `standardSchema.ts` when a consumer's `tsconfig.json` sets `"strict": false`.
  
  The function narrowed `StandardSchemaResult` by checking `if (result.issues)` and then read `result.value` on the remaining branch. That narrowing depends on `strictNullChecks`: with `strict: false`, TypeScript keeps treating `result` as the full union after the check, and `value` isn't a property shared by both union members, so the read fails to compile.
  
  ```ts
  // before
  return result.value as TOutput
  
  // after
  return (result as { value: TOutput }).value
  ```
  
  Only the generated `standardSchema.ts` changes, so regenerating produces a one-line diff in existing output without any behavior change.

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

### Minor Changes

- Serialize path, query, header, and cookie parameters plus urlencoded bodies by their `style` / `explode`, and fix array and object path params rendering as `[object Object]`. The generator reads each parameter's `style` / `explode` straight from the OpenAPI document and emits it on the call, so the right serialization applies without extra configuration (needs `@kubb/core` 5.0.0-beta.76 or later).
  
  ```ts
  defaultPathSerializer({ name: 'id', value: [3, 4, 5] }) // '3,4,5'
  defaultPathSerializer({ name: 'id', value: [3, 4, 5], options: { style: 'matrix', explode: true } }) // ';id=3;id=4;id=5'
  defaultQuerySerializer({ id: [3, 4, 5] }, { id: { style: 'pipeDelimited', explode: false } }) // 'id=3|4|5'
  serializeCookies({ ids: [1, 2] }) // 'ids=1,2'
  ```
  
  A request carries the per-parameter metadata under one `serialization` object (`{ path, query, header, cookie, body }`), pairing with the `serializer` option (the functions). Params without metadata keep the previous defaults, so existing output is unchanged.
  
  The default serializers now live in their own `.kubb/serializers.ts`, emitted next to `.kubb/client.ts`, which imports them. Override a serializer through the `serializer` option as before.
  
  Breaking: `querySerializer` and `bodySerializer` move under one `serializer` object.
  
  ```ts
  - client({ querySerializer, bodySerializer })
  + client({ serializer: { query: querySerializer, body: bodySerializer, path: pathSerializer } })
  ```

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

- Add `@kubb/plugin-axios`, an HTTP client plugin pinned to axios. Each operation becomes one async function that takes a single grouped `options` object and returns the shared `RequestResult` contract, with a per-call `throwOnError` flag (default `true`):
  
  - `throwOnError: true` (default): a non-2xx status throws `ResponseError` (normalized from the rejected axios error) and `data` is always defined.
  - `throwOnError: false`: maps to an internal `validateStatus: () => true` (a user-provided `validateStatus` wins) and returns errors as values, discriminated by `error`.
  
  The runtime is always bundled into `.kubb/client.ts`, so generated code never imports from `@kubb/plugin-axios` and the only runtime dependency is `axios`. A default `client` and a `createClient` factory are exported from the generated output. The `transport` config field takes an axios instance (default `axios.create()`), so you can bring an instance that already carries interceptors, retry adapters, or proxy config. Interceptors delegate to axios's native `interceptors.request`/`interceptors.response`, and `querySerializer`/`bodySerializer` map onto axios's `paramsSerializer`/`transformRequest`. On the result, `request`/`response` are the axios request config and `AxiosResponse`.
  
  Options: `output`, `group`, `include`/`exclude`/`override`, `baseURL`, `validator` (zod, success bodies only), and `macros`.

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

- Discriminate the `RequestResult` contract by a top-level `status`.
  
  A resolved call now carries its numeric HTTP status as `result.status`, and the result is a union of one variant per documented status. Switching on `result.status` narrows `data` and `error` to that status' payload, so an operation that documents more than one success body (200 vs 201) or several error bodies (400 vs 404) can be handled at the call site:
  
  ```ts
  const result = await getPetById({ path: { petId: 1 }, throwOnError: false })
  switch (result.status) {
    case 200:
      result.data // GetPetByIdStatus200
      break
    case 404:
      result.error // GetPetByIdStatus404
      break
  }
  ```
  
  The change is additive. `data`, `error`, `request`, and `response` keep their shapes, `if (result.error)` still splits success from failure, and `result.status` falls back to `number` for an operation with no documented responses. With `throwOnError` (the default) the result stays the union of the 2xx variants and `error` is `undefined`. The query plugins built on `plugin-fetch` / `plugin-axios` gain the same narrowing.

- Support Server-Sent Events (`text/event-stream`) responses in the generated client.
  
  An operation whose primary success response is `text/event-stream` now generates a function that returns a typed event stream instead of a one-shot result. Both the fetch and axios clients share the same syntax:
  
  ```ts
  const { stream } = await streamEvents({ ...options })
  
  for await (const event of stream) {
    console.log(event.data) // typed from the operation's event schema, JSON-parsed when it is JSON
  }
  ```
  
  Under the hood the call sets `responseType: 'stream'` and the runtime exposes `parseEventStream`, `toEventStream`, `EventStreamResult`, and `ServerSentEvent`. The parser handles the SSE wire format (`data:`, `event:`, `id:`, `retry:`), concatenates multi-line `data`, ignores comment and heartbeat lines, normalizes CRLF, keeps non-JSON `data` as a string, and stops when an `AbortSignal` aborts. It reads a web `ReadableStream` (fetch) or any async iterable of byte chunks (the axios stream response).
  
  For the axios client, stream requests default to the fetch adapter so the body arrives as a `ReadableStream` in the browser too, not just in Node. An explicit `adapter` is left untouched.
  
  Non-streaming operations are unchanged. Requires `@kubb/adapter-oas` and `@kubb/ast` with response `content` support.

- The `parser` option is renamed to `validator` across the client and query plugins. Set `validator: 'zod'` (or `{ request: 'zod', response: 'zod' }`) where you previously set `parser`. The accepted values are unchanged.
  
  Generated clients pass the schema straight to the `validator` slot instead of wrapping it in a `.parse(data)` call. The slot takes a Standard Schema validator, and only `client.ts` calls `validateStandardSchema`, so the helper stays in one place instead of being imported into every operation file.
  
  A `validateStandardSchema` helper is injected into `.kubb/standardSchema.ts` next to the client. It handles sync and async `validate()` results and throws `ParseError({ issues })` on failure, so callers get a consistent `{ issues }` array instead of a raw `ZodError`. Any schema that exposes `~standard.validate` works, including zod, valibot, and arktype.
  
  Error-body validation now runs on the throwing path too. `validator.error` executes before `ResponseError` is constructed, so `error.data` always holds the validated body regardless of the `throwOnError` setting.

### Patch Changes

- [#731](https://github.com/kubb-labs/plugins/pull/731) [`8bf93a5`](https://github.com/kubb-labs/plugins/commit/8bf93a5dd7728694c47cb142a35d073b69d770d9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache a dependency plugin's resolved name and file per operation node, reported in kubb-labs/kubb#3813.
  
  A dependent used to call `driver.getResolver(dep)` and re-resolve the dependency's name and path for every node. `plugin-react-query`'s query, mutation, and infinite-query generators each recomputed `plugin-ts`'s and the contract client's file for the same operation, and `plugin-swr`, `plugin-vue-query`, `plugin-mcp`, `plugin-msw`, `plugin-faker`, and `plugin-cypress` each recomputed `plugin-ts`'s file independently.
  
  `resolveClientOperation` and the new `resolveDependencyOperationFile` helper now read and write the current node's shared cache (`ctx.cache`, from kubb-labs/kubb#3812), so the first plugin that resolves a dependency for a node computes it once and every other plugin generating from that same node reuses the result. The contract client's own generator (`plugin-fetch`/`plugin-axios`) populates the cache first, so its dependents usually hit it directly. Generated output is unchanged.

- [#486](https://github.com/kubb-labs/plugins/pull/486) [`fcb28c1`](https://github.com/kubb-labs/plugins/commit/fcb28c13595d74520bacb526685129350d3bc185) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Inline the option defaults in each client plugin instead of sharing a `resolveOptions` helper, matching how `@kubb/plugin-ts` and `@kubb/plugin-zod` resolve their options. Generated output is unchanged.

- [#640](https://github.com/kubb-labs/plugins/pull/640) [`22f1221`](https://github.com/kubb-labs/plugins/commit/22f122170dc2330e788d54e9c2278c03f867cfb8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Drop the unused internal utils devDependency flagged by knip. None of these packages import from it, they use the shared internals package, `ast`, or their own `utils.ts` instead. Runtime behavior is unchanged.
- Updated dependencies [[`92482b1`](https://github.com/kubb-labs/plugins/commit/92482b1ee0a0b70c2bc0293f5d3d8dbd5519af75), [`451f3b7`](https://github.com/kubb-labs/plugins/commit/451f3b7a24eb95fb4881bee8de59839e81686386), [`7bf4c87`](https://github.com/kubb-labs/plugins/commit/7bf4c87304143708f7c7619b4af5013f40fb81cf)]:
  - @kubb/plugin-ts@5.0.0
  - @kubb/plugin-zod@5.0.0
