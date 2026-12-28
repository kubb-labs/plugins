import { addMacro, addTemplate, defineExtension, getResolver, provide, Resolver, setOptions, setPrinter, setResolver } from '@kubb/kit'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { typeOperation, typeSchema } from './templates/type.tsx'
import { createPrinterTs } from './printers/printerTs.ts'
import { resolverTs } from './resolvers/resolverTs.ts'
import type { PluginTs } from './types.ts'

/**
 * Canonical plugin name for `@kubb/plugin-ts`. Used for driver lookups and
 * cross-plugin dependency references.
 */
export const pluginTsName = 'plugin-ts' satisfies PluginTs['name']

/**
 * Generates TypeScript `type` aliases and `interface` declarations from an
 * OpenAPI spec. The foundation that every other Kubb plugin builds on:
 * clients, query hooks, mocks, and validators all reference the names this
 * plugin produces.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'kubb/config'
 * import { pluginTs } from '@kubb/plugin-ts'
 *
 * export default defineConfig({
 *   input: './petStore.yaml',
 *   output: { path: './src/gen' },
 *   plugins: [
 *     pluginTs({
 *       output: { path: './types' },
 *       enum: { type: 'asConst' },
 *       optionalType: 'questionTokenAndUndefined',
 *     }),
 *   ],
 * })
 * ```
 */
export const pluginTs = defineExtension<PluginTs>({
  kind: 'plugin',
  meta: { name: pluginTsName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  setup(options) {
    const {
      output = { path: 'types', barrel: { type: 'named' } },
      group,
      exclude = [],
      include,
      override = [],
      enum: enumOptions = {},
      optionalType = 'questionToken',
      arrayType = 'array',
      syntaxType = 'type',
      operations = 'inline',
      printer,
      resolver: userResolver,
      macros: userMacros,
    } = options

    const resolvedEnum = {
      type: enumOptions.type ?? 'asConst',
      constCasing: enumOptions.constCasing ?? 'camelCase',
      typeSuffix: enumOptions.typeSuffix ?? 'Key',
      keyCasing: enumOptions.keyCasing ?? 'none',
    }

    setResolver(userResolver ? Resolver.merge(resolverTs, ...[userResolver].flat()) : resolverTs)
    provide('types', () => getResolver(pluginTsName))
    addMacro(...(userMacros ?? []))
    setPrinter(createPrinterTs)
    addTemplate(typeSchema)
    addTemplate(typeOperation)

    setOptions<PluginTs>({
      output,
      exclude,
      include,
      override,
      optionalType,
      group: group ?? null,
      arrayType,
      enum: resolvedEnum,
      syntaxType,
      operations,
      printer,
      macros: userMacros,
    })
  },
})

export default pluginTs
