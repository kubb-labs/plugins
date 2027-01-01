import { defineExtension, Resolver } from '@kubb/kit'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { typeOperation, typeSchema } from './templates/type.tsx'
import { createPrinterTs } from './printers/printerTs.ts'
import { resolverTs } from './resolvers/resolverTs.ts'
import type { EnumOptions, PluginTs, PluginTsOptions, ResolvedEnumOptions } from './types.ts'

/**
 * Canonical plugin name for `@kubb/plugin-ts`. Used for driver lookups and
 * cross-plugin dependency references.
 */
export const pluginTsName = 'plugin-ts' satisfies PluginTs['name']

function resolveEnum({ type, constCasing, typeSuffix, keyCasing }: EnumOptions | ResolvedEnumOptions = {}): ResolvedEnumOptions {
  return {
    type: type ?? 'asConst',
    constCasing: constCasing ?? 'camelCase',
    typeSuffix: typeSuffix ?? 'Key',
    keyCasing: keyCasing ?? 'none',
  }
}

// An override replaces the plugin's `enum` as a whole, so the fields it leaves out need the same defaults.
function resolveOverride(entry: NonNullable<PluginTsOptions['override']>[number]): PluginTs['resolvedOptions']['override'][number] {
  const { enum: enumOptions, ...options } = entry.options

  return { ...entry, options: enumOptions ? { ...options, enum: resolveEnum(enumOptions) } : options }
}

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
      enum: enumOptions,
      optionalType = 'questionToken',
      arrayType = 'array',
      syntaxType = 'type',
      operations = 'inline',
      printer,
      resolver: userResolver,
      macros: userMacros,
    } = options

    return {
      options: {
        output,
        exclude,
        include,
        override: override.map(resolveOverride),
        optionalType,
        group: group ?? null,
        arrayType,
        enum: resolveEnum(enumOptions),
        syntaxType,
        operations,
        printer,
        macros: userMacros,
      },
      resolver: Resolver.merge(resolverTs, userResolver),
      macros: userMacros,
      printer: createPrinterTs,
      templates: [typeSchema, typeOperation],
      // Only for older client, query, and MCP plugins. Newer ones pick the types plugin themselves, and Kubb v6 removes `provides`.
      provides: { types: { resolver: (resolver) => resolver } },
    }
  },
})

export default pluginTs
