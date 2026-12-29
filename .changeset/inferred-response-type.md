---
'@kubb/plugin-zod': patch
'@kubb/plugin-valibot': patch
---

Write the `inferred` response type of an operation that declares no responses, so the hooks can import it.

```diff
+ export const listPetsResponseSchema = z.unknown()
+ export type ListPetsResponseSchemaType = z.infer<typeof listPetsResponseSchema>
```
