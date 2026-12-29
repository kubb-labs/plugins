import * as kit from '@kubb/kit'
import type { KubbPluginSetupContext } from '@kubb/kit'
import { createMockedSetupContext, registeredTemplates } from '#mocks'
import { expect, test } from 'vitest'
import { setupClient } from './deprecated.ts'
import { resolveClientOptions } from './setup.ts'

// Only Kubb v5 has it.
const { kubbContext } = kit as unknown as { kubbContext?: { run(ctx: KubbPluginSetupContext, fn: () => unknown): Promise<unknown> } }

const plugin = kit.defineExtension({
  kind: 'plugin',
  meta: { name: 'plugin-mock' },
  setup() {
    setupClient({ resolved: resolveClientOptions({}), client: '/templates/client.ts' })
  },
})()

test.runIf(kubbContext)('setupClient still registers the client templates and the runtime files on Kubb v5', async () => {
  const ctx = createMockedSetupContext()

  await kubbContext?.run(ctx, () => plugin.setup?.({}, ctx))

  expect(registeredTemplates(ctx)).not.toHaveLength(0)
  expect(ctx.injectFile).toHaveBeenCalledWith(expect.objectContaining({ baseName: 'client.ts', copy: '/templates/client.ts' }))
})

test.skipIf(kubbContext)('setupClient names its replacement on Kubb v6', async () => {
  await expect(plugin.setup?.({}, createMockedSetupContext())).rejects.toThrow('`setupClient` from @kubb/plugin-client needs Kubb v5.')
})
