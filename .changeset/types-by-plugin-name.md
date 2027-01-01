---
'@kubb/plugin-axios': patch
'@kubb/plugin-client': patch
'@kubb/plugin-fetch': patch
'@kubb/plugin-ky': patch
'@kubb/plugin-mcp': patch
'@kubb/plugin-react-query': patch
'@kubb/plugin-swr': patch
'@kubb/plugin-vue-query': patch
---

Read operation types from the plugin itself instead of the shared name `types`, which Kubb v6 removes. Your config and the generated code stay the same: `pluginZod({ inferred: 'codec' })` still wins, then `pluginTs()`, then types inferred by `pluginZod()` or `pluginValibot()`.
