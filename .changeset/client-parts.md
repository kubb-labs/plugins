---
'@kubb/plugin-client': patch
---

Add `clientParts`, which returns everything a client plugin registers. It replaces `setupClient`, which works until v6.

```diff
- setupClient({ resolved, client })
- setOptions(resolved)
+ return clientParts({ config, resolved, client })
```
