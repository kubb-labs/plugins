import { defineExtension, Diagnostics } from '@kubb/kit'
import { build, inMemory } from '#mocks'
import { describe, expect, test } from 'vitest'
import { pluginMcp } from './plugin.ts'

function buildWith(pluginNames: Array<string>) {
  const plugins = pluginNames.map((name) => defineExtension({ kind: 'plugin', meta: { name } })())

  return build(inMemory({ input: './petStore.yaml', output: { path: './gen' }, plugins: [...plugins, pluginMcp()] }))
}

describe('pluginMcp setup', () => {
  test('passes without plugin-ts, since pluginZod({ inferred }) can supply the handler types', async () => {
    const { diagnostics } = await buildWith(['plugin-zod', 'plugin-fetch'])

    expect(Diagnostics.hasError(diagnostics)).toBe(false)
  })

  test('fails with KUBB_MISSING_DEPENDENCY when plugin-zod is not registered', async () => {
    const { diagnostics } = await buildWith(['plugin-ts', 'plugin-fetch'])

    expect(diagnostics).toContainEqual(
      expect.objectContaining({ code: 'KUBB_MISSING_DEPENDENCY', message: 'Plugin "plugin-zod" is required by "plugin-mcp" but not found.' }),
    )
  })
})
