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
import { pluginTs } from '@kubb/plugin-ts'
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
  return { output, paths: files.map((file) => getRelativePath(output, file.path)).sort(), files }
}

test('writes types, schemas and mocks for webhooks and callbacks', async () => {
  const { output, paths, files } = await build('schemaPlugins', [pluginTs(), pluginZod(), pluginFaker()])

  // plugin-ts prints operation types inline by default, so `createPayment` has no types file, but each webhook has one.
  expect(paths).toStrictEqual([
    './mocks/createCreatePayment.ts',
    './mocks/createCreatePaymentSettledPost.ts',
    './mocks/createPayment.ts',
    './mocks/createPostNewPet.ts',
    './mocks/createSettlement.ts',
    './types/CreatePaymentSettledPost.ts',
    './types/Payment.ts',
    './types/PostNewPet.ts',
    './types/Settlement.ts',
    './zod/createPaymentSchema.ts',
    './zod/createPaymentSettledPostSchema.ts',
    './zod/paymentSchema.ts',
    './zod/postNewPetSchema.ts',
    './zod/settlementSchema.ts',
  ])

  for (const file of files) {
    const relative = getRelativePath(output, file.path)
    if (!/NewPet|Settled/i.test(relative)) continue
    await expect(await fs.readFile(file.path, 'utf-8')).toMatchFileSnapshot(path.join(import.meta.dirname, '__snapshots__', 'webhooks', relative))
  }
})

test('clients, hooks and handlers skip webhooks and callbacks', async () => {
  const { paths } = await build('clients', [pluginTs(), pluginFetch(), pluginReactQuery(), pluginFaker(), pluginMsw()])

  const webhookFiles = paths.filter((file) => /NewPet|Settled/i.test(file))
  expect(webhookFiles.every((file) => file.startsWith('./types/') || file.startsWith('./mocks/'))).toBe(true)
  expect(webhookFiles).toHaveLength(4)
})
