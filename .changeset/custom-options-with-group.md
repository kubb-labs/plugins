---
'@kubb/plugin-react-query': patch
---

Give every `group` folder the `customOptions` module that its hooks import, by re-exporting one starter file.

```diff
  // hooks/store/useCustomHookOptions.ts
+ export { useCustomHookOptions } from '../pet/useCustomHookOptions'
```
