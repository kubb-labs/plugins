import { defineExtension, type PluginParts } from '@kubb/kit'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { createClientTemplates } from './templates/client.tsx'
import { defaultMacros } from './macros.ts'
import { clientDependencies, resolveClientOptions } from './setup.ts'
import type { PluginClient } from './types.ts'

/**
 * Canonical plugin name for `@kubb/plugin-client`.
 */
export const pluginClientName = 'plugin-client' satisfies PluginClient['name']

/**
 * Generates typed operations that call a client module owned by your application.
 * The module at `importPath` must export the runtime helpers and types used by generated operations.
 * Kubb does not copy or inject a transport implementation.
 *
 * @example
 * ```ts
 * pluginClient({ importPath: '../api/client' })
 * ```
 */
export const pluginClient = defineExtension<PluginClient>({
  kind: 'plugin',
  meta: { name: pluginClientName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  dependencies: clientDependencies,
  setup(options): PluginParts<PluginClient> {
    // The shared defaults, except that a client module the application owns returns the body by default.
    const resolved = resolveClientOptions({ ...options, returnType: options.returnType ?? 'plain' })

    return {
      options: { ...resolved, importPath: options.importPath },
      resolver: resolved.resolver,
      macros: [...defaultMacros, ...(options.macros ?? [])],
      templates: createClientTemplates<PluginClient>(),
    }
  },
})

export default pluginClient
