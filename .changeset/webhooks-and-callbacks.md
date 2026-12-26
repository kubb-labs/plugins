---
'@kubb/plugin-ts': minor
'@kubb/plugin-zod': minor
'@kubb/plugin-faker': minor
'@kubb/plugin-client': minor
'@kubb/plugin-fetch': minor
'@kubb/plugin-axios': minor
'@kubb/plugin-ky': minor
---

Generate code for OpenAPI webhooks and callbacks, the requests an API sends to you.

- `@kubb/plugin-ts`, `@kubb/plugin-zod`, and `@kubb/plugin-faker` write their types, schemas, and mocks, such as `PostNewPetBody`.
- The client plugins write a function such as `parsePostNewPet(request)`. It reads a web `Request` into the typed `body` and `headers`, validated when `validator` is set, and returns the text as `rawBody` for a signature check.

Hook and MSW plugins skip webhooks and callbacks.
