---
'@kubb/plugin-ts': patch
'@kubb/plugin-faker': patch
'@kubb/plugin-msw': patch
---

Import the type name an `override` on `pluginTs` gives an enum, in every file that uses that enum.

```diff
  // override: [{ type: 'schemaName', pattern: '^PetStatus$', options: { enum: { typeSuffix: 'Value' } } }]
- import type { PetStatusKey } from './PetStatus'
+ import type { PetStatusValue } from './PetStatus'
```
