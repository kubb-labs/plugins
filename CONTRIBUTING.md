# Contributing to Kubb plugins

This repository is home to both official and community plugins for [Kubb](https://kubb.dev), which turns your API spec into type-safe code. We welcome contributions, and there are a few ways to get involved:

- Found a bug? File it in the [issue tracker](https://github.com/kubb-labs/plugins/issues).
- Have an idea for a plugin or improvement? [Open an issue](https://github.com/kubb-labs/plugins/issues/new) to share it.
- Need help? Ask the community on [Discord](https://discord.gg/shfBFeczrm).

Please read our [Code of Conduct](https://github.com/kubb-labs/.github/blob/main/CODE_OF_CONDUCT.md) before participating. Search the [issue tracker](https://github.com/kubb-labs/plugins/issues) before opening a new issue or PR. For significant changes, open an issue first and wait for maintainer feedback. Small fixes (typos, docs, tests) can go straight to a PR.

Read our [AI Contribution Policy](./AI_POLICY.md) before you use AI tools to contribute.

## Prerequisites

- Node.js 22.22 or newer
- pnpm 11 or newer. The repo pins a version in `packageManager`, so the easiest way to match it is `corepack enable` and let Corepack pick the right pnpm
- Git

## Getting started

Fork the repo, then clone your fork and install:

```bash
gh repo fork kubb-labs/plugins --clone   # or: git clone https://github.com/kubb-labs/plugins.git
cd plugins
pnpm install
pnpm build
```

`pnpm build` compiles every plugin with tsdown so the examples and tests resolve local versions.

## The Kubb ecosystem

Kubb spans a few repositories. Knowing where code lives saves time:

- [kubb-labs/kubb](https://github.com/kubb-labs/kubb) is the core. It holds the engine that runs the plugin system, the OpenAPI adapter, the AST and JSX renderer, the CLI, and the MCP server. The plugin APIs you build against live here.
- [kubb-labs/plugins](https://github.com/kubb-labs/plugins) (this repo) holds the official plugins and a runnable example per plugin. Work here on a specific generator or to add a new plugin.

## What is inside this repo

```
plugins/
├── packages/                # The plugins themselves
│   ├── plugin-ts/           # TypeScript types and interfaces
│   ├── plugin-client/       # Typed operations for a client you own, and the runtime the client plugins share
│   ├── plugin-axios/        # Type-safe HTTP client based on axios
│   ├── plugin-fetch/        # Type-safe HTTP client based on the Fetch API
│   ├── plugin-ky/           # Type-safe HTTP client based on Ky
│   ├── plugin-react-query/  # TanStack Query hooks for React
│   ├── plugin-vue-query/    # TanStack Query hooks for Vue
│   ├── plugin-swr/          # SWR hooks
│   ├── plugin-zod/          # Zod schemas
│   ├── plugin-valibot/      # Valibot schemas
│   ├── plugin-faker/        # Faker mock data
│   ├── plugin-msw/          # MSW handlers
│   ├── plugin-cypress/      # Cypress tests
│   ├── plugin-redoc/        # ReDoc documentation
│   └── plugin-mcp/          # MCP integration
├── internals/               # Shared, non-published helpers
│   ├── ast/                 # The `ast` namespace: `@kubb/ast` plus helpers only plugins need
│   ├── client/              # Client selection helpers for the query and MCP plugins
│   ├── shared/              # Operation, schema and resolver builders used across packages
│   ├── tanstack-query/      # Shared TanStack Query utilities
│   └── utils/               # General utilities
├── examples/                # A runnable project per plugin
├── tests/                   # End-to-end, performance, and version-specific suites
├── schemas/                 # OpenAPI specs used for testing
├── configs/                 # Shared build and test configuration
└── assets/                  # Static assets
```

Most plugins under `packages/` follow the same shape: `src/plugin.ts` defines the plugin, `src/templates/` holds the templates that write each file (`defineTemplate` from `@kubb/kit`), `src/components/` holds JSX-renderer components, and each test sits next to the file it tests. A few are leaner, like the client plugins (`plugin-axios`, `plugin-fetch`, `plugin-ky`) that build on `@kubb/plugin-client`, and `plugin-redoc`, which is a single `redoc.ts` with no `templates/` or `components/`.

## Tech stack

| Tool                                                   | Purpose                                                 |
| ------------------------------------------------------ | ------------------------------------------------------- |
| [TypeScript](https://www.typescriptlang.org/)          | Language (strict, ESM source, published as ESM and CJS) |
| [pnpm](https://pnpm.io/)                               | Package manager with workspaces                         |
| [Turborepo](https://turbo.build/)                      | Monorepo task runner                                    |
| [tsdown](https://github.com/sxzz/tsdown)               | Bundler                                                 |
| [Vitest](https://vitest.dev/)                          | Testing                                                 |
| [oxlint](https://oxc.rs/docs/guide/usage/linter.html)  | Linter                                                  |
| [oxfmt](https://github.com/oxc-project/oxfmt)          | Formatter                                               |
| [Changesets](https://github.com/changesets/changesets) | Versioning                                              |
| [GitHub Actions](https://github.com/features/actions)  | CI/CD                                                   |

## Commands

```bash
pnpm build               # Build all plugins
pnpm generate            # Regenerate every example against local plugins
pnpm test                # Run all tests once
pnpm test:watch          # Run tests in watch mode
pnpm test:bench          # Performance benchmarks
pnpm test:registry       # Check every test file has a registry entry
pnpm typecheck           # Type-check the plugins
pnpm typecheck:examples  # Type-check the examples
pnpm lint                # Lint with oxlint
pnpm lint:fix            # Lint and auto-fix
pnpm format              # Format with oxfmt
pnpm changeset           # Create a changeset
```

To run a single plugin's tests:

```bash
pnpm vitest run --config ./configs/vitest.config.ts packages/plugin-ts
pnpm vitest run --config ./configs/vitest.config.ts -u packages/plugin-ts   # update snapshots
```

### Option cases

Each plugin's option tests live in its `kubb-extension.json`, under `blueprint.cases`. A case is one whole build: an
`input`, the `adapter`, the config's `output` options, the `plugins`, and an `expected` folder in
`packages/<plugin>/fixtures/expected/<name>/`. `tests/3.0.x/blueprints.test.ts` builds every case and compares the files
in the top-level folders `expected` holds, so a changed, missing or extra file fails:

```json [packages/plugin-swr/kubb-extension.json]
{
  "blueprint": {
    "cases": [
      {
        "name": "queryDisabled",
        "input": "../../schemas/3.0.x/petStore.yaml",
        "adapter": { "name": "adapter-oas", "options": { "validate": false, "enums": "root" } },
        "output": { "barrel": false },
        "plugins": [{ "name": "plugin-ts" }, { "name": "plugin-axios" }, { "name": "plugin-swr", "options": { "query": false } }],
        "expected": "fixtures/expected/queryDisabled"
      }
    ]
  }
}
```

To add a case, add its entry and run the runner with `-u`: a new case writes every generated file, so delete the
folders other plugins own. A case whose options hold a function goes in `tests/3.0.x/functionOptions.test.ts`.

```bash
pnpm vitest run --config ./configs/vitest.config.ts -u tests/3.0.x/blueprints.test.ts -t "plugin-swr blueprint"
```

### Test registry

Every committed test file is listed in `configs/test-registry.json` with one sentence that says why it earns its CI time.
A test stays when it covers a golden path a user reaches, pins a shipped bug, or checks branchy logic a golden-path test
would miss. Tests that assert mock call counts, cover a trivial helper, or repeat another file's coverage are deleted
instead of registered. `pnpm test:registry` fails CI when a test file has no entry or an entry points at a deleted file.
When you add a test, add its line to the registry in the same PR.

## Development workflow

1. Create a branch from `main`.
2. Make your change, with tests for new behavior.
3. Build and verify locally with `pnpm build && pnpm typecheck && pnpm test`.
4. Regenerate examples with `pnpm generate` after a plugin change, then fix style with `pnpm format && pnpm lint:fix`.

## Plugin options and docs

A plugin's docs ship inside its package, in `packages/<name>/docs/`. The registry reads the folder from the npm tarball, and kubb.dev renders it at `https://kubb.dev/extensions/kubb-labs/<name>`:

- `docs/overview.md` (required) opens with a short lead on what the plugin does, then has `## Setup`, `## Options worth knowing`, and `## Example` with a `kubb.config.ts`. It has no `## See also` section and no install commands, because kubb.dev adds the install steps and the dependency list to the page.
- `docs/options.md` documents every option. It opens with an "Options overview" table with "Option", "Purpose", and "Default" columns. It lists nested settings too. Each row uses the full option path and links to its detail heading. Rows for the shared options (`output`, `group`, `include`, `exclude`, `override`, `resolver`, `macros`) link to `https://kubb.dev/docs/5.x/reference/plugin-options#<option>` and give only the plugin's default.
- "Option details" follows the table and covers only the plugin's own options. Keep existing heading anchors. Under each heading, a table lists the type, whether the option is required, and the default when there is one. Keep long types out of the overview table, escape `|` in table cells, and keep usage examples and generated output below the table.
- `docs/guides/<id>.md` holds one how-to guide per file, listed in file name order.
- Each file starts with a `# Title` and a one-paragraph description, with no frontmatter. Links are absolute (`https://kubb.dev/...`) and there is no raw HTML.
- Registry metadata (display name, category, icon, maintainers, dependencies, runtime dependencies, compatibility) lives in `kubb-extension.json`. If the generated code imports a library, list it under `runtimeDependencies` with a range inside the plugin's optional peer range. Leave out libraries a project keeps in `devDependencies`, such as `msw`, `cypress`, and `@faker-js/faker`.
- When a change here adds, removes, or alters an option, update `docs/options.md` in the same PR.
- A documented option must exist in the plugin's `Plugin<Name>Options` type in `src/types.ts` and be honored in `src/plugin.ts`. Keep documented defaults in step with the destructuring defaults in `plugin.ts`.

## Adding a plugin

Plugins live under `packages/plugin-<name>/` and follow this layout:

```
packages/plugin-<name>/
├── src/
│   ├── index.ts        # Public API
│   ├── plugin.ts       # Plugin definition
│   ├── components/     # JSX components
│   ├── templates/      # Templates that write the files
│   └── *.test.ts(x)    # Unit tests
├── docs/               # kubb.dev pages: overview.md, options.md, guides/
├── kubb-extension.json # Registry metadata
├── package.json
├── tsconfig.json       # extends ../../tsconfig.json
├── tsdown.config.ts
```

After scaffolding, add a runnable example under `examples/`, add tests in `src/`, and open a PR with a changeset.

## Opening a pull request

1. Run the full check locally first, in this order:

   ```bash
   pnpm format && pnpm lint:fix
   pnpm typecheck
   pnpm test
   pnpm generate    # update generated examples after a plugin change
   ```

2. Add a changeset for any change that affects a published package (see below).
3. Commit with [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `perf:`.
4. Push your branch and open a PR against `main`, then fill out the template.

### Changesets

Changesets drive versioning and the changelog. When your change affects a published package, run:

```bash
pnpm changeset
```

Pick the packages you changed, choose the bump (patch for fixes, minor for features, major for breaking changes), and write a short summary aimed at users. Commit the generated file under `.changeset/`. Docs-only or internal changes that touch no published package do not need one.

## Releasing

This section covers what happens after a PR with a changeset merges. Contributors don't need it, but maintainers do.

Merging a changeset into `main` queues or updates the "Version Packages" PR, opened automatically by the release workflow (`.github/workflows/release.yml`). Merging that PR triggers the release job, which stages every changed package with `pnpm stage publish` (npm's staged publishing). A staged package is not installable yet. Nothing becomes public until a maintainer approves it.

To approve a release:

1. A maintainer with npm publish access and two-factor authentication runs `npm stage approve` (or approves from npmjs.com) for each staged package.
2. The same maintainer approves the `promote` job's environment review on the workflow run in the Actions tab.
3. The `promote` job then verifies the versions are actually live on npm, tags the released versions, and creates a GitHub Release, and only then dispatches the content refresh to [kubb-labs/platform](https://github.com/kubb-labs/platform).

Packages in this repo version and changelog independently (see the empty `fixed` and `linked` groups in `.changeset/config.json`), so a release here creates one GitHub Release per staged package, tagged `<package>@<version>`, with notes taken from that package's own `CHANGELOG.md`. This differs from [kubb-labs/kubb](https://github.com/kubb-labs/kubb), where every package shares one fixed version and a release covers all of them combined. The `release` and `promote` steps come from the shared [kubb-labs/config](https://github.com/kubb-labs/config) actions (`.github/actions/release` and `.github/actions/promote`); this repo simply never sets the `promote` action's `release-mode` input to `combined`.

If a staged version turns out to be wrong, reject it with `npm stage reject` instead of approving it. Nothing downstream fires for a rejected version.

Reviewers for the `promote` job's environment are managed on GitHub, under the repository's Settings > Environments > `npm-release-approval` (this is separate from npm's own settings on npmjs.com).

Canary releases are the one exception to this flow. Every push to `main` stamps each package to its own unique `-canary.<timestamp>` version and publishes it under the `canary` dist-tag directly, without staging, so canary installs stay immediate and automatic. See the comment above the `Publish canary` step in `release.yml` for why this is safe to leave unstaged.
