import { kubbContext } from '@kubb/kit'
import { createMockedSetupContext, registeredTemplates } from '#mocks'
import { describe, expect, test } from 'vitest'
import { pluginTs } from './plugin.ts'
import type { EnumOptions, PluginTs, PluginTsOptions, ResolvedEnumOptions } from './types.ts'

function setup(options: PluginTsOptions) {
  const plugin = pluginTs(options)
  const ctx = createMockedSetupContext<PluginTs>()

  return { run: () => kubbContext.run(ctx, () => plugin.setup?.(plugin.options ?? {}, ctx)), ctx }
}

describe('pluginTs setup', () => {
  test('accepts the default options and sets them resolved', async () => {
    const { run, ctx } = setup({})

    await run()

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

  test.each<[name: string, enumOptions: EnumOptions, expected: ResolvedEnumOptions]>([
    ['constCasing', { constCasing: 'pascalCase' }, { type: 'asConst', constCasing: 'pascalCase', typeSuffix: 'Key', keyCasing: 'none' }],
    ['typeSuffix', { typeSuffix: '' }, { type: 'asConst', constCasing: 'camelCase', typeSuffix: '', keyCasing: 'none' }],
    ['keyCasing', { keyCasing: 'pascalCase' }, { type: 'asConst', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'pascalCase' }],
    ['type', { type: 'asConst' }, { type: 'asConst', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'none' }],
  ])('resolves an override that sets only enum.%s like the plugin option', async (_name, enumOptions, expected) => {
    const { run, ctx } = setup({ enum: enumOptions, override: [{ type: 'tag', pattern: 'pet', options: { enum: enumOptions } }] })

    await run()

    expect(ctx.setOptions).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ enum: expected, override: [{ type: 'tag', pattern: 'pet', options: { enum: expected } }] }),
    )
  })

  test('keeps an override that sets every enum field, or no enum', async () => {
    const override: PluginTsOptions['override'] = [
      { type: 'tag', pattern: 'pet', options: { enum: { type: 'enum', constCasing: 'camelCase', typeSuffix: 'Key', keyCasing: 'none' } } },
      { type: 'tag', pattern: 'store', options: { syntaxType: 'interface' } },
    ]
    const { run, ctx } = setup({ override })

    await run()

    expect(ctx.setOptions).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ override }))
  })
})
