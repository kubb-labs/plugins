import { fileURLToPath } from 'node:url'
import { defineExtension, type PluginParts } from '@kubb/kit'
import { clientDependencies, clientParts, resolveClientOptions } from '@kubb/plugin-client'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import type { PluginFetch } from './types.ts'

/**
 * Canonical plugin name for `@kubb/plugin-fetch`. Used for driver lookups and cross-plugin
 * dependency references.
 */
export const pluginFetchName = 'plugin-fetch' satisfies PluginFetch['name']

/**
 * Generates a type-safe HTTP client pinned to the Fetch API. Each operation becomes one async
 * function that takes a single grouped `options` object and returns the shared `RequestResult`
 * contract. The runtime is always bundled into `.kubb/client.ts`, so generated code never imports
 * from `@kubb/plugin-fetch` and the only runtime dependency is the global `fetch`.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'kubb/config'
 * import { pluginTs } from '@kubb/plugin-ts'
 * import { pluginFetch } from '@kubb/plugin-fetch'
 *
 * export default defineConfig({
 *   input: './petStore.yaml',
 *   output: { path: './src/gen' },
 *   plugins: [
 *     pluginTs(),
 *     pluginFetch({ output: { path: './clients' } }),
 *   ],
 * })
 * ```
 */
export const pluginFetch = defineExtension<PluginFetch>({
  kind: 'plugin',
  meta: { name: pluginFetchName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  dependencies: clientDependencies,
  setup(options, { config }): PluginParts<PluginFetch> {
    return clientParts({
      config,
      resolved: resolveClientOptions(options),
      macros: options.macros,
      client: fileURLToPath(new URL('../templates/client.ts', import.meta.url)),
    })
  },
})

export default pluginFetch
