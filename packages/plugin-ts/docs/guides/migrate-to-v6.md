# Migrate to v6

v6 of `@kubb/plugin-ts` writes each operation's types inline where clients, hooks, and mocks use them, instead of in a types file per operation. Only code that imports an operation type, such as `AddPetResponses`, needs an edit.

## Upgrade steps

::steps{level="3"}

### Upgrade the packages

Upgrade `kubb` and `@kubb/plugin-ts` together. The plugin needs Kubb 5.46 or later:

```bash
npm install --save-dev kubb@latest @kubb/plugin-ts@6
```

### Regenerate and type-check

Regenerating removes the per-operation type files. The type check then lists each import of a removed type:

```bash
npx kubb generate
npx tsc --noEmit
```

### Fix each error

Find it in [What to change](#what-to-change). The [behavior changes](#behavior-changes) compile without errors.

::

## What to change

To keep the v5 output, set `operations: 'export'`. Otherwise:

| You used                                                            | Now                                                                                                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| An operation type, such as `AddPetOptions` or `GetPetByIdStatus200` | Import the schema type, such as `Pet`, or set [`operations: 'export'`](https://kubb.dev/extensions/kubb-labs/plugin-ts/options#operations). |
| A responses type in `isResponseError<GetPetByIdResponses>(error)`   | Set `operations: 'export'`. Inline mode has no named responses type.                                                                        |
| A per-operation file, such as `types/pet/AddPet.ts`                 | Removed. Set `operations: 'export'` to write it again.                                                                                      |
| The `examples` option of a custom printer                           | Removed.                                                                                                                                    |

## Behavior changes

| Area     | Change in v6                                                                                                                              |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Output   | A single output file (`output: { path: 'types.ts' }`) still exports operation types.                                                      |
| Names    | An inlined schema whose name the file already uses gets an alias, such as `Options2` next to `Options` or `Response2` next to `Response`. |
| Enums    | An enum declared inside an operation becomes a literal union in inline mode.                                                              |
| Headers  | A status code with an earlier code's headers aliases them: `ListPetsStatus429Headers = ListPetsStatus200Headers`.                         |
| Comments | Property comments drop the `@type` tag, such as `@type integer \| undefined`. Only properties carry `@example`.                           |
