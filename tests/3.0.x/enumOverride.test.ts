import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { parserTs } from '@kubb/parser-ts'
import { pluginFaker } from '@kubb/plugin-faker'
import { pluginMsw } from '@kubb/plugin-msw'
import { pluginTs } from '@kubb/plugin-ts'
import { ast, type Config, defineMacro, Diagnostics, fsStorage, type KubbHooks } from 'kubb/kit'
import { afterEach, describe, expect, test } from 'vitest'

type PluginTsOptions = NonNullable<Parameters<typeof pluginTs>[0]>
type Override = NonNullable<PluginTsOptions['override']>
type EnumOptions = NonNullable<PluginTsOptions['enum']>

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outputs: Array<string> = []

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` })
const json = (schema: object) => ({ 'application/json': { schema } })

function document(extraSchemas: Record<string, object> = {}) {
  return {
    openapi: '3.0.3',
    info: { title: 'Shared enums', version: '1.0.0' },
    paths: {
      '/pets/{status}': {
        get: {
          operationId: 'findPets',
          tags: ['pet'],
          parameters: [{ name: 'status', in: 'path', required: true, schema: ref('PetStatus') }],
          responses: { '200': { description: 'The pets', content: json(ref('Pet')) }, '404': { description: 'The status', content: json(ref('PetStatus')) } },
        },
      },
      '/orders': {
        get: { operationId: 'getOrder', tags: ['store'], responses: { '200': { description: 'The order', content: json(ref('Order')) } } },
      },
    },
    components: {
      schemas: {
        Order: { type: 'object', required: ['petStatus'], properties: { petStatus: ref('PetStatus') } },
        Pet: { type: 'object', required: ['status'], properties: { status: ref('PetStatus') } },
        PetStatus: { type: 'string', enum: ['available', 'sold'] },
        ...extraSchemas,
      },
    },
  }
}

const animals = {
  Animal: {
    oneOf: [ref('Cat'), ref('Dog')],
    discriminator: { propertyName: 'animalType', mapping: { cat: '#/components/schemas/Cat', dog: '#/components/schemas/Dog' } },
  },
  AnimalType: { type: 'string', enum: ['cat', 'dog', 'bird'] },
  Cat: { type: 'object', required: ['animalType'], properties: { animalType: ref('AnimalType'), name: { type: 'string' } } },
  Dog: { type: 'object', required: ['animalType'], properties: { animalType: ref('AnimalType'), bark: { type: 'boolean' } } },
}

function onSchema(pattern: string, options: Override[number]['options']): Override[number] {
  return { type: 'schemaName', pattern, options }
}

async function generate({ input = document(), plugins }: { input?: object; plugins: Array<unknown> }) {
  const output = await fs.mkdtemp(path.join(__dirname, '.enum-override-'))
  outputs.push(output)
  const { diagnostics } = await createKubb(
    {
      root: __dirname,
      input,
      output: { path: output, barrel: false },
      adapter: adapterOas({ validate: false }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins,
    } as Config,
    { hooks: new Hookable<KubbHooks>() },
  ).safeBuild()
  expect(Diagnostics.hasError(diagnostics)).toBe(false)

  return { output, read: (file: string) => fs.readFile(path.join(output, file), 'utf8') }
}

async function typeCheck(output: string): Promise<Array<string>> {
  const tsc = path.join(__dirname, 'node_modules/typescript/bin/tsc')
  const flags = '--ignoreConfig --noEmit --strict --skipLibCheck --allowImportingTsExtensions --module preserve --moduleResolution bundler --target es2022'
  const files = (await fs.readdir(output, { recursive: true })).filter((file) => file.endsWith('.ts')).map((file) => path.join(output, file))
  const { status, stdout, stderr } = spawnSync(process.execPath, [tsc, ...flags.split(' '), '--lib', 'es2022,dom', ...files], { encoding: 'utf8' })
  const errors = stdout.split('\n').filter((line) => line.includes('error TS'))
  if (status !== 0 && !errors.length) throw new Error(`tsc stopped without a type error: ${stderr || stdout}`)

  return errors
}

afterEach(async () => {
  for (const output of outputs.splice(0)) await fs.rm(output, { recursive: true, force: true })
})

describe('pluginTs({ override }) that changes the type name of an enum', () => {
  test.each<{ name: string; override: Override; imported: Record<string, string> }>([
    {
      name: 'imports the typeSuffix of the overridden enum',
      override: [onSchema('^PetStatus$', { enum: { typeSuffix: 'Value' } })],
      imported: { Pet: 'PetStatusValue', Order: 'PetStatusValue', FindPets: 'PetStatusValue' },
    },
    {
      name: 'imports the plain name of an enum overridden to a TypeScript enum',
      override: [onSchema('^PetStatus$', { enum: { type: 'enum' } })],
      imported: { Pet: 'PetStatus', Order: 'PetStatus', FindPets: 'PetStatus' },
    },
    {
      name: 'imports the name of an enum that inherits the override of one of its users',
      override: [onSchema('^Pet$', { enum: { typeSuffix: 'Value' } })],
      imported: { Pet: 'PetStatusValue', Order: 'PetStatusValue', FindPets: 'PetStatusValue' },
    },
    {
      name: 'keeps the plugin name of an enum whose own override sets no enum',
      override: [onSchema('^PetStatus$', { syntaxType: 'interface' }), onSchema('^Pet$', { enum: { typeSuffix: 'Value' } })],
      imported: { Pet: 'PetStatusKey', Order: 'PetStatusKey', FindPets: 'PetStatusKey' },
    },
    {
      name: 'keeps the plugin name of an enum in an overridden operation',
      override: [{ type: 'operationId', pattern: '^findPets$', options: { enum: { typeSuffix: 'Value' } } }],
      imported: { Pet: 'PetStatusKey', Order: 'PetStatusKey', FindPets: 'PetStatusKey' },
    },
  ])('$name', async ({ override, imported }) => {
    const { output, read } = await generate({ plugins: [pluginTs({ operations: 'export', override })] })

    for (const [file, name] of Object.entries(imported)) expect(await read(`types/${file}.ts`)).toContain(`import type { ${name} } from './PetStatus'`)
    expect(await typeCheck(output)).toEqual([])
  })

  test('imports the name of an enum that inherits an override through another schema', async () => {
    const input = document({ Shelter: { type: 'object', properties: { pet: ref('Pet') } } })
    const { output, read } = await generate({ input, plugins: [pluginTs({ override: [onSchema('^Shelter$', { enum: { typeSuffix: 'Value' } })] })] })

    expect(await read('types/Order.ts')).toContain("import type { PetStatusValue } from './PetStatus'")
    expect(await typeCheck(output)).toEqual([])
  })

  test.each([
    // The override follows the reference by the name before the macro, so it does not reach the renamed enum.
    { name: 'of a renamed enum', pattern: '^ApiPetStatus$', imported: 'ApiPetStatusValue' },
    { name: 'of a schema that uses a renamed enum', pattern: '^Pet$', imported: 'ApiPetStatusKey' },
  ])('imports the name after a macro with an override $name', async ({ pattern, imported }) => {
    const renamePetStatus = defineMacro({
      name: 'rename-pet-status',
      schema(node) {
        if (node.name === 'PetStatus' && node.type === 'enum') return { ...node, name: 'ApiPetStatus' }
        return ast.ref.getName(node) === 'PetStatus' ? { ...node, targetName: 'ApiPetStatus' } : undefined
      },
    })
    const { output, read } = await generate({
      plugins: [pluginTs({ macros: [renamePetStatus], override: [onSchema(pattern, { enum: { typeSuffix: 'Value' } })] })],
    })

    expect(await read('types/Pet.ts')).toContain(`import type { ${imported} } from './ApiPetStatus'`)
    expect(await typeCheck(output)).toEqual([])
  })

  test('imports the name of an overridden enum that only a schemaName include keeps', async () => {
    const { output, read } = await generate({
      plugins: [pluginTs({ include: [{ type: 'schemaName', pattern: '^Order$' }], override: [onSchema('^PetStatus$', { enum: { typeSuffix: 'Value' } })] })],
    })

    expect(await read('types/Order.ts')).toContain("import type { PetStatusValue } from './PetStatus'")
    expect(await typeCheck(output)).toEqual([])
  })

  test.each<{ name: string; pattern: string; include?: PluginTsOptions['include']; exclude?: PluginTsOptions['exclude'] }>([
    { name: 'a schemaName include does not match', pattern: '^Pet$', include: [{ type: 'schemaName', pattern: '^Order$' }] },
    { name: 'a schemaName exclude matches', pattern: '^Pet$', exclude: [{ type: 'schemaName', pattern: '^Pet$' }] },
    { name: 'only an excluded schema uses', pattern: '^ShelterCat$', exclude: [{ type: 'schemaName', pattern: '^Shelter$' }] },
    { name: 'no operation of an included tag uses', pattern: '^Pet$', include: [{ type: 'tag', pattern: '^store$' }] },
  ])('ignores the override of a schema that $name', async ({ pattern, include, exclude }) => {
    const input = document({
      Shelter: { type: 'object', properties: { cat: ref('ShelterCat') } },
      ShelterCat: { type: 'object', properties: { status: ref('PetStatus') } },
    })
    const override = [onSchema(pattern, { enum: { typeSuffix: 'Value' } })]
    const { output, read } = await generate({ input, plugins: [pluginTs({ include, exclude, override })] })

    expect(await read('types/Order.ts')).toContain("import type { PetStatusKey } from './PetStatus'")
    expect(await typeCheck(output)).toEqual([])
  })

  test.each<{ name: string; plugin: EnumOptions; override: EnumOptions; members: Array<string> }>([
    {
      name: 'the enum members once overridden to enum',
      plugin: { type: 'asConst' },
      override: { type: 'enum' },
      members: ['AnimalType.cat', 'AnimalType.dog'],
    },
    {
      name: 'the enum members in the key casing of the override',
      plugin: { type: 'enum' },
      override: { type: 'enum', keyCasing: 'screamingSnakeCase' },
      members: ['AnimalType.CAT', 'AnimalType.DOG'],
    },
    { name: 'the literals once overridden from enum', plugin: { type: 'enum' }, override: { type: 'asConst' }, members: ["'cat'", "'dog'"] },
  ])('prints a discriminant as $name', async ({ plugin, override, members }) => {
    const { output, read } = await generate({
      input: document(animals),
      plugins: [pluginTs({ enum: plugin, override: [onSchema('^AnimalType$', { enum: override })] })],
    })
    // A literal intersected with a TypeScript enum is `never`, which compiles and drops that branch from the union.
    await fs.writeFile(
      path.join(output, 'types/check.ts'),
      "import type { Animal } from './Animal'\ntype KeyOf<T> = T extends unknown ? keyof T : never\nexport const keys: Array<KeyOf<Animal>> = ['name', 'bark']\n",
    )

    const animal = await read('types/Animal.ts')
    for (const member of members) expect(animal).toContain(`animalType: ${member};`)
    expect(await typeCheck(output)).toEqual([])
  })

  test.each([
    { name: 'an overridden enum', pattern: '^PetStatus$' },
    { name: 'an enum that inherits an override', pattern: '^Pet$' },
  ])('imports the name of $name in pluginFaker', async ({ pattern }) => {
    const { output, read } = await generate({ plugins: [pluginTs({ override: [onSchema(pattern, { enum: { typeSuffix: 'Value' } })] }), pluginFaker()] })

    expect(await read('mocks/createPetStatus.ts')).toContain("import type { PetStatusValue } from '../types/PetStatus'")
    expect(await typeCheck(output)).toEqual([])
  })

  test('types the pluginMsw handler with the status type when an overridden enum takes the name of the response type', async () => {
    const paths = { '/status': { get: { operationId: 'petStatus', responses: { '200': { description: 'The status', content: json(ref('PetStatus')) } } } } }
    const { read } = await generate({
      input: { ...document(), paths },
      plugins: [pluginTs({ operations: 'export', override: [onSchema('^PetStatus$', { enum: { typeSuffix: 'Response' } })] }), pluginMsw()],
    })

    expect(await read('types/PetStatusOperation.ts')).not.toContain('export type PetStatusResponse =')
    expect(await read('handlers/petStatusHandler.ts')).toContain("import type { PetStatusStatus200 } from '../types/PetStatusOperation'")
  })
})
