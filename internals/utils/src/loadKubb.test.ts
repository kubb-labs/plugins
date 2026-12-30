import { describe, expect, test, vi } from 'vitest'
import { importKubb, requireKubb } from './loadKubb.ts'

function missing(code: string): Error {
  return Object.assign(new Error('Cannot find package'), { code })
}

describe.each([
  { name: 'importKubb', load: importKubb },
  { name: 'requireKubb', load: async (...args: Parameters<typeof requireKubb>) => requireKubb(...args) },
])('$name', ({ load }) => {
  test('returns the first module it finds and leaves the rest alone', async () => {
    const own = vi.fn()

    expect(await load('@kubb/kit', [() => 'kit of kubb' as never, own])).toBe('kit of kubb')
    expect(own).not.toHaveBeenCalled()
  })

  test.each(['ERR_MODULE_NOT_FOUND', 'MODULE_NOT_FOUND'])('tries the next one after %s', async (code) => {
    const fail = () => {
      throw missing(code)
    }

    expect(await load('@kubb/kit', [fail, () => 'own kit' as never])).toBe('own kit')
  })

  test('throws the error of a module that is there but fails', async () => {
    const fail = () => {
      throw new SyntaxError('Unexpected token')
    }

    await expect(load('@kubb/kit', [fail, () => 'own kit' as never])).rejects.toThrow('Unexpected token')
  })

  test.each([
    { id: '@kubb/kit', name: 'defineExtension' },
    { id: '@kubb/renderer-jsx', name: 'File' },
    { id: '@kubb/renderer-jsx/jsx-runtime', name: 'jsx' },
  ])('falls back to the $id that the adapter uses', async ({ id, name }) => {
    expect(await load(id, [])).toHaveProperty(name)
  })

  test('names the packages to install when Kubb is not there', async () => {
    await expect(load('@kubb/missing', [])).rejects.toThrow('A Kubb plugin cannot find Kubb. Install `kubb`, or `@kubb/core` with `@kubb/adapter-oas`.')
  })
})
