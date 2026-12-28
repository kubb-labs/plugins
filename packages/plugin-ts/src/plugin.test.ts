import { kubbContext } from '@kubb/kit'
import { createMockedSetupContext, registeredTemplates } from '#mocks'
import { describe, expect, test } from 'vitest'
import { pluginTs } from './plugin.ts'
import type { PluginTsOptions, PluginTs } from './types.ts'

function setup(options: PluginTsOptions) {
  const plugin = pluginTs(options)
  const ctx = createMockedSetupContext<PluginTs>()

  return { run: () => kubbContext.run(ctx, () => plugin.setup?.(plugin.options ?? {}, ctx)), ctx }
}

describe('pluginTs setup', () => {
  test('accepts the default options and sets them resolved', () => {
    const { run, ctx } = setup({})

    run()

    expect(ctx.setOptions).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        output: expect.objectContaining({ path: 'types' }),
        enum: expect.objectContaining({ type: 'asConst' }),
        syntaxType: 'type',
        arrayType: 'array',
        optionalType: 'questionToken',
      }),
    )
    expect(registeredTemplates(ctx)).toHaveLength(2)
  })
})
