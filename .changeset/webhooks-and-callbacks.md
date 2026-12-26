---
'@kubb/plugin-ts': minor
'@kubb/plugin-zod': minor
'@kubb/plugin-faker': minor
---

Generate types, schemas, and mocks for OpenAPI webhooks and callbacks, the requests an API sends to you.

`@kubb/plugin-ts`, `@kubb/plugin-zod`, and `@kubb/plugin-faker` write them like an operation's, such as `PostNewPetBody`, `postNewPetBodySchema`, and `createPostNewPetBody`. Client, hook, and MSW plugins skip webhooks and callbacks.
