import { defineExtension } from '@kubb/kit'
import { build, createMockedSetupContext, inMemory, registeredTemplates } from '#mocks'
import { describe, expect, test } from 'vitest'
import { pluginMsw } from './plugin.ts'
import type { PluginMswOptions, PluginMsw } from './types.ts'

function buildWith(options: PluginMswOptions, pluginNames: Array<string>) {
  const plugins = pluginNames.map((name) => defineExtension({ kind: 'plugin', meta: { name } })())

  return build(inMemory({ input: './petStore.yaml', output: { path: './gen' }, plugins: [...plugins, pluginMsw(options)] }))
}

describe('pluginMsw setup', () => {
  test.each([{ handlers: true, templates: 2 }])('registers $templates templates when handlers is $handlers', async ({ handlers, templates }) => {
    const plugin = pluginMsw({ handlers })
    const ctx = createMockedSetupContext<PluginMsw>()

    await plugin.setup?.(plugin.options ?? {}, ctx)

    expect(registeredTemplates(ctx)).toHaveLength(templates)
  })

  test("parser: 'faker' fails with KUBB_MISSING_DEPENDENCY when plugin-faker is not registered", async () => {
    const { diagnostics } = await buildWith({ parser: 'faker' }, ['plugin-ts'])

    expect(diagnostics).toContainEqual(
      expect.objectContaining({ code: 'KUBB_MISSING_DEPENDENCY', message: 'Plugin "plugin-faker" is required by "plugin-msw" but not found.' }),
    )
  })
})
