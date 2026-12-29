import path from 'node:path'
import type { Config } from '@kubb/kit'
import { createMockedSetupContext, runSetup } from '#mocks'
import { expect, test } from 'vitest'
import { pluginRedoc } from './plugin.ts'
import type { PluginRedoc } from './types.ts'

test('fails with KUBB_ADAPTER_REQUIRED when the config has no adapter that reads OpenAPI', async () => {
  const plugin = pluginRedoc()
  const ctx = createMockedSetupContext<PluginRedoc>()

  await expect(plugin.setup?.(plugin.options ?? {}, ctx)).rejects.toMatchObject({
    diagnostic: { code: 'KUBB_ADAPTER_REQUIRED', message: 'Plugin "plugin-redoc" needs an OpenAPI document, but the config has no adapter.' },
  })
})

test('renders the source document from the setup context', async () => {
  const plugin = pluginRedoc()
  const ctx = {
    ...createMockedSetupContext<PluginRedoc>(),
    config: { root: '/project', output: { path: 'gen' }, plugins: [] } as unknown as Config,
    document: { openapi: '3.1.0', info: { title: 'Pet Store' } },
  }

  const { files } = await runSetup(plugin, ctx)

  expect(files).toContainEqual(expect.objectContaining({ baseName: 'docs.html', path: path.resolve('/project/gen/docs.html') }))
  expect(JSON.stringify(files)).toContain('<title>Pet Store</title>')
})
