import { createInferredTypeResolver } from '@internals/shared'
import { defineExtension, Resolver } from '@kubb/kit'
import type { ResolverTs } from '@kubb/plugin-ts'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { createPrinterZod } from './printers/printer.ts'
import { resolverZod } from './resolvers/resolverZod.ts'
import { zodOperation } from './templates/zodOperation.tsx'
import { zodSchema } from './templates/zodSchema.tsx'
import type { PluginZod } from './types.ts'
import { resolveMetaOptions } from './utils.ts'

/**
 * Canonical plugin name for `@kubb/plugin-zod`. Used for driver lookups and
 * cross-plugin dependency references.
 */
export const pluginZodName = 'plugin-zod' satisfies PluginZod['name']

/**
 * Generates Zod v4 schemas from an OpenAPI spec. Use them to validate API
 * responses at runtime, build form schemas, or feed back into router libraries
 * that consume Zod (tRPC, Hono, Elysia). Pair with `@kubb/plugin-axios` or
 * `@kubb/plugin-fetch` and set the client's `validator: 'zod'` to validate every response
 * automatically.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'kubb/config'
 * import { pluginTs } from '@kubb/plugin-ts'
 * import { pluginZod } from '@kubb/plugin-zod'
 *
 * export default defineConfig({
 *   input: './petStore.yaml',
 *   output: { path: './src/gen' },
 *   plugins: [
 *     pluginTs(),
 *     pluginZod({
 *       output: { path: './zod' },
 *       inferred: true,
 *     }),
 *   ],
 * })
 * ```
 */
export const pluginZod = defineExtension<PluginZod>({
  kind: 'plugin',
  meta: { name: pluginZodName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  setup(options) {
    const {
      output = { path: 'zod', barrel: { type: 'named' } },
      group,
      exclude = [],
      include,
      override = [],
      compile = false,
      meta,
      mini = false,
      guidType = 'uuid',
      regexType = 'literal',
      oneOfType = 'union',
      importPath = mini ? 'zod/mini' : 'zod',
      coercion = false,
      inferred = false,
      typeGuards = false,
      printer,
      resolver: userResolver,
      macros: userMacros,
    } = options

    // `'direction'` is the deprecated name of `'codec'`.
    const resolvedInferred = inferred === 'direction' ? 'codec' : inferred

    return {
      options: {
        output,
        exclude,
        include,
        override,
        group: group ?? null,
        importPath,
        coercion,
        inferred: resolvedInferred,
        guidType,
        regexType,
        oneOfType,
        compile,
        meta: resolveMetaOptions(meta),
        mini,
        typeGuards,
        printer,
      },
      resolver: Resolver.merge(resolverZod, userResolver),
      macros: userMacros,
      printer: createPrinterZod,
      templates: [zodSchema, zodOperation],
      // Only for older client, query, and MCP plugins. Newer ones pick the types plugin themselves, and Kubb v6 removes `provides`.
      provides: {
        // Codec types carry the domain value, so they win over plugin-ts. Plain inferred types are the fallback without plugin-ts.
        types: resolvedInferred && {
          resolver: (resolver) => createInferredTypeResolver<ResolverTs>(resolver),
          priority: resolvedInferred === 'codec' ? 1 : -1,
        },
      },
    }
  },
})

export default pluginZod
