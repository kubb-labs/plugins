---
'@kubb/plugin-axios': minor
'@kubb/plugin-client': minor
'@kubb/plugin-cypress': minor
'@kubb/plugin-faker': minor
'@kubb/plugin-fetch': minor
'@kubb/plugin-ky': minor
'@kubb/plugin-mcp': minor
'@kubb/plugin-msw': minor
'@kubb/plugin-react-query': minor
'@kubb/plugin-redoc': minor
'@kubb/plugin-swr': minor
'@kubb/plugin-ts': minor
'@kubb/plugin-valibot': minor
'@kubb/plugin-vue-query': minor
'@kubb/plugin-zod': minor
---

Run on Kubb v5 and the Kubb v6 betas.

- Uses the `kubb` your project installs, so a project never mixes two Kubb versions.
- To upgrade a project that only installs `@kubb/core`, add `kubb`.

```diff [package.json]
- "dependencies": { "@kubb/kit": "^5.45.0" }
+ "peerDependencies": { "kubb": "^5.45.0 || ^6.0.0-beta.0" }
```
