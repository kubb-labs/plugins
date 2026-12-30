import { fileURLToPath } from 'node:url'
import { createKubb } from '@kubb/core'
import * as kit from '@kubb/kit'
import { pluginTs } from '@kubb/plugin-ts'
import { createMockedAdapter } from '#mocks'
import { expect, test } from 'vitest'
import { setupClient } from './deprecated.ts'
import { resolveClientOptions } from './setup.ts'

// Only Kubb v5 has it.
const isV5 = 'kubbContext' in kit

const client = fileURLToPath(new URL('../templates/client.ts', import.meta.url))
const plugin = kit.defineExtension({
  kind: 'plugin',
  meta: { name: 'plugin-mock' },
  setup() {
    const options = resolveClientOptions({})
    setupClient({ resolved: options, client })

    return { options }
  },
})()

function runBuild() {
  const listPets = kit.ast.factory.createOperation({ operationId: 'listPets', method: 'GET', path: '/pets', responses: [] })
  const adapter = createMockedAdapter({ parse: async () => ({ node: kit.ast.factory.createInput({ operations: [listPets] }), document: null }) })

  return createKubb({ input: {}, adapter, output: { path: './gen', write: false }, plugins: [pluginTs(), plugin] }).generate({ throwOnError: false })
}

test.runIf(isV5)('setupClient still registers the client templates and the runtime files on Kubb v5', async () => {
  const { files, diagnostics } = await runBuild()

  expect(kit.Diagnostics.hasError(diagnostics)).toBe(false)
  expect(files).toContainEqual(expect.objectContaining({ baseName: 'listPets.ts', text: expect.stringContaining('export function listPets') }))
  expect(files).toContainEqual(expect.objectContaining({ baseName: 'client.ts', copy: client }))
})

test.skipIf(isV5)('setupClient names its replacement on Kubb v6', async () => {
  const { diagnostics } = await runBuild()

  expect(diagnostics).toContainEqual(expect.objectContaining({ message: '`setupClient` from @kubb/plugin-client needs Kubb v5.' }))
})
