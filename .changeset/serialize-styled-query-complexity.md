---
'@kubb/plugin-client': patch
'@kubb/plugin-axios': patch
'@kubb/plugin-fetch': patch
'@kubb/plugin-ky': patch
---

Split `serializeStyledQuery` in the generated `.kubb/serializers/queryStyles.ts`, so a project that checks its generated code with Fallow no longer fails on its cognitive complexity of 18, above the limit of 15. The query string stays the same for every OpenAPI style and `explode` value.
