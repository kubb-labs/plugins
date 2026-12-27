import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getRelativePath } from '@internals/utils'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { ast, type Config, defineMacro, Diagnostics, type KubbHooks, fsStorage } from 'kubb/kit'
import { parserTs } from '@kubb/parser-ts'
import { pluginTs } from '@kubb/plugin-ts'
import { describe, expect, test } from 'vitest'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const version = '3.0.x'

type BuildConfig = Omit<Config, 'plugins'> & { plugins: unknown }

const configs: Array<{ name: string; config: BuildConfig }> = [
  // ─── group ───────────────────────────────────────────────────────────────
  {
    /**
     * Regression: operations with no tags + operationIds containing
     * version-like dots (e.g. v2025.0) that should not be split into path segments.
     */
    name: 'noTagsDotOperationId',
    config: {
      root: __dirname,
      input: '../../schemas/3.0.x/noTagsDotOperationId.yaml',
      output: { path: './gen', barrel: false },
      adapter: adapterOas({ validate: false, enums: 'root' }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins: [
        pluginTs({
          output: { path: './types', mode: 'directory', barrel: false },
          group: { type: 'tag' },
        }),
      ],
    },
  },

  // ─── discriminator ───────────────────────────────────────────────────────
  {
    // Regression: `Cat & { petType: 'cat' }` is `never` when `petType` is a TypeScript enum.
    name: 'discriminatorSharedEnum',
    config: {
      root: __dirname,
      input: '../../schemas/3.0.x/discriminatorSharedEnum.yaml',
      output: { path: './gen', barrel: false },
      adapter: adapterOas({ validate: false }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins: [
        pluginTs({
          output: { path: './types', mode: 'directory', barrel: false },
          enum: { type: 'enum' },
        }),
      ],
    },
  },

  // ─── exclude / include ───────────────────────────────────────────────────
  {
    name: 'excludeByOperationId',
    config: {
      root: __dirname,
      input: '../../schemas/3.0.x/petStore.yaml',
      output: { path: './gen', barrel: false },
      adapter: adapterOas({ validate: false, enums: 'root' }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins: [
        pluginTs({
          output: { path: './types', mode: 'directory', barrel: false },
          exclude: [
            { type: 'operationId', pattern: 'addPet' },
            { type: 'operationId', pattern: 'deletePet' },
          ],
        }),
      ],
    },
  },
  {
    name: 'includeByTag',
    config: {
      root: __dirname,
      input: '../../schemas/3.0.x/petStore.yaml',
      output: { path: './gen', barrel: false },
      adapter: adapterOas({ validate: false, enums: 'root' }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins: [
        pluginTs({
          output: { path: './types', mode: 'directory', barrel: false },
          include: [{ type: 'tag', pattern: 'pet' }],
        }),
      ],
    },
  },

  // ─── macros ──────────────────────────────────────────────────────────────
  {
    // Regression: the types that use a renamed enum imported `ApiPetType`, while its file exports `ApiPetTypeKey`.
    name: 'macroRenamesEnum',
    config: {
      root: __dirname,
      input: '../../schemas/3.0.x/discriminatorSharedEnum.yaml',
      output: { path: './gen', barrel: false },
      adapter: adapterOas({ validate: false }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins: [
        pluginTs({
          output: { path: './types', mode: 'directory', barrel: false },
          macros: [
            defineMacro({
              name: 'rename-pet-type',
              schema(node) {
                if (node.name === 'PetType' && node.type === 'enum') return { ...node, name: 'ApiPetType' }
                return ast.ref.getName(node) === 'PetType' ? { ...node, targetName: 'ApiPetType' } : undefined
              },
            }),
          ],
        }),
      ],
    },
  },
]

describe(`plugin-ts options ${version}`, () => {
  test.each(configs)('config testing with config as $name', async ({ name, config }) => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `kubb-test-${name}-`))
    const output = path.join(tmpDir, name)
    const { files, diagnostics } = await createKubb(
      {
        ...config,
        output: {
          ...config.output,
          path: output,
        },
      } as Config,
      {
        hooks: new Hookable<KubbHooks>(),
      },
    ).safeBuild()

    expect(files.length).toBeGreaterThan(0)
    expect(Diagnostics.hasError(diagnostics)).toBe(false)

    for (const file of files) {
      const fileContent = await fs.readFile(file.path, 'utf-8')
      await expect(fileContent).toMatchFileSnapshot(path.join(__dirname, '__snapshots__', 'pluginTs', name, getRelativePath(output, file.path)))
    }

    await fs.rm(tmpDir, { recursive: true, force: true })
  })
})
