---
'@kubb/plugin-client': patch
'@kubb/plugin-axios': patch
'@kubb/plugin-fetch': patch
'@kubb/plugin-ky': patch
---

Send each multipart part with the `encoding.contentType` of its property, such as `text/csv`, not only JSON parts.

- Labels every item of an array, and a `Blob` or `File` without a type of its own.
- Sends plain fields for a list of types or a wildcard, and for text with `text/plain`.

```diff
- Content-Disposition: form-data; name="rows"
+ Content-Disposition: form-data; name="rows"; filename="blob"
+ Content-Type: text/csv
```
