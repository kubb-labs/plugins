import * as kit from '@kubb/kit'
import type { Config } from '@kubb/kit'
import { clientParts, type ClientPartsOptions } from './setup.ts'

type Parts = ReturnType<typeof clientParts>

// The functions Kubb v5 has and v6 does not. Read from the namespace, since a named import of them fails to load on v6.
type KitV5 = {
  useConfig(): Config
  setResolver(resolver: Parts['resolver']): void
  addMacro(...macros: Parts['macros']): void
  addTemplate(template: Parts['templates'][number]): void
  injectFile(file: Parts['files'][number]): void
}

/**
 * Registers what {@link clientParts} returns, except the options, which the plugin sets itself.
 *
 * @deprecated Return `clientParts(...)` from `setup` instead. Kubb v6 cannot run this function.
 */
export function setupClient(options: Omit<ClientPartsOptions, 'config'>): void {
  const { useConfig, setResolver, addMacro, addTemplate, injectFile } = kit as unknown as Partial<KitV5>
  if (!useConfig || !setResolver || !addMacro || !addTemplate || !injectFile) {
    throw new kit.Diagnostics.Error({
      code: kit.Diagnostics.code.pluginFailed,
      severity: 'error',
      message: '`setupClient` from @kubb/plugin-client needs Kubb v5.',
      help: 'Return `clientParts({ ...options, config: ctx.config })` from `setup(options, ctx)` instead.',
      location: { kind: 'config' },
    })
  }

  const { resolver, macros, templates, files } = clientParts({ ...options, config: useConfig() })

  setResolver(resolver)
  addMacro(...macros)
  for (const template of templates) addTemplate(template)
  for (const file of files) injectFile(file)
}
