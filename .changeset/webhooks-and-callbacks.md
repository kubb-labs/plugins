---
'@kubb/plugin-ts': minor
'@kubb/plugin-zod': minor
'@kubb/plugin-faker': minor
'@kubb/plugin-client': minor
'@kubb/plugin-fetch': minor
'@kubb/plugin-axios': minor
'@kubb/plugin-ky': minor
---

Generate code for OpenAPI webhooks and operation callbacks, the requests an API sends to you:

- `@kubb/plugin-ts` writes a types file per webhook and callback, with types such as `PostNewPetBody` and `PostNewPetHeaders`. These files are written whatever `operations` says.
- `@kubb/plugin-zod` writes their schemas, such as `postNewPetBodySchema`.
- `@kubb/plugin-faker` writes their factories, such as `createPostNewPetBody`.
- `@kubb/plugin-client`, `@kubb/plugin-fetch`, `@kubb/plugin-axios`, and `@kubb/plugin-ky` write a function per webhook and callback, such as `parsePostNewPet(request)`. It reads a web `Request` your server received into the typed `body` and `headers`, validates them when `validator` is set, and also returns the request text as `rawBody` for a signature check. The resolver's new `webhookName` names the function.

Names follow the `operationId`, like an operation's. Without one, a webhook is named `<method>_<name>` and a callback `<operationId>_<name>_<method>`. Hook and MSW plugins skip webhooks and callbacks.

This needs a Kubb release that reads webhooks and callbacks into the AST.
