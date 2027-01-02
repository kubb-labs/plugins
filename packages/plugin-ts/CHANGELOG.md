# @kubb/plugin-ts

## 6.0.20

### Patch Changes

- [#1838](https://github.com/kubb-labs/plugins/pull/1838) [`8b833bc`](https://github.com/kubb-labs/plugins/commit/8b833bcd95bb022a7c316aa150f832d318c656fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Raise the lowest supported Kubb versions to 5.46.0 and 6.0.0-beta.4. The plugins now report warnings with `Diagnostics.warn`, which those versions add, because Kubb v6 removes `ctx.warn`. The warnings and the generated code stay the same.

- [#1829](https://github.com/kubb-labs/plugins/pull/1829) [`47db780`](https://github.com/kubb-labs/plugins/commit/47db780732316d791c63f70a3306c139f5b3c914) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The optional peers and `compatibility.kubb` now accept Kubb v6 from `6.0.0-beta.4` on. Earlier v6 betas are no longer accepted.

## 6.0.19

### Patch Changes

- [#1811](https://github.com/kubb-labs/plugins/pull/1811) [`fe16ff2`](https://github.com/kubb-labs/plugins/commit/fe16ff20d066785b129580ad7e496802e1193925) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `provides` and `requires` from `kubb-extension.json`, which Kubb v6 no longer reads.
  
  On v5, `kubb init` and `kubb add` no longer warn when no plugin provides types. `kubb generate` still fails without one, and names the plugins to add.

- [#1814](https://github.com/kubb-labs/plugins/pull/1814) [`744a5c2`](https://github.com/kubb-labs/plugins/commit/744a5c218c702d2079c7ed384ab879b69261c1d6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Show an example value in the empty option fields of Kubb Studio, and accept several lines in Banner and Footer.

- [#1816](https://github.com/kubb-labs/plugins/pull/1816) [`0e3b14e`](https://github.com/kubb-labs/plugins/commit/0e3b14e660b84673543877364dc9490abb4744d0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update `yuku`, which prints the types, to 0.31.0.
  
  - The generated code is the same.

## 6.0.18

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

- [#1808](https://github.com/kubb-labs/plugins/pull/1808) [`84ce4e4`](https://github.com/kubb-labs/plugins/commit/84ce4e4c1dbb9b4e58940332c4036cff703ae0bd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Describe the `<Operation>Response` type as the union of the success response bodies, which is what it holds.
  
  ```diff
  - * @description Union of all possible responses
  + * @description Union of the success response bodies
  ```

## 6.0.17

### Patch Changes

- [#1799](https://github.com/kubb-labs/plugins/pull/1799) [`e8f26e1`](https://github.com/kubb-labs/plugins/commit/e8f26e1dc8996c28385b23d595e8089e0acfd226) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.2, and try the plugins on Kubb v6 with the npm tag `beta`.
  
  - The generated code is the same.
  
  ```bash
  npm install kubb@beta @kubb/plugin-ts@beta
  ```

- [#1797](https://github.com/kubb-labs/plugins/pull/1797) [`6b2e1b3`](https://github.com/kubb-labs/plugins/commit/6b2e1b343675cba9784853c40d594fd4aa780125) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A `printer.nodes` handler that returns a TypeScript compiler node now prints through `print` from `@kubb/kit`, so `@kubb/plugin-ts` no longer needs `@kubb/parser-ts`. Kubb removed parsers and prints TypeScript itself. Remove `@kubb/parser-ts` from your project and set `output.extension` in place of `parserTs({ extension })`.

## 6.0.16

### Patch Changes

- [#1772](https://github.com/kubb-labs/plugins/pull/1772) [`e9fe00b`](https://github.com/kubb-labs/plugins/commit/e9fe00b4f0e127bd93843856c1797d219aa35523) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix the import of an enum that a macro on `pluginTs` renames. With `enum.type: 'asConst'`, the types that use it now import the name its file exports.

- [#1785](https://github.com/kubb-labs/plugins/pull/1785) [`739be0c`](https://github.com/kubb-labs/plugins/commit/739be0ce48ae5dd1660f7b7d4441a0608b4a877b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fill in the defaults of a partial `enum` in an `override` entry, like `pluginTs` does for its own `enum`.
  
  - Accepts a partial `enum` in the types of an `override` entry.
  
  ```diff
    options: { enum: { constCasing: 'pascalCase' } }
  - export enum PetStatus { available = 'available' }
  + export const PetStatus = { available: 'available' } as const
  ```

- [#1788](https://github.com/kubb-labs/plugins/pull/1788) [`dd29498`](https://github.com/kubb-labs/plugins/commit/dd2949815998b08f62294c7161c8e5756a8bac00) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import the type name an `override` on `pluginTs` gives an enum, in every file that uses that enum.
  
  ```diff
    // override: [{ type: 'schemaName', pattern: '^PetStatus$', options: { enum: { typeSuffix: 'Value' } } }]
  - import type { PetStatusKey } from './PetStatus'
  + import type { PetStatusValue } from './PetStatus'
  ```

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.45.0, which every plugin now requires.
  
  - Return everything a plugin registers from `setup`, so none of them warns about an API that v6 removes.
  - Print Faker, TypeScript, Valibot and Zod output with Kubb's `definePrinter`.

- [#1762](https://github.com/kubb-labs/plugins/pull/1762) [`aa6ee80`](https://github.com/kubb-labs/plugins/commit/aa6ee80992215d5a76020eeb1a9525d1aa559370) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin crashes, the error now links to where to report it.

- [#1793](https://github.com/kubb-labs/plugins/pull/1793) [`d9aa1d2`](https://github.com/kubb-labs/plugins/commit/d9aa1d2905267f52c4605d72c89b73f3a4ef4913) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import each schema in the printer that prints its name, so Kubb 5.45.0 no longer warns about `resolver.imports`.
  
  - A `printer.nodes` handler that prints a schema name without its import works until v6 and shows how to add it.

## 6.0.15

### Patch Changes

- [#1748](https://github.com/kubb-labs/plugins/pull/1748) [`811ba86`](https://github.com/kubb-labs/plugins/commit/811ba86a09917df44e50b8feb63312e165108bd9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.42.0.

- [#1745](https://github.com/kubb-labs/plugins/pull/1745) [`dd63c9b`](https://github.com/kubb-labs/plugins/commit/dd63c9b8df1643076d2cd446e63fd24226fca0ed) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update `yuku` to 0.30.2.

## 6.0.14

### Patch Changes

- [#1729](https://github.com/kubb-labs/plugins/pull/1729) [`56cfd10`](https://github.com/kubb-labs/plugins/commit/56cfd102b7d5efae58eff9eadfc44e16ddebcc11) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.2. In `preserve` mode, a discriminated union member that already pins the discriminator is no longer intersected with the same literal, such as `export type OrderEvent = OrderPlacedEvent | OrderShippedEvent | PingEvent`.

- [#1733](https://github.com/kubb-labs/plugins/pull/1733) [`1f2917b`](https://github.com/kubb-labs/plugins/commit/1f2917bf2b3ad6565bdc650af77cb066c1426e27) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.41.5.

- [#1731](https://github.com/kubb-labs/plugins/pull/1731) [`85248a4`](https://github.com/kubb-labs/plugins/commit/85248a414a2542799ea220ec9b48ef3b13110b41) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Print template literal keys for prefix `patternProperties` when `additionalProperties` is `false`, such as `` [key: `x-${string}`] ``. Several prefixes become a union. Without `additionalProperties: false` the key stays `string`. Add a `@contentSchema` JSDoc line to a string that holds JSON, encoded or not. Remove the empty `@description` above `Format:`.

## 6.0.13

### Patch Changes

- [#1720](https://github.com/kubb-labs/plugins/pull/1720) [`b4d3849`](https://github.com/kubb-labs/plugins/commit/b4d384900cc7873cb13010ecba71239ca684622c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev now match the code: examples type-check and use Petstore operations, the claims about generated imports and response bodies are corrected, and the axios `credentials` behavior and Ky's default transport are documented.

- [#1722](https://github.com/kubb-labs/plugins/pull/1722) [`e99521d`](https://github.com/kubb-labs/plugins/commit/e99521df0df6896d86054ddda68f8545a362ae53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The plugin docs on kubb.dev are about a quarter shorter and share one layout: the fetch, ky, and axios guides use the same sections, and content every client shares now lives once in the `@kubb/plugin-client` docs.

- [#1717](https://github.com/kubb-labs/plugins/pull/1717) [`c4af2b0`](https://github.com/kubb-labs/plugins/commit/c4af2b07db7f02b773bfe803d33a127cd25ed683) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifests say who provides operation types and who needs them. `kubb-extension.json` of `@kubb/plugin-ts` lists `provides: [{ "name": "types" }]`, and `@kubb/plugin-zod` provides `types` when `inferred` is on. The client, query, and MCP plugins list `requires: ["types"]`, so Kubb Studio can warn before a run fails with `KUBB_MISSING_DEPENDENCY`.

- [#1723](https://github.com/kubb-labs/plugins/pull/1723) [`8a9ef7a`](https://github.com/kubb-labs/plugins/commit/8a9ef7a6975924db07eadab24553abb090717aef) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The manifest now declares Kubb `>=5.27.1`, the version the plugins already require. It said `>=5.19.0`, so an older Kubb passed the compatibility check and failed later.

- [#1728](https://github.com/kubb-labs/plugins/pull/1728) [`6652702`](https://github.com/kubb-labs/plugins/commit/6652702d42a6f4d50b4d095fd7527febaa8439e6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A discriminated union no longer collapses to `never` when the discriminator property is a shared enum and `enum.type` is `'enum'` or `'constEnum'`. The discriminant now names the enum member, such as `Cat & { petType: PetType.cat }`, and the file imports the enum.

## 6.0.12

### Patch Changes

- [#1705](https://github.com/kubb-labs/plugins/pull/1705) [`b3c6b1f`](https://github.com/kubb-labs/plugins/commit/b3c6b1f4494451a540b2869e649bde57e7e741a5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.0. The generated code is the same.

- [#1710](https://github.com/kubb-labs/plugins/pull/1710) [`be04bf6`](https://github.com/kubb-labs/plugins/commit/be04bf676eeeb7fa5f6da3793cd72ec7a92d5c69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.39.1. The generated code is the same.

- [#1711](https://github.com/kubb-labs/plugins/pull/1711) [`953c73b`](https://github.com/kubb-labs/plugins/commit/953c73b04020797bf8bb4243fc2baa0156607ff5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.40.0. The generated code is the same.

- [#1707](https://github.com/kubb-labs/plugins/pull/1707) [`4ecceb9`](https://github.com/kubb-labs/plugins/commit/4ecceb94e1af9df07d290c12450b2b827e9d936e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update yuku to 0.30.0. The generated code is the same.

## 6.0.11

### Patch Changes

- [#1699](https://github.com/kubb-labs/plugins/pull/1699) [`6e7001f`](https://github.com/kubb-labs/plugins/commit/6e7001f4fb58bdceb28a0221b3cb023c4b04259a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.34.0. The generated code is the same.

## 6.0.10

### Patch Changes

- [#1697](https://github.com/kubb-labs/plugins/pull/1697) [`bff4515`](https://github.com/kubb-labs/plugins/commit/bff4515c343caa32fbec7aefd9dd4597c1e95a55) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.33.0. The generated code is the same.

- [#1693](https://github.com/kubb-labs/plugins/pull/1693) [`e42a07b`](https://github.com/kubb-labs/plugins/commit/e42a07b5f23a9e9fefef311de8906b50ebaec17e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Speed up naming on large specs. The generated output does not change.

## 6.0.9

### Patch Changes

- [#1685](https://github.com/kubb-labs/plugins/pull/1685) [`038203b`](https://github.com/kubb-labs/plugins/commit/038203bff70e587e77df55c45017eab18c8eb84a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Shorter docs pages.

## 6.0.8

### Patch Changes

- [#1684](https://github.com/kubb-labs/plugins/pull/1684) [`fdabd1c`](https://github.com/kubb-labs/plugins/commit/fdabd1c323323ae1e82bb3e42b6835e90b9f627b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.32.0. The generated code is the same.

## 6.0.7

### Patch Changes

- [#1679](https://github.com/kubb-labs/plugins/pull/1679) [`518dfed`](https://github.com/kubb-labs/plugins/commit/518dfed3b94ad53192e7bcf0f6ee1eb037fda6bc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.30.1. The generated code is the same.

- [#1672](https://github.com/kubb-labs/plugins/pull/1672) [`ac77e95`](https://github.com/kubb-labs/plugins/commit/ac77e95a912c0374279ee720d25530ab33f50e87) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.30.1` instead of the `0.0.0-canary-20261202080329` canary. The previous release pinned `@kubb/ast`, `@kubb/kit`, `@kubb/renderer-jsx`, and `@kubb/parser-ts` to that canary, so installing it pulled canary builds next to a stable `kubb`.

## 6.0.6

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

## 6.0.5

### Patch Changes

- [#1649](https://github.com/kubb-labs/plugins/pull/1649) [`b0bb04f`](https://github.com/kubb-labs/plugins/commit/b0bb04f84443db8c7bad3df834ea05a42c008569) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update `yuku` to 0.29. Generated TypeScript output is unchanged.

## 6.0.4

### Patch Changes

- [#1637](https://github.com/kubb-labs/plugins/pull/1637) [`f3db432`](https://github.com/kubb-labs/plugins/commit/f3db432400ac9ef58924fdff2a7238777a6f5aa5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.29.0. The generated code is the same.

- [#1639](https://github.com/kubb-labs/plugins/pull/1639) [`50730b6`](https://github.com/kubb-labs/plugins/commit/50730b66377d7f47b31aa4ed6113a0827a97d1dc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - When a plugin has no printer, its templates now throw an error that names the plugin. The generated code is the same.

## 6.0.3

### Patch Changes

- [#1635](https://github.com/kubb-labs/plugins/pull/1635) [`f302643`](https://github.com/kubb-labs/plugins/commit/f30264342b768658939e1b7be2ebf27678d13871) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.2. An `allOf` with more than one `pattern` now keeps all of them, so a value must match every pattern.

## 6.0.2

### Patch Changes

- [#1632](https://github.com/kubb-labs/plugins/pull/1632) [`1c61e5f`](https://github.com/kubb-labs/plugins/commit/1c61e5f7f65f233eeac130e3dd6d88e6d26f9280) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `operations` option in `kubb-extension.json` now has its `path`. Without it, the Kubb registry rejected the manifest and left `@kubb/plugin-ts` out of the extension catalog on kubb.dev.

## 6.0.1

### Patch Changes

- [#1628](https://github.com/kubb-labs/plugins/pull/1628) [`85b1545`](https://github.com/kubb-labs/plugins/commit/85b1545c56ae8ee026f8bc7ef2ae725e9135125b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.28.0. With `operations: 'inline'`, a type a generated file uses more than once is now declared once in that file instead of being repeated at each use.

## 6.0.0

### Major Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `operations` now defaults to `'inline'`: `@kubb/plugin-ts` writes only the schema types, and clients, hooks, and mocks print operation types where they use them. To keep importing types such as `AddPetResponses`, set `pluginTs({ operations: 'export' })`. See [Migrate to v6](https://kubb.dev/extensions/kubb-labs/plugin-ts/guides/migrate-to-v6).

### Patch Changes

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.27.1`, which aliases an inlined import that clashes with a name the file already uses.

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A type no longer carries the `@example` of its whole schema. Property examples stay.

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Property comments no longer end with `@type`, which repeated the TypeScript type.

- [#1624](https://github.com/kubb-labs/plugins/pull/1624) [`30e01bf`](https://github.com/kubb-labs/plugins/commit/30e01bf75d7dfe7376a8325409278e8c39429ff0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A status code whose response headers match an earlier one aliases its type, such as `ListPetsStatus429Headers = ListPetsStatus200Headers`.

## 5.7.4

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

- [#1619](https://github.com/kubb-labs/plugins/pull/1619) [`d1043c6`](https://github.com/kubb-labs/plugins/commit/d1043c60c9f36d6a04dc7fa2065c4e514d90c14a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Stop emitting a runtime enum for values that appear only inside `not`. The generated type never used it, but the barrel still exported it.

## 5.7.3

### Patch Changes

- [#1593](https://github.com/kubb-labs/plugins/pull/1593) [`9b5b769`](https://github.com/kubb-labs/plugins/commit/9b5b769f2a4f24ada778737ed5322cc8433412ac) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove stale package metadata: `typesVersions` entries for files that are not built, a `files` entry for a folder that does not exist, and unused dependencies. `@kubb/*` dependencies now read their range from the workspace catalog. The published range is unchanged.

- [#1591](https://github.com/kubb-labs/plugins/pull/1591) [`7823fd3`](https://github.com/kubb-labs/plugins/commit/7823fd31ccc2092da0386b178707383f7f8d9bfc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix three type printer details.
  
  - A `printer.nodes` override can call `this.base(node)` to get what the printer would have printed. It ran into `Maximum call stack size exceeded`.
  - A union without members prints `never`, like an enum without values. It printed `any`.
  - `resolver.enum.keyName(node)` without a suffix adds `Key`, the default of `enum.typeSuffix`. It added `key`.

## 5.7.2

### Patch Changes

- [#1586](https://github.com/kubb-labs/plugins/pull/1586) [`2bf2727`](https://github.com/kubb-labs/plugins/commit/2bf272702edceb51b20328420648f7cc5bcfa0c9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `| null` to index signatures when an `additionalProperties` value schema is nullable, such as `type: ['integer', 'null']`. Before, `{ [key: string]: number }` rejected valid `null` values.

## 5.7.1

### Patch Changes

- [#1583](https://github.com/kubb-labs/plugins/pull/1583) [`7e90893`](https://github.com/kubb-labs/plugins/commit/7e9089313953c4b4c97c49f0c2a2fac8a51c5027) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Quote values from the OpenAPI document with `text.quote` from `@kubb/kit`. A path, content type, operation ID or property name that holds a `'` no longer breaks the generated code.
  
  `@kubb/plugin-ts` now quotes an object-type key that is not an identifier with single quotes, the same as the other plugins: `{ 'content-type': string }` instead of `{ "content-type": string }`.

## 5.7.0

### Minor Changes

- [#1573](https://github.com/kubb-labs/plugins/pull/1573) [`2c716b6`](https://github.com/kubb-labs/plugins/commit/2c716b65b093cc7187133e33fb34885040c94d5f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write files with kit templates instead of generators, and stop using deprecated kit APIs. Generated output does not change.
  
  - Each plugin registers its templates with `addTemplate`. The exported ones are `typeSchema` and `typeOperation` (plugin-ts), `fakerSchema` and `fakerOperation`, `valibotSchema` and `valibotOperation`, `cypressOperation`, and `mcpOperation` and `serverOperations` (plugin-mcp). Another plugin can register them or call their `render`.
  - `typeGenerator`, `fakerGenerator`, `valibotGenerator`, `cypressGenerator`, `mcpGenerator` and `serverGenerator` are removed. Register the templates above with `addTemplate` instead.
  - `setupClient` no longer takes `name`.
  - The user's `macros` option goes to `addMacro` instead of the deprecated `setMacros`.
  - Each plugin keeps its templates in `src/templates/`.

### Patch Changes

- [#1561](https://github.com/kubb-labs/plugins/pull/1561) [`bb317df`](https://github.com/kubb-labs/plugins/commit/bb317dff2871609ff9717fc1dd9dda17670800a8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Write each module's imports as one `File.Import` with `names`, in place of the deprecated `name`, `isTypeOnly` and `isNameSpace`. The generated code is unchanged.

- [#1578](https://github.com/kubb-labs/plugins/pull/1578) [`f69034b`](https://github.com/kubb-labs/plugins/commit/f69034b24cab26d72cbe0c992fac53db35ca0107) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Print a nullable union with a `null` member as `Foo | null` instead of `Foo | (null | null)`. This covers OpenAPI 3.1 `oneOf` or `anyOf` with `{ type: 'null' }`, and OpenAPI 3.0 `nullable: true` with `allOf`.

## 5.6.1

### Patch Changes

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins find their files with kit's `ctx.file` and import each other's names with `from`, `provide` and `code`, instead of looking up each other's paths.
  
  - A resolver `name` override renames TanStack hooks (react-query, vue-query, swr) and msw handlers, but no longer their files. Those files are named from the `operationId`.
  - Named imports list their names in alphabetical order.
  - A query or MCP plugin without its client plugin in the config reports `KUBB_PLUGIN_NOT_FOUND`.
  - Operation types come from plugin-ts, or from `pluginZod({ inferred })`, in the same order as before: codec types first, then plugin-ts, then plain inferred types.

- [#1560](https://github.com/kubb-labs/plugins/pull/1560) [`8567cc1`](https://github.com/kubb-labs/plugins/commit/8567cc1216e12c74acca48a4d72ebd69d26cc432) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb `^5.23.3`, which adds `Code`, `Raw`, `Origin`, `<File inline>` and `ctx.getFile`. These plugins use them.

- [#1558](https://github.com/kubb-labs/plugins/pull/1558) [`79b3347`](https://github.com/kubb-labs/plugins/commit/79b334729d0401fee832841337ac57cd1bf3742e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Types and enum key types are declared with the `Type` component from `@kubb/renderer-jsx`. Without a formatter, a type alias or interface no longer ends with `;`.

- [#1549](https://github.com/kubb-labs/plugins/pull/1549) [`1cdfb5c`](https://github.com/kubb-labs/plugins/commit/1cdfb5cea7a71928cbb1102a35f82b4cc0efe308) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Build each plugin's printer once per build with kit's `setPrinter`, instead of once per schema. Generated output is unchanged.
  
  - Generators read the printer as `ctx.printer` and pass per-node options with `printer.with(...)`.
  - Remove the `buildMemo` printer option from zod and valibot. Each printer keeps its own cache.
  - Prefix the zod and valibot memo keys with the plugin name, such as `plugin-zod:typeName`.

- [#1559](https://github.com/kubb-labs/plugins/pull/1559) [`d2af69c`](https://github.com/kubb-labs/plugins/commit/d2af69c51d29ada2f3cf6bc0c9f7bddbc0425db9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use `yuku` 0.28 instead of the deprecated `yuku-codegen`.

## 5.6.0

### Minor Changes

- [#1540](https://github.com/kubb-labs/plugins/pull/1540) [`0ac3c3f`](https://github.com/kubb-labs/plugins/commit/0ac3c3f3fd00b2cd02df0caebe8605ae8592fc32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - The `resolver` option now takes an array of resolver parts as well as one patch. The parts merge left to right over the plugin's default resolver.
  
  ```ts
  import { casing, resolverCasedFile } from '@kubb/kit'
  
  pluginTs({ resolver: [resolverCasedFile(casing.camel), { name: (name) => `Api${name}` }] })
  ```

## 5.5.7

### Patch Changes

- [#1537](https://github.com/kubb-labs/plugins/pull/1537) [`02b78e4`](https://github.com/kubb-labs/plugins/commit/02b78e446dce19df167f582853851cb63f75660b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on `@kubb/ast` directly, at the same version as `@kubb/kit`. Generated code does not change.

- [#1535](https://github.com/kubb-labs/plugins/pull/1535) [`0441805`](https://github.com/kubb-labs/plugins/commit/0441805441348a5f64cf633cbea38b81072fc0bb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@kubb/plugin-msw` handlers import `MswBody` from a shared `.kubb/mswBody.ts` instead of declaring it in each file.

## 5.5.6

### Patch Changes

- [#1506](https://github.com/kubb-labs/plugins/pull/1506) [`38204b3`](https://github.com/kubb-labs/plugins/commit/38204b3a786cc285b73fc09007794836f0cfcf04) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.21.2.

## 5.5.5

### Patch Changes

- [#1481](https://github.com/kubb-labs/plugins/pull/1481) [`94b8c4e`](https://github.com/kubb-labs/plugins/commit/94b8c4e355e66d65123d11fbe6d6aa0758907aca) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.2.

## 5.5.4

### Patch Changes

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite the docs each plugin ships for kubb.dev to lead with tables, steps, and examples instead of long prose. The axios and fetch plugins merge their base URL, authentication, and interceptor guides into one `configure-requests` guide, and the client plugin's authentication guide moves into `write-your-client`. Option types and defaults are checked against the code.

- [#1474](https://github.com/kubb-labs/plugins/pull/1474) [`bfe8dea`](https://github.com/kubb-labs/plugins/commit/bfe8dea27043776796296cee00e04a0e45f1bdfb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Declare Kubb 5.19.0 or later in `kubb-extension.json`. The plugins have needed 5.19.0 since they started using the store form of `memo`, but the manifest still allowed 5.18.4, so `kubb add` and the compatibility check accepted a Kubb version the plugins fail on.

## 5.5.3

### Patch Changes

- [#1467](https://github.com/kubb-labs/plugins/pull/1467) [`2d29402`](https://github.com/kubb-labs/plugins/commit/2d29402a87e11825634a00873e1411b06a8979a4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use Kubb 5.20.1.

## 5.5.2

### Patch Changes

- [#1463](https://github.com/kubb-labs/plugins/pull/1463) [`141ba03`](https://github.com/kubb-labs/plugins/commit/141ba03a41ce5655d00d98558c2c46b528a1f937) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.19.0. Most plugins use the store form of `memo` from `@kubb/kit`, which 5.19.0 added.

## 5.5.1

### Patch Changes

- [#1457](https://github.com/kubb-labs/plugins/pull/1457) [`7eea6f2`](https://github.com/kubb-labs/plugins/commit/7eea6f2a2938769e3df7051c1e8977b8ef4a1982) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the docs each plugin ships for kubb.dev. Examples now run and typecheck against the generated output, and option types, defaults, and generated names match the code.

## 5.5.0

### Minor Changes

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read the OpenAPI 3.1 and 3.2 fields that Kubb 5.18 adds, which needs Kubb 5.18.4 or later.
  
  - Treat a status range such as `2XX` as a success response.
  - Write a range in lower case: `ListPetsStatus2XX` becomes `ListPetsStatus2xx`, and the `'2XX'` key becomes `'2xx'`.
  - Add `@see` from an operation's `externalDocs` to its JSDoc.
  
  After you regenerate, rename imports of the `…Status2XX` names. An upper-case range key such as `'2XX'` or `'5XX'` in a hand-written responses record or `validator.error` map is no longer read, so write it in lower case.

- [#1446](https://github.com/kubb-labs/plugins/pull/1446) [`88dd567`](https://github.com/kubb-labs/plugins/commit/88dd5676dd9f35f5e2820f7656e2bf4aafaf2237) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type the response headers, and print more of the spec as JSDoc.
  
  - Add a type for a response's `headers`, such as `ListPetsStatus200Headers`, named by `resolver.response.headers`.
  - Type `ListPetsResponse` as the body of a `2XX` range, not as the union of every response.
  - Print `@see` from `externalDocs`, `@deprecated` and `@example` on parameters, `@example` from a media type, and `@summary` and links on a response.
  - Print an example's `serializedValue` as a second `@example` under a `Serialized` caption.
  - Stop printing an object's `minProperties` and `maxProperties` as `@minLength` and `@maxLength`.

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

## 5.4.2

### Patch Changes

- [#1367](https://github.com/kubb-labs/plugins/pull/1367) [`6fadb07`](https://github.com/kubb-labs/plugins/commit/6fadb07c0e99de2732115486c2139060bd82d5e5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A binary property, such as a file field in a `multipart/form-data` body, now has a JSDoc note: pass a `File` to send its filename, since a plain `Blob` is sent with the filename `blob`. A binary schema also no longer gets `@type string` in its JSDoc, which contradicted its `Blob` type.

- [#1368](https://github.com/kubb-labs/plugins/pull/1368) [`821265a`](https://github.com/kubb-labs/plugins/commit/821265a374d1431288b745f863c28d2dc5d9ac63) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - An operation whose `requestBody` is not `required: true` now types `body` as optional in its options, as OpenAPI defines. A call such as petstore's `updateUser({ path: { username } })` typechecks without a body. When the operation has no required parameter either, the generated client takes no argument at all, such as `createUser()`. A body marked `required: true` stays required.

## 5.4.1

### Patch Changes

- [#1338](https://github.com/kubb-labs/plugins/pull/1338) [`4253a3f`](https://github.com/kubb-labs/plugins/commit/4253a3f4987b273bcb80a844455b6193bc0618a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read an OpenAPI 3.2 `in: querystring` parameter as the operation's whole query string. A form-encoded object spreads into `query`, so its keys are typed and serialized like query parameters. A JSON one stays one value, sent as the whole query string without its name.

## 5.4.0

### Minor Changes

- [#1314](https://github.com/kubb-labs/plugins/pull/1314) [`c40a8a0`](https://github.com/kubb-labs/plugins/commit/c40a8a0b77ede6b436a905ec4b1e35aabbe69b77) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Plugins no longer need the `kubb` package. They import `@kubb/kit` and `@kubb/renderer-jsx` directly and list them as dependencies instead of a peer on `kubb`. A project that runs Kubb from code with `createKubb` from `@kubb/core` no longer installs the CLI, MCP server, Studio, and bundler integrations that `kubb` brings. This works with npm, pnpm, Yarn (including Plug'n'Play), and Bun without extra installs. If you use the `kubb` CLI, nothing changes.
  
  `@kubb/plugin-ts` no longer installs `@kubb/parser-ts`. It is now an optional peer dependency, needed only when a `printer.nodes` handler returns a TypeScript compiler node, which is deprecated. If that happens and `@kubb/parser-ts` is missing, the build fails with `KUBB_MISSING_DEPENDENCY` and tells you to run `npm i -D @kubb/parser-ts`. Return a string from the handler instead to avoid the dependency.
  
  `@kubb/plugin-redoc` lists `@kubb/adapter-oas` as a peer dependency instead of a dependency, so it uses your project's copy.
  
  A project that pins an older Kubb version keeps one `@kubb/core` with npm and Bun. With pnpm or Yarn, pin `@kubb/kit` and `@kubb/renderer-jsx` to your Kubb version in `overrides` or `resolutions` to get the same.

### Patch Changes

- [#1306](https://github.com/kubb-labs/plugins/pull/1306) [`1fd420e`](https://github.com/kubb-labs/plugins/commit/1fd420edfc2d479808b8af6d48526ea923aa6a41) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A `printer.nodes` handler that calls `this.import(...)` now gets that import in the generated file, as it already did in `@kubb/plugin-zod`. Before, `@kubb/plugin-ts` and `@kubb/plugin-faker` dropped it.

- [#1313](https://github.com/kubb-labs/plugins/pull/1313) [`25cb730`](https://github.com/kubb-labs/plugins/commit/25cb730ce55b6f4c97c087d0eabc6b5281f75612) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Depend on Kubb `^5.15.2`: `@kubb/kit` and `@kubb/renderer-jsx` for every plugin, `@kubb/parser-ts` as the optional peer of `@kubb/plugin-ts`, and `@kubb/adapter-oas` as the peer of `@kubb/plugin-redoc`.

- [#1304](https://github.com/kubb-labs/plugins/pull/1304) [`4bed009`](https://github.com/kubb-labs/plugins/commit/4bed00935f652cc50358d1058a42d28adf1b3af8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Compute build-constant work once per build through `memo` instead of once per schema or operation node: the Zod printers, the operation type source a client or hook takes its types from, the `TData` and `TError` expressions of each hook, and the circular and enum name sets. Each key prefix is registered in `Kubb.MemoRegistry`.

- [#1310](https://github.com/kubb-labs/plugins/pull/1310) [`b4c30d3`](https://github.com/kubb-labs/plugins/commit/b4c30d3ae240548e0d5ab69f5f3a06fba8ebf49d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Build the enum and circular schema name sets from the parsed schemas with `ctx.memo`, instead of reading `ctx.meta.enumNames` and `ctx.meta.circularNames`. This keeps the plugins working once `@kubb/core` drops both fields from `InputMeta`. The `kubb` peer range is now `^5.15.1`.

## 5.3.3

### Patch Changes

- [#1299](https://github.com/kubb-labs/plugins/pull/1299) [`d3a8c5d`](https://github.com/kubb-labs/plugins/commit/d3a8c5dec2eab6e920b7dd9ff7e8637f7addd85f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Import `camelCase` and `pascalCase` from `kubb/kit` instead of a copy bundled into each plugin, and compute each resolved name once per build through `this.memo`, with the key prefixes registered in `Kubb.MemoRegistry`. A grouped SDK class whose tag starts with a digit now gets a valid class name. Needs kubb 5.15 or later.

## 5.3.2

### Patch Changes

- [#1296](https://github.com/kubb-labs/plugins/pull/1296) [`d2a971e`](https://github.com/kubb-labs/plugins/commit/d2a971e1a9312a028cfb0af4fd02c7e707580250) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - With `enum.keyCasing: 'snakeCase'` or `'screamingSnakeCase'`, an enum key that is already in that casing now stays unchanged, and acronyms, slashes, and colons now split words.
  
  | Key                | Before              | After              |
  | ------------------ | ------------------- | ------------------ |
  | `COOL_2D_DRAWING`  | `COOL_2_D_DRAWING`  | `COOL_2D_DRAWING`  |
  | `RANKED_3RD_PLACE` | `RANKED_3_RD_PLACE` | `RANKED_3RD_PLACE` |
  | `HTTPResponse`     | `HTTPRESPONSE`      | `HTTP_RESPONSE`    |
  | `pets/{id}:list`   | `PETSIDLIST`        | `PETS_ID_LIST`     |
  
  The enum values stay the same.

## 5.3.1

### Patch Changes

- [#1292](https://github.com/kubb-labs/plugins/pull/1292) [`77d8139`](https://github.com/kubb-labs/plugins/commit/77d813980d36f0b6c56460f7910264de06bba875) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Split enum keys at a digit followed by an uppercase letter when `enum.keyCasing` is `snakeCase` or `screamingSnakeCase`. `sensor2Reading` now becomes `sensor2_reading` with `snakeCase` and `SENSOR2_READING` with `screamingSnakeCase`. The enum values stay the same.

## 5.3.0

### Minor Changes

- [#1257](https://github.com/kubb-labs/plugins/pull/1257) [`d6e69b2`](https://github.com/kubb-labs/plugins/commit/d6e69b2f098351924f53e9ea3f6d7ac5e3cca4a9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A request body offered in several media types now pairs each body variant with its `contentType.request`. The first media type stays the default; any other variant must pass `contentType`, so sending the JSON body of a multipart-first operation as multipart is a type error.

### Patch Changes

- [#1288](https://github.com/kubb-labs/plugins/pull/1288) [`9d2d786`](https://github.com/kubb-labs/plugins/commit/9d2d786c59208fd9c80dbf303be70ff45649503d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Avoid duplicate exports when operations, components, or inline TypeScript enums produce the same name. Requires Kubb 5.14.6.

- [#1263](https://github.com/kubb-labs/plugins/pull/1263) [`cbcac52`](https://github.com/kubb-labs/plugins/commit/cbcac52e9e8f1b6fa65b871c68ea1d5a6b15f761) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate valid runtime enum identifiers and barrel exports for schema names starting with a digit.

- [#1289](https://github.com/kubb-labs/plugins/pull/1289) [`fa27169`](https://github.com/kubb-labs/plugins/commit/fa27169ee15653a3cfd58f89ec30028bb96eb54c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Emit `@minimum` and `@maximum` for numeric bounds so tools such as Typia can validate generated types.

- [#1264](https://github.com/kubb-labs/plugins/pull/1264) [`6c53ce3`](https://github.com/kubb-labs/plugins/commit/6c53ce350efbca1cfc0836a41e9d297b3f7ff1af) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Emit response types as `unknown` when response schemas are missing so generated clients and hooks can import them.

- [#1267](https://github.com/kubb-labs/plugins/pull/1267) [`cc0a2af`](https://github.com/kubb-labs/plugins/commit/cc0a2af243030248e9735f180561b7bc0c60e6df) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Honor `propertyNames` enums in record types and Faker mocks, including referenced key enums.

- [#1273](https://github.com/kubb-labs/plugins/pull/1273) [`44bee8e`](https://github.com/kubb-labs/plugins/commit/44bee8e50f4f46935957e9b53614a789e402c8d0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Preserve array and object `const` values as literal types, Zod schemas, and mock values, including nested arrays and objects.

## 5.2.0

### Minor Changes

- [#1214](https://github.com/kubb-labs/plugins/pull/1214) [`a117810`](https://github.com/kubb-labs/plugins/commit/a117810f9a7f5ec489bc842119f023e918565d83) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add `operations` to `pluginTs`. Set it to `'inline'` to emit only the schema types: no per-operation file with `XxxOptions`, `XxxResponses`, or `XxxStatus200` aliases. Clients, query hooks, MSW handlers, Faker mocks, Cypress requests, and MCP handlers reference the schema types directly and print the rest inline. It needs the Kubb release with inline sources ([kubb-labs/kubb#4438](https://github.com/kubb-labs/kubb/pull/4438)).
  
  ```ts
  pluginTs({ operations: 'inline' })
  ```
  
  ```diff
  -import type { PlaceOrderOptions, PlaceOrderStatus200, PlaceOrderStatus405 } from '../../models/store/PlaceOrder'
  +import type { Order } from '../../models/Order'
  -mutationOptions<PlaceOrderStatus200, ResponseErrorConfig<PlaceOrderStatus405>, PlaceOrderOptions, TContext>
  +mutationOptions<Order, ResponseErrorConfig<unknown>, { body: Order; path?: never; query?: never; headers?: never }, TContext>
  ```
  
  The default, `'export'`, keeps the current output.

### Patch Changes

- [#1218](https://github.com/kubb-labs/plugins/pull/1218) [`1c2c7d6`](https://github.com/kubb-labs/plugins/commit/1c2c7d619203426749fcb31e9b910063d02ea436) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.13.1 or later.

## 5.1.0

### Minor Changes

- [#1201](https://github.com/kubb-labs/plugins/pull/1201) [`c023c0f`](https://github.com/kubb-labs/plugins/commit/c023c0f3f801f5a6a1c0f8211b41f9b139a7ca4e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.22 or newer, to match `kubb` and `@kubb/core`.

- [#1200](https://github.com/kubb-labs/plugins/pull/1200) [`9f72b82`](https://github.com/kubb-labs/plugins/commit/9f72b82802e28766433316475dcffdee7916046a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Link each emitted type to the spec entry it comes from: parameter groups to their `parameters` list, status types to their response, body types to the request body, and extracted enums to their property. Editor tools such as `openapi-import` use it for go to definition.

- [#1198](https://github.com/kubb-labs/plugins/pull/1198) [`726eb48`](https://github.com/kubb-labs/plugins/commit/726eb481716135048c03de79d264ae0472e563c6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Drop the TypeScript compiler dependency. `this.transform` in `printer.nodes` handlers now returns a string. Returning a TypeScript compiler node is deprecated and needs `typescript` 5 or 6, or `@typescript/typescript6`, installed.

## 5.0.16

### Patch Changes

- [#1189](https://github.com/kubb-labs/plugins/pull/1189) [`1d40fdf`](https://github.com/kubb-labs/plugins/commit/1d40fdf183ada98abf02da0ad611a1c82e50fe69) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove the setup checks that threw `KUBB_INVALID_PLUGIN_OPTIONS` when an option such as `returnType`, `syntaxType`, or `parser` held a value outside its allowed list. The option types already reject those values. Checks that depend on another option, such as `sdk.mode: 'tag'` with single-file output, still throw.

## 5.0.15

### Patch Changes

- [#1175](https://github.com/kubb-labs/plugins/pull/1175) [`ccce85d`](https://github.com/kubb-labs/plugins/commit/ccce85d735d2ac92c42011d4bdf11431de12a7c1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep line breaks and quotes in `@description` JSDoc. Editors showed a multi-line description as one line with literal `\n` and `\"`.

- [#1165](https://github.com/kubb-labs/plugins/pull/1165) [`5d76f27`](https://github.com/kubb-labs/plugins/commit/5d76f2736eabb43ab72b5b7cc6880d54f09e5712) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Studio can now edit more plugin options, because each `kubb-extension.json` lists them:
  
  - Every plugin: `output.banner` and `output.footer` as text.
  - `@kubb/plugin-axios` and `@kubb/plugin-fetch`: `returnType` and `throwOnErrorDefault`.
  - `@kubb/plugin-client`: `throwOnErrorDefault`.
  - `@kubb/plugin-faker`: `typeMode`.
  - `@kubb/plugin-zod`: `compile` and `typeGuards` as on or off.
  - `@kubb/plugin-react-query`: `customOptions.importPath` and `customOptions.name`.

- [`07c62dd`](https://github.com/kubb-labs/plugins/commit/07c62dd57990afbfb12e0c937d446710fbcdc009) Thanks [@claude](https://github.com/claude)! - Load the compiler API from `@typescript/typescript6`, so the plugin keeps working next to TypeScript 7, which no longer exports it. Printer overrides that build compiler nodes import `ts` from `@typescript/typescript6`.
  
  ```diff
  - import ts from 'typescript'
  + import ts from '@typescript/typescript6'
  ```

- [#1171](https://github.com/kubb-labs/plugins/pull/1171) [`60cc33e`](https://github.com/kubb-labs/plugins/commit/60cc33e99e72bcf5408738d207434d25ebb6dbdb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Cache the results of `camelCase` and `pascalCase`. A build resolves the same names many times, about 35,000 calls from `@kubb/plugin-ts` and `@kubb/plugin-zod` alone for a spec with 1,000 schemas, and each call ran four regular expressions. The cache holds up to 10,000 entries and then starts over.

## 5.0.14

### Patch Changes

- [#1139](https://github.com/kubb-labs/plugins/pull/1139) [`cd003f2`](https://github.com/kubb-labs/plugins/commit/cd003f29b011cc911f8946f9e7627b0ae460a414) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Node.js 22.12 or higher.

## 5.0.13

### Patch Changes

- [#1135](https://github.com/kubb-labs/plugins/pull/1135) [`214b224`](https://github.com/kubb-labs/plugins/commit/214b224036c69c70cb6279e77b4379dc783eee19) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship separate CommonJS type declarations, so `require` consumers get correct types under `moduleResolution: node16` and `nodenext`.
  
  - Points the `require` condition at new `.d.cts` files. It used to reuse the ESM `.d.ts`, which TypeScript then read as ESM.
  - Removes the untyped `rolldown-runtime` import from the published declarations, which failed under `skipLibCheck: false`.

## 5.0.12

### Patch Changes

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`d333749`](https://github.com/kubb-labs/plugins/commit/d33374925860b5b3dfe0762eb4b3926c4f9fef59) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add the `enumTypeName` helper export. Generated output is unchanged.

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`94dcb86`](https://github.com/kubb-labs/plugins/commit/94dcb86a6625f98305da7bbbd747ac36ff460673) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove `createOperationParams` and `CreateOperationParamsOptions`. Nothing in this repo or the documented API uses them.

- [#1122](https://github.com/kubb-labs/plugins/pull/1122) [`be793ae`](https://github.com/kubb-labs/plugins/commit/be793ae1f9c73c3a3a6723733564c8f0cb2c0cf2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Internal cleanup. Generated output is unchanged.

## 5.0.11

### Patch Changes

- [#1098](https://github.com/kubb-labs/plugins/pull/1098) [`868dacd`](https://github.com/kubb-labs/plugins/commit/868dacd513fe7c3c92583a6b1df31d5ffc44a82e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Type each plugin with `PluginType` from `kubb/kit`, the new name of `PluginFactoryOptions`.

## 5.0.10

### Patch Changes

- [#1086](https://github.com/kubb-labs/plugins/pull/1086) [`02c4172`](https://github.com/kubb-labs/plugins/commit/02c41722a2872767579dc3b4784159e477962005) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give each extension page on kubb.dev the same sections (Setup, Options worth knowing, and Example), and fix claims that did not match the code.
  
  - List the peer versions the generated code needs, such as `@tanstack/react-query` 5.82, `swr` 2.2, `@faker-js/faker` v10, and `cypress` v15 or v16.
  - Say that `validator: 'zod'` validates response bodies only, and that `{ request: 'zod', response: 'zod' }` also validates request bodies.
  - Say which React Query and Vue Query options need `hooks: true`.
  - Say that the MCP server starts through `startServer()` and that the generated `.mcp.json` runs `npx tsx`.

## 5.0.9

### Patch Changes

- [#1077](https://github.com/kubb-labs/plugins/pull/1077) [`1d2a0f5`](https://github.com/kubb-labs/plugins/commit/1d2a0f5b5233dc362dd0d540341e6689dcd2a07e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define each plugin with `defineExtension` instead of the deprecated `definePlugin`. The plugins now require Kubb 5.8.3 or later.

- [#1081](https://github.com/kubb-labs/plugins/pull/1081) [`af4900a`](https://github.com/kubb-labs/plugins/commit/af4900aac3f7e19cc71977333c066d324ad6896a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship the overview, options page, and how-to guides in a `docs/` folder instead of `OVERVIEW.md`.

## 5.0.8

### Patch Changes

- [#1071](https://github.com/kubb-labs/plugins/pull/1071) [`bd76f8f`](https://github.com/kubb-labs/plugins/commit/bd76f8fc5654770e1ca5c92f106e75ac0fa2c18d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Ship `kubb-extension.json` and `OVERVIEW.md`. The plugin reads its `meta` from the manifest, and Kubb Studio renders its options from it.

- [#1074](https://github.com/kubb-labs/plugins/pull/1074) [`1739053`](https://github.com/kubb-labs/plugins/commit/173905355dda2835444ac080d7bbfba4085088cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Kubb to 5.8.1.

## 5.0.7

### Patch Changes

- [#1068](https://github.com/kubb-labs/plugins/pull/1068) [`7ffc2da`](https://github.com/kubb-labs/plugins/commit/7ffc2dae18a350de6cae382e53a26fbba4b2cd32) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Define every plugin with the object form of `definePlugin`. Each plugin now carries `meta` with its name and package version, and `setup` returns its resolved options.
  
  Required plugins move from `ctx.requirePlugin` to a `dependencies` record. A config without a required plugin now fails before any plugin runs, with `KUBB_MISSING_DEPENDENCY` instead of `KUBB_PLUGIN_NOT_FOUND`. The rules for which plugin needs which stay the same:
  
  - cypress, faker, mcp, msw, react-query, swr, and vue-query need `@kubb/plugin-ts`.
  - mcp needs `@kubb/plugin-zod`, and msw needs `@kubb/plugin-faker` when `parser: 'faker'` is set.
  - client needs `@kubb/plugin-zod` when `validator` is set. axios, fetch, and client only order themselves after plugin-ts and plugin-zod.
  
  Every plugin now requires Kubb 5.8.0 or newer. The object form of `definePlugin` ships in 5.7.0, and 5.8.0 makes the plugin context work in CommonJS configs. `meta.compatibility.kubb` is `>=5.8.0`, and the `kubb` and `@kubb/*` peer ranges move to `^5.8.0`.

- [#1067](https://github.com/kubb-labs/plugins/pull/1067) [`80b22f5`](https://github.com/kubb-labs/plugins/commit/80b22f5aac29f8ec295930219b7e4ca82966d890) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Set up each plugin with the `kubb/kit` composables, such as `addGenerator()`, `setResolver()`, and `injectFile()`, instead of the `kubb` argument. The generated code is unchanged. These plugins now need Kubb 5.8.0 or later, which shares the plugin context between ESM and CommonJS configs.

## 5.0.6

### Patch Changes

- [#1063](https://github.com/kubb-labs/plugins/pull/1063) [`3276489`](https://github.com/kubb-labs/plugins/commit/3276489fa7fe2023707221671ed822bd4403a1c9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fail with a clear error on a missing required plugin or an invalid option value, instead of silently generating different output.
  
  - Require `@kubb/plugin-zod` in `@kubb/plugin-mcp`, and `@kubb/plugin-faker` in `@kubb/plugin-msw` when `parser: 'faker'` is set.
  - Require `@kubb/plugin-ts` in cypress, faker, mcp, msw, react-query, swr, and vue-query. A config without it now fails at setup instead of generating nothing.
  - Reject unknown `enum.type`, `syntaxType`, `arrayType`, and `optionalType` values in `@kubb/plugin-ts`, and an unknown `client` in react-query, vue-query, swr, and mcp.
  - Apply `coercion` in `@kubb/plugin-zod` when `mini: true` is set.
  - Keep an object factory's signature and body together in `@kubb/plugin-faker` output.
  - Correct the `baseURL` docs in msw, cypress, fetch, and axios, which claimed a fallback to the adapter's server URL that no plugin implements.

- [#1054](https://github.com/kubb-labs/plugins/pull/1054) [`e4f599f`](https://github.com/kubb-labs/plugins/commit/e4f599fb5f516054a8faa12873296f9245733da2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct the `hooks` and `enum.type` doc comments so they match the defaults the plugins apply: `hooks` is off unless set to `true`, and `enum.type` stays `'asConst'`.

- [#1065](https://github.com/kubb-labs/plugins/pull/1065) [`e0244ed`](https://github.com/kubb-labs/plugins/commit/e0244ed55ef48bb15e1fc6d356d9629355a7ac01) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep object defaults from the spec instead of dropping their contents.
  
  - `@kubb/plugin-zod` emits the full object in `.default(...)` and in `.meta({ examples })`, where it emitted `{}` before.
  - `@kubb/plugin-ts` writes object and array defaults as JSON in the `@default` tag, where it wrote `[object Object]` or nothing.
  
  ```typescript
  // Before
  output: outputSchema.optional().default({})
  
  // After
  output: outputSchema.optional().default({"path":"types"})
  ```

## 5.0.5

### Patch Changes

- [#1037](https://github.com/kubb-labs/plugins/pull/1037) [`1b41106`](https://github.com/kubb-labs/plugins/commit/1b41106399e76d9b1f14bd7ec80da8f461dfe9c1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Load `typescript` with `require` instead of `import`. When ESM code imports a CommonJS package, Node keeps a second copy of its source, and for TypeScript that copy is about 9 MB. Together with the same change in `@kubb/parser-ts`, this lowers heap by about 9 MB and RSS by about 25 MB when `plugin-ts` is loaded.

## 5.0.4

### Patch Changes

- [#1031](https://github.com/kubb-labs/plugins/pull/1031) [`bbcfb10`](https://github.com/kubb-labs/plugins/commit/bbcfb108b91956edd27fc70932d4d8493a7a21c7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Generate the `<Operation>Response` alias from successful 2xx responses only. An `unknown` error response no longer erases the success body type in the MSW handlers. All declared statuses stay in `<Operation>Responses`.

- [#1028](https://github.com/kubb-labs/plugins/pull/1028) [`c163489`](https://github.com/kubb-labs/plugins/commit/c1634894a264547489d41a57fd9b7078101536e6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update the supported Kubb version to 5.5.2.

## 5.0.3

### Patch Changes

- [#1011](https://github.com/kubb-labs/plugins/pull/1011) [`0621506`](https://github.com/kubb-labs/plugins/commit/0621506e03d13ff0b8112f5a089d2180a63f5ea6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Require Kubb 5.4.2 or later in plugin peer dependencies.

## 5.0.2

### Patch Changes

- [#864](https://github.com/kubb-labs/plugins/pull/864) [`1ba9310`](https://github.com/kubb-labs/plugins/commit/1ba9310cd1584b390b94aa53658adf955f79f8e4) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Read enum literals through `@kubb/ast`'s `getSchemaLiteralValues` and resolve discriminator properties with `resolveSchemaProperties`. A `oneOf` variant whose discriminator is a `$ref` to a single-value enum now narrows to its own branch instead of keeping the whole union.

- [#869](https://github.com/kubb-labs/plugins/pull/869) [`7e936bc`](https://github.com/kubb-labs/plugins/commit/7e936bce055fa8f35de5d53e4354e7fd574b651d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Add a `kubb.dev/sponsors` entry to each package's `funding` field, alongside the existing GitHub
  Sponsors and Open Collective links.

## 5.0.1

### Patch Changes

- [#835](https://github.com/kubb-labs/plugins/pull/835) [`0e791e1`](https://github.com/kubb-labs/plugins/commit/0e791e1b7c27ee6f75e8ee303dbb86b968bad38d) Thanks [@julian99m](https://github.com/julian99m)! - Explicit `types` fields for each package.json `exports` entry, so that it works with tsconfig.json `moduleResulotion: 'bundler'`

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

- **Breaking:** Replace the `legacy` option with `resolver`. The default now uses v5 naming conventions, and passing a `resolver` customizes naming instead. A resolver you pass overrides the base resolver from the preset.
  
  **Breaking:** Remove several deprecated options in favor of `adapterOas(...)`:
  
  | Removed | Replacement |
  |---|---|
  | `enumSuffix` | `adapterOas({ enumSuffix })` |
  | `dateType` | `adapterOas({ dateType })` |
  | `integerType` | `adapterOas({ integerType })` |
  | `unknownType` | `adapterOas({ unknownType })` |
  | `emptySchemaType` | `adapterOas({ emptySchemaType })` |
  | `contentType` | `adapterOas({ contentType })` |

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

- Migrate `@kubb/plugin-mcp` to v5 architecture:
  
  - Add `resolver` and `macros` options
  - Default preset uses individual zod schemas composed into `z.object()`
  
  **Breaking:** Replace `resolvers?: Array<ResolverMcp>` with `resolver?: Partial<ResolverMcp>`. Replace `transformers?: Array<Visitor>` with `macros?: Array<ast.Macro>`.

## 4.36.1

### Patch Changes

- Updated dependencies [[`a4ac8d2`](https://github.com/kubb-labs/kubb/commit/a4ac8d28d4b17f5275c3fbe3dedfff0ac3bc3357)]:
  - @kubb/core@4.36.1
  - @kubb/oas@4.36.1
  - @kubb/plugin-oas@4.36.1
  - @kubb/ast@4.36.1

## 4.36.0

### Patch Changes

- Updated dependencies [[`4e06911`](https://github.com/kubb-labs/kubb/commit/4e0691160314ff3b9054fbba3efcaeb4c9b10008)]:
  - @kubb/core@4.36.0
  - @kubb/oas@4.36.0
  - @kubb/plugin-oas@4.36.0
  - @kubb/ast@4.36.0

## 4.35.1

### Patch Changes

- [#2754](https://github.com/kubb-labs/kubb/pull/2754) [`e24fe13`](https://github.com/kubb-labs/kubb/commit/e24fe135aba61f56d3ff218735cb616a627027b9) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix crash when generating enums with negative numeric values (e.g., `enum: [-1, 0, 5]`). Negative numbers now correctly use `createPrefixUnaryExpression` instead of `createNumericLiteral` for all enum type variants (`literal`, `inlineLiteral`, `enum`, `constEnum`).

- Updated dependencies []:
  - @kubb/ast@4.35.1
  - @kubb/core@4.35.1
  - @kubb/oas@4.35.1
  - @kubb/plugin-oas@4.35.1

## 4.35.0

### Patch Changes

- Updated dependencies []:
  - @kubb/ast@4.35.0
  - @kubb/core@4.35.0
  - @kubb/oas@4.35.0
  - @kubb/plugin-oas@4.35.0

## 4.34.0

### Patch Changes

- Updated dependencies []:
  - @kubb/oas@4.34.0
  - @kubb/plugin-oas@4.34.0
  - @kubb/core@4.34.0

## 4.33.5

### Patch Changes

- Updated dependencies [[`45b7dc7`](https://github.com/kubb-labs/kubb/commit/45b7dc7939621a29a342af36db34c5f9bee3e155)]:
  - @kubb/oas@4.33.5
  - @kubb/plugin-oas@4.33.5
  - @kubb/core@4.33.5

## 4.33.4

### Patch Changes

- Updated dependencies [[`711e6a3`](https://github.com/kubb-labs/kubb/commit/711e6a3fe4373dba49c2dbdbfaa38e0c1bce0d8c)]:
  - @kubb/core@4.33.4
  - @kubb/oas@4.33.4
  - @kubb/plugin-oas@4.33.4

## 4.33.3

### Patch Changes

- Updated dependencies [[`b221f9a`](https://github.com/kubb-labs/kubb/commit/b221f9aac6b94a725b86349cf8e8009c337ed23b)]:
  - @kubb/oas@4.33.3
  - @kubb/plugin-oas@4.33.3
  - @kubb/core@4.33.3

## 4.33.2

### Patch Changes

- Updated dependencies [[`29f6d1b`](https://github.com/kubb-labs/kubb/commit/29f6d1b31e0bc922eb5b0ba8e5149241a3a37305)]:
  - @kubb/plugin-oas@4.33.2
  - @kubb/core@4.33.2
  - @kubb/oas@4.33.2

## 4.33.1

### Patch Changes

- Updated dependencies [[`856fa78`](https://github.com/kubb-labs/kubb/commit/856fa78e5cc281ef3cd1b66a38e2deeca69f1b6e)]:
  - @kubb/core@4.33.1
  - @kubb/oas@4.33.1
  - @kubb/plugin-oas@4.33.1

## 4.33.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.33.0
  - @kubb/oas@4.33.0
  - @kubb/plugin-oas@4.33.0

## 4.32.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.32.4
  - @kubb/oas@4.32.4
  - @kubb/plugin-oas@4.32.4

## 4.32.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.32.3
  - @kubb/oas@4.32.3
  - @kubb/plugin-oas@4.32.3

## 4.32.2

### Patch Changes

- Updated dependencies [[`7346e64`](https://github.com/kubb-labs/kubb/commit/7346e645de64892abe4fcd06310639333dbd1f9f)]:
  - @kubb/core@4.32.2
  - @kubb/oas@4.32.2
  - @kubb/plugin-oas@4.32.2

## 4.32.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.32.1
  - @kubb/oas@4.32.1
  - @kubb/plugin-oas@4.32.1

## 4.32.0

### Patch Changes

- Updated dependencies [[`95c4649`](https://github.com/kubb-labs/kubb/commit/95c4649eb01a0348424c779046d8312a6af09d51)]:
  - @kubb/plugin-oas@4.32.0
  - @kubb/core@4.32.0
  - @kubb/oas@4.32.0

## 4.31.6

### Patch Changes

- [#2637](https://github.com/kubb-labs/kubb/pull/2637) [`4e151b7`](https://github.com/kubb-labs/kubb/commit/4e151b7182393d870d51fe5377610e05928ccf14) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix barrel file exporting non-existent runtime `const` when an enum schema is empty.

  **When does this happen?**

  Two scenarios can produce an enum with no runtime values:
  1. **`enum: [null]`** — OpenAPI allows a property whose only valid value is `null`. Kubb filters `null` out of the `as const` object (nullable is represented separately as `| null` in the TypeScript union). When `null` is the only value, the filtered list is empty.
  2. **`enum: []`** — Some specs define a placeholder empty enum, which is valid JSON Schema.

  **What was broken?**

  With `enumType: 'asConst'` or `'asPascalConst'`, `factory.createEnumDeclaration` always returned a `VariableStatement` even when there were no enum values. The truthy `nameNode` caused `Type.tsx` to register the symbol as indexable, so the barrel emitted `export { myConst }` pointing to a `const` that was never written to the file — breaking `tsc` and any bundler that performs type-checking.

  **What changed?**

  When `enums.length === 0`, `createEnumDeclaration` now returns `[undefined, neverTypeAlias]` instead of `[emptyVariableStatement, brokenTypeAlias]`. The `undefined` nameNode is skipped by the `{nameNode && …}` guard in `Type.tsx`, so no const is registered and the barrel omits the value export. The generated type becomes `export type XKey = never`, which is semantically correct (an empty enum has no valid values) and self-contained (no dangling const reference).

- Updated dependencies []:
  - @kubb/core@4.31.6
  - @kubb/oas@4.31.6
  - @kubb/plugin-oas@4.31.6

## 4.31.5

### Patch Changes

- Updated dependencies [[`b81718f`](https://github.com/kubb-labs/kubb/commit/b81718fa2410275227fe07345ffa41a4811e0459)]:
  - @kubb/plugin-oas@4.31.5
  - @kubb/core@4.31.5
  - @kubb/oas@4.31.5

## 4.31.4

### Patch Changes

- Updated dependencies [[`0a873dd`](https://github.com/kubb-labs/kubb/commit/0a873dd1b37d42167288970aa8f819e8ad5a78a5)]:
  - @kubb/plugin-oas@4.31.4
  - @kubb/core@4.31.4
  - @kubb/oas@4.31.4

## 4.31.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.31.3
  - @kubb/oas@4.31.3
  - @kubb/plugin-oas@4.31.3

## 4.31.2

### Patch Changes

- Updated dependencies [[`adadc15`](https://github.com/kubb-labs/kubb/commit/adadc1536f0fafdc15f095a8e42cc92977c2139a)]:
  - @kubb/oas@4.31.2
  - @kubb/plugin-oas@4.31.2
  - @kubb/core@4.31.2

## 4.31.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.31.1
  - @kubb/oas@4.31.1
  - @kubb/plugin-oas@4.31.1

## 4.31.0

### Patch Changes

- Updated dependencies [[`43626b4`](https://github.com/kubb-labs/kubb/commit/43626b4a7d5e8420bc441b90de06a804a5c9efe1)]:
  - @kubb/plugin-oas@4.31.0
  - @kubb/core@4.31.0
  - @kubb/oas@4.31.0

## 4.30.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.30.0
  - @kubb/oas@4.30.0
  - @kubb/plugin-oas@4.30.0

## 4.29.1

### Patch Changes

- [`d6fc5ad`](https://github.com/kubb-labs/kubb/commit/d6fc5ad851195330367ebecbc08e19ec1658ca40) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct use of default (non-breaking change)

- Updated dependencies []:
  - @kubb/core@4.29.1
  - @kubb/oas@4.29.1
  - @kubb/plugin-oas@4.29.1

## 4.29.0

### Minor Changes

- [#2577](https://github.com/kubb-labs/kubb/pull/2577) [`bb6f915`](https://github.com/kubb-labs/kubb/commit/bb6f915e0c0d59a417b0891b8bcf7bbfe9db502e) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of less packages and/or tiny libraries

### Patch Changes

- [#2577](https://github.com/kubb-labs/kubb/pull/2577) [`9529af1`](https://github.com/kubb-labs/kubb/commit/9529af145dca72991fe7d2a529c717cce0993ea3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Total size change: -6.7 MB

- Updated dependencies [[`bb6f915`](https://github.com/kubb-labs/kubb/commit/bb6f915e0c0d59a417b0891b8bcf7bbfe9db502e), [`9529af1`](https://github.com/kubb-labs/kubb/commit/9529af145dca72991fe7d2a529c717cce0993ea3)]:
  - @kubb/plugin-oas@4.29.0
  - @kubb/core@4.29.0
  - @kubb/oas@4.29.0

## 4.28.1

### Patch Changes

- Updated dependencies [[`e9ddbf0`](https://github.com/kubb-labs/kubb/commit/e9ddbf05d3c29ac293a0402e7678c6c02beef3f8)]:
  - @kubb/oas@4.28.1
  - @kubb/plugin-oas@4.28.1
  - @kubb/core@4.28.1

## 4.28.0

### Minor Changes

- [`d34236f`](https://github.com/kubb-labs/kubb/commit/d34236fae3f46f6f0a79b7792898421f5f5a4d9d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - feat(plugin-ts): add `integerType` option to control int64 TypeScript type

  Adds an `integerType` option to `plugin-ts` (and the underlying `SchemaGeneratorOptions`) that controls how OpenAPI `integer` fields with `format: int64` are mapped to TypeScript types.
  - `'bigint'` (default, existing behavior) — uses the TypeScript `bigint` type, accurate for values exceeding `Number.MAX_SAFE_INTEGER`.
  - `'number'` — uses the TypeScript `number` type, matching the runtime behavior of `JSON.parse()`.

  ```typescript
  pluginTs({
    integerType: "number", // 'number' | 'bigint', default: 'bigint'
  });
  ```

### Patch Changes

- Updated dependencies [[`d34236f`](https://github.com/kubb-labs/kubb/commit/d34236fae3f46f6f0a79b7792898421f5f5a4d9d)]:
  - @kubb/plugin-oas@4.28.0
  - @kubb/core@4.28.0
  - @kubb/oas@4.28.0

## 4.27.4

### Patch Changes

- Updated dependencies [[`3690d37`](https://github.com/kubb-labs/kubb/commit/3690d3778cb8e2c48841bf13b73c82c165242ef4)]:
  - @kubb/core@4.27.4
  - @kubb/oas@4.27.4
  - @kubb/plugin-oas@4.27.4

## 4.27.3

### Patch Changes

- Updated dependencies [[`669b07e`](https://github.com/kubb-labs/kubb/commit/669b07ed66f0dded0e028a3dfe1c5e669c53e53a)]:
  - @kubb/oas@4.27.3
  - @kubb/plugin-oas@4.27.3
  - @kubb/core@4.27.3

## 4.27.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.2
  - @kubb/oas@4.27.2
  - @kubb/plugin-oas@4.27.2

## 4.27.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.1
  - @kubb/oas@4.27.1
  - @kubb/plugin-oas@4.27.1

## 4.27.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.27.0
  - @kubb/oas@4.27.0
  - @kubb/plugin-oas@4.27.0

## 4.26.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.26.1
  - @kubb/oas@4.26.1
  - @kubb/plugin-oas@4.26.1

## 4.26.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.26.0
  - @kubb/oas@4.26.0
  - @kubb/plugin-oas@4.26.0

## 4.25.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.2
  - @kubb/oas@4.25.2
  - @kubb/plugin-oas@4.25.2

## 4.25.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.1
  - @kubb/oas@4.25.1
  - @kubb/plugin-oas@4.25.1

## 4.25.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.25.0
  - @kubb/oas@4.25.0
  - @kubb/plugin-oas@4.25.0

## 4.24.1

### Patch Changes

- [#2486](https://github.com/kubb-labs/kubb/pull/2486) [`d260f9a`](https://github.com/kubb-labs/kubb/commit/d260f9a1f8a24ad2f1999fbdb918bb47cca078d0) Thanks [@Ericlm](https://github.com/Ericlm)! - Make the `title` property of the schema the main comment in generated types.

- Updated dependencies []:
  - @kubb/core@4.24.1
  - @kubb/oas@4.24.1
  - @kubb/plugin-oas@4.24.1

## 4.24.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.24.0
  - @kubb/oas@4.24.0
  - @kubb/plugin-oas@4.24.0

## 4.23.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.23.0
  - @kubb/oas@4.23.0
  - @kubb/plugin-oas@4.23.0

## 4.22.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.22.3
  - @kubb/oas@4.22.3
  - @kubb/plugin-oas@4.22.3

## 4.22.2

### Patch Changes

- [#2467](https://github.com/kubb-labs/kubb/pull/2467) [`b8630dc`](https://github.com/kubb-labs/kubb/commit/b8630dcb3fa43665305ca8b782a43307325dfe34) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix `enumType: "asPascalConst"` const naming to prevent broken barrel exports

  When using `enumType: "asPascalConst"`, the generated const now uses the base name without the `Key` suffix, while the type alias correctly uses the name with the `Key` suffix.

  **Before:**

  ```typescript
  export const GetPetsQueryParamsStatusEnumKey = { ... } // ❌ Wrong
  export type GetPetsQueryParamsStatusEnumKey = ...      // Correct
  ```

  **After:**

  ```typescript
  export const GetPetsQueryParamsStatusEnum = { ... }    // ✅ Correct
  export type GetPetsQueryParamsStatusEnumKey = ...      // ✅ Correct
  ```

  This fix ensures barrel exports work correctly by exporting the const with the proper name.

- Updated dependencies []:
  - @kubb/core@4.22.2
  - @kubb/oas@4.22.2
  - @kubb/plugin-oas@4.22.2

## 4.22.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.22.1
  - @kubb/oas@4.22.1
  - @kubb/plugin-oas@4.22.1

## 4.22.0

### Patch Changes

- [#2450](https://github.com/kubb-labs/kubb/pull/2450) [`5e475f2`](https://github.com/kubb-labs/kubb/commit/5e475f222fdfcebf74a7c82c5adf84cf970dcb8c) Thanks [@icholy](https://github.com/icholy)! - Externalize all @kubb/\* packages in tsdown configs to prevent duplicate type declarations across packages, fixing TypeScript type incompatibility errors caused by inlined #private class fields.

- Updated dependencies [[`5e475f2`](https://github.com/kubb-labs/kubb/commit/5e475f222fdfcebf74a7c82c5adf84cf970dcb8c), [`4486916`](https://github.com/kubb-labs/kubb/commit/4486916b59257c0ca41a440b0d09f6f7742c1b5e)]:
  - @kubb/oas@4.22.0
  - @kubb/plugin-oas@4.22.0
  - @kubb/core@4.22.0

## 4.21.2

### Patch Changes

- [`99097c8`](https://github.com/kubb-labs/kubb/commit/99097c8d8401d2135dece43877223029137cf6a6) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - correct use of /api/health stream api

- Updated dependencies [[`99097c8`](https://github.com/kubb-labs/kubb/commit/99097c8d8401d2135dece43877223029137cf6a6)]:
  - @kubb/core@4.21.2
  - @kubb/oas@4.21.2
  - @kubb/plugin-oas@4.21.2

## 4.21.1

### Patch Changes

- [#2444](https://github.com/kubb-labs/kubb/pull/2444) [`9592063`](https://github.com/kubb-labs/kubb/commit/9592063f91bf9d3604b508774fb7d8f7a09e47f8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Upgrade fabric

- Updated dependencies []:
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
  - @kubb/plugin-oas@4.21.0
  - @kubb/core@4.21.0
  - @kubb/oas@4.21.0

## 4.20.5

### Patch Changes

- [#2427](https://github.com/kubb-labs/kubb/pull/2427) [`f2bab83`](https://github.com/kubb-labs/kubb/commit/f2bab8381871b7c73e3b1bcdd29ddc5fd24fe2e6) Thanks [@icholy](https://github.com/icholy)! - Externalize @kubb/core in tsdown configs to prevent duplicate type declarations across packages, fixing TypeScript type incompatibility errors when using custom generators with pluginClient.

- Updated dependencies [[`f2bab83`](https://github.com/kubb-labs/kubb/commit/f2bab8381871b7c73e3b1bcdd29ddc5fd24fe2e6)]:
  - @kubb/oas@4.20.5
  - @kubb/plugin-oas@4.20.5
  - @kubb/core@4.20.5

## 4.20.4

### Patch Changes

- [`fb12978`](https://github.com/kubb-labs/kubb/commit/fb12978c20634f3f849e62fbcae409000a6f90de) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Fix asPascalConst enum const values not exported in barrel files

- Updated dependencies []:
  - @kubb/core@4.20.4
  - @kubb/oas@4.20.4
  - @kubb/plugin-oas@4.20.4

## 4.20.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.20.3
  - @kubb/oas@4.20.3
  - @kubb/plugin-oas@4.20.3

## 4.20.2

### Patch Changes

- Updated dependencies [[`6006dc3`](https://github.com/kubb-labs/kubb/commit/6006dc335d62dd9c1254bd31ecc90a5ccb70a116)]:
  - @kubb/core@4.20.2
  - @kubb/oas@4.20.2
  - @kubb/plugin-oas@4.20.2

## 4.20.1

### Patch Changes

- Updated dependencies [[`5c50613`](https://github.com/kubb-labs/kubb/commit/5c50613504f05d1f5484dea4969182ecc7961cfb)]:
  - @kubb/core@4.20.1
  - @kubb/plugin-oas@4.20.1
  - @kubb/oas@4.20.1

## 4.20.0

### Patch Changes

- [#2387](https://github.com/kubb-labs/kubb/pull/2387) [`d3acf9e`](https://github.com/kubb-labs/kubb/commit/d3acf9eb2b018595fadcc06380ef8419d8bbea8f) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update fabric

- Updated dependencies [[`d3acf9e`](https://github.com/kubb-labs/kubb/commit/d3acf9eb2b018595fadcc06380ef8419d8bbea8f)]:
  - @kubb/plugin-oas@4.20.0
  - @kubb/core@4.20.0
  - @kubb/oas@4.20.0

## 4.19.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.19.2
  - @kubb/oas@4.19.2
  - @kubb/plugin-oas@4.19.2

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
  - @kubb/core@4.19.1
  - @kubb/oas@4.19.1

## 4.19.0

### Patch Changes

- Updated dependencies [[`f5f2dc1`](https://github.com/kubb-labs/kubb/commit/f5f2dc162556c9c1c05d97e29cb28cf79830885a)]:
  - @kubb/oas@4.19.0
  - @kubb/plugin-oas@4.19.0
  - @kubb/core@4.19.0

## 4.18.5

### Patch Changes

- Updated dependencies [[`ea23bb4`](https://github.com/kubb-labs/kubb/commit/ea23bb4a2f5a121dd1192b05f0f4cf4207093dc5)]:
  - @kubb/plugin-oas@4.18.5
  - @kubb/oas@4.18.5
  - @kubb/core@4.18.5

## 4.18.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.4
  - @kubb/oas@4.18.4
  - @kubb/plugin-oas@4.18.4

## 4.18.3

### Patch Changes

- [#2346](https://github.com/kubb-labs/kubb/pull/2346) [`5bff082`](https://github.com/kubb-labs/kubb/commit/5bff08211fb72476a6b8ffc703430ae4c6603ba5) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix export of type alias for `asPascalConst` enums

  When using `enumType: 'asPascalConst'`, the generated type alias is now properly exported. This allows consuming code to import and use the type.

- Updated dependencies []:
  - @kubb/core@4.18.3
  - @kubb/oas@4.18.3
  - @kubb/plugin-oas@4.18.3

## 4.18.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.2
  - @kubb/oas@4.18.2
  - @kubb/plugin-oas@4.18.2

## 4.18.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.18.1
  - @kubb/oas@4.18.1
  - @kubb/plugin-oas@4.18.1

## 4.18.0

### Minor Changes

- [#2333](https://github.com/kubb-labs/kubb/pull/2333) [`ec5893e`](https://github.com/kubb-labs/kubb/commit/ec5893e056c67df2035f72492f54d1affc8f67b6) Thanks [@sebastianvitterso](https://github.com/sebastianvitterso)! - Add support for `staticClient` clients, with static methods (removing the need to instantiate the client before use)

### Patch Changes

- [#2330](https://github.com/kubb-labs/kubb/pull/2330) [`25f657a`](https://github.com/kubb-labs/kubb/commit/25f657a0076277a24932c2b977db252bd9108d77) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Updated tsdown from 0.18.4 to 0.19.0 and added `keepNames: true` in `outputOptions` for all packages. This preserves function and class names in bundled output, fixing React DevTools component inspection and improving debugging experience.

- Updated dependencies [[`ec5893e`](https://github.com/kubb-labs/kubb/commit/ec5893e056c67df2035f72492f54d1affc8f67b6), [`25f657a`](https://github.com/kubb-labs/kubb/commit/25f657a0076277a24932c2b977db252bd9108d77)]:
  - @kubb/plugin-oas@4.18.0
  - @kubb/core@4.18.0
  - @kubb/oas@4.18.0

## 4.17.2

### Patch Changes

- Updated dependencies [[`6e15459`](https://github.com/kubb-labs/kubb/commit/6e154590905c6f626abbab35aa506054cccdf5b9)]:
  - @kubb/oas@4.17.2
  - @kubb/plugin-oas@4.17.2
  - @kubb/core@4.17.2

## 4.17.1

### Patch Changes

- Updated dependencies [[`6d7c8c0`](https://github.com/kubb-labs/kubb/commit/6d7c8c0a21bb88ca4df8637bec5bb017350a8b68)]:
  - @kubb/plugin-oas@4.17.1
  - @kubb/core@4.17.1
  - @kubb/oas@4.17.1

## 4.17.0

### Minor Changes

- [#2315](https://github.com/kubb-labs/kubb/pull/2315) [`e6da3a1`](https://github.com/kubb-labs/kubb/commit/e6da3a18b75a1391b28637e10893d575782b8edb) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `enumKeyCasing` option to control enum key name casing

  Generated enums now support configurable key casing through the new `enumKeyCasing` option in `@kubb/plugin-ts`. This allows transforming enum keys into conventional casing formats instead of using raw values.

  **New transformers in @kubb/core:**
  - `screamingSnakeCase`: Converts to SCREAMING_SNAKE_CASE
  - `snakeCase`: Converts to snake_case

  **New option in @kubb/plugin-ts:**
  - `enumKeyCasing`: Choose from `'screamingSnakeCase'` | `'snakeCase'` | `'pascalCase'` | `'camelCase'` | `'none'` (default: `'none'`)

  **Example:**

  ```typescript
  // kubb.config.ts
  export default {
    plugins: [
      pluginTs({
        enumKeyCasing: "screamingSnakeCase",
      }),
    ],
  };
  ```

  Before:

  ```typescript
  export const enumStringEnum = {
    "created at": "created at",
    "FILE.UPLOADED": "FILE.UPLOADED",
  } as const;
  ```

  After:

  ```typescript
  export const enumStringEnum = {
    CREATED_AT: "created at",
    FILE_UPLOADED: "FILE.UPLOADED",
  } as const;
  ```

  **Additional improvements:**
  - Enum member keys now use identifiers without quotes when the key is a valid JavaScript identifier, making the output cleaner and more idiomatic
  - Default value is `'none'` to preserve backward compatibility

### Patch Changes

- Updated dependencies [[`18d1a2b`](https://github.com/kubb-labs/kubb/commit/18d1a2b46eb519cdfe9eaa8ef9f4507688975f78), [`e6da3a1`](https://github.com/kubb-labs/kubb/commit/e6da3a18b75a1391b28637e10893d575782b8edb)]:
  - @kubb/core@4.17.0
  - @kubb/oas@4.17.0
  - @kubb/plugin-oas@4.17.0

## 4.16.0

### Patch Changes

- Updated dependencies [[`f263a20`](https://github.com/kubb-labs/kubb/commit/f263a20f1f31707092e2aca8058875e979b8517e)]:
  - @kubb/core@4.16.0
  - @kubb/oas@4.16.0
  - @kubb/plugin-oas@4.16.0

## 4.15.2

### Patch Changes

- Updated dependencies [[`dfcc4fc`](https://github.com/kubb-labs/kubb/commit/dfcc4fcaf80e31fad6e10d886fdf87b79fc2817d)]:
  - @kubb/oas@4.15.2
  - @kubb/plugin-oas@4.15.2
  - @kubb/core@4.15.2

## 4.15.1

### Patch Changes

- [#2294](https://github.com/kubb-labs/kubb/pull/2294) [`349a274`](https://github.com/kubb-labs/kubb/commit/349a274390adef38404be4fea5b54376f8d1dc40) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix TS2411 error in generated QueryParams types by using `unknown` type for index signatures when typed properties coexist with `additionalProperties`. This resolves TypeScript compilation errors that occur when query parameters combine typed params (enums, objects) with dynamic params from `explode: true` and `style: form`.

  **Before:**

  ```typescript
  export type QueryParams = {
    include?: "author" | "tags"; // TS2411: not assignable to string
    page?: { number?: number }; // TS2411: not assignable to string
    [key: string]: string;
  };
  ```

  **After:**

  ```typescript
  export type QueryParams = {
    include?: "author" | "tags";
    page?: { number?: number };
    [key: string]: unknown; // All properties compatible
  };
  ```

- Updated dependencies []:
  - @kubb/core@4.15.1
  - @kubb/oas@4.15.1
  - @kubb/plugin-oas@4.15.1

## 4.15.0

### Patch Changes

- Updated dependencies [[`4990f00`](https://github.com/kubb-labs/kubb/commit/4990f00c90367a5f1550ad4d54e76343a9c4d625)]:
  - @kubb/core@4.15.0
  - @kubb/plugin-oas@4.15.0
  - @kubb/oas@4.15.0

## 4.14.1

### Patch Changes

- [#2288](https://github.com/kubb-labs/kubb/pull/2288) [`f66a49e`](https://github.com/kubb-labs/kubb/commit/f66a49e1a44726a1e8887df59ce531474deec7db) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `arrayType` option to switch between `Array<Type>` and `Type[]` syntax for array types. Defaults to `'array'` (Type[] syntax).

- Updated dependencies []:
  - @kubb/core@4.14.1
  - @kubb/oas@4.14.1
  - @kubb/plugin-oas@4.14.1

## 4.14.0

### Minor Changes

- [#2284](https://github.com/kubb-labs/kubb/pull/2284) [`092f78c`](https://github.com/kubb-labs/kubb/commit/092f78c7a8432468c57599b156e9b23337a38120) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `inlineLiteral` enum type to inline enum values directly into types

  You can now use `enumType: 'inlineLiteral'` to inline enum values as literal union types instead of creating separate enum declarations:

  ```typescript
  pluginTs({
    enumType: "inlineLiteral",
  });
  ```

  **Before (enumType: 'asConst' - default):**

  ```typescript
  export const petStatusEnum = {
    available: "available",
    pending: "pending",
    sold: "sold",
  } as const;

  export type PetStatusEnumKey =
    (typeof petStatusEnum)[keyof typeof petStatusEnum];

  export interface Pet {
    status?: PetStatusEnumKey;
  }
  ```

  **After (enumType: 'inlineLiteral'):**

  ```typescript
  export interface Pet {
    status?: "available" | "pending" | "sold";
  }
  ```

  > **Note**: In Kubb v5, `inlineLiteral` will become the default `enumType`.

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.14.0
  - @kubb/oas@4.14.0
  - @kubb/plugin-oas@4.14.0

## 4.13.1

### Patch Changes

- [#2270](https://github.com/kubb-labs/kubb/pull/2270) [`77f931f`](https://github.com/kubb-labs/kubb/commit/77f931ff4cfa03fec479e8337b5913acf3c58384) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix TypeScript printer crash caused by prototype chain bug in mapper lookup

  Properties named after JavaScript built-in methods (e.g., "toString", "valueOf", "hasOwnProperty") were incorrectly matched against Object.prototype methods, causing the TypeScript printer to crash with "Debug Failure. Unhandled SyntaxKind: Unknown".

  Changed mapper check from `options.mapper?.[mappedName]` to `Object.prototype.hasOwnProperty.call(options.mapper, mappedName)` to only match user-defined mapper properties, not inherited ones.

- Updated dependencies []:
  - @kubb/core@4.13.1
  - @kubb/oas@4.13.1
  - @kubb/plugin-oas@4.13.1

## 4.13.0

### Patch Changes

- Updated dependencies [[`f5a38da`](https://github.com/kubb-labs/kubb/commit/f5a38da05b1bf0553ee523628f7bedcccda51d94)]:
  - @kubb/core@4.13.0
  - @kubb/oas@4.13.0
  - @kubb/plugin-oas@4.13.0

## 4.12.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.15
  - @kubb/oas@4.12.15
  - @kubb/plugin-oas@4.12.15

## 4.12.14

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.14
  - @kubb/oas@4.12.14
  - @kubb/plugin-oas@4.12.14

## 4.12.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.13
  - @kubb/oas@4.12.13
  - @kubb/plugin-oas@4.12.13

## 4.12.12

### Patch Changes

- Updated dependencies [[`6e15732`](https://github.com/kubb-labs/kubb/commit/6e15732cc3fe4a5ae386d3dcff41527930755cb6)]:
  - @kubb/oas@4.12.12
  - @kubb/plugin-oas@4.12.12
  - @kubb/core@4.12.12

## 4.12.11

### Patch Changes

- Updated dependencies [[`5334e6e`](https://github.com/kubb-labs/kubb/commit/5334e6eca99856560c46a774e30f4ddc085edbb0)]:
  - @kubb/oas@4.12.11
  - @kubb/plugin-oas@4.12.11
  - @kubb/core@4.12.11

## 4.12.10

### Patch Changes

- [#2235](https://github.com/kubb-labs/kubb/pull/2235) [`028f5e8`](https://github.com/kubb-labs/kubb/commit/028f5e85109853b1d9a10a17ff0d2d269975b61f) Thanks [@Ericlm](https://github.com/Ericlm)! - Better patternProperties handling for type generation.

- Updated dependencies []:
  - @kubb/core@4.12.10
  - @kubb/oas@4.12.10
  - @kubb/plugin-oas@4.12.10

## 4.12.9

### Patch Changes

- [#2232](https://github.com/kubb-labs/kubb/pull/2232) [`600053d`](https://github.com/kubb-labs/kubb/commit/600053db677dc6ba1b60c822d6dad23d6da60507) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - flatten allof to support better Zod schemas

- Updated dependencies [[`600053d`](https://github.com/kubb-labs/kubb/commit/600053db677dc6ba1b60c822d6dad23d6da60507)]:
  - @kubb/plugin-oas@4.12.9
  - @kubb/oas@4.12.9
  - @kubb/core@4.12.9

## 4.12.8

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.8
  - @kubb/oas@4.12.8
  - @kubb/plugin-oas@4.12.8

## 4.12.7

### Patch Changes

- Updated dependencies [[`03babc8`](https://github.com/kubb-labs/kubb/commit/03babc84964e3d5e8a294f8be55cdee55f106ecc), [`93b39af`](https://github.com/kubb-labs/kubb/commit/93b39aff5874c959ce1d3ee1203ea378a0cbe663)]:
  - @kubb/plugin-oas@4.12.7
  - @kubb/core@4.12.7
  - @kubb/oas@4.12.7

## 4.12.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.6
  - @kubb/oas@4.12.6
  - @kubb/plugin-oas@4.12.6

## 4.12.5

### Patch Changes

- Updated dependencies [[`f6e6ee4`](https://github.com/kubb-labs/kubb/commit/f6e6ee4402c4a0e5b130414ea45210432e20afcc)]:
  - @kubb/oas@4.12.5
  - @kubb/core@4.12.5
  - @kubb/plugin-oas@4.12.5

## 4.12.4

### Patch Changes

- Updated dependencies [[`329cf02`](https://github.com/kubb-labs/kubb/commit/329cf021783d3e0f00d2597eefbc20487bfb5e23)]:
  - @kubb/plugin-oas@4.12.4
  - @kubb/core@4.12.4
  - @kubb/oas@4.12.4

## 4.12.3

### Patch Changes

- [#2195](https://github.com/kubb-labs/kubb/pull/2195) [`a7608e0`](https://github.com/kubb-labs/kubb/commit/a7608e00af70dcc22e61eec80d931a94010cde5e) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix handling of query parameters with explode=true and style=form for objects with additionalProperties. When a query parameter has style: "form", explode: true, and a schema with type: "object" and additionalProperties but no defined properties, the parameter is now correctly flattened to have additionalProperties at the root level instead of being nested as a property. This matches the OpenAPI specification where explode: true causes object properties to be expanded as separate query parameters.

- Updated dependencies [[`a7608e0`](https://github.com/kubb-labs/kubb/commit/a7608e00af70dcc22e61eec80d931a94010cde5e)]:
  - @kubb/oas@4.12.3
  - @kubb/plugin-oas@4.12.3
  - @kubb/core@4.12.3

## 4.12.2

### Patch Changes

- [#2194](https://github.com/kubb-labs/kubb/pull/2194) [`ca14aff`](https://github.com/kubb-labs/kubb/commit/ca14affdd51c47eba4012c64ae0528e284012536) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add TypeScript as a peerDependency to fix mapper feature compatibility. The `mapper` option uses TypeScript's factory API (ts.PropertySignature), so TypeScript must be installed by consumers using this feature.

- Updated dependencies []:
  - @kubb/core@4.12.2
  - @kubb/oas@4.12.2
  - @kubb/plugin-oas@4.12.2

## 4.12.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.12.1
  - @kubb/oas@4.12.1
  - @kubb/plugin-oas@4.12.1

## 4.12.0

### Patch Changes

- Updated dependencies [[`d16354c`](https://github.com/kubb-labs/kubb/commit/d16354c4afc013e47b0ee935efdc526d908de617)]:
  - @kubb/core@4.12.0
  - @kubb/plugin-oas@4.12.0
  - @kubb/oas@4.12.0

## 4.11.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.11.3
  - @kubb/oas@4.11.3
  - @kubb/plugin-oas@4.11.3

## 4.11.2

### Patch Changes

- Updated dependencies [[`c71df32`](https://github.com/kubb-labs/kubb/commit/c71df32646b1f4dbfa0d94f2f411ae114e0afac4)]:
  - @kubb/oas@4.11.2
  - @kubb/plugin-oas@4.11.2
  - @kubb/core@4.11.2

## 4.11.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.11.1
  - @kubb/oas@4.11.1
  - @kubb/plugin-oas@4.11.1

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

- [#2151](https://github.com/kubb-labs/kubb/pull/2151) [`51dd885`](https://github.com/kubb-labs/kubb/commit/51dd88584f6f4f5c572808a62aaf4c197701dbf5) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Improve JSDoc documentation for `asPascalConst` enumType option

  Enhanced the JSDoc comments for the `enumType` option to clearly document all available enum type options, including `asPascalConst`. This makes it clear that `asPascalConst` is a fully supported option that generates enum-like constants with PascalCase names (e.g., `const PetType`) as an alternative to `asConst` which uses camelCase names (e.g., `const petType`).

- Updated dependencies [[`c3c210f`](https://github.com/kubb-labs/kubb/commit/c3c210f48c061a0612aec0a8f3f12cd9e50f4483)]:
  - @kubb/plugin-oas@4.11.0
  - @kubb/core@4.11.0
  - @kubb/oas@4.11.0

## 4.10.1

### Patch Changes

- Updated dependencies [[`6b6c13d`](https://github.com/kubb-labs/kubb/commit/6b6c13d2cf23ad056879cb66cd81995fd43def11)]:
  - @kubb/core@4.10.1
  - @kubb/plugin-oas@4.10.1
  - @kubb/oas@4.10.1

## 4.10.0

### Minor Changes

- [#2142](https://github.com/kubb-labs/kubb/pull/2142) [`b240890`](https://github.com/kubb-labs/kubb/commit/b240890fde6369293a076f031a826ed7455c73e8) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Restore `asPascalConst` enumType option - no longer deprecated. The `asPascalConst` option generates enum-like constants with PascalCase names (e.g., `const PetType = {...} as const`) while `asConst` generates camelCase names (e.g., `const petType = {...} as const`).

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.10.0
  - @kubb/oas@4.10.0
  - @kubb/plugin-oas@4.10.0

## 4.9.4

### Patch Changes

- Updated dependencies [[`e71c931`](https://github.com/kubb-labs/kubb/commit/e71c93110ec19e830a068e8343aaf7cfcce5ef0c)]:
  - @kubb/plugin-oas@4.9.4
  - @kubb/core@4.9.4
  - @kubb/oas@4.9.4

## 4.9.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.3
  - @kubb/oas@4.9.3
  - @kubb/plugin-oas@4.9.3

## 4.9.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.2
  - @kubb/oas@4.9.2
  - @kubb/plugin-oas@4.9.2

## 4.9.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.1
  - @kubb/oas@4.9.1
  - @kubb/plugin-oas@4.9.1

## 4.9.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.9.0
  - @kubb/oas@4.9.0
  - @kubb/plugin-oas@4.9.0

## 4.8.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.8.1
  - @kubb/oas@4.8.1
  - @kubb/plugin-oas@4.8.1

## 4.8.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.8.0
  - @kubb/oas@4.8.0
  - @kubb/plugin-oas@4.8.0

## 4.7.4

### Patch Changes

- Updated dependencies [[`93e6d79`](https://github.com/kubb-labs/kubb/commit/93e6d797f96562c0eda33f2dd99183e861b40934)]:
  - @kubb/plugin-oas@4.7.4
  - @kubb/core@4.7.4
  - @kubb/oas@4.7.4

## 4.7.3

### Patch Changes

- Updated dependencies [[`187ae52`](https://github.com/kubb-labs/kubb/commit/187ae520791b14962712a23671952c3ca9c92f3f)]:
  - @kubb/plugin-oas@4.7.3
  - @kubb/core@4.7.3
  - @kubb/oas@4.7.3

## 4.7.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.2
  - @kubb/oas@4.7.2
  - @kubb/plugin-oas@4.7.2

## 4.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.1
  - @kubb/oas@4.7.1
  - @kubb/plugin-oas@4.7.1

## 4.7.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.7.0
  - @kubb/oas@4.7.0
  - @kubb/plugin-oas@4.7.0

## 4.6.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.4
  - @kubb/oas@4.6.4
  - @kubb/plugin-oas@4.6.4

## 4.6.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.3
  - @kubb/oas@4.6.3
  - @kubb/plugin-oas@4.6.3

## 4.6.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.2
  - @kubb/oas@4.6.2
  - @kubb/plugin-oas@4.6.2

## 4.6.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.1
  - @kubb/oas@4.6.1
  - @kubb/plugin-oas@4.6.1

## 4.6.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.6.0
  - @kubb/oas@4.6.0
  - @kubb/plugin-oas@4.6.0

## 4.5.15

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.15
  - @kubb/oas@4.5.15
  - @kubb/plugin-oas@4.5.15

## 4.5.14

### Patch Changes

- Updated dependencies [[`c09550b`](https://github.com/kubb-labs/kubb/commit/c09550bc68baf001a82df1b130f6144c665f238c)]:
  - @kubb/core@4.5.14
  - @kubb/plugin-oas@4.5.14
  - @kubb/oas@4.5.14

## 4.5.13

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.13
  - @kubb/oas@4.5.13
  - @kubb/plugin-oas@4.5.13

## 4.5.12

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.12
  - @kubb/oas@4.5.12
  - @kubb/plugin-oas@4.5.12

## 4.5.11

### Patch Changes

- [#2021](https://github.com/kubb-labs/kubb/pull/2021) [`8dd9b83`](https://github.com/kubb-labs/kubb/commit/8dd9b833a84c6984a8056f0f4170fe60360b9ca7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - upgrade to have latest react-fabric version

- Updated dependencies [[`8dd9b83`](https://github.com/kubb-labs/kubb/commit/8dd9b833a84c6984a8056f0f4170fe60360b9ca7)]:
  - @kubb/plugin-oas@4.5.11
  - @kubb/core@4.5.11
  - @kubb/oas@4.5.11

## 4.5.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.10
  - @kubb/oas@4.5.10
  - @kubb/plugin-oas@4.5.10

## 4.5.9

### Patch Changes

- [#2010](https://github.com/kubb-labs/kubb/pull/2010) [`b334be1`](https://github.com/kubb-labs/kubb/commit/b334be118a3e54f3e76713edc6bfe6a562b10084) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - discriminator `inherit` issue, resolved by applying inherit on setOptions

- Updated dependencies [[`b334be1`](https://github.com/kubb-labs/kubb/commit/b334be118a3e54f3e76713edc6bfe6a562b10084)]:
  - @kubb/plugin-oas@4.5.9
  - @kubb/oas@4.5.9
  - @kubb/core@4.5.9

## 4.5.8

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.8
  - @kubb/oas@4.5.8
  - @kubb/plugin-oas@4.5.8

## 4.5.7

### Patch Changes

- [`40e29ca`](https://github.com/kubb-labs/kubb/commit/40e29ca67ab79e15523cfda8ae648cb0aa2712f9) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of fixed fabric version

- Updated dependencies [[`40e29ca`](https://github.com/kubb-labs/kubb/commit/40e29ca67ab79e15523cfda8ae648cb0aa2712f9)]:
  - @kubb/plugin-oas@4.5.7
  - @kubb/core@4.5.7
  - @kubb/oas@4.5.7

## 4.5.6

### Patch Changes

- Updated dependencies [[`613ad38`](https://github.com/kubb-labs/kubb/commit/613ad381a8d73dd3815eb72d7cd32da2290d3203)]:
  - @kubb/core@4.5.6
  - @kubb/plugin-oas@4.5.6
  - @kubb/oas@4.5.6

## 4.5.5

### Patch Changes

- Updated dependencies [[`ec21400`](https://github.com/kubb-labs/kubb/commit/ec21400d90c7e6cdf93485db30ca23624d652ec8)]:
  - @kubb/core@4.5.5
  - @kubb/plugin-oas@4.5.5
  - @kubb/oas@4.5.5

## 4.5.4

### Patch Changes

- Updated dependencies [[`f81d4f1`](https://github.com/kubb-labs/kubb/commit/f81d4f133b302e6fbc03787fa4be40806066acc7)]:
  - @kubb/core@4.5.4
  - @kubb/plugin-oas@4.5.4
  - @kubb/oas@4.5.4

## 4.5.3

### Patch Changes

- Updated dependencies [[`7c6235d`](https://github.com/kubb-labs/kubb/commit/7c6235da0bdd6a61091ef296f80f9bc136fcf7d2)]:
  - @kubb/plugin-oas@4.5.3
  - @kubb/core@4.5.3
  - @kubb/oas@4.5.3

## 4.5.2

### Patch Changes

- Updated dependencies [[`56207b9`](https://github.com/kubb-labs/kubb/commit/56207b9b36cad9ccef190fe68716c3d78bb257c8)]:
  - @kubb/core@4.5.2
  - @kubb/plugin-oas@4.5.2
  - @kubb/oas@4.5.2

## 4.5.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.5.1
  - @kubb/oas@4.5.1
  - @kubb/plugin-oas@4.5.1

## 4.5.0

### Minor Changes

- [#1970](https://github.com/kubb-labs/kubb/pull/1970) [`7152039`](https://github.com/kubb-labs/kubb/commit/71520392cde27ff58bcbead3930e8f3e38b3be86) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove @kubb dependencies

### Patch Changes

- Updated dependencies [[`2512b5f`](https://github.com/kubb-labs/kubb/commit/2512b5f8a8216e35886cf4aede9311150f6ba0e8), [`4c964fa`](https://github.com/kubb-labs/kubb/commit/4c964fa89bf0b9dceae615895a6153d4fe777974), [`2fc52bb`](https://github.com/kubb-labs/kubb/commit/2fc52bba8d537d8a50de1fd57656cdcf4aadbda1), [`7152039`](https://github.com/kubb-labs/kubb/commit/71520392cde27ff58bcbead3930e8f3e38b3be86)]:
  - @kubb/plugin-oas@4.5.0
  - @kubb/core@4.5.0
  - @kubb/oas@4.5.0

## 4.4.1

### Patch Changes

- [#1963](https://github.com/kubb-labs/kubb/pull/1963) [`75d0730`](https://github.com/kubb-labs/kubb/commit/75d0730ac261332442a70ee056a0b91acc56db6d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Update Fabric to get latest changes

- Updated dependencies [[`75d0730`](https://github.com/kubb-labs/kubb/commit/75d0730ac261332442a70ee056a0b91acc56db6d)]:
  - @kubb/plugin-oas@4.4.1
  - @kubb/core@4.4.1
  - @kubb/oas@4.4.1

## 4.4.0

### Minor Changes

- [#1961](https://github.com/kubb-labs/kubb/pull/1961) [`bed6f9c`](https://github.com/kubb-labs/kubb/commit/bed6f9cf482ad4bbd2119c9de38f1184227b82cc) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - removal of Kubb react in favor of using `@kubb/react-fabric`

### Patch Changes

- Updated dependencies [[`25bf2e7`](https://github.com/kubb-labs/kubb/commit/25bf2e7f54feeaf2341701fee2a2a819ae8d143d), [`bed6f9c`](https://github.com/kubb-labs/kubb/commit/bed6f9cf482ad4bbd2119c9de38f1184227b82cc)]:
  - @kubb/core@4.4.0
  - @kubb/plugin-oas@4.4.0
  - @kubb/oas@4.4.0

## 4.3.1

### Patch Changes

- [#1953](https://github.com/kubb-labs/kubb/pull/1953) [`6b6f5b0`](https://github.com/kubb-labs/kubb/commit/6b6f5b0d20ddc7b42b2fd9daf8cb1483d2c3af92) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - update PeerDependencies @kubb/react

- Updated dependencies [[`6b6f5b0`](https://github.com/kubb-labs/kubb/commit/6b6f5b0d20ddc7b42b2fd9daf8cb1483d2c3af92)]:
  - @kubb/plugin-oas@4.3.1
  - @kubb/core@4.3.1
  - @kubb/oas@4.3.1
  - @kubb/react@4.3.1

## 4.3.0

### Patch Changes

- [#1946](https://github.com/kubb-labs/kubb/pull/1946) [`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c) Thanks [@blackravenx](https://github.com/blackravenx)! - add exclusiveMaximum and exclusiveMinimum to keyword mappers in parser

- Updated dependencies [[`1a3e1d9`](https://github.com/kubb-labs/kubb/commit/1a3e1d98015ec768c0d5e563888003047fda351c)]:
  - @kubb/plugin-oas@4.3.0
  - @kubb/core@4.3.0
  - @kubb/oas@4.3.0
  - @kubb/react@4.3.0

## 4.2.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.2.2
  - @kubb/oas@4.2.2
  - @kubb/plugin-oas@4.2.2
  - @kubb/react@4.2.2

## 4.2.1

### Patch Changes

- Updated dependencies [[`945f689`](https://github.com/kubb-labs/kubb/commit/945f689c64371fa06aaa5772974420d712f17619)]:
  - @kubb/core@4.2.1
  - @kubb/plugin-oas@4.2.1
  - @kubb/oas@4.2.1
  - @kubb/react@4.2.1

## 4.2.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.2.0
  - @kubb/oas@4.2.0
  - @kubb/plugin-oas@4.2.0
  - @kubb/react@4.2.0

## 4.1.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.4
  - @kubb/oas@4.1.4
  - @kubb/parser-ts@4.1.4
  - @kubb/plugin-oas@4.1.4
  - @kubb/react@4.1.4

## 4.1.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.3
  - @kubb/oas@4.1.3
  - @kubb/parser-ts@4.1.3
  - @kubb/plugin-oas@4.1.3
  - @kubb/react@4.1.3

## 4.1.2

### Patch Changes

- Updated dependencies [[`acf033c`](https://github.com/kubb-labs/kubb/commit/acf033c7a2540741e57ab130c6ad94bcdbcf354c)]:
  - @kubb/core@4.1.2
  - @kubb/plugin-oas@4.1.2
  - @kubb/react@4.1.2
  - @kubb/oas@4.1.2
  - @kubb/parser-ts@4.1.2

## 4.1.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.1
  - @kubb/oas@4.1.1
  - @kubb/parser-ts@4.1.1
  - @kubb/plugin-oas@4.1.1
  - @kubb/react@4.1.1

## 4.1.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.1.0
  - @kubb/oas@4.1.0
  - @kubb/parser-ts@4.1.0
  - @kubb/plugin-oas@4.1.0
  - @kubb/react@4.1.0

## 4.0.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@4.0.2
  - @kubb/oas@4.0.2
  - @kubb/parser-ts@4.0.2
  - @kubb/plugin-oas@4.0.2
  - @kubb/react@4.0.2

## 4.0.1

### Patch Changes

- [#1875](https://github.com/kubb-labs/kubb/pull/1875) [`c531bb9`](https://github.com/kubb-labs/kubb/commit/c531bb9c898c8974c74a80e3c65ac3ea7229538b) Thanks [@Ericlm](https://github.com/Ericlm)! - fix: enums generated with "asConst" have a "Key" suffix

- Updated dependencies []:
  - @kubb/core@4.0.1
  - @kubb/oas@4.0.1
  - @kubb/parser-ts@4.0.1
  - @kubb/plugin-oas@4.0.1
  - @kubb/react@4.0.1

## 4.0.0

### Patch Changes

- [#1887](https://github.com/kubb-labs/kubb/pull/1887) [`1468999`](https://github.com/kubb-labs/kubb/commit/1468999cbf23df2d4e7ab6debcaa9a7421b88bbb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Keep `usedEnumNames` in cache but not between builds

- Updated dependencies [[`1468999`](https://github.com/kubb-labs/kubb/commit/1468999cbf23df2d4e7ab6debcaa9a7421b88bbb)]:
  - @kubb/core@4.0.0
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
  - @kubb/react@3.18.3

## 3.18.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.18.2
  - @kubb/oas@3.18.2
  - @kubb/parser-ts@3.18.2
  - @kubb/plugin-oas@3.18.2
  - @kubb/react@3.18.2

## 3.18.1

### Patch Changes

- Updated dependencies [[`7990392`](https://github.com/kubb-labs/kubb/commit/7990392d5174e3d1886ba77c7f7bf6c926943e1b)]:
  - @kubb/parser-ts@3.18.1
  - @kubb/core@3.18.1
  - @kubb/react@3.18.1
  - @kubb/plugin-oas@3.18.1
  - @kubb/oas@3.18.1

## 3.17.1

### Patch Changes

- Updated dependencies [[`5362b0f`](https://github.com/kubb-labs/kubb/commit/5362b0f93ee9fa2ca68d58de57c03d3573d2cdfb)]:
  - @kubb/core@3.17.1
  - @kubb/plugin-oas@3.17.1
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
  - @kubb/react@3.17.0

## 3.16.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.16.4
  - @kubb/oas@3.16.4
  - @kubb/parser-ts@3.16.4
  - @kubb/plugin-oas@3.16.4
  - @kubb/react@3.16.4

## 3.16.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.16.3
  - @kubb/oas@3.16.3
  - @kubb/parser-ts@3.16.3
  - @kubb/plugin-oas@3.16.3
  - @kubb/react@3.16.3

## 3.16.2

### Patch Changes

- [#1835](https://github.com/kubb-labs/kubb/pull/1835) [`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - ERROR Warning: Encountered two children with the same key

- [#1835](https://github.com/kubb-labs/kubb/pull/1835) [`9f386f7`](https://github.com/kubb-labs/kubb/commit/9f386f763728119c1baef4ee50733e6dc2079ac7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - does not consider pattern property for js doc

- Updated dependencies []:
  - @kubb/core@3.16.2
  - @kubb/oas@3.16.2
  - @kubb/parser-ts@3.16.2
  - @kubb/plugin-oas@3.16.2
  - @kubb/react@3.16.2

## 3.16.1

### Patch Changes

- [#1817](https://github.com/kubb-labs/kubb/pull/1817) [`e51db4c`](https://github.com/kubb-labs/kubb/commit/e51db4c77b3bb7e044382d2b19400262e927cd3a) Thanks [@grreeenn](https://github.com/grreeenn)! - bugfix - boolean consts are no longer breaking TS plugin output, and will result in the correct zod output. Number 0 const will also stop breaking TS plugin output

- Updated dependencies [[`e51db4c`](https://github.com/kubb-labs/kubb/commit/e51db4c77b3bb7e044382d2b19400262e927cd3a)]:
  - @kubb/plugin-oas@3.16.1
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
  - @kubb/react@3.16.0
  - @kubb/parser-ts@3.16.0

## 3.15.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.15.1
  - @kubb/oas@3.15.1
  - @kubb/parser-ts@3.15.1
  - @kubb/plugin-oas@3.15.1
  - @kubb/react@3.15.1

## 3.15.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.15.0
  - @kubb/oas@3.15.0
  - @kubb/parser-ts@3.15.0
  - @kubb/plugin-oas@3.15.0
  - @kubb/react@3.15.0

## 3.14.4

### Patch Changes

- Updated dependencies [[`18572ff`](https://github.com/kubb-labs/kubb/commit/18572ff28378e8ac9bee5157a71ab2cc7d89d612)]:
  - @kubb/plugin-oas@3.14.4
  - @kubb/core@3.14.4
  - @kubb/oas@3.14.4
  - @kubb/parser-ts@3.14.4
  - @kubb/react@3.14.4

## 3.14.3

### Patch Changes

- Updated dependencies [[`2376899`](https://github.com/kubb-labs/kubb/commit/2376899898e92483945e48c7bbca2398d3b8ac9c), [`2376899`](https://github.com/kubb-labs/kubb/commit/2376899898e92483945e48c7bbca2398d3b8ac9c), [`991249c`](https://github.com/kubb-labs/kubb/commit/991249c18e86c6ebdfef3912de44cbfaa81b6891)]:
  - @kubb/plugin-oas@3.14.3
  - @kubb/core@3.14.3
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
  - @kubb/react@3.14.2

## 3.14.1

### Patch Changes

- Updated dependencies [[`b48928e`](https://github.com/kubb-labs/kubb/commit/b48928e0256f6a5870e7f01e2b9a4419f37cf9bd)]:
  - @kubb/parser-ts@3.14.1
  - @kubb/core@3.14.1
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
  - @kubb/react@3.14.0

## 3.13.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.13.2
  - @kubb/plugin-oas@3.13.2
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
  - @kubb/react@3.13.1

## 3.13.0

### Minor Changes

- [`d875cd8`](https://github.com/kubb-labs/kubb/commit/d875cd81d443cb6258011b7f5fd918e220deaf53) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Adds `emptySchemaType`. It is used whenever schema is "empty" and defaults to the value of unknownType when not specified which maintains backwards compatibility.

### Patch Changes

- Updated dependencies []:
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
  - @kubb/react@3.12.2
  - @kubb/oas@3.12.2
  - @kubb/parser-ts@3.12.2

## 3.12.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.12.1
  - @kubb/oas@3.12.1
  - @kubb/parser-ts@3.12.1
  - @kubb/plugin-oas@3.12.1
  - @kubb/react@3.12.1

## 3.12.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.12.0
  - @kubb/oas@3.12.0
  - @kubb/parser-ts@3.12.0
  - @kubb/plugin-oas@3.12.0
  - @kubb/react@3.12.0

## 3.11.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.11.1
  - @kubb/oas@3.11.1
  - @kubb/parser-ts@3.11.1
  - @kubb/plugin-oas@3.11.1
  - @kubb/react@3.11.1

## 3.11.0

### Patch Changes

- Updated dependencies [[`55de3d2`](https://github.com/kubb-labs/kubb/commit/55de3d2758ce4957882243ad70d3168d3c41ff40)]:
  - @kubb/plugin-oas@3.11.0
  - @kubb/core@3.11.0
  - @kubb/oas@3.11.0
  - @kubb/parser-ts@3.11.0
  - @kubb/react@3.11.0

## 3.10.15

### Patch Changes

- [`db73926`](https://github.com/kubb-labs/kubb/commit/db73926f46739e598244bedc52f466591b2d7320) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - constEnum should be treated as export _ instead of export type _

- Updated dependencies []:
  - @kubb/core@3.10.15
  - @kubb/oas@3.10.15
  - @kubb/parser-ts@3.10.15
  - @kubb/plugin-oas@3.10.15
  - @kubb/react@3.10.15

## 3.10.14

### Patch Changes

- [`17ebfce`](https://github.com/kubb-labs/kubb/commit/17ebfce849874784aa0625310eae17c8574528b3) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Nullable response for @kubb/plugin-ts and @kubb/plugin-zod plugins inconsistency

- Updated dependencies []:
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
  - @kubb/react@3.10.13

## 3.10.12

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.12
  - @kubb/oas@3.10.12
  - @kubb/parser-ts@3.10.12
  - @kubb/plugin-oas@3.10.12
  - @kubb/react@3.10.12

## 3.10.11

### Patch Changes

- Updated dependencies [[`e666e9a`](https://github.com/kubb-labs/kubb/commit/e666e9a4a038864f1d9e87a916108b291028b42b)]:
  - @kubb/plugin-oas@3.10.11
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
  - @kubb/react@3.10.10

## 3.10.9

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.9
  - @kubb/oas@3.10.9
  - @kubb/parser-ts@3.10.9
  - @kubb/plugin-oas@3.10.9
  - @kubb/react@3.10.9

## 3.10.8

### Patch Changes

- Updated dependencies [[`23a6e72`](https://github.com/kubb-labs/kubb/commit/23a6e72c7288bb8385707f98ef5da6d4b0339016)]:
  - @kubb/plugin-oas@3.10.8
  - @kubb/core@3.10.8
  - @kubb/oas@3.10.8
  - @kubb/parser-ts@3.10.8
  - @kubb/react@3.10.8

## 3.10.7

### Patch Changes

- Updated dependencies [[`f7d5447`](https://github.com/kubb-labs/kubb/commit/f7d54477b8d504a8f5237b70ff7978699556500f)]:
  - @kubb/core@3.10.7
  - @kubb/plugin-oas@3.10.7
  - @kubb/react@3.10.7
  - @kubb/oas@3.10.7
  - @kubb/parser-ts@3.10.7

## 3.10.6

### Patch Changes

- [#1701](https://github.com/kubb-labs/kubb/pull/1701) [`7be571a`](https://github.com/kubb-labs/kubb/commit/7be571aa4ceffb2e18dff1e81b81efa37fef0cc3) Thanks [@maartenvansambeek](https://github.com/maartenvansambeek)! - Tuple types now support optional members.

- Updated dependencies [[`7be571a`](https://github.com/kubb-labs/kubb/commit/7be571aa4ceffb2e18dff1e81b81efa37fef0cc3)]:
  - @kubb/plugin-oas@3.10.6
  - @kubb/parser-ts@3.10.6
  - @kubb/core@3.10.6
  - @kubb/react@3.10.6
  - @kubb/fs@3.10.6
  - @kubb/oas@3.10.6

## 3.10.5

### Patch Changes

- Updated dependencies [[`4eba848`](https://github.com/kubb-labs/kubb/commit/4eba848da4ab06dbe6abd6f601a4963613db6339)]:
  - @kubb/plugin-oas@3.10.5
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
  - @kubb/react@3.10.4

## 3.10.3

### Patch Changes

- [#1682](https://github.com/kubb-labs/kubb/pull/1682) [`da564ab`](https://github.com/kubb-labs/kubb/commit/da564abbf8f8e830b42f3ea39f69bc3494e796c2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Discriminator parsing error: "Cannot read properties of undefined (reading 'enum')

- Updated dependencies [[`da564ab`](https://github.com/kubb-labs/kubb/commit/da564abbf8f8e830b42f3ea39f69bc3494e796c2)]:
  - @kubb/plugin-oas@3.10.3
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
  - @kubb/react@3.10.2

## 3.10.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.1
  - @kubb/fs@3.10.1
  - @kubb/oas@3.10.1
  - @kubb/parser-ts@3.10.1
  - @kubb/plugin-oas@3.10.1
  - @kubb/react@3.10.1

## 3.10.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.10.0
  - @kubb/fs@3.10.0
  - @kubb/oas@3.10.0
  - @kubb/parser-ts@3.10.0
  - @kubb/plugin-oas@3.10.0
  - @kubb/react@3.10.0

## 3.9.5

### Patch Changes

- [#1664](https://github.com/kubb-labs/kubb/pull/1664) [`cd36453`](https://github.com/kubb-labs/kubb/commit/cd364531aff4fa0956584234bf04ad105c27baa7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - openapi description tag is not put into the JSDoc

- Updated dependencies [[`cd36453`](https://github.com/kubb-labs/kubb/commit/cd364531aff4fa0956584234bf04ad105c27baa7)]:
  - @kubb/plugin-oas@3.9.5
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
  - @kubb/react@3.9.4

## 3.9.3

### Patch Changes

- [`208da32`](https://github.com/kubb-labs/kubb/commit/208da32045557dbb32a739ea0031d67848e59928) Thanks [@stijnvanhullem](https://github.com/stijnvanhullem)! - nullable: true now generates | null union

- Updated dependencies []:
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
  - @kubb/react@3.9.2

## 3.9.1

### Patch Changes

- [#1648](https://github.com/kubb-labs/kubb/pull/1648) [`ea3f531`](https://github.com/kubb-labs/kubb/commit/ea3f531f9abacbfb4f046c48f927fab67c882253) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - reduce any's being used

- Updated dependencies []:
  - @kubb/core@3.9.1
  - @kubb/fs@3.9.1
  - @kubb/oas@3.9.1
  - @kubb/parser-ts@3.9.1
  - @kubb/plugin-oas@3.9.1
  - @kubb/react@3.9.1

## 3.9.0

### Minor Changes

- [#1635](https://github.com/kubb-labs/kubb/pull/1635) [`f8cfede`](https://github.com/kubb-labs/kubb/commit/f8cfedee78bb3ff81ba0dcc8e68dc9172913dbe0) Thanks [@akinoccc](https://github.com/akinoccc)! - feat: add default banner feature to enhance generated file recognizability

### Patch Changes

- Updated dependencies [[`f8cfede`](https://github.com/kubb-labs/kubb/commit/f8cfedee78bb3ff81ba0dcc8e68dc9172913dbe0)]:
  - @kubb/plugin-oas@3.9.0
  - @kubb/core@3.9.0
  - @kubb/react@3.9.0
  - @kubb/fs@3.9.0
  - @kubb/oas@3.9.0
  - @kubb/parser-ts@3.9.0

## 3.8.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.8.1
  - @kubb/fs@3.8.1
  - @kubb/oas@3.8.1
  - @kubb/parser-ts@3.8.1
  - @kubb/plugin-oas@3.8.1
  - @kubb/react@3.8.1

## 3.8.0

### Patch Changes

- Updated dependencies [[`f7c5bb8`](https://github.com/kubb-labs/kubb/commit/f7c5bb8992c47333d8529e4494591c2029abd28a)]:
  - @kubb/react@3.8.0
  - @kubb/plugin-oas@3.8.0
  - @kubb/core@3.8.0
  - @kubb/fs@3.8.0
  - @kubb/oas@3.8.0
  - @kubb/parser-ts@3.8.0

## 3.7.7

### Patch Changes

- Updated dependencies [[`1d415d7`](https://github.com/kubb-labs/kubb/commit/1d415d77370125c9110ea478850c7e8f4e36c13f)]:
  - @kubb/plugin-oas@3.7.7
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
  - @kubb/react@3.7.6

## 3.7.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.5
  - @kubb/fs@3.7.5
  - @kubb/oas@3.7.5
  - @kubb/parser-ts@3.7.5
  - @kubb/plugin-oas@3.7.5
  - @kubb/react@3.7.5

## 3.7.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.4
  - @kubb/fs@3.7.4
  - @kubb/oas@3.7.4
  - @kubb/parser-ts@3.7.4
  - @kubb/plugin-oas@3.7.4
  - @kubb/react@3.7.4

## 3.7.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.3
  - @kubb/fs@3.7.3
  - @kubb/oas@3.7.3
  - @kubb/parser-ts@3.7.3
  - @kubb/plugin-oas@3.7.3
  - @kubb/react@3.7.3

## 3.7.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.2
  - @kubb/fs@3.7.2
  - @kubb/oas@3.7.2
  - @kubb/parser-ts@3.7.2
  - @kubb/plugin-oas@3.7.2
  - @kubb/react@3.7.2

## 3.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.1
  - @kubb/fs@3.7.1
  - @kubb/oas@3.7.1
  - @kubb/parser-ts@3.7.1
  - @kubb/plugin-oas@3.7.1
  - @kubb/react@3.7.1

## 3.7.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.7.0
  - @kubb/fs@3.7.0
  - @kubb/oas@3.7.0
  - @kubb/parser-ts@3.7.0
  - @kubb/plugin-oas@3.7.0
  - @kubb/react@3.7.0

## 3.6.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.6.5
  - @kubb/fs@3.6.5
  - @kubb/oas@3.6.5
  - @kubb/parser-ts@3.6.5
  - @kubb/plugin-oas@3.6.5
  - @kubb/react@3.6.5

## 3.6.4

### Patch Changes

- Updated dependencies [[`114716a`](https://github.com/kubb-labs/kubb/commit/114716ae2a4e93f8e41f8c7c03cd6b5d71620cec)]:
  - @kubb/oas@3.6.4
  - @kubb/plugin-oas@3.6.4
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
  - @kubb/react@3.6.3

## 3.6.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.6.2
  - @kubb/fs@3.6.2
  - @kubb/oas@3.6.2
  - @kubb/parser-ts@3.6.2
  - @kubb/plugin-oas@3.6.2
  - @kubb/react@3.6.2

## 3.6.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.6.1
  - @kubb/fs@3.6.1
  - @kubb/oas@3.6.1
  - @kubb/parser-ts@3.6.1
  - @kubb/plugin-oas@3.6.1
  - @kubb/react@3.6.1

## 3.6.0

### Patch Changes

- Updated dependencies [[`e48aa64`](https://github.com/kubb-labs/kubb/commit/e48aa6483c023ac988f71a6642a797b09f67d177)]:
  - @kubb/oas@3.6.0
  - @kubb/plugin-oas@3.6.0
  - @kubb/core@3.6.0
  - @kubb/fs@3.6.0
  - @kubb/parser-ts@3.6.0
  - @kubb/react@3.6.0

## 3.5.13

### Patch Changes

- [#1567](https://github.com/kubb-labs/kubb/pull/1567) [`09ed7ba`](https://github.com/kubb-labs/kubb/commit/09ed7ba9d585dabca249a0cddd18c8a0dce6f5e1) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - enum with whitespaces

- Updated dependencies [[`09ed7ba`](https://github.com/kubb-labs/kubb/commit/09ed7ba9d585dabca249a0cddd18c8a0dce6f5e1)]:
  - @kubb/parser-ts@3.5.13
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
  - @kubb/react@3.5.11

## 3.5.10

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.10
  - @kubb/fs@3.5.10
  - @kubb/oas@3.5.10
  - @kubb/parser-ts@3.5.10
  - @kubb/plugin-oas@3.5.10
  - @kubb/react@3.5.10

## 3.5.9

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.9
  - @kubb/fs@3.5.9
  - @kubb/oas@3.5.9
  - @kubb/parser-ts@3.5.9
  - @kubb/plugin-oas@3.5.9
  - @kubb/react@3.5.9

## 3.5.8

### Patch Changes

- [`24d9e13`](https://github.com/kubb-labs/kubb/commit/24d9e131e360dcb31e16f8978f0c0cc226002288) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support custom `contentType` per plugin

- Updated dependencies [[`24d9e13`](https://github.com/kubb-labs/kubb/commit/24d9e131e360dcb31e16f8978f0c0cc226002288)]:
  - @kubb/plugin-oas@3.5.8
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

## 3.5.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.6
  - @kubb/fs@3.5.6
  - @kubb/oas@3.5.6
  - @kubb/parser-ts@3.5.6
  - @kubb/plugin-oas@3.5.6
  - @kubb/react@3.5.6

## 3.5.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.5
  - @kubb/fs@3.5.5
  - @kubb/oas@3.5.5
  - @kubb/parser-ts@3.5.5
  - @kubb/plugin-oas@3.5.5
  - @kubb/react@3.5.5

## 3.5.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.4
  - @kubb/fs@3.5.4
  - @kubb/oas@3.5.4
  - @kubb/parser-ts@3.5.4
  - @kubb/plugin-oas@3.5.4
  - @kubb/react@3.5.4

## 3.5.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.5.3
  - @kubb/fs@3.5.3
  - @kubb/oas@3.5.3
  - @kubb/parser-ts@3.5.3
  - @kubb/plugin-oas@3.5.3
  - @kubb/react@3.5.3

## 3.5.2

### Patch Changes

- Updated dependencies [[`f5bae0d`](https://github.com/kubb-labs/kubb/commit/f5bae0db77f50fc11c504ab81bd077883346fd7e)]:
  - @kubb/plugin-oas@3.5.2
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
  - @kubb/react@3.4.5
  - @kubb/fs@3.4.5
  - @kubb/oas@3.4.5
  - @kubb/parser-ts@3.4.5

## 3.4.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.4
  - @kubb/fs@3.4.4
  - @kubb/oas@3.4.4
  - @kubb/parser-ts@3.4.4
  - @kubb/plugin-oas@3.4.4
  - @kubb/react@3.4.4

## 3.4.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.3
  - @kubb/fs@3.4.3
  - @kubb/oas@3.4.3
  - @kubb/parser-ts@3.4.3
  - @kubb/plugin-oas@3.4.3
  - @kubb/react@3.4.3

## 3.4.2

### Patch Changes

- [`c98130b`](https://github.com/kubb-labs/kubb/commit/c98130b1d79c9f38b214785f9950ee34376d18c5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - correct use of grouping for path and tags

- Updated dependencies [[`c98130b`](https://github.com/kubb-labs/kubb/commit/c98130b1d79c9f38b214785f9950ee34376d18c5), [`5febbe5`](https://github.com/kubb-labs/kubb/commit/5febbe5e6cd6e03b43ad2ef5da35ba25a7eb7559)]:
  - @kubb/plugin-oas@3.4.2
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
  - @kubb/react@3.4.1

## 3.4.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.4.0
  - @kubb/fs@3.4.0
  - @kubb/oas@3.4.0
  - @kubb/parser-ts@3.4.0
  - @kubb/plugin-oas@3.4.0
  - @kubb/react@3.4.0

## 3.3.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.3.5
  - @kubb/fs@3.3.5
  - @kubb/oas@3.3.5
  - @kubb/parser-ts@3.3.5
  - @kubb/plugin-oas@3.3.5
  - @kubb/react@3.3.5

## 3.3.4

### Patch Changes

- [#1472](https://github.com/kubb-labs/kubb/pull/1472) [`d8ffbfd`](https://github.com/kubb-labs/kubb/commit/d8ffbfdef7edf5ae7b4d3fd57e0a9388757d6c63) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - minLength, maxLength, pattern as part of the jsdocs

- Updated dependencies []:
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
  - @kubb/core@3.3.3
  - @kubb/fs@3.3.3
  - @kubb/oas@3.3.3
  - @kubb/parser-ts@3.3.3

## 3.3.2

### Patch Changes

- Updated dependencies [[`fd3831e`](https://github.com/kubb-labs/kubb/commit/fd3831e090c0356280a3c17e9e1878e843705e60)]:
  - @kubb/react@3.3.2
  - @kubb/plugin-oas@3.3.2
  - @kubb/core@3.3.2
  - @kubb/fs@3.3.2
  - @kubb/oas@3.3.2
  - @kubb/parser-ts@3.3.2

## 3.3.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.3.1
  - @kubb/fs@3.3.1
  - @kubb/oas@3.3.1
  - @kubb/parser-ts@3.3.1
  - @kubb/plugin-oas@3.3.1
  - @kubb/react@3.3.1

## 3.3.0

### Minor Changes

- [`ed08de3`](https://github.com/kubb-labs/kubb/commit/ed08de333ffc4a6de61707b3a0c2c9d647cd16fd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Switch between the use of type or interface when creating types

### Patch Changes

- Updated dependencies []:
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
  - @kubb/react@3.2.0

## 3.1.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.1.0
  - @kubb/fs@3.1.0
  - @kubb/oas@3.1.0
  - @kubb/parser-ts@3.1.0
  - @kubb/plugin-oas@3.1.0
  - @kubb/react@3.1.0

## 3.0.14

### Patch Changes

- Updated dependencies [[`c94ebdc`](https://github.com/kubb-labs/kubb/commit/c94ebdc08587eea345ae17e545168e4497999f4e)]:
  - @kubb/plugin-oas@3.0.14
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
  - @kubb/react@3.0.13

## 3.0.12

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.12
  - @kubb/fs@3.0.12
  - @kubb/oas@3.0.12
  - @kubb/parser-ts@3.0.12
  - @kubb/plugin-oas@3.0.12
  - @kubb/react@3.0.12

## 3.0.11

### Patch Changes

- Updated dependencies [[`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2), [`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2), [`b53eb44`](https://github.com/kubb-labs/kubb/commit/b53eb443db252b797089bb3ebcd92d7da12fc9e2)]:
  - @kubb/core@3.0.11
  - @kubb/plugin-oas@3.0.11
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
  - @kubb/react@3.0.10

## 3.0.9

### Patch Changes

- Updated dependencies [[`260801e`](https://github.com/kubb-labs/kubb/commit/260801eb69155e25c28e7166e8f820d16e93ca96), [`260801e`](https://github.com/kubb-labs/kubb/commit/260801eb69155e25c28e7166e8f820d16e93ca96)]:
  - @kubb/core@3.0.9
  - @kubb/oas@3.0.9
  - @kubb/plugin-oas@3.0.9
  - @kubb/react@3.0.9
  - @kubb/fs@3.0.9
  - @kubb/parser-ts@3.0.9

## 3.0.8

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.8
  - @kubb/fs@3.0.8
  - @kubb/oas@3.0.8
  - @kubb/parser-ts@3.0.8
  - @kubb/plugin-oas@3.0.8
  - @kubb/react@3.0.8

## 3.0.7

### Patch Changes

- Updated dependencies [[`ca3b862`](https://github.com/kubb-labs/kubb/commit/ca3b8624acd5a58b2a206362c943f549d7d778b3)]:
  - @kubb/core@3.0.7
  - @kubb/plugin-oas@3.0.7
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
  - @kubb/fs@3.0.6
  - @kubb/parser-ts@3.0.6

## 3.0.5

### Patch Changes

- Updated dependencies [[`23b8137`](https://github.com/kubb-labs/kubb/commit/23b8137bd69cbc896046a497dc4cbf7bf23d70ec)]:
  - @kubb/react@3.0.5
  - @kubb/plugin-oas@3.0.5
  - @kubb/core@3.0.5
  - @kubb/fs@3.0.5
  - @kubb/oas@3.0.5
  - @kubb/parser-ts@3.0.5

## 3.0.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.4
  - @kubb/fs@3.0.4
  - @kubb/oas@3.0.4
  - @kubb/parser-ts@3.0.4
  - @kubb/plugin-oas@3.0.4
  - @kubb/react@3.0.4

## 3.0.3

### Patch Changes

- [`b3540fe`](https://github.com/kubb-labs/kubb/commit/b3540fe67e682bc367c2f39ca7595decab94a6aa) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `@deprecated` jsdoc tag for schemas

- Updated dependencies [[`b3540fe`](https://github.com/kubb-labs/kubb/commit/b3540fe67e682bc367c2f39ca7595decab94a6aa)]:
  - @kubb/plugin-oas@3.0.3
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
  - @kubb/react@3.0.2

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@3.0.1
  - @kubb/fs@3.0.1
  - @kubb/oas@3.0.1
  - @kubb/parser-ts@3.0.1
  - @kubb/plugin-oas@3.0.1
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

### Patch Changes

- [#1127](https://github.com/kubb-labs/kubb/pull/1127) [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove declare module(not being used)

- [#1241](https://github.com/kubb-labs/kubb/pull/1241) [`b5bccfa`](https://github.com/kubb-labs/kubb/commit/b5bccfaa79064f74925692966b12ae7906f2eed7) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Use of `readonly` for references($ref)

- [#1129](https://github.com/kubb-labs/kubb/pull/1129) [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove load, transform and writeFile in the plugin context

- [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Reduce package size

- [#1162](https://github.com/kubb-labs/kubb/pull/1162) [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Rewrite of generation for exportType 'barrelNamed'

- [`4d5f8d3`](https://github.com/kubb-labs/kubb/commit/4d5f8d3dae94e2cbe82fbbb6578532bdf41bee0d) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Exporting 'enum' as 'type' without export type

- Updated dependencies [[`c8cb50d`](https://github.com/kubb-labs/kubb/commit/c8cb50d1e4a13669a05ca11a18352b86a558bce1), [`8ad561d`](https://github.com/kubb-labs/kubb/commit/8ad561d3ff79b0e3dac21bc970106049a2338fba), [`9ef278a`](https://github.com/kubb-labs/kubb/commit/9ef278acc3550b96d9477ef3770e5e68fead2cba), [`833da08`](https://github.com/kubb-labs/kubb/commit/833da0820d3b91051d829e53ea2b981a74d37e84), [`7bb4a34`](https://github.com/kubb-labs/kubb/commit/7bb4a340927077d5f587f938d09b1381787a4310), [`8413897`](https://github.com/kubb-labs/kubb/commit/8413897bdc8511090cfdebd7783ad4823a6abf30), [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf), [`39072a9`](https://github.com/kubb-labs/kubb/commit/39072a98195adb22b83d5e9857afbc329f20ecac), [`b5bccfa`](https://github.com/kubb-labs/kubb/commit/b5bccfaa79064f74925692966b12ae7906f2eed7), [`a8d645c`](https://github.com/kubb-labs/kubb/commit/a8d645c6a2e1b823f28679d5d27c8166c44cc7e2), [`0fc2205`](https://github.com/kubb-labs/kubb/commit/0fc22058bf79cf8ad543428fbd938cccd604d15c), [`8e7a819`](https://github.com/kubb-labs/kubb/commit/8e7a819e72abc1a2abb570947a73c8f72c89a069), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`0860556`](https://github.com/kubb-labs/kubb/commit/08605565794fb1181677a33ea8610b2237f4ee94), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`20930e9`](https://github.com/kubb-labs/kubb/commit/20930e9b944cb30e134fdf22ddefefab9a1190c0), [`3a9859a`](https://github.com/kubb-labs/kubb/commit/3a9859a5f383f6832a9f056136665f1f7ca6fb72), [`3afc193`](https://github.com/kubb-labs/kubb/commit/3afc1935af6c5ad5233c22ad7c9a135693f0a850), [`5b7852b`](https://github.com/kubb-labs/kubb/commit/5b7852b461886f3ae6e7ee75c195013be8d7859c), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`e1a586b`](https://github.com/kubb-labs/kubb/commit/e1a586bffe29b8bc54d8ae27d23b3d8a941d5e37), [`79c2153`](https://github.com/kubb-labs/kubb/commit/79c2153b93187c2dad7d54bc00d6ad869213bb7b), [`a5b8d9e`](https://github.com/kubb-labs/kubb/commit/a5b8d9e396e2b4a61126696309c0d6dbf6d3b990), [`e8e5e03`](https://github.com/kubb-labs/kubb/commit/e8e5e039b413680f4420eb74b2f00c4ef7ed306f), [`622073d`](https://github.com/kubb-labs/kubb/commit/622073d5223180f0945ef0919dc3df841359019f), [`ede86d6`](https://github.com/kubb-labs/kubb/commit/ede86d69e5083252d80f1b1e2f1c18c55e245937), [`81b3a78`](https://github.com/kubb-labs/kubb/commit/81b3a78474b3e53446d98db88571a31a452384e0), [`ebbfac2`](https://github.com/kubb-labs/kubb/commit/ebbfac2dfa9f5245a928070c5fee3fdca7f76059), [`962e2d6`](https://github.com/kubb-labs/kubb/commit/962e2d6d49dff55563be13b1ded832d10743ec29), [`4ae54c7`](https://github.com/kubb-labs/kubb/commit/4ae54c7b0a2ab52701b1215f341595a9d1e7903d), [`ebfcb48`](https://github.com/kubb-labs/kubb/commit/ebfcb48dd59e0dc5ec28582b94035d8e25c9ea8d), [`2fbc18a`](https://github.com/kubb-labs/kubb/commit/2fbc18a74d4e78effb9ce9844ad3ffe7ce7afbdf)]:
  - @kubb/plugin-oas@3.0.0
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
  - @kubb/parser-ts@2.25.1
  - @kubb/react@2.25.1
  - @kubb/types@2.25.1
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
  - @kubb/types@2.25.0

## 2.24.0

### Patch Changes

- Updated dependencies [[`cb0b748`](https://github.com/kubb-labs/kubb/commit/cb0b7485646a9448cbdc55b77e2c02c5b7a4900c)]:
  - @kubb/plugin-oas@2.24.0
  - @kubb/oas@2.24.0
  - @kubb/core@2.24.0
  - @kubb/fs@2.24.0
  - @kubb/parser-ts@2.24.0
  - @kubb/react@2.24.0
  - @kubb/types@2.24.0

## 2.23.4

### Patch Changes

- Updated dependencies [[`4970e0d`](https://github.com/kubb-labs/kubb/commit/4970e0dd0288028b03d18719e4c68b435fd5e74c)]:
  - @kubb/oas@2.23.4
  - @kubb/plugin-oas@2.23.4
  - @kubb/core@2.23.4
  - @kubb/fs@2.23.4
  - @kubb/parser-ts@2.23.4
  - @kubb/react@2.23.4
  - @kubb/types@2.23.4

## 2.23.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.23.3
  - @kubb/fs@2.23.3
  - @kubb/oas@2.23.3
  - @kubb/parser-ts@2.23.3
  - @kubb/plugin-oas@2.23.3
  - @kubb/react@2.23.3
  - @kubb/types@2.23.3

## 2.23.2

### Patch Changes

- [#1075](https://github.com/kubb-labs/kubb/pull/1075) [`da3cb26`](https://github.com/kubb-labs/kubb/commit/da3cb26148fde6205ef7773e78c88c1d92ffbd37) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Experimental mapper for plugin-ts

- Updated dependencies []:
  - @kubb/core@2.23.2
  - @kubb/fs@2.23.2
  - @kubb/oas@2.23.2
  - @kubb/parser-ts@2.23.2
  - @kubb/plugin-oas@2.23.2
  - @kubb/react@2.23.2
  - @kubb/types@2.23.2

## 2.23.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.23.1
  - @kubb/fs@2.23.1
  - @kubb/oas@2.23.1
  - @kubb/parser-ts@2.23.1
  - @kubb/plugin-oas@2.23.1
  - @kubb/react@2.23.1
  - @kubb/types@2.23.1

## 2.23.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.23.0
  - @kubb/fs@2.23.0
  - @kubb/oas@2.23.0
  - @kubb/parser-ts@2.23.0
  - @kubb/plugin-oas@2.23.0
  - @kubb/react@2.23.0
  - @kubb/types@2.23.0

## 2.22.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.22.1
  - @kubb/fs@2.22.1
  - @kubb/oas@2.22.1
  - @kubb/parser-ts@2.22.1
  - @kubb/plugin-oas@2.22.1
  - @kubb/react@2.22.1
  - @kubb/types@2.22.1

## 2.22.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.22.0
  - @kubb/fs@2.22.0
  - @kubb/oas@2.22.0
  - @kubb/parser-ts@2.22.0
  - @kubb/plugin-oas@2.22.0
  - @kubb/react@2.22.0
  - @kubb/types@2.22.0

## 2.21.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.21.2
  - @kubb/fs@2.21.2
  - @kubb/oas@2.21.2
  - @kubb/parser-ts@2.21.2
  - @kubb/plugin-oas@2.21.2
  - @kubb/react@2.21.2
  - @kubb/types@2.21.2

## 2.21.1

### Patch Changes

- [#1055](https://github.com/kubb-labs/kubb/pull/1055) [`72a6a18`](https://github.com/kubb-labs/kubb/commit/72a6a18d20c984c8b54b6f685c8f13395253a05e) Thanks [@dgarciamuria](https://github.com/dgarciamuria)! - Avoid the use of non-nullish value and replace it by `object`

- Updated dependencies []:
  - @kubb/core@2.21.1
  - @kubb/fs@2.21.1
  - @kubb/oas@2.21.1
  - @kubb/parser-ts@2.21.1
  - @kubb/plugin-oas@2.21.1
  - @kubb/react@2.21.1
  - @kubb/types@2.21.1

## 2.21.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.21.0
  - @kubb/fs@2.21.0
  - @kubb/oas@2.21.0
  - @kubb/parser-ts@2.21.0
  - @kubb/plugin-oas@2.21.0
  - @kubb/react@2.21.0
  - @kubb/types@2.21.0

## 2.20.0

### Patch Changes

- Updated dependencies [[`9d100d6`](https://github.com/kubb-labs/kubb/commit/9d100d6f5157af03d051fc389eec182a92651902)]:
  - @kubb/plugin-oas@2.20.0
  - @kubb/parser-ts@2.20.0
  - @kubb/core@2.20.0
  - @kubb/oas@2.20.0
  - @kubb/fs@2.20.0
  - @kubb/react@2.20.0
  - @kubb/types@2.20.0

## 2.19.6

### Patch Changes

- Updated dependencies [[`6e654c9`](https://github.com/kubb-labs/kubb/commit/6e654c92a7acc850f2e4dae609e153c4730ef580), [`c0e2a9c`](https://github.com/kubb-labs/kubb/commit/c0e2a9c5bbc85e657e9a1dee3534b5113d67b4aa)]:
  - @kubb/plugin-oas@2.19.6
  - @kubb/core@2.19.6
  - @kubb/react@2.19.6
  - @kubb/fs@2.19.6
  - @kubb/oas@2.19.6
  - @kubb/parser-ts@2.19.6
  - @kubb/types@2.19.6

## 2.19.5

### Patch Changes

- Updated dependencies [[`1480324`](https://github.com/kubb-labs/kubb/commit/1480324785cd8dbaf0de2d1161ae2c4a3a82bb8e)]:
  - @kubb/plugin-oas@2.19.5
  - @kubb/parser-ts@2.19.5
  - @kubb/core@2.19.5
  - @kubb/oas@2.19.5
  - @kubb/react@2.19.5
  - @kubb/fs@2.19.5
  - @kubb/types@2.19.5

## 2.19.4

### Patch Changes

- Updated dependencies [[`d91fd08`](https://github.com/kubb-labs/kubb/commit/d91fd08bf139cfbf96b687d2ed926a16ce1e1e15)]:
  - @kubb/oas@2.19.4
  - @kubb/plugin-oas@2.19.4
  - @kubb/core@2.19.4
  - @kubb/fs@2.19.4
  - @kubb/parser-ts@2.19.4
  - @kubb/react@2.19.4
  - @kubb/types@2.19.4

## 2.19.3

### Patch Changes

- [`35b7a0a`](https://github.com/kubb-labs/kubb/commit/35b7a0a7822716b9625c0c96a904ec0c7b9ebe4a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - zod cannot use min/max for z.tuple when using object

- Updated dependencies [[`35b7a0a`](https://github.com/kubb-labs/kubb/commit/35b7a0a7822716b9625c0c96a904ec0c7b9ebe4a)]:
  - @kubb/plugin-oas@2.19.3
  - @kubb/core@2.19.3
  - @kubb/fs@2.19.3
  - @kubb/oas@2.19.3
  - @kubb/parser-ts@2.19.3
  - @kubb/react@2.19.3
  - @kubb/types@2.19.3

## 2.19.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.19.2
  - @kubb/fs@2.19.2
  - @kubb/oas@2.19.2
  - @kubb/parser-ts@2.19.2
  - @kubb/plugin-oas@2.19.2
  - @kubb/react@2.19.2
  - @kubb/types@2.19.2

## 2.19.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.19.1
  - @kubb/fs@2.19.1
  - @kubb/oas@2.19.1
  - @kubb/parser-ts@2.19.1
  - @kubb/plugin-oas@2.19.1
  - @kubb/react@2.19.1
  - @kubb/types@2.19.1

## 2.19.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.19.0
  - @kubb/fs@2.19.0
  - @kubb/oas@2.19.0
  - @kubb/parser-ts@2.19.0
  - @kubb/plugin-oas@2.19.0
  - @kubb/react@2.19.0
  - @kubb/types@2.19.0

## 2.18.9

### Patch Changes

- [`8be5a22`](https://github.com/kubb-labs/kubb/commit/8be5a223c3167e372763d80335336144ebd98b60) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Removal of packageManager

- Updated dependencies [[`8be5a22`](https://github.com/kubb-labs/kubb/commit/8be5a223c3167e372763d80335336144ebd98b60)]:
  - @kubb/plugin-oas@2.18.9
  - @kubb/parser-ts@2.18.9
  - @kubb/react@2.18.9
  - @kubb/types@2.18.9
  - @kubb/core@2.18.9
  - @kubb/oas@2.18.9
  - @kubb/fs@2.18.9

## 2.18.8

### Patch Changes

- Updated dependencies [[`200fe5d`](https://github.com/kubb-labs/kubb/commit/200fe5d2b6e9a871250b4193b24634a16fe1decf)]:
  - @kubb/plugin-oas@2.18.8
  - @kubb/core@2.18.8
  - @kubb/fs@2.18.8
  - @kubb/oas@2.18.8
  - @kubb/parser-ts@2.18.8
  - @kubb/react@2.18.8
  - @kubb/types@2.18.8

## 2.18.7

### Patch Changes

- Updated dependencies [[`f6a50b7`](https://github.com/kubb-labs/kubb/commit/f6a50b76210f338a1874bd6eafe2e8a392dbcbc2)]:
  - @kubb/plugin-oas@2.18.7
  - @kubb/core@2.18.7
  - @kubb/fs@2.18.7
  - @kubb/oas@2.18.7
  - @kubb/parser-ts@2.18.7
  - @kubb/react@2.18.7
  - @kubb/types@2.18.7

## 2.18.6

### Patch Changes

- [`4b4c762`](https://github.com/kubb-labs/kubb/commit/4b4c7620ab7be718a386292d965d8335cad6c1ec) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - add react for schema generation

- Updated dependencies []:
  - @kubb/core@2.18.6
  - @kubb/fs@2.18.6
  - @kubb/oas@2.18.6
  - @kubb/parser-ts@2.18.6
  - @kubb/plugin-oas@2.18.6
  - @kubb/react@2.18.6
  - @kubb/types@2.18.6

## 2.18.5

### Patch Changes

- [`d4581fd`](https://github.com/kubb-labs/kubb/commit/d4581fd006d8ecca026512c7b1f63229bec88b21) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use transformer in operation namespace

- Updated dependencies []:
  - @kubb/core@2.18.5
  - @kubb/fs@2.18.5
  - @kubb/oas@2.18.5
  - @kubb/parser-ts@2.18.5
  - @kubb/plugin-oas@2.18.5
  - @kubb/react@2.18.5
  - @kubb/types@2.18.5

## 2.18.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.18.4
  - @kubb/oas@2.18.4
  - @kubb/parser-ts@2.18.4
  - @kubb/plugin-oas@2.18.4
  - @kubb/react@2.18.4
  - @kubb/types@2.18.4

## 2.18.3

### Patch Changes

- Updated dependencies [[`a4cead3`](https://github.com/kubb-labs/kubb/commit/a4cead3979d39543f92b3d3babaeee7d31857d4d)]:
  - @kubb/plugin-oas@2.18.3
  - @kubb/core@2.18.3
  - @kubb/oas@2.18.3
  - @kubb/parser-ts@2.18.3
  - @kubb/react@2.18.3
  - @kubb/types@2.18.3

## 2.18.2

### Patch Changes

- Updated dependencies [[`815faaa`](https://github.com/kubb-labs/kubb/commit/815faaa849c1b62a07865aefab8c86763c1d36ac)]:
  - @kubb/oas@2.18.2
  - @kubb/swagger@2.18.2
  - @kubb/core@2.18.2
  - @kubb/parser-ts@2.18.2
  - @kubb/react@2.18.2
  - @kubb/types@2.18.2

## 2.18.1

### Patch Changes

- [#986](https://github.com/kubb-labs/kubb/pull/986) [`4b52765`](https://github.com/kubb-labs/kubb/commit/4b5276572bd0b5c59b85ec4eddebc3d7c331c0fa) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Better naming for plugins

- Updated dependencies [[`4b52765`](https://github.com/kubb-labs/kubb/commit/4b5276572bd0b5c59b85ec4eddebc3d7c331c0fa)]:
  - @kubb/swagger@2.18.1
  - @kubb/core@2.18.1
  - @kubb/react@2.18.1
  - @kubb/oas@2.18.1
  - @kubb/parser-ts@2.18.1
  - @kubb/types@2.18.1

## 2.18.0

### Patch Changes

- Updated dependencies [[`bd78381`](https://github.com/kubb-labs/kubb/commit/bd78381ce4bb1bfd83017b7f8b559119de12880a)]:
  - @kubb/swagger@2.18.0
  - @kubb/core@2.18.0
  - @kubb/oas@2.18.0
  - @kubb/react@2.18.0
  - @kubb/parser-ts@2.18.0
  - @kubb/types@2.18.0

## 2.17.0

### Patch Changes

- Updated dependencies [[`5349115`](https://github.com/kubb-labs/kubb/commit/5349115aa59abc83c7211804f21c952b62a58415), [`e4d5b66`](https://github.com/kubb-labs/kubb/commit/e4d5b66ecaba34f19ae7426e945692f6ce848d81)]:
  - @kubb/swagger@2.17.0
  - @kubb/react@2.17.0
  - @kubb/core@2.17.0
  - @kubb/oas@2.17.0
  - @kubb/parser@2.17.0
  - @kubb/types@2.17.0

## 2.16.3

### Patch Changes

- Updated dependencies [[`605d121`](https://github.com/kubb-labs/kubb/commit/605d121d4d261ed9463989348a3f9668cd3302fc)]:
  - @kubb/oas@2.16.3
  - @kubb/swagger@2.16.3
  - @kubb/core@2.16.3
  - @kubb/parser@2.16.3
  - @kubb/react@2.16.3
  - @kubb/types@2.16.3

## 2.16.2

### Patch Changes

- [#970](https://github.com/kubb-labs/kubb/pull/970) [`c8e5753`](https://github.com/kubb-labs/kubb/commit/c8e575310815307bf9282779932d51a59f3ab2a0) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Correct use of optional when field is not part of required array

- Updated dependencies []:
  - @kubb/core@2.16.2
  - @kubb/oas@2.16.2
  - @kubb/parser@2.16.2
  - @kubb/react@2.16.2
  - @kubb/swagger@2.16.2
  - @kubb/types@2.16.2

## 2.16.1

### Patch Changes

- Updated dependencies [[`319e721`](https://github.com/kubb-labs/kubb/commit/319e7218ccf7eab2cfbd5d9c202066634681f793)]:
  - @kubb/swagger@2.16.1
  - @kubb/oas@2.16.1
  - @kubb/core@2.16.1
  - @kubb/parser@2.16.1
  - @kubb/react@2.16.1
  - @kubb/types@2.16.1

## 2.16.0

### Patch Changes

- Updated dependencies [[`d620eb0`](https://github.com/kubb-labs/kubb/commit/d620eb09c92c1381f740f21d8e7afb7621d9193e), [`d620eb0`](https://github.com/kubb-labs/kubb/commit/d620eb09c92c1381f740f21d8e7afb7621d9193e)]:
  - @kubb/swagger@2.16.0
  - @kubb/oas@2.16.0
  - @kubb/core@2.16.0
  - @kubb/parser@2.16.0
  - @kubb/react@2.16.0
  - @kubb/types@2.16.0

## 2.15.0

### Patch Changes

- Updated dependencies [[`bb9f51f`](https://github.com/kubb-labs/kubb/commit/bb9f51f03f533c79b63036d787b39f044f7fccd5)]:
  - @kubb/swagger@2.15.0
  - @kubb/oas@2.15.0
  - @kubb/core@2.15.0
  - @kubb/parser@2.15.0
  - @kubb/react@2.15.0
  - @kubb/types@2.15.0

## 2.14.0

### Patch Changes

- Updated dependencies [[`f58269f`](https://github.com/kubb-labs/kubb/commit/f58269f776e459c9bae21e8122a8f60fde8702e1)]:
  - @kubb/swagger@2.14.0
  - @kubb/oas@2.14.0
  - @kubb/core@2.14.0
  - @kubb/parser@2.14.0
  - @kubb/react@2.14.0
  - @kubb/types@2.14.0

## 2.13.3

### Patch Changes

- Updated dependencies [[`eac4bb5`](https://github.com/kubb-labs/kubb/commit/eac4bb525a6857b3a0e4c04d52e3de5d2f568d4f)]:
  - @kubb/swagger@2.13.3
  - @kubb/core@2.13.3
  - @kubb/oas@2.13.3
  - @kubb/parser@2.13.3
  - @kubb/react@2.13.3
  - @kubb/types@2.13.3

## 2.13.2

### Patch Changes

- Updated dependencies [[`e36760b`](https://github.com/kubb-labs/kubb/commit/e36760b5c2f05d316b1148c422222e6c92340885)]:
  - @kubb/oas@2.13.2
  - @kubb/swagger@2.13.2
  - @kubb/core@2.13.2
  - @kubb/parser@2.13.2
  - @kubb/react@2.13.2
  - @kubb/types@2.13.2

## 2.13.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.13.1
  - @kubb/parser@2.13.1
  - @kubb/react@2.13.1
  - @kubb/swagger@2.13.1
  - @kubb/types@2.13.1

## 2.13.0

### Minor Changes

- [#935](https://github.com/kubb-labs/kubb/pull/935) [`316d067`](https://github.com/kubb-labs/kubb/commit/316d0678558e8d631f839d859971c7f6a66390dd) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Give format precendence over type property

### Patch Changes

- Updated dependencies [[`316d067`](https://github.com/kubb-labs/kubb/commit/316d0678558e8d631f839d859971c7f6a66390dd)]:
  - @kubb/swagger@2.13.0
  - @kubb/core@2.13.0
  - @kubb/parser@2.13.0
  - @kubb/react@2.13.0
  - @kubb/types@2.13.0

## 2.12.6

### Patch Changes

- [#929](https://github.com/kubb-labs/kubb/pull/929) [`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Nullable enums are not generated as nullable

- Updated dependencies [[`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895), [`e32b6bd`](https://github.com/kubb-labs/kubb/commit/e32b6bda3d676b099dd28c6ab380cf22abb44895)]:
  - @kubb/swagger@2.12.6
  - @kubb/core@2.12.6
  - @kubb/parser@2.12.6
  - @kubb/react@2.12.6
  - @kubb/types@2.12.6

## 2.12.5

### Patch Changes

- Updated dependencies [[`95c37c6`](https://github.com/kubb-labs/kubb/commit/95c37c6793344022bbb8129bc570fb200c700800)]:
  - @kubb/swagger@2.12.5
  - @kubb/core@2.12.5
  - @kubb/parser@2.12.5
  - @kubb/react@2.12.5
  - @kubb/types@2.12.5

## 2.12.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.12.4
  - @kubb/parser@2.12.4
  - @kubb/react@2.12.4
  - @kubb/swagger@2.12.4
  - @kubb/types@2.12.4

## 2.12.3

### Patch Changes

- Updated dependencies [[`5003315`](https://github.com/kubb-labs/kubb/commit/500331545421acb2a8b4ba1b9fc2f21b8cba83ae)]:
  - @kubb/core@2.12.3
  - @kubb/react@2.12.3
  - @kubb/swagger@2.12.3
  - @kubb/parser@2.12.3
  - @kubb/types@2.12.3

## 2.12.2

### Patch Changes

- Updated dependencies [[`2f3f3ea`](https://github.com/kubb-labs/kubb/commit/2f3f3ea66cc12ec185893892d7408c4458631531)]:
  - @kubb/core@2.12.2
  - @kubb/react@2.12.2
  - @kubb/swagger@2.12.2
  - @kubb/parser@2.12.2
  - @kubb/types@2.12.2

## 2.12.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.12.1
  - @kubb/parser@2.12.1
  - @kubb/react@2.12.1
  - @kubb/swagger@2.12.1
  - @kubb/types@2.12.1

## 2.12.0

### Patch Changes

- Updated dependencies [[`d9191db`](https://github.com/kubb-labs/kubb/commit/d9191db9267b13acf4af40fb0bbe9c9d2cd39ca3)]:
  - @kubb/core@2.12.0
  - @kubb/react@2.12.0
  - @kubb/swagger@2.12.0
  - @kubb/parser@2.12.0
  - @kubb/types@2.12.0

## 2.11.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.11.1
  - @kubb/parser@2.11.1
  - @kubb/react@2.11.1
  - @kubb/swagger@2.11.1
  - @kubb/types@2.11.1

## 2.11.0

### Minor Changes

- [#883](https://github.com/kubb-labs/kubb/pull/883) [`b97c061`](https://github.com/kubb-labs/kubb/commit/b97c0616c231f8aa51e4551e5558573ad43ada98) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of unified SchemaGenerator to create schemas for TypeScript, Zod and the Fake Plugin

### Patch Changes

- Updated dependencies [[`b97c061`](https://github.com/kubb-labs/kubb/commit/b97c0616c231f8aa51e4551e5558573ad43ada98), [`b97c061`](https://github.com/kubb-labs/kubb/commit/b97c0616c231f8aa51e4551e5558573ad43ada98)]:
  - @kubb/swagger@2.11.0
  - @kubb/react@2.11.0
  - @kubb/core@2.11.0
  - @kubb/parser@2.11.0
  - @kubb/types@2.11.0

## 2.10.0

### Patch Changes

- Updated dependencies [[`a80cc2d`](https://github.com/kubb-labs/kubb/commit/a80cc2d2a4f109ff1e814707e5dd104bd730fb64)]:
  - @kubb/swagger@2.10.0
  - @kubb/core@2.10.0
  - @kubb/react@2.10.0
  - @kubb/parser@2.10.0
  - @kubb/types@2.10.0

## 2.9.1

### Patch Changes

- Updated dependencies [[`6109ffa`](https://github.com/kubb-labs/kubb/commit/6109ffa77aa9e6d629eff06850d2fe4bcd62088c)]:
  - @kubb/core@2.9.1
  - @kubb/react@2.9.1
  - @kubb/swagger@2.9.1
  - @kubb/parser@2.9.1
  - @kubb/types@2.9.1

## 2.9.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.9.0
  - @kubb/parser@2.9.0
  - @kubb/react@2.9.0
  - @kubb/swagger@2.9.0
  - @kubb/types@2.9.0

## 2.8.2

### Patch Changes

- Updated dependencies [[`9759907`](https://github.com/kubb-labs/kubb/commit/9759907ac07abd69021712666331f34fc8fa33f0)]:
  - @kubb/parser@2.8.2
  - @kubb/core@2.8.2
  - @kubb/react@2.8.2
  - @kubb/swagger@2.8.2
  - @kubb/types@2.8.2

## 2.8.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.8.1
  - @kubb/parser@2.8.1
  - @kubb/react@2.8.1
  - @kubb/swagger@2.8.1
  - @kubb/types@2.8.1

## 2.8.0

### Minor Changes

- [#851](https://github.com/kubb-labs/kubb/pull/851) [`e2eed44`](https://github.com/kubb-labs/kubb/commit/e2eed4482e2e49d41c87e64eb484ebedbeb3ccc8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of `enumSuffix`

### Patch Changes

- [#852](https://github.com/kubb-labs/kubb/pull/852) [`752f9a0`](https://github.com/kubb-labs/kubb/commit/752f9a02f642f2c5e948b96622fdc73c33d571b8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - useOperation and useSchema with a component Oas and Oas.Operation

- Updated dependencies [[`752f9a0`](https://github.com/kubb-labs/kubb/commit/752f9a02f642f2c5e948b96622fdc73c33d571b8)]:
  - @kubb/swagger@2.8.0
  - @kubb/react@2.8.0
  - @kubb/core@2.8.0
  - @kubb/parser@2.8.0
  - @kubb/types@2.8.0

## 2.7.2

### Patch Changes

- [`5857667`](https://github.com/kubb-labs/kubb/commit/5857667ca41cbc8fb983d335691fa8c8047e1f48) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support x-nullable as an alternative to nullable behind an option

- Updated dependencies []:
  - @kubb/core@2.7.2
  - @kubb/parser@2.7.2
  - @kubb/react@2.7.2
  - @kubb/swagger@2.7.2
  - @kubb/types@2.7.2

## 2.7.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.7.1
  - @kubb/parser@2.7.1
  - @kubb/react@2.7.1
  - @kubb/swagger@2.7.1
  - @kubb/types@2.7.1

## 2.7.0

### Patch Changes

- Updated dependencies [[`26dcce7`](https://github.com/kubb-labs/kubb/commit/26dcce7c21ecc81e03943f80a60178f5456caeef)]:
  - @kubb/react@2.7.0
  - @kubb/swagger@2.7.0
  - @kubb/core@2.7.0
  - @kubb/parser@2.7.0
  - @kubb/types@2.7.0

## 2.6.7

### Patch Changes

- Updated dependencies [[`93940b3`](https://github.com/kubb-labs/kubb/commit/93940b34dbe0c0ad5e81db3c0db5c40dfeed380f)]:
  - @kubb/core@2.6.7
  - @kubb/react@2.6.7
  - @kubb/swagger@2.6.7
  - @kubb/parser@2.6.7
  - @kubb/types@2.6.7

## 2.6.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.6.6
  - @kubb/parser@2.6.6
  - @kubb/react@2.6.6
  - @kubb/swagger@2.6.6
  - @kubb/types@2.6.6

## 2.6.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.6.5
  - @kubb/parser@2.6.5
  - @kubb/react@2.6.5
  - @kubb/swagger@2.6.5
  - @kubb/types@2.6.5

## 2.6.4

### Patch Changes

- Updated dependencies [[`ee1dd8e`](https://github.com/kubb-labs/kubb/commit/ee1dd8ebf6cd7331176670af7bbb2c9cf98b4ce9)]:
  - @kubb/swagger@2.6.4
  - @kubb/core@2.6.4
  - @kubb/parser@2.6.4
  - @kubb/react@2.6.4
  - @kubb/types@2.6.4

## 2.6.3

### Patch Changes

- Updated dependencies [[`52e802a`](https://github.com/kubb-labs/kubb/commit/52e802ac61a5c1820020ad1ec80ddcf930a647f1)]:
  - @kubb/swagger@2.6.3
  - @kubb/core@2.6.3
  - @kubb/parser@2.6.3
  - @kubb/react@2.6.3
  - @kubb/types@2.6.3

## 2.6.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.6.2
  - @kubb/parser@2.6.2
  - @kubb/react@2.6.2
  - @kubb/swagger@2.6.2
  - @kubb/types@2.6.2

## 2.6.1

### Patch Changes

- [#820](https://github.com/kubb-labs/kubb/pull/820) [`69897f5`](https://github.com/kubb-labs/kubb/commit/69897f5ab4097ec1970b874d724319fb1e1e7f30) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - AllOf when used in responses

- Updated dependencies [[`69897f5`](https://github.com/kubb-labs/kubb/commit/69897f5ab4097ec1970b874d724319fb1e1e7f30)]:
  - @kubb/swagger@2.6.1
  - @kubb/core@2.6.1
  - @kubb/parser@2.6.1
  - @kubb/react@2.6.1
  - @kubb/types@2.6.1

## 2.6.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.6.0
  - @kubb/parser@2.6.0
  - @kubb/react@2.6.0
  - @kubb/swagger@2.6.0
  - @kubb/types@2.6.0

## 2.5.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.5.3
  - @kubb/parser@2.5.3
  - @kubb/react@2.5.3
  - @kubb/swagger@2.5.3
  - @kubb/types@2.5.3

## 2.5.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.5.2
  - @kubb/parser@2.5.2
  - @kubb/react@2.5.2
  - @kubb/swagger@2.5.2
  - @kubb/types@2.5.2

## 2.5.1

### Patch Changes

- [`96461a6`](https://github.com/kubb-labs/kubb/commit/96461a6028d5be9cf0903d3729fd6153185092c2) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - remove namespace for mutations

- Updated dependencies []:
  - @kubb/core@2.5.1
  - @kubb/parser@2.5.1
  - @kubb/react@2.5.1
  - @kubb/swagger@2.5.1
  - @kubb/types@2.5.1

## 2.5.0

### Minor Changes

- [#795](https://github.com/kubb-labs/kubb/pull/795) [`457ee7f`](https://github.com/kubb-labs/kubb/commit/457ee7fc6c6b6e37f7bf499e8a2182cd8f56fa97) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Allow to use unknown instead of any

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.5.0
  - @kubb/parser@2.5.0
  - @kubb/react@2.5.0
  - @kubb/swagger@2.5.0
  - @kubb/types@2.5.0

## 2.4.1

### Patch Changes

- [#796](https://github.com/kubb-labs/kubb/pull/796) [`bf1e521`](https://github.com/kubb-labs/kubb/commit/bf1e52182b636cef8c2cd54bcb123baf47d2d624) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - A schema name with `pet.Pets` will be moved inside of the folder `src/gen/pet/pets/ts` instead of `src/gen/petPets.ts`

- [#793](https://github.com/kubb-labs/kubb/pull/793) [`3e46f03`](https://github.com/kubb-labs/kubb/commit/3e46f031e4d54ea2cb197446c5922280b09326d5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Remove use of namespace

- Updated dependencies [[`bf1e521`](https://github.com/kubb-labs/kubb/commit/bf1e52182b636cef8c2cd54bcb123baf47d2d624), [`e9aaa92`](https://github.com/kubb-labs/kubb/commit/e9aaa92b891971d22cbb19f4a1bd37edbdc8bd7d)]:
  - @kubb/core@2.4.1
  - @kubb/swagger@2.4.1
  - @kubb/react@2.4.1
  - @kubb/parser@2.4.1
  - @kubb/types@2.4.1

## 2.4.0

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.4.0
  - @kubb/parser@2.4.0
  - @kubb/react@2.4.0
  - @kubb/swagger@2.4.0
  - @kubb/types@2.4.0

## 2.3.0

### Minor Changes

- [#773](https://github.com/kubb-labs/kubb/pull/773) [`ec9c07d`](https://github.com/kubb-labs/kubb/commit/ec9c07d90eb3472f5d0030a1cbb746e0055b8ab8) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Support for `constEnum` and `literal` for `enumType` for the TypeScript plugin

### Patch Changes

- Updated dependencies [[`ec9c07d`](https://github.com/kubb-labs/kubb/commit/ec9c07d90eb3472f5d0030a1cbb746e0055b8ab8)]:
  - @kubb/parser@2.3.0
  - @kubb/core@2.3.0
  - @kubb/react@2.3.0
  - @kubb/swagger@2.3.0
  - @kubb/types@2.3.0

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.2.1
  - @kubb/parser@2.2.1
  - @kubb/react@2.2.1
  - @kubb/swagger@2.2.1
  - @kubb/types@2.2.1

## 2.2.0

### Minor Changes

- [`2c20339`](https://github.com/kubb-labs/kubb/commit/2c20339cfac5c0789f6bf9086b6106feba4cbbde) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - support x-enum-varnames

### Patch Changes

- Updated dependencies [[`9c17a9e`](https://github.com/kubb-labs/kubb/commit/9c17a9e1538961fe07f21e6999d4be2aedb896ea)]:
  - @kubb/swagger@2.2.0
  - @kubb/core@2.2.0
  - @kubb/parser@2.2.0
  - @kubb/react@2.2.0
  - @kubb/types@2.2.0

## 2.1.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.6
  - @kubb/parser@2.1.6
  - @kubb/react@2.1.6
  - @kubb/swagger@2.1.6
  - @kubb/types@2.1.6

## 2.1.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.5
  - @kubb/parser@2.1.5
  - @kubb/react@2.1.5
  - @kubb/swagger@2.1.5
  - @kubb/types@2.1.5

## 2.1.4

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.4
  - @kubb/parser@2.1.4
  - @kubb/react@2.1.4
  - @kubb/swagger@2.1.4
  - @kubb/types@2.1.4

## 2.1.3

### Patch Changes

- Updated dependencies [[`9307bda`](https://github.com/kubb-labs/kubb/commit/9307bda2c2dc08503809eec7d048bba4e6388121)]:
  - @kubb/core@2.1.3
  - @kubb/react@2.1.3
  - @kubb/swagger@2.1.3
  - @kubb/parser@2.1.3
  - @kubb/types@2.1.3

## 2.1.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.2
  - @kubb/parser@2.1.2
  - @kubb/react@2.1.2
  - @kubb/swagger@2.1.2
  - @kubb/types@2.1.2

## 2.1.1

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.1.1
  - @kubb/parser@2.1.1
  - @kubb/react@2.1.1
  - @kubb/swagger@2.1.1
  - @kubb/types@2.1.1

## 2.1.0

### Minor Changes

- [#713](https://github.com/kubb-labs/kubb/pull/713) [`c22433e`](https://github.com/kubb-labs/kubb/commit/c22433ec2c1b04527d72a6de44e524e580e2d876) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `barrelNamed` for `exportType` to use `export { nameX, nameY } from '.'`

### Patch Changes

- Updated dependencies [[`c22433e`](https://github.com/kubb-labs/kubb/commit/c22433ec2c1b04527d72a6de44e524e580e2d876)]:
  - @kubb/parser@2.1.0
  - @kubb/core@2.1.0
  - @kubb/react@2.1.0
  - @kubb/swagger@2.1.0
  - @kubb/types@2.1.0

## 2.0.6

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.6
  - @kubb/parser@2.0.6
  - @kubb/react@2.0.6
  - @kubb/swagger@2.0.6
  - @kubb/types@2.0.6

## 2.0.5

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.5
  - @kubb/parser@2.0.5
  - @kubb/react@2.0.5
  - @kubb/swagger@2.0.5
  - @kubb/types@2.0.5

## 2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.3
  - @kubb/parser@2.0.3
  - @kubb/react@2.0.3
  - @kubb/swagger@2.0.3
  - @kubb/types@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies []:
  - @kubb/core@2.0.2
  - @kubb/parser@2.0.2
  - @kubb/react@2.0.2
  - @kubb/swagger@2.0.2
  - @kubb/types@2.0.2

## 2.0.1

### Patch Changes

- [`37bd469`](https://github.com/kubb-labs/kubb/commit/37bd469acbe1b80b9602621c8c128b1b0d456d21) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - include export of enums instead of types only(`export *` instead of `export type *`)

- Updated dependencies []:
  - @kubb/core@2.0.1
  - @kubb/parser@2.0.1
  - @kubb/react@2.0.1
  - @kubb/swagger@2.0.1
  - @kubb/types@2.0.1

## 2.0.0

### Major Changes

- [#686](https://github.com/kubb-labs/kubb/pull/686) [`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - plugin-ts with output object

- [#678](https://github.com/kubb-labs/kubb/pull/678) [`48b7ff2`](https://github.com/kubb-labs/kubb/commit/48b7ff246a3459bb7a9be6d430407c2538d3b2eb) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - swagger `Infer<typeof oas>` type

### Minor Changes

- [`210d58f`](https://github.com/kubb-labs/kubb/commit/210d58fd1fcc1e8d84f38fdfabbb59630a7394b5) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - `exportType` to disable the creation of barrel files

### Patch Changes

- [#689](https://github.com/kubb-labs/kubb/pull/689) [`8044907`](https://github.com/kubb-labs/kubb/commit/8044907f560f1e9a6120df259568b9213a4f1e4a) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - path.extName to set `.ts` or `.js` to the barrel files

- [#686](https://github.com/kubb-labs/kubb/pull/686) [`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - Move `Infer` to `plugin-ts`

- [#707](https://github.com/kubb-labs/kubb/pull/707) [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - use of combineFiles

- [`e17bc7c`](https://github.com/kubb-labs/kubb/commit/e17bc7ccfb91aeab52488e847356890464aa6166) Thanks [@stijnvanhulle](https://github.com/stijnvanhulle)! - tsup build cleanup with `splitting`

- Updated dependencies [[`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354), [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b), [`d729470`](https://github.com/kubb-labs/kubb/commit/d729470b74121eef6776649654921ce61b35da51), [`d729470`](https://github.com/kubb-labs/kubb/commit/d729470b74121eef6776649654921ce61b35da51), [`48b7ff2`](https://github.com/kubb-labs/kubb/commit/48b7ff246a3459bb7a9be6d430407c2538d3b2eb), [`8044907`](https://github.com/kubb-labs/kubb/commit/8044907f560f1e9a6120df259568b9213a4f1e4a), [`6348057`](https://github.com/kubb-labs/kubb/commit/634805723409381eace8e68fd5f2eab6f737dd7a), [`210d58f`](https://github.com/kubb-labs/kubb/commit/210d58fd1fcc1e8d84f38fdfabbb59630a7394b5), [`0c894ca`](https://github.com/kubb-labs/kubb/commit/0c894ca935045272a3427ed5646a83184646e354), [`48b7ff2`](https://github.com/kubb-labs/kubb/commit/48b7ff246a3459bb7a9be6d430407c2538d3b2eb), [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b), [`d729470`](https://github.com/kubb-labs/kubb/commit/d729470b74121eef6776649654921ce61b35da51), [`955f8ed`](https://github.com/kubb-labs/kubb/commit/955f8edc26ca303f3432ed875a97e249c88df89b), [`e17bc7c`](https://github.com/kubb-labs/kubb/commit/e17bc7ccfb91aeab52488e847356890464aa6166)]:
  - @kubb/swagger@2.0.0
  - @kubb/types@2.0.0
  - @kubb/core@2.0.0
  - @kubb/parser@2.0.0
  - @kubb/react@2.0.0
