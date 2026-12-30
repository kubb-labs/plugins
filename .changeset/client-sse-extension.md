---
'@kubb/plugin-client': patch
'@kubb/plugin-axios': patch
'@kubb/plugin-fetch': patch
'@kubb/plugin-ky': patch
---

Re-export `sse.ts` from `.kubb/client.ts` with the extension that `output.extension` sets.

- Type-checks without `allowImportingTsExtensions` when the spec has an event stream.

```diff
- export * from './sse.ts'
+ export * from './sse'
```
