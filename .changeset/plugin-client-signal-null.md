---
"@kubb/plugin-client": patch
---

Leave `signal` out of `toRequestInit` when the request has none, instead of setting it to `null`. React Native types `RequestInit.signal` without `null`, so the generated client failed type checking there.
