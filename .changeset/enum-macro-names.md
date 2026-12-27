---
'@kubb/plugin-ts': patch
'@kubb/plugin-msw': patch
---

Fix the import of an enum that a macro on `pluginTs` renames. With `enum.type: 'asConst'`, the types that use it now import the name its file exports.
