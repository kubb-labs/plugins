import { createInferredTypeResolver } from '@internals/shared'
import { addMacro, addTemplate, defineExtension, getResolver, provide, Resolver, setOptions, setPrinter, setResolver } from '@kubb/kit'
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

    setResolver(userResolver ? Resolver.merge(resolverZod, ...[userResolver].flat()) : resolverZod)
    const resolvedInferred = inferred === 'direction' ? 'codec' : inferred
    // Codec types carry the domain value, so they win over plugin-ts. Plain inferred types are the fallback without plugin-ts.
    if (resolvedInferred) {
      provide('types', () => createInferredTypeResolver<ResolverTs>(getResolver(pluginZodName)), { priority: resolvedInferred === 'codec' ? 1 : -1 })
    }
    addMacro(...(userMacros ?? []))
    setPrinter(createPrinterZod)
    addTemplate(zodSchema)
    addTemplate(zodOperation)

    setOptions<PluginZod>({
      output,
      exclude,
      include,
      override,
      group: group ?? null,
      importPath,
      coercion,
      // `'direction'` is the deprecated name of `'codec'`.
      inferred: resolvedInferred,
      guidType,
      regexType,
      oneOfType,
      compile,
      meta: resolveMetaOptions(meta),
      mini,
      typeGuards,
      printer,
    })
  },
})

export default pluginZod
