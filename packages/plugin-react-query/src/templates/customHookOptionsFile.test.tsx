import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { ast } from '@internals/ast'
import { resolverClient } from '@kubb/plugin-client'
import type { ClientResolvedOptions } from '@kubb/plugin-client'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { mutationKeyTransformer, queryKeyTransformer } from '@internals/tanstack-query'
import { resolverReactQuery } from '../resolvers/resolverReactQuery.ts'
import type { PluginReactQuery } from '../types.ts'
import { customHookOptionsFileOperations } from './customHookOptionsFile.tsx'
import { createMockedAdapter, createMockedPlugin, createMockedPluginDriver, createMultiPluginDriver, renderTemplate, testConfig } from '#mocks'

function createOptions(overrides: Partial<PluginReactQuery['resolvedOptions']> = {}): PluginReactQuery['resolvedOptions'] {
  return {
    client: { kind: 'contract', pluginName: 'plugin-axios' },
    queryKey: queryKeyTransformer,
    mutationKey: mutationKeyTransformer,
    query: {
      importPath: '@tanstack/react-query',
      methods: ['GET'],
    },
    mutation: {
      methods: ['POST', 'PUT', 'PATCH', 'DELETE'],
      importPath: '@tanstack/react-query',
    },
    suspense: false,
    infinite: false,
    customOptions: { importPath: './useOptions', name: 'useMyHookOptions' },
    hooks: true,
    exclude: [],
    include: undefined,
    override: [],
    output: { path: '.', mode: 'directory' },
    group: null,
    resolver: resolverReactQuery,
    ...overrides,
  }
}

async function renderCustomHookOptionsFile(options: PluginReactQuery['resolvedOptions']) {
  const plugin = createMockedPlugin<PluginReactQuery>({ name: 'plugin-react-query', options, resolver: resolverReactQuery })
  const driver = createMockedPluginDriver({ name: 'customHookOptions', config: testConfig })

  await renderTemplate(customHookOptionsFileOperations, [], {
    config: testConfig,
    adapter: createMockedAdapter(),
    driver,
    plugin,
    options,
    resolver: resolverReactQuery,
  })

  return driver.fileManager.files
}

describe('customHookOptionsFileGenerator operations', () => {
  test('uses the exported custom options function name for barrel metadata', async () => {
    const files = await renderCustomHookOptionsFile(createOptions())

    const file = files.at(0)
    expect(file?.baseName).toBe('useOptions.ts')
    // The helper stays private, so barrels re-export only the custom options hook.
    expect(file?.sources).toEqual([
      expect.objectContaining({ name: 'getCustomHookOptions', export: false }),
      expect.objectContaining({ name: 'useMyHookOptions', export: true }),
    ])
  })

  test('skips the starter file when hooks are disabled', async () => {
    const files = await renderCustomHookOptionsFile(createOptions({ hooks: false }))

    expect(files).toHaveLength(0)
  })

  test('skips the starter file when importPath resolves outside the output folder', async () => {
    const files = await renderCustomHookOptionsFile(
      createOptions({
        customOptions: { importPath: '../../x', name: 'useMyHookOptions' },
        output: { path: 'hooks', mode: 'directory' },
      }),
    )

    expect(files).toHaveLength(0)
  })

  test('writes the starter file in a subfolder of the output folder', async () => {
    const files = await renderCustomHookOptionsFile(
      createOptions({
        customOptions: { importPath: './custom/useOptions', name: 'useMyHookOptions' },
        output: { path: 'hooks', mode: 'directory' },
      }),
    )

    expect(files).toHaveLength(1)
    expect(files.at(0)?.path).toBe(path.resolve(testConfig.root, testConfig.output.path, 'hooks', 'custom', 'useOptions.ts'))
  })

  test('imports HookOptions from the file that declares it, not from the root barrel', async () => {
    const files = await renderCustomHookOptionsFile(
      createOptions({
        customOptions: { importPath: './custom/useOptions', name: 'useMyHookOptions' },
        output: { path: 'hooks', mode: 'directory' },
      }),
    )

    expect(files.at(0)?.imports).toContainEqual(
      expect.objectContaining({
        names: [{ name: 'HookOptions', space: 'type' }],
        path: path.resolve(testConfig.root, testConfig.output.path, 'hooks', 'HookOptions.ts'),
      }),
    )
  })
})

