---
'@kubb/plugin-ts': minor
'@kubb/plugin-zod': minor
'@kubb/plugin-faker': minor
---

Generate types, schemas, and mocks for OpenAPI webhooks and callbacks, the requests an API sends to you.

They are named like an operation's output, such as `PostNewPetBody`, `postNewPetBodySchema`, and `createPostNewPetBody`. Client, hook, and MSW plugins skip webhooks and callbacks.
