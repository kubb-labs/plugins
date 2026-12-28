import { defineExtension, kubbContext } from '@kubb/kit'
import { createMockedSetupContext, registeredTemplates } from '#mocks'
import { expect, test } from 'vitest'
import { setupClient } from './deprecated.ts'
import { resolveClientOptions } from './setup.ts'

test('setupClient still registers the client templates and the runtime files', async () => {
  const plugin = defineExtension({
    kind: 'plugin',
    meta: { name: 'plugin-mock' },
    setup() {
      setupClient({ resolved: resolveClientOptions({}), client: '/templates/client.ts' })
    },
  })()
  const ctx = createMockedSetupContext()

  await kubbContext.run(ctx, () => plugin.setup?.({}, ctx))

  expect(registeredTemplates(ctx)).not.toHaveLength(0)
  expect(ctx.injectFile).toHaveBeenCalledWith(expect.objectContaining({ baseName: 'client.ts', copy: '/templates/client.ts' }))
})