describe('customHookOptionsFileGenerator with group', () => {
  const operations = [
    ast.factory.createOperation({ operationId: 'getPet', method: 'GET', path: '/pet', tags: ['pet'], responses: [] }),
    ast.factory.createOperation({ operationId: 'deletePet', method: 'DELETE', path: '/pet', tags: ['pet'], responses: [] }),
    ast.factory.createOperation({ operationId: 'getStore', method: 'GET', path: '/store', tags: ['store'], responses: [] }),
  ]
  let root: string

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'kubb-custom-options-'))
  })

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true })
  })

  function writeModule(filePath: string) {
    fs.mkdirSync(path.dirname(path.join(root, filePath)), { recursive: true })
    fs.writeFileSync(path.join(root, filePath), '')
  }

  async function renderPaths(overrides: Partial<PluginReactQuery['resolvedOptions']> = {}, output: { clean?: boolean } = {}) {
    const options = createOptions({ group: { type: 'tag' }, output: { path: 'hooks', mode: 'directory' }, ...overrides })
    const client = { output: { path: './clients', mode: 'directory' }, group: null } as ClientResolvedOptions
    const driver = createMultiPluginDriver('customHookOptions', {
      'plugin-axios': createMockedPlugin({ name: 'plugin-axios', options: client, resolver: resolverClient }),
    })

    await renderTemplate(customHookOptionsFileOperations, operations, {
      config: { ...testConfig, root, output: { path: 'gen', ...output } },
      adapter: createMockedAdapter(),
      driver,
      plugin: createMockedPlugin<PluginReactQuery>({ name: 'plugin-react-query', options, resolver: resolverReactQuery }),
      options,
      resolver: resolverReactQuery,
    })

    return driver.fileManager.files.map((file) => ({
      path: path.relative(root, file.path).split(path.sep).join('/'),
      reExports: file.exports.map((item) => item.path),
    }))
  }

  test('writes the starter file in the first folder and re-exports it from the others', async () => {
    expect(await renderPaths()).toStrictEqual([
      { path: 'gen/hooks/pet/useOptions.ts', reExports: [] },
      { path: 'gen/hooks/store/useOptions.ts', reExports: ['../pet/useOptions.ts'] },
    ])
  })

  test('writes one starter file for an importPath that every folder shares', async () => {
    expect(await renderPaths({ customOptions: { importPath: '../useOptions', name: 'useMyHookOptions' } })).toStrictEqual([
      { path: 'gen/hooks/useOptions.ts', reExports: [] },
    ])
  })

  test('skips a folder without hooks', async () => {
    const override = [{ type: 'tag' as const, pattern: 'pet', options: { query: false as const, mutation: false as const } }]

    expect(await renderPaths({ override })).toStrictEqual([{ path: 'gen/hooks/store/useOptions.ts', reExports: [] }])
  })

  test.each(['.ts', '.tsx', '/index.ts'])('keeps and shares an existing useOptions%s', async (extension) => {
    writeModule(`gen/hooks/store/useOptions${extension}`)

    expect(await renderPaths()).toStrictEqual([{ path: 'gen/hooks/pet/useOptions.ts', reExports: ['../store/useOptions.ts'] }])
  })

  test('writes nothing when every folder has the module', async () => {
    writeModule('gen/hooks/pet/useOptions.ts')
    writeModule('gen/hooks/store/useOptions.ts')

    expect(await renderPaths()).toStrictEqual([])
  })

  test('writes the files again when output.clean removes them', async () => {
    writeModule('gen/hooks/pet/useOptions.ts')
    writeModule('gen/hooks/store/useOptions.ts')

    expect(await renderPaths({}, { clean: true })).toHaveLength(2)
  })

  test('keeps a module outside the folder that output.clean empties', async () => {
    writeModule('hooks/pet/useOptions.ts')

    expect(await renderPaths({ output: { path: '../hooks', mode: 'directory' } }, { clean: true })).toStrictEqual([
      { path: 'hooks/store/useOptions.ts', reExports: ['../pet/useOptions.ts'] },
    ])
  })
})
