import { ast } from '@internals/ast'
import path from 'node:path'
import { defineExtension, Diagnostics, injectFile, setOptions, useConfig } from '@kubb/kit'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { getPageHTML, isOpenApiDocument } from './redoc.ts'
import type { PluginRedoc } from './types.ts'

/**
 * Canonical plugin name for `@kubb/plugin-redoc`. Used for driver lookups and
 * cross-plugin dependency references.
 */
export const pluginRedocName = 'plugin-redoc' satisfies PluginRedoc['name']

/**
 * Generates a self-contained static HTML documentation page from your OpenAPI
 * spec using Redoc. The file is regenerated on every Kubb build, so the docs
 * stay in lockstep with the spec the rest of your code is generated from.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'kubb/config'
 * import { pluginRedoc } from '@kubb/plugin-redoc'
 *
 * export default defineConfig({
 *   input: './petStore.yaml',
 *   output: { path: './src/gen' },
 *   plugins: [
 *     pluginRedoc({ output: { path: 'docs.html' } }),
 *   ],
 * })
 * ```
 */
export const pluginRedoc = defineExtension<PluginRedoc>({
  kind: 'plugin',
  meta: { name: pluginRedocName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  async setup(options) {
    const config = useConfig()
    const { output = { path: 'docs.html' } } = options

    const adapter = config.adapter
    const document = adapter?.document

    if (!isOpenApiDocument(document)) {
      throw new Diagnostics.Error({
        code: Diagnostics.code.adapterRequired,
        severity: 'error',
        message: `Plugin "${pluginRedocName}" needs an OpenAPI document, but ${adapter ? `the "${adapter.name}" adapter did not produce one` : 'the config has no adapter'}.`,
        help: 'Use an adapter that reads OpenAPI, such as `adapterOas()` in kubb.config.ts.',
        location: { kind: 'config' },
        plugin: pluginRedocName,
      })
    }

    const pageHTML = getPageHTML(document)

    const filePath = path.resolve(config.root, config.output.path, output.path || './docs.html')
    const baseName = path.basename(filePath) as `${string}.${string}`

    injectFile({
      baseName,
      path: filePath,
      sources: [
        ast.factory.createSource({
          name: baseName,
          nodes: [ast.factory.createText(pageHTML)],
        }),
      ],
    })

    setOptions<PluginRedoc>({ output })
  },
})

export default pluginRedoc
