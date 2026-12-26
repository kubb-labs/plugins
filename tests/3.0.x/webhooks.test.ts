import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { getRelativePath } from '@internals/utils'
import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { parserTs } from '@kubb/parser-ts'
import { pluginFaker } from '@kubb/plugin-faker'
import { pluginFetch } from '@kubb/plugin-fetch'
import { pluginMsw } from '@kubb/plugin-msw'
import { pluginReactQuery } from '@kubb/plugin-react-query'
import { pluginSwr } from '@kubb/plugin-swr'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginVueQuery } from '@kubb/plugin-vue-query'
import { pluginZod } from '@kubb/plugin-zod'
import { type Config, Diagnostics, type KubbHooks, fsStorage } from 'kubb/kit'
import { expect, onTestFinished, test } from 'vitest'

const input = path.resolve(import.meta.dirname, '../../schemas/3.0.x/webhooks.yaml')

async function build(name: string, plugins: unknown) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'kubb-webhooks-'))
  onTestFinished(() => fs.rm(tmpDir, { recursive: true, force: true }))
  const output = path.join(tmpDir, name)
  const config = {
    root: tmpDir,
    input,
    output: { path: output, barrel: false },
    adapter: adapterOas({ validate: false }),
    parsers: [parserTs()],
    storage: fsStorage(),
    plugins,
  } as Config
  const { files, diagnostics } = await createKubb(config, { hooks: new Hookable<KubbHooks>() }).safeBuild()

  expect(Diagnostics.hasError(diagnostics)).toBe(false)
  // Only the files of the webhook and the callback matter here.
  return files.map((file) => ({ path: file.path, name: getRelativePath(output, file.path) })).filter((file) => /NewPet|Settled/i.test(file.name))
}

test('writes types, schemas, mocks and parse functions for webhooks and callbacks', async () => {
  const files = await build('all', [pluginTs(), pluginZod(), pluginFaker(), pluginFetch({ validator: 'zod' })])

  expect(files).toHaveLength(8)
  for (const file of files) {
    await expect(await fs.readFile(file.path, 'utf-8')).toMatchFileSnapshot(path.join(import.meta.dirname, '__snapshots__', 'webhooks', file.name))
  }
})

test('hooks and handlers skip webhooks and callbacks', async () => {
  const files = await build('hooks', [pluginTs(), pluginFetch(), pluginReactQuery(), pluginSwr(), pluginVueQuery(), pluginMsw()])

  expect(files.map((file) => file.name).sort()).toStrictEqual([
    './clients/createPaymentSettledPost.ts',
    './clients/postNewPet.ts',
    './types/CreatePaymentSettledPost.ts',
    './types/PostNewPet.ts',
  ])
})
