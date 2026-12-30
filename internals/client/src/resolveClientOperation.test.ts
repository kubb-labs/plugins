import path from 'node:path'
import { createTemplateContext } from '#mocks'
import { ast, createResolver, Diagnostics } from '@kubb/kit'
import type { Memo, Resolver } from '@kubb/kit'
import { describe, expect, test } from 'vitest'
import { resolveClientOperation } from './resolveClientOperation.ts'

function createTestMemo(): Memo {
  const store = new Map<string, unknown>()
  const memo = (key: string, compute: () => unknown) => {
    if (!store.has(key)) store.set(key, compute())
    return store.get(key)
  }
  return Object.assign(memo, {
    get: (key: string) => store.get(key),
    set: (key: string, value: unknown) => store.set(key, value),
    has: (key: string) => store.has(key),
  }) as Memo
}

// A generator context for a hook plugin that depends on the client plugin. `pluginOptions: undefined` leaves the client plugin out.
function createContext(pluginOptions: Record<string, unknown> | undefined, resolver: Resolver = createResolver({ pluginName: 'plugin-axios' }) as Resolver) {
  const ownResolver = createResolver({ pluginName: 'plugin-react-query' })
  const requirePlugin = (name: string) => {
    if (pluginOptions === undefined)
      throw new Diagnostics.Error({ code: Diagnostics.code.pluginNotFound, severity: 'error', message: `Plugin "${name}" not found` })
    return { options: pluginOptions }
  }
  return createTemplateContext(
    {
      root: '/root',
      memo: createTestMemo(),
      schemas: [],
      config: { output: { path: '.' } },
      meta: {},
      plugin: { name: 'plugin-react-query', options: { output: { path: '.' } } },
      getResolver: (name: string) => (name === 'plugin-react-query' ? ownResolver : resolver),
      requirePlugin,
    } as Parameters<typeof createTemplateContext>[0],
    ['plugin-axios', 'plugin-fetch'],
  )
}

const run = (ctx: object, node: ast.OperationNode, pluginName = 'plugin-axios') => resolveClientOperation({ ctx: ctx as never, node, pluginName })

describe('resolveClientOperation', () => {
  const getPetById = ast.factory.createOperation({ operationId: 'getPetById', method: 'GET', path: '/pets/{id}' })
  const listPets = ast.factory.createOperation({ operationId: 'listPets', method: 'GET', path: '/pets' })

  test('reports a client plugin that is not registered', async () => {
    const ctx = await createContext(undefined)

    expect(() => run(ctx, getPetById)).toThrow(expect.objectContaining({ diagnostic: expect.objectContaining({ code: 'KUBB_PLUGIN_NOT_FOUND' }) }))
  })

  test('returns the same result for the same client plugin and node, and another one per client plugin', async () => {
    const ctx = await createContext({ output: { path: '.', mode: 'directory' } })

    const first = run(ctx, getPetById)

    expect(run(ctx, getPetById)).toBe(first)
    expect(run(ctx, getPetById, 'plugin-fetch')).not.toBe(first)
  })

  test('aliases an operation whose name a consumer binding would shadow', async () => {
    const ctx = await createContext({ output: { path: '.', mode: 'directory' } })
    const query = ast.factory.createOperation({ operationId: 'query', method: 'POST', path: '/query' })

    expect(run(ctx, query)).toMatchObject({ name: 'queryRequest', moduleName: { name: 'query', alias: 'queryRequest' } })
    expect(run(ctx, getPetById)).toMatchObject({ name: 'getPetById', moduleName: { name: 'getPetById', alias: undefined } })
  })

  describe("scoped by the client plugin's per-operation options", () => {
    const resolveWith = async (pluginOptions: Record<string, unknown>, node: ast.OperationNode) => run(await createContext(pluginOptions), node)

    const returnTypeOverride = {
      output: { path: './clients', mode: 'directory' },
      returnType: 'data',
      override: [{ type: 'operationId', pattern: 'getPetById', options: { returnType: 'full' } }],
    }

    test('applies an override returnType to the operation it matches', async () => {
      expect((await resolveWith(returnTypeOverride, getPetById))?.returnType).toBe('full')
    })

    test('keeps the global returnType for operations an override does not match', async () => {
      expect((await resolveWith(returnTypeOverride, listPets))?.returnType).toBe('data')
    })

    test('imports from the output path an override moves the operation to', async () => {
      const moved = {
        output: { path: './clients', mode: 'directory' },
        override: [{ type: 'operationId', pattern: 'getPetById', options: { output: { path: './admin', mode: 'directory' } } }],
      }

      expect((await resolveWith(moved, getPetById))?.path).toBe(path.resolve('/root', 'admin', 'getPetById.ts'))
      expect((await resolveWith(moved, listPets))?.path).toBe(path.resolve('/root', 'clients', 'listPets.ts'))
    })

    test('returns null for an operation the client plugin excludes, since it emits no <op>', async () => {
      const options = { output: { path: '.', mode: 'directory' }, exclude: [{ type: 'operationId', pattern: 'getPetById' }] }

      expect(await resolveWith(options, getPetById)).toBeNull()
      expect(await resolveWith(options, listPets)).not.toBeNull()
    })

    test('returns null for an operation outside the client plugin include', async () => {
      const options = { output: { path: '.', mode: 'directory' }, include: [{ type: 'operationId', pattern: 'listPets' }] }

      expect(await resolveWith(options, getPetById)).toBeNull()
      expect(await resolveWith(options, listPets)).not.toBeNull()
    })

    test('exclude takes precedence over include when an operation matches both', async () => {
      const taggedPet = ast.factory.createOperation({ operationId: 'getPetById', method: 'GET', path: '/pets/{id}', tags: ['pets'] })
      const otherTaggedPet = ast.factory.createOperation({ operationId: 'listPets', method: 'GET', path: '/pets', tags: ['pets'] })
      const conflictConfig = {
        output: { path: '.', mode: 'directory' },
        include: [{ type: 'tag', pattern: 'pets' }],
        exclude: [{ type: 'operationId', pattern: 'getPetById' }],
      }

      expect(await resolveWith(conflictConfig, taggedPet)).toBeNull()
      expect(await resolveWith(conflictConfig, otherTaggedPet)).not.toBeNull()
    })

    test('falls back to the defaults when the client plugin sets no returnType or importPath', async () => {
      const res = await resolveWith({ output: { path: '.', mode: 'directory' } }, getPetById)

      expect(res).toMatchObject({ returnType: 'full', clientPath: path.resolve('/root', '.kubb/client.ts'), clientPathIsFile: true, typedHeaders: true })
    })
  })
})
