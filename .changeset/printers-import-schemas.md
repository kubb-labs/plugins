---
'@kubb/plugin-faker': patch
'@kubb/plugin-ts': patch
'@kubb/plugin-valibot': patch
'@kubb/plugin-zod': patch
---

Import each schema in the printer that prints its name, so Kubb 5.45.0 no longer warns about `resolver.imports`.

- A `printer.nodes` handler that prints a schema name without its import works until v6 and shows how to add it.
