import path from 'node:path'
import { type Config, kubbContext } from '@kubb/kit'
import { createMockedSetupContext } from '#mocks'
import { expect, test, vi } from 'vitest'
import { pluginRedoc } from './plugin.ts'
import type { PluginRedoc } from './types.ts'

test('fails with KUBB_ADAPTER_REQUIRED when the config has no adapter that reads OpenAPI', async () => {
  const plugin = pluginRedoc()
  const ctx = createMockedSetupContext<PluginRedoc>()

  await expect(kubbContext.run(ctx, async () => plugin.setup?.(plugin.options ?? {}, ctx))).rejects.toMatchObject({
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

  await kubbContext.run(ctx, async () => plugin.setup?.(plugin.options ?? {}, ctx))

  expect(ctx.injectFile).toHaveBeenCalledWith(expect.objectContaining({ baseName: 'docs.html', path: path.resolve('/project/gen/docs.html') }))
  expect(JSON.stringify(vi.mocked(ctx.injectFile).mock.calls)).toContain('<title>Pet Store</title>')
})
