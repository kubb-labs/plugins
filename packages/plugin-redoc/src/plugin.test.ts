import path from 'node:path'
import { createKubb } from '@kubb/core'
import type { UserConfig } from '@kubb/core'
import { ast } from '@kubb/kit'
import { createMockedAdapter } from '#mocks'
import { expect, test } from 'vitest'
import { pluginRedoc } from './plugin.ts'

function buildWith(adapter?: UserConfig['adapter']) {
  return createKubb({ root: '/project', input: {}, adapter, output: { path: 'gen', write: false }, plugins: [pluginRedoc()] }).generate({ throwOnError: false })
}

test('fails with KUBB_ADAPTER_REQUIRED when the config has no adapter that reads OpenAPI', async () => {
  const { diagnostics } = await buildWith()

  expect(diagnostics).toContainEqual(
    expect.objectContaining({ code: 'KUBB_ADAPTER_REQUIRED', message: 'Plugin "plugin-redoc" needs an OpenAPI document, but the config has no adapter.' }),
  )
})

test('renders the source document of the adapter', async () => {
  const document = { openapi: '3.1.0', info: { title: 'Pet Store' } }

  const { files } = await buildWith(createMockedAdapter({ parse: async () => ({ node: ast.factory.createInput(), document }) }))

  expect(files).toEqual([
    expect.objectContaining({
      baseName: 'docs.html',
      path: path.resolve('/project/gen/docs.html'),
      text: expect.stringContaining('<title>Pet Store</title>'),
    }),
  ])
})
