import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'
import { buildCase, type CaseConfig, expectFolder } from './buildCase.ts'

type Extension = { name: string; options?: object }

type OptionCase = {
  name: string
  input: string
  adapter?: Extension
  output?: CaseConfig['output']
  plugins: Array<Extension>
}

const packagesDir = fileURLToPath(new URL('../../packages', import.meta.url))

// Every package with a `fixtures/cases.json`. Each case's expected files are in `fixtures/expected/<name>/`.
const packages = readdirSync(packagesDir).flatMap((dir) => {
  const file = path.join(packagesDir, dir, 'fixtures/cases.json')
  if (!existsSync(file)) return []
  const [first, ...rest]: Array<OptionCase> = JSON.parse(readFileSync(file, 'utf8'))

  return first ? [{ name: dir, root: path.join(packagesDir, dir), first, cases: [first, ...rest] }] : []
})

// `plugin-react-query` exports `pluginReactQuery` from `@kubb/plugin-react-query`.
async function create({ name, options }: Extension): Promise<unknown> {
  const module = await import(`@kubb/${name}`)

  return module[name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())](options)
}

async function toConfig({ input, adapter, output, plugins }: OptionCase): Promise<CaseConfig> {
  return {
    input,
    adapter: (await create(adapter ?? { name: 'adapter-oas' })) as CaseConfig['adapter'],
    output,
    plugins: await Promise.all(plugins.map(create)),
  }
}

describe.each(packages)('$name cases', ({ root, first, cases }) => {
  test.each(cases)('$name', async (optionCase) => {
    const output = await buildCase(root, optionCase.name, await toConfig(optionCase))

    await expectFolder(output, path.join(root, 'fixtures/expected', optionCase.name))
  })

  test('builds the same files twice', async () => {
    expect(await buildCase(root, first.name, await toConfig(first))).toStrictEqual(await buildCase(root, first.name, await toConfig(first)))
  })
})
