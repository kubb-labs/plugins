import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { parserTs } from '@kubb/parser-ts'
import { pluginAxios } from '@kubb/plugin-axios'
import { pluginBarrel } from '@kubb/plugin-barrel'
import { pluginFetch } from '@kubb/plugin-fetch'
import { pluginKy } from '@kubb/plugin-ky'
import { pluginTs } from '@kubb/plugin-ts'
import { type Config, Diagnostics, fsStorage, type KubbHooks } from 'kubb/kit'
import { Rolldown } from 'tsdown'
import { describe, expect, test } from 'vitest'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const compiler = path.join(path.dirname(createRequire(import.meta.url).resolve('typescript/package.json')), 'bin/tsc')

async function generate(clientPlugin: unknown, input: string) {
  const output = await fs.mkdtemp(path.join(os.tmpdir(), 'kubb-test-runtime-barrel-'))
  const { diagnostics } = await createKubb(
    {
      root: dirname,
      input: `../../schemas/3.0.x/${input}`,
      output: { path: output, barrel: { type: 'named' } },
      adapter: adapterOas({ validate: false }),
      parsers: [parserTs()],
      storage: fsStorage(),
      plugins: [pluginBarrel(), pluginTs({ output: { path: './types', barrel: { type: 'named' } } }), clientPlugin],
    } as Config,
    { hooks: new Hookable<KubbHooks>() },
  ).safeBuild()
  expect(Diagnostics.hasError(diagnostics)).toBe(false)

  return output
}

// The root barrel re-exports every `.kubb/` file with `export *`. Under ES module rules a name that two of them export
// from different declarations is ambiguous and dropped: Rolldown warns with NAMESPACE_CONFLICT, and an import of that name
// from the barrel fails the build.
describe('client runtime barrel', () => {
  describe.each([
    { name: 'fetch', createPlugin: () => pluginFetch() },
    { name: 'axios', createPlugin: () => pluginAxios() },
    { name: 'ky', createPlugin: () => pluginKy() },
  ])('$name', ({ name, createPlugin }) => {
    test.each(['petStore.yaml', 'eventStream.yaml'])('every runtime export has one declaration (%s)', async (input) => {
      const output = await generate(createPlugin(), input)
      try {
        const barrel = await fs.readFile(path.join(output, 'index.ts'), 'utf8')
        const runtime = [...barrel.matchAll(/^export \* from '(\.\/\.kubb\/[^']+)'$/gm)].map((match) => match[1]!)
        expect(runtime).toContain('./.kubb/client')
        // `client.ts` re-exports both, with the transport's request and response types.
        expect(runtime).not.toContain('./.kubb/core')
        expect(runtime).not.toContain('./.kubb/types')

        const logs: Array<string> = []
        const bundle = await Rolldown.rolldown({
          input: path.join(output, 'index.ts'),
          external: (id) => !id.startsWith('.') && !path.isAbsolute(id),
          onLog: (_level, log) => void logs.push(`${log.code}: ${log.message}`),
        })
        const { output: chunks } = await bundle.generate({ format: 'esm' })
        await bundle.close()

        expect(logs.filter((log) => /NAMESPACE_CONFLICT|AMBIGUOUS/.test(log))).toEqual([])
        expect(chunks[0].exports).toEqual(expect.arrayContaining(['isResponseError', 'ResponseError', 'client', 'createClient']))

        // TypeScript skips a module it already reached through another `export *`, so the barrel's order hides type
        // conflicts. Listing the files that other files re-export first makes it report every shadowed name (TS2308).
        // The runtime imports its transport, such as `axios` or `ky`, so the check resolves the plugin's own dependencies.
        await fs.symlink(path.resolve(dirname, '../../packages', `plugin-${name}`, 'node_modules'), path.join(output, 'node_modules'), 'dir')
        await fs.writeFile(
          path.join(output, 'runtime.ts'),
          runtime
            .toReversed()
            .map((file) => `export * from '${file}'\n`)
            .join(''),
        )
        const flags = [
          '--ignoreConfig',
          '--noEmit',
          '--strict',
          '--skipLibCheck',
          '--allowImportingTsExtensions',
          '--module',
          'preserve',
          '--moduleResolution',
          'bundler',
          '--target',
          'es2022',
        ]
        const result = spawnSync(process.execPath, [compiler, ...flags, path.join(output, 'runtime.ts')], { encoding: 'utf8' })
        expect(result.stdout.split('\n').filter((line) => line.includes('TS2308'))).toEqual([])
        expect(result.status, result.stdout).toBe(0)
      } finally {
        await fs.rm(output, { recursive: true, force: true })
      }
    })
  })
})
