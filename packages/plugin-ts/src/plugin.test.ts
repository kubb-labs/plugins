import path from 'node:path'
import { createKubb } from '@kubb/core'
import { ast, defineExtension } from '@kubb/kit'
import { createMockedAdapter } from '#mocks'
import { describe, expect, test } from 'vitest'
import { pluginTs } from './plugin.ts'
import type { EnumOptions, PluginTsOptions, ResolvedEnumOptions } from './types.ts'

const response = ast.factory.createResponse({ statusCode: '200', schema: ast.factory.createSchema({ type: 'string' }) })
const node = ast.factory.createInput({
  schemas: [ast.factory.createSchema({ type: 'string', name: 'Pet' })],
  operations: [ast.factory.createOperation({ operationId: 'listPets', method: 'GET', path: '/pets', responses: [response] })],
})

// Runs the plugin in a build, and returns its resolved options with the names of the files it wrote.
async function buildWith(options: PluginTsOptions) {
  let resolved: unknown
  const reader = defineExtension({
    kind: 'plugin',
    meta: { name: 'reader' },
    setup: () => ({
      finalize(_files, ctx) {
        resolved = ctx.getPlugin('plugin-ts')?.options
      },
    }),
  })
  const { files } = await createKubb({
    input: {},
    adapter: createMockedAdapter({ parse: async () => ({ node, document: null }) }),
    output: { path: './gen', write: false },
    // Kubb v6 writes a barrel for a plugin unless its `output.barrel` is `false`.
    plugins: [pluginTs({ output: { path: 'types', barrel: false }, ...options } as PluginTsOptions), reader()],
  }).generate({ throwOnError: true })

  return { options: resolved, files: files.map((file) => path.basename(file.path)) }
}

describe('pluginTs setup', () => {
  test('accepts the default options and sets them resolved', async () => {
    const { options } = await buildWith({})

    expect(options).toEqual(
      expect.objectContaining({
        output: expect.objectContaining({ path: 'types' }),
        enum: expect.objectContaining({ type: 'asConst' }),
        syntaxType: 'type',
        arrayType: 'array',
        optionalType: 'questionToken',
      }),
    )
  })

  test("writes the types of schemas and operations when `operations` is 'export'", async () => {
    const { files } = await buildWith({ operations: 'export' })

    expect(files).toEqual(['Pet.ts', 'ListPets.ts'])
  })

  test.each<[name: string, enumOptions: EnumOptions, expected: ResolvedEnumOptions]>([
    ['constCasing', { constCasing: 'pascalCase' }, { type: 'asConst', constCasing: 'pascalCase', typeSuffix: 'Key', keyCasing: 'none' }],
    ['typeSuffix', { typeSuffix: '' }, { type: 'asConst', constCasing: 'camelCase', typeSuffix: '', keyCasing: 'none' }],
    ['keyCasing', { keyCasing: 'pascalCase' }, { type: 'asConst', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'pascalCase' }],
    ['type', { type: 'asConst' }, { type: 'asConst', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'none' }],
  ])('resolves an override that sets only enum.%s like the plugin option', async (_name, enumOptions, expected) => {
    const { options } = await buildWith({ enum: enumOptions, override: [{ type: 'tag', pattern: 'pet', options: { enum: enumOptions } }] })

    expect(options).toEqual(expect.objectContaining({ enum: expected, override: [{ type: 'tag', pattern: 'pet', options: { enum: expected } }] }))
  })

  test('keeps an override that sets every enum field, or no enum', async () => {
    const override: PluginTsOptions['override'] = [
      { type: 'tag', pattern: 'pet', options: { enum: { type: 'enum', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'none' } } },
      { type: 'tag', pattern: 'store', options: { syntaxType: 'interface' } },
    ]

    const { options } = await buildWith({ override })

    expect(options).toEqual(expect.objectContaining({ override }))
  })
})
