import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { parserTs } from '@kubb/parser-ts'
import { pluginFaker } from '@kubb/plugin-faker'
import { pluginTs } from '@kubb/plugin-ts'
import { type Config, Diagnostics, fsStorage, type KubbHooks } from 'kubb/kit'
import { afterEach, describe, expect, test } from 'vitest'

type Override = NonNullable<NonNullable<Parameters<typeof pluginTs>[0]>['override']>

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outputs: Array<string> = []

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` })
const json = (schema: object) => ({ 'application/json': { schema } })

const input = {
  openapi: '3.0.3',
  info: { title: 'Shared enums', version: '1.0.0' },
  paths: {
    '/status': { get: { operationId: 'petStatus', responses: { '200': { description: 'The status', content: json(ref('PetStatus')) } } } },
  },
  components: {
    schemas: {
      Pet: {
        oneOf: [ref('Cat'), ref('Dog')],
        discriminator: { propertyName: 'petType', mapping: { cat: '#/components/schemas/Cat', dog: '#/components/schemas/Dog' } },
      },
      Cat: { type: 'object', required: ['petType'], properties: { petType: ref('PetType'), name: { type: 'string' } } },
      Dog: { type: 'object', required: ['petType'], properties: { petType: ref('PetType'), status: ref('PetStatus') } },
      PetStatus: { type: 'string', enum: ['available', 'sold'] },
      PetType: { type: 'string', enum: ['cat', 'dog', 'bird'] },
    },
  },
}

async function generate(plugins: Array<unknown>) {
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
  test('imports the new name in types, operations and mocks', async () => {
    const override: Override = [{ type: 'schemaName', pattern: '^PetStatus$', options: { enum: { typeSuffix: 'Value' } } }]
    const { output, read } = await generate([pluginTs({ operations: 'export', override }), pluginFaker()])

    expect(await read('types/Dog.ts')).toContain("import type { PetStatusValue } from './PetStatus'")
    expect(await read('types/PetStatusOperation.ts')).toContain("import type { PetStatusValue } from './PetStatus'")
    expect(await read('mocks/createPetStatus.ts')).toContain("import type { PetStatusValue } from '../types/PetStatus'")
    expect(await typeCheck(output)).toEqual([])
  })

  test('keeps the plugin name in an operation that has its own override', async () => {
    const override: Override = [{ type: 'operationId', pattern: '^petStatus$', options: { enum: { typeSuffix: 'Value' } } }]
    const { output, read } = await generate([pluginTs({ operations: 'export', override })])

    expect(await read('types/PetStatusOperation.ts')).toContain("import type { PetStatusKey } from './PetStatus'")
    expect(await typeCheck(output)).toEqual([])
  })

  test('prints a discriminant as members of an enum that an override makes a TypeScript enum', async () => {
    const override: Override = [{ type: 'schemaName', pattern: '^PetType$', options: { enum: { type: 'enum', keyCasing: 'screamingSnakeCase' } } }]
    const { output, read } = await generate([pluginTs({ override })])

    expect(await read('types/Pet.ts')).toMatch(/petType: PetType\.CAT;[\s\S]*petType: PetType\.DOG;/)
    expect(await typeCheck(output)).toEqual([])
  })

  test('gives the response type another name when the enum takes its name', async () => {
    const override: Override = [{ type: 'schemaName', pattern: '^PetStatus$', options: { enum: { typeSuffix: 'Response' } } }]
    const { output, read } = await generate([pluginTs({ operations: 'export', override }), pluginFaker()])

    expect(await read('types/PetStatusOperation.ts')).toContain('export type PetStatusResponse2 = PetStatusStatus200')
    expect(await read('mocks/createPetStatusOperation.ts')).toContain('PetStatusResponse2')
    expect(await typeCheck(output)).toEqual([])
  })
})
