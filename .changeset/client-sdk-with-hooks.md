---
'@kubb/plugin-react-query': patch
'@kubb/plugin-vue-query': patch
'@kubb/plugin-swr': patch
'@kubb/plugin-mcp': patch
---

Stop with a clear error when the client plugin has `sdk` set, instead of importing functions that do not exist.

```diff
- pluginFetch({ sdk: {} }),
+ pluginFetch(),
  pluginReactQuery({ client: 'fetch', hooks: true }),
```
