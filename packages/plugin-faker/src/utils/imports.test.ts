import { ast } from '@internals/ast'
import { describe, expect, test } from 'vitest'
import { createImportAliases } from './imports.ts'

const imp = (names: Array<ast.ModuleName>, path: string) => ast.factory.createImport({ names, path })

describe('import utilities', () => {
  test('aliases the imports that clash with a local helper and rewrites their calls', () => {
    const store = imp([{ name: 'createStore', alias: 'storeFactory' }], './store.ts')
    const aliases = createImportAliases({ imports: [imp([{ name: 'createPet' }, { name: 'createUser' }], './api.ts'), store], reservedNames: ['createPet'] })

    expect(aliases.imports.map((entry) => ast.file.getNames(entry))).toStrictEqual([
      [{ name: 'createPet', alias: 'createPetSchema' }, { name: 'createUser' }],
      ast.file.getNames(store),
    ])
    expect(aliases.rewrite('return { createPet: createPet(data), list: createPetList() }')).toBe(
      'return { createPet: createPetSchema(data), list: createPetList() }',
    )
  })
})
