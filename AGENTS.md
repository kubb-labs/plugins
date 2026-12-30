# AGENTS.md

Kubb is a plugin-based code-generation toolkit for generating TypeScript, React-Query, Zod, Faker.js, MSW and more from OpenAPI specifications.

## High-level architecture

This repository contains the plugin ecosystem for Kubb, organized around:

- Plugin system: modular code generators (TypeScript, Client, React-Query, Vue-Query, Zod, Faker, MSW, Cypress, ReDoc, MCP)
- Shared utilities and helpers used across plugins
- Test suites and working examples

## Project structure and commands

The full folder structure, repository setup, and commands live in
[CONTRIBUTING.md](CONTRIBUTING.md).

## Repository setup

| Aspect          | Choice                                                  |
| --------------- | ------------------------------------------------------- |
| Monorepo        | pnpm workspaces + Turborepo                             |
| Module system   | ESM source (`type: "module"`), published as ESM and CJS |
| Node version    | 22                                                      |
| Package manager | pnpm 11+                                                |
| Linter          | oxlint                                                  |
| Formatter       | oxfmt                                                   |
| Bundler         | tsdown                                                  |
| Tests           | Vitest                                                  |
| Versioning      | Changesets                                              |
| CI/CD           | GitHub Actions                                          |

## Plugin ecosystem

### Plugin packages

Each plugin in the `packages/` directory follows a consistent structure:

- `src/components/` - JSX-renderer components
- `src/templates/` - Templates (`defineTemplate`) that write the plugin's files
- `src/printers/` - Schema printers, in the plugins that print schemas
- `src/resolvers/` - The resolver that names files and exports
- `*.test.ts` and `*.test.tsx` next to the file they test
- `docs/` - kubb.dev pages (overview, options, guides)
- `kubb-extension.json` - Registry metadata
- `package.json` - Plugin metadata

### Shared utilities

The `internals/` directory provides shared utilities:

- `ast` holds the AST helpers only plugins need, such as `http.getRequestGroups`. Import `ast` itself from `@kubb/kit`
- `shared` holds the operation, schema and resolver builders several plugins use
- `client` holds the helpers that let the query and MCP plugins find the registered client plugin
- `tanstack-query` holds shared TanStack Query utilities
- `utils` holds general utility functions

### Kubb versions

One release of every plugin runs on Kubb v5 (5.45.2 or later) and on v6 (from `6.0.0-beta.1`). This repository builds and tests on v5.

- Import from `@kubb/kit` and `@kubb/renderer-jsx`, never from `kubb/kit` or `kubb/jsx`. The build (`configs/projectKubb.ts`) makes the published plugin load them through the project's `kubb`, or without `kubb` on their own. So a plugin runs on the Kubb version of the project in every package manager, also with only `@kubb/core` installed.
- List `kubb`, `@kubb/kit`, and `@kubb/adapter-oas` as optional peers with `catalog:peers`, and the first two in `devDependencies` with `catalog:`. A plugin with JSX templates does the same with `@kubb/renderer-jsx`. The declarations need the matching `imports` in `package.json`.
- Never list them in `dependencies`: pnpm and Yarn can then install the other major inside the plugin, and the build fails. Never make them required peers: `kubb` then installs the CLI, Studio, and bundler integrations in projects that only use `@kubb/core` ([#1312](https://github.com/kubb-labs/plugins/issues/1312)), and Yarn Plug'n'Play fails until a project lists the other packages itself.
- Keep `compatibility.kubb` in every `kubb-extension.json` equal to the `peers` catalog in `pnpm-workspace.yaml`.
- Leave out APIs that [v6 removes](https://kubb.dev/docs/5.x/reference/deprecations).
- To test against a local v6, uncomment `overrides` in `pnpm-workspace.yaml` and run `pnpm install --no-frozen-lockfile`. Do not commit those changes.

### Plugin docs and metadata

Each plugin ships its docs in `packages/<name>/docs/`. The registry reads the folder from the npm tarball, and [kubb.dev](https://kubb.dev) renders it at `https://kubb.dev/extensions/kubb-labs/<name>`.

- `docs/overview.md` (required): a short lead on what the plugin does, then `## Setup`, `## Options worth knowing`, and `## Example` with `kubb.config.ts`. No `## See also` and no install commands, because kubb.dev adds the install steps and the dependency list to the page.
- `docs/options.md`: every option. Under each option's heading, put its description, then this table. Leave out the `Default` row when the option has no default.

  ```md
  |          |               |
  | -------- | ------------- |
  | Type     | `string`      |
  | Required | `false`       |
  | Default  | `'docs.html'` |
  ```

  When an option takes a fixed set of values, add a field per value after the table:

  ```md
  ::field-group

  :::field{name="'data'"}
  Resolves to the success body.
  :::

  ::
  ```

- `docs/guides/<id>.md`: one how-to guide per file, in file name order.
- Every file starts with a `# Title` line and a one-paragraph description. Use no frontmatter or raw HTML, and write links as absolute `https://kubb.dev/...` URLs.
- Registry metadata (display name, category, icon, maintainers, dependencies, runtime dependencies, compatibility) lives in `kubb-extension.json`. If the generated code imports a library, list it under `runtimeDependencies` with a range inside the plugin's optional peer range. Leave out libraries a project keeps in `devDependencies`, such as `msw`, `cypress`, and `@faker-js/faker`.

> [!IMPORTANT]
> **Changing a plugin's options? Update `packages/<name>/docs/options.md` in the same PR.**
>
> A documented option must exist in the plugin's `Plugin<Name>Options` type in `src/types.ts` and be honored in `src/plugin.ts`. Keep the documented defaults matching the destructuring defaults in `plugin.ts`.

### Examples and tests

- Examples are working projects for each plugin (fetch, TypeScript, React-Query, Vue-Query, Zod, MSW, Faker, Cypress, custom generators)
- Tests cover e2e, performance, and version-specific suites
- Schemas are OpenAPI definitions for testing

## How agents read this repo

`AGENTS.md` is the canonical instruction file. Local skills live in `.claude/skills/` (open
`SKILL.md` format, cross-provider). Shared skills, convention rules, `/create-pr`,
`/create-changeset`, `/create-branch`, `/create-issue`, the `code-reviewer` subagent, and the
`house` output style come from the `agents` plugin
([stijnvanhulle/agents](https://github.com/stijnvanhulle/agents)). Claude Code loads it from
this repo's `.claude/settings.json`. Install `agents@stijnvanhulle` for Cursor and Codex.
