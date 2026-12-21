---
'@kubb/plugin-valibot': patch
'@kubb/plugin-client': patch
'@kubb/plugin-mcp': patch
'@kubb/plugin-react-query': patch
'@kubb/plugin-swr': patch
'@kubb/plugin-vue-query': patch
'@kubb/plugin-zod': patch
---

`pluginValibot({ inferred: true })` now provides operation types, so `pluginFetch`, `pluginAxios`, `pluginKy`, and the query plugins work without `pluginTs()`. Before, the build failed with `Plugin "plugin-fetch" has no source for operation types.` When `pluginTs()` is in the pipeline, its types still win.
