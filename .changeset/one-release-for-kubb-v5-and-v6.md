---
'@kubb/plugin-axios': patch
'@kubb/plugin-client': patch
'@kubb/plugin-cypress': patch
'@kubb/plugin-faker': patch
'@kubb/plugin-fetch': patch
'@kubb/plugin-ky': patch
'@kubb/plugin-mcp': patch
'@kubb/plugin-msw': patch
'@kubb/plugin-react-query': patch
'@kubb/plugin-redoc': patch
'@kubb/plugin-swr': patch
'@kubb/plugin-ts': patch
'@kubb/plugin-valibot': patch
'@kubb/plugin-vue-query': patch
'@kubb/plugin-zod': patch
---

Run the same release on Kubb v5 and on the v6 beta, from `6.0.0-beta.1`.

- The generated code is the same.
- `@kubb/kit` and `@kubb/renderer-jsx` are now peer dependencies, so a plugin always runs on the Kubb version of your project. `kubb` and `@kubb/adapter-oas` bring them along, so you install nothing extra. Yarn can warn about an unmet peer, which you can ignore.
- `kubb` is an optional peer. A project that only uses `@kubb/core` still does not install it.
- With Yarn Plug'n'Play, add `@kubb/ast`, `@kubb/kit`, and `@kubb/renderer-jsx` to your project yourself, in the same version as Kubb.

```bash
npm install kubb@beta @kubb/plugin-ts@latest
```
