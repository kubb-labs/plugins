---
'@kubb/plugin-ts': patch
---

A `printer.nodes` handler that returns a TypeScript compiler node now prints through `print` from `@kubb/kit`, so `@kubb/plugin-ts` no longer needs `@kubb/parser-ts`. Kubb removed parsers and prints TypeScript itself. Remove `@kubb/parser-ts` from your project and set `output.extension` in place of `parserTs({ extension })`.
