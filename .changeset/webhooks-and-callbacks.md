---
'@kubb/plugin-ts': minor
'@kubb/plugin-zod': minor
'@kubb/plugin-faker': minor
---

Generate code for OpenAPI webhooks and operation callbacks, the requests an API sends to you:

- `@kubb/plugin-ts` writes a types file per webhook and callback, with types such as `PostNewPetBody` and `PostNewPetHeaders`. These files are written whatever `operations` says.
- `@kubb/plugin-zod` writes their schemas, such as `postNewPetBodySchema`.
- `@kubb/plugin-faker` writes their factories, such as `createPostNewPetBody`.

Names follow the `operationId`, like an operation's. Without one, a webhook is named `<method>_<name>` and a callback `<operationId>_<name>_<method>`. Client, hook, and MSW plugins skip webhooks and callbacks.

This needs a Kubb release that reads webhooks and callbacks into the AST.
