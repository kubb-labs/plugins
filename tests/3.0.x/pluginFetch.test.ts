import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { type Config, Diagnostics, fsStorage, type KubbHooks } from 'kubb/kit'
import { pluginBarrel } from '@kubb/plugin-barrel'
import { pluginFetch } from '@kubb/plugin-fetch'
import { parserTs } from '@kubb/parser-ts'
import { pluginTs } from '@kubb/plugin-ts'
import { describe, expect, test } from 'vitest'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const version = '3.0.x'

describe(`plugin-fetch options ${version}`, () => {
  test('Node imports the client runtime with .ts specifiers', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `kubb-test-fetch-ts-extension-`))
    const output = path.join(tmpDir, 'gen')
    const { diagnostics } = await createKubb(
      {
        root: __dirname,
        input: '../../schemas/3.0.x/petStore.yaml',
        output: { path: output, barrel: false },
        adapter: adapterOas({ validate: false, enums: 'root' }),
        parsers: [parserTs({ extension: { '.ts': '.ts' } })],
        reporters: [],
        storage: fsStorage(),
        plugins: [pluginTs({ output: { path: './types', barrel: false } }), pluginFetch({ output: { path: './clients', barrel: false } })],
      } as Config,
      { hooks: new Hookable<KubbHooks>() },
    ).safeBuild()

    expect(Diagnostics.hasError(diagnostics)).toBe(false)

    const clientPath = path.join(output, '.kubb/client.ts')
    expect(await fs.readFile(clientPath, 'utf-8')).toContain("from './core.ts'")
    expect(await fs.readFile(path.join(output, '.kubb/core.ts'), 'utf-8')).toContain("from './serializers.ts'")

    const result = spawnSync(
      process.execPath,
      ['--experimental-strip-types', '--input-type=module', '-e', `await import(${JSON.stringify(pathToFileURL(clientPath).href)})`],
      { encoding: 'utf8' },
    )
    expect(result.status, result.stderr).toBe(0)

    await fs.rm(tmpDir, { recursive: true, force: true })
  })

  test.each([
    {
      name: 'literal',
      baseURL: 'https://petstore3.swagger.io/api/v3',
      expected: 'defaultConfig: ClientConfig = { baseURL: "https://petstore3.swagger.io/api/v3", ',
    },
    {
      name: 'template',
      baseURL: '${import.meta.env.VITE_API_SERVER}',
      expected: 'defaultConfig: ClientConfig = { baseURL: `${import.meta.env.VITE_API_SERVER}`, ',
    },
  ])('emits $name baseURL in the client config', async ({ name, baseURL, expected }) => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `kubb-test-fetch-base-url-${name}-`))
    const output = path.join(tmpDir, 'gen')
    const { files, diagnostics } = await createKubb(
      {
        root: __dirname,
        input: '../../schemas/3.0.x/petStore.yaml',
        output: { path: output, barrel: false },
        adapter: adapterOas({ validate: false, enums: 'root' }),
        parsers: [parserTs()],
        reporters: [],
        storage: fsStorage(),
        plugins: [
          pluginTs({ output: { path: './types', barrel: false, mode: 'directory' } }),
          pluginFetch({
            output: { path: './clients', barrel: false, mode: 'directory' },
            baseURL,
          }),
        ],
      } as Config,
      { hooks: new Hookable<KubbHooks>() },
    ).safeBuild()

    expect(files.length).toBeGreaterThan(0)
    expect(Diagnostics.hasError(diagnostics)).toBe(false)

    const clientRuntime = files.find((file) => file.path === path.join(output, '.kubb/config.ts'))
    expect(clientRuntime).toBeDefined()

    const source = await fs.readFile(clientRuntime!.path, 'utf-8')
    expect(source).toContain(expected)
    if (name === 'template') expect(source).not.toContain('baseURL: "${import.meta.env.VITE_API_SERVER}"')

    await fs.rm(tmpDir, { recursive: true, force: true })
  })

  // The petstore tag `pet` and schema `Pet` share a name. With the barrel middleware active, the
  // root `index.ts` re-exports both, so the generated sdk class must be `PetClient` to avoid a
  // TS2300 duplicate-identifier error. Asserted on the barrel string so it stays robust across
  // environments.
  test('sdk classes keep a distinct name from schema models in the barrel', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `kubb-test-fetch-barrel-`))
    const output = path.join(tmpDir, 'gen')
    const { files, diagnostics } = await createKubb(
      {
        root: __dirname,
        input: '../../schemas/3.0.x/petStore.yaml',
        output: { path: output, barrel: { type: 'named' } },
        adapter: adapterOas({ validate: false, enums: 'root' }),
        parsers: [parserTs()],
        reporters: [],
        storage: fsStorage(),
        plugins: [
          pluginBarrel(),
          pluginTs({ output: { path: './types', barrel: { type: 'named' }, mode: 'directory' } }),
          pluginFetch({ output: { path: './clients', barrel: { type: 'named' }, mode: 'directory' }, sdk: {} }),
        ],
      } as Config,
      { hooks: new Hookable<KubbHooks>() },
    ).safeBuild()

    expect(Diagnostics.hasError(diagnostics)).toBe(false)

    const rootBarrel = files.find((file) => file.path === path.join(output, 'index.ts'))
    expect(rootBarrel).toBeDefined()
    const source = await fs.readFile(rootBarrel!.path, 'utf-8')

    expect(source).toContain('PetClient')
    expect(source).toContain("export * from './.kubb/client'")
    expect(source).toContain("export type { Pet } from './types/Pet'")
    expect(source).not.toMatch(/export \{ Pet \}/)

    await fs.rm(tmpDir, { recursive: true, force: true })
  })
})
