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
- A plugin now loads the Kubb version of your project instead of installing its own. This works with npm, pnpm, Yarn (including Plug'n'Play), and Bun, without extra installs.
- A project that only uses `@kubb/core` still does not install `kubb`.

```bash
npm install kubb@beta @kubb/plugin-ts@latest
```
