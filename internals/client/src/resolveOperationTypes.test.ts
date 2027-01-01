import { createResolver, type TemplateContext } from '@kubb/kit'
import { describe, expect, test } from 'vitest'
import { resolveOperationTypes } from './resolveOperationTypes.ts'

// The context of a hook plugin in a config with `plugins`, in that order.
function createContext(plugins: Array<{ name: string; options?: { inferred?: boolean | 'codec' } }>) {
  return {
    plugin: { name: 'plugin-react-query' },
    config: { plugins },
    getPlugin: (name: string) => plugins.find((plugin) => plugin.name === name),
    getResolver: (name: string) => createResolver({ pluginName: name }),
    memo: (_key: string, compute: () => unknown) => compute(),
  } as unknown as TemplateContext
}

const ts = { name: 'plugin-ts' }
const zod = { name: 'plugin-zod', options: { inferred: true } }
const zodCodec = { name: 'plugin-zod', options: { inferred: 'codec' as const } }
const zodPlain = { name: 'plugin-zod', options: { inferred: false } }
const valibot = { name: 'plugin-valibot', options: { inferred: true } }

describe('resolveOperationTypes', () => {
  test.each([
    { name: 'plugin-ts alone', plugins: [ts], expected: 'plugin-ts' },
    { name: 'plugin-ts before inferred zod types', plugins: [zod, ts], expected: 'plugin-ts' },
    { name: 'zod codec types before plugin-ts', plugins: [ts, zodCodec], expected: 'plugin-zod' },
    { name: 'inferred zod types without plugin-ts', plugins: [zod], expected: 'plugin-zod' },
    { name: 'inferred valibot types when zod infers none', plugins: [zodPlain, valibot], expected: 'plugin-valibot' },
    { name: 'the first of two inferred plugins', plugins: [valibot, zod], expected: 'plugin-valibot' },
  ])('picks $name', ({ plugins, expected }) => {
    const types = resolveOperationTypes(createContext(plugins))

    expect(types.pluginName).toBe(expected)
    expect(types.resolver.pluginName).toBe(expected)
  })

  test('reports a config without a source of types', () => {
    expect(() => resolveOperationTypes(createContext([zodPlain]))).toThrow(
      expect.objectContaining({ diagnostic: expect.objectContaining({ code: 'KUBB_MISSING_DEPENDENCY' }) }),
    )
  })
})
