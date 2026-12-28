import { addMacro, addTemplate, injectFile, setResolver, useConfig } from '@kubb/kit'
import { clientParts, type ClientPartsOptions } from './setup.ts'

/**
 * Registers what {@link clientParts} returns, except the options, which the plugin sets itself.
 *
 * @deprecated Return `clientParts(...)` from `setup` instead. Removed in Kubb v6.
 */
export function setupClient(options: Omit<ClientPartsOptions, 'config'>): void {
  const { resolver, macros, templates, files } = clientParts({ ...options, config: useConfig() })

  setResolver(resolver)
  addMacro(...macros)
  for (const template of templates) addTemplate(template)
  for (const file of files) injectFile(file)
}
