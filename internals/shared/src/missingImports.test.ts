import { ast, Diagnostics, Resolver } from '@kubb/kit'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { withMissingImports } from './missingImports.ts'

const node = ast.factory.createSchema({
  type: 'object',
  name: 'Pet',
  properties: ['Category', 'Tag'].map((name) =>
    ast.factory.createProperty({ name, schema: ast.factory.createSchema({ type: 'ref', name, ref: `#/components/schemas/${name}` }) }),
  ),
})
const toImport = (name: string, path = `/gen/${name}.ts`) => ast.factory.createImport({ names: [{ name, space: 'value' }], path })

function setup({
  printed,
  declared,
  resolver = new Resolver({ pluginName: 'plugin-test' }),
  options = { from: {}, nodes: {} },
}: {
  printed: string
  declared: Array<string>
  resolver?: Resolver
  options?: { from?: object; nodes?: object }
}) {
  const warn = vi.spyOn(Diagnostics, 'warn')
  const store = new Map<string, boolean>()
  let imports: Array<ast.ImportNode> = []
  const printer = {
    options,
    print(_: ast.SchemaNode) {
      imports = declared.map((name) => toImport(name))
      return printed
    },
    drainImports: () => imports.splice(0),
  }
  const importing = withMissingImports({
    ctx: {
      root: '/gen',
      plugin: { name: 'plugin-test' },
      resolver,
      options: { output: { path: '.' } },
      file: () => ({ baseName: 'x.ts', path: '/gen/x.ts', banner: null, footer: null }),
      from: () => ({ resolver: { name: (name) => ({ name, import: toImport(name), toString: () => name }) } }),
      memo(key, compute) {
        if (!store.has(key)) store.set(key, compute())
        return store.get(key)!
      },
    },
    node,
    printer,
    toNames: (name) => [name],
    filePath: '/gen/Pet.ts',
  })

  return { importing, warn }
}

describe('withMissingImports', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('adds only the import of a name that the printer prints without one, and warns once', () => {
    const complete = setup({ printed: 'Category', declared: ['Category'] })
    complete.importing.print(node)
    expect(complete.importing.drainImports().map((entry) => entry.path)).toStrictEqual(['/gen/Category.ts'])
    expect(complete.warn).not.toHaveBeenCalled()

    const { importing, warn } = setup({ printed: 'Category & Tag', declared: ['Category'] })
    for (const _ of [1, 2]) {
      importing.print(node)
      expect(importing.drainImports().map(({ path, root }) => [path, root])).toStrictEqual([
        ['/gen/Category.ts', undefined],
        ['/gen/Tag.ts', '/gen/Pet.ts'],
      ])
    }
    expect(warn).toHaveBeenCalledOnce()
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('in "Pet"'), expect.objectContaining({ code: 'KUBB_DEPRECATED' }))
  })

  it('does not warn about the built-in handlers when a comment names another schema', () => {
    const { importing, warn } = setup({ printed: '/** Not a Tag. */ Category', declared: ['Category'], options: { from: {} } })
    importing.print(node)
    importing.drainImports()

    expect(warn).not.toHaveBeenCalled()
  })

  it('adds the imports of a printer without `from`, and warns', () => {
    const { importing, warn } = setup({ printed: 'Category', declared: [], options: {} })
    importing.print(node)

    expect(importing.drainImports().map((entry) => entry.path)).toStrictEqual(['/gen/Category.ts'])
    expect(warn).toHaveBeenCalledOnce()
  })

  it('uses the imports of a resolver that replaces `imports`', () => {
    // The types of Kubb v6 no longer list `imports`.
    const custom = { imports: () => [toImport('Category', '/shared.ts')] } as object
    const resolver = Resolver.merge(new Resolver({ pluginName: 'plugin-test' }), custom)
    const { importing, warn } = setup({ printed: 'Category & Tag', declared: [], resolver, options: {} })
    importing.print(node)

    expect(importing.drainImports().map((entry) => entry.path)).toStrictEqual(['/shared.ts'])
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('replaces `imports`'), expect.anything())
  })
})
