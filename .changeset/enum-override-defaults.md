---
'@kubb/plugin-ts': patch
---

Fill in the defaults of a partial `enum` in an `override` entry, like `pluginTs` does for its own `enum`.

- Accepts a partial `enum` in the types of an `override` entry.

```diff
  options: { enum: { constCasing: 'pascalCase' } }
- export enum PetStatus { available = 'available' }
+ export const PetStatus = { available: 'available' } as const
```
