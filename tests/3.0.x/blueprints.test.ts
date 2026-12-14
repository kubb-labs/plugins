import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'
import { buildCase, type CaseConfig, expectFolder } from './buildCase.ts'

type Extension = { name: string; options?: object }

type BlueprintCase = {
  name: string
  input: string
  adapter?: Extension
  output?: CaseConfig['output']
  plugins: Array<Extension>
  expected: string
}

const packagesDir = fileURLToPath(new URL('../../packages', import.meta.url))

// Every package whose kubb-extension.json has `blueprint.cases`.
const blueprints = readdirSync(packagesDir).flatMap((dir) => {
  const manifest = JSON.parse(readFileSync(path.join(packagesDir, dir, 'kubb-extension.json'), 'utf8'))
  const [first, ...rest]: Array<BlueprintCase> = manifest.blueprint?.cases ?? []

  return first ? [{ name: manifest.name as string, root: path.join(packagesDir, dir), first, cases: [first, ...rest] }] : []
})

// `plugin-react-query` exports `pluginReactQuery` from `@kubb/plugin-react-query`.
async function create({ name, options }: Extension): Promise<unknown> {
  const module = await import(`@kubb/${name}`)

  return module[name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())](options)
}

async function toConfig({ input, adapter, output, plugins }: BlueprintCase): Promise<CaseConfig> {
  return {
    input,
    adapter: (await create(adapter ?? { name: 'adapter-oas' })) as CaseConfig['adapter'],
    output,
    plugins: await Promise.all(plugins.map(create)),
  }
}

describe.each(blueprints)('$name blueprint', ({ root, first, cases }) => {
  test.each(cases)('$name', async (blueprintCase) => {
    const output = await buildCase(root, blueprintCase.name, await toConfig(blueprintCase))

    await expectFolder(output, path.join(root, blueprintCase.expected))
  })

  test('builds the same files twice', async () => {
    expect(await buildCase(root, first.name, await toConfig(first))).toStrictEqual(await buildCase(root, first.name, await toConfig(first)))
  })
})
