---
'@kubb/plugin-zod': patch
'@kubb/plugin-valibot': patch
---

When every member of a `oneOf` only lists `required` keys, keep the members open. Such a member checks which keys are present, not the shape of the value, so the strict member rejected every other key. A `not` over "some field set, but not exactly one", which protobuf converters write for a oneof of more than four fields, then rejected valid values such as `{ id: 'x', a: 'y' }`. A value must still have the keys of exactly one member, which both plugins check on the raw input, except next to inline sibling properties, where the `oneOf` prints as before.

```yaml
oneOf:
  - required: [a]
  - required: [b]
```

```diff
- z.union([z.strictObject({ a: z.unknown() }), z.strictObject({ b: z.unknown() })])
+ z.unknown().refine((value) => …, { message: "Value must match exactly one schema", abort: true }).pipe(z.union([z.unknown().refine((value) => …).pipe(z.object({ a: z.unknown() })), z.unknown().refine((value) => …).pipe(z.object({ b: z.unknown() }))]))
```
