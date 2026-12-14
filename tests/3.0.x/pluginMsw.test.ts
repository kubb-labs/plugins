import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { ast, type Config, defineMacro, Diagnostics, type KubbHooks, fsStorage } from 'kubb/kit'
import { parserTs } from '@kubb/parser-ts'
import { pluginFaker } from '@kubb/plugin-faker'
import { pluginMsw } from '@kubb/plugin-msw'
import { pluginTs } from '@kubb/plugin-ts'
import { describe, expect, test } from 'vitest'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const version = '3.0.x'

describe(`plugin-msw options ${version}`, () => {
  test('a macro that changes the method on plugin-msw only keeps the plugin-ts and plugin-faker names', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `kubb-test-mswMethodMacro-`))
    const output = path.join(tmpDir, 'mswMethodMacro')
    const getAsPost = defineMacro({
      name: 'get-as-post',
      operation: (node) => (ast.http.isOperation(node) && node.method === 'GET' ? { ...node, method: 'POST' } : undefined),
    })
    const { diagnostics } = await createKubb(
      {
        root: __dirname,
        input: '../../schemas/3.0.x/petStore.yaml',
        output: { path: output, barrel: false },
        adapter: adapterOas({ validate: false, enums: 'root' }),
        parsers: [parserTs()],
        storage: fsStorage(),
        plugins: [
          pluginTs({ output: { path: './types', barrel: false, mode: 'directory' } }),
          pluginFaker({ output: { path: './faker', barrel: false, mode: 'directory' } }),
          pluginMsw({ output: { path: './msw', barrel: false, mode: 'directory' }, parser: 'faker', handlers: true, macros: [getAsPost] }),
        ],
      } as Config,
      {
        hooks: new Hookable<KubbHooks>(),
      },
    ).safeBuild()

    expect(Diagnostics.hasError(diagnostics)).toBe(false)

    const handler = await fs.readFile(path.join(output, 'msw', 'findPetsByStatusHandler.ts'), 'utf-8')
    expect(handler).toContain('http.post(')

    // Every name the handler imports from plugin-ts and plugin-faker has to be one those plugins emit.
    const imports = [...handler.matchAll(/import (?:type )?\{ ([^}]+) \} from '(\.\.\/(?:types|faker)\/[^']+)'/g)]
    expect(imports).toHaveLength(2)
    for (const [, names, source] of imports) {
      const targetContent = await fs.readFile(path.resolve(output, 'msw', `${source}.ts`), 'utf-8')
      for (const name of names!.split(', ')) {
        expect(targetContent).toMatch(new RegExp(`export (?:type|function) ${name}\\b`))
      }
    }

    await fs.rm(tmpDir, { recursive: true, force: true })
  })
})
