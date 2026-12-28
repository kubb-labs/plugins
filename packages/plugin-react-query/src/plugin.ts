import { addMacro, addTemplate, defineExtension, injectFile, Resolver, setOptions, setResolver, useConfig } from '@kubb/kit'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { resolveContractClient } from '@internals/client'
import { pluginTsName } from '@kubb/plugin-ts'
import { mutationKeyTransformer, queryKeyTransformer, resolveInfiniteConfig, resolveMutationConfig, resolveQueryConfig } from '@internals/tanstack-query'
import {
  customHookOptionsFileOperations,
  hookOptionsOperations,
  infiniteQueryOperation,
  mutationOperation,
  queryOperation,
  suspenseInfiniteQueryOperation,
  suspenseQueryOperation,
} from './templates'
import { resolverReactQuery } from './resolvers/resolverReactQuery.ts'
import type { PluginReactQuery, ResolverReactQuery } from './types.ts'
import { withQueryKeyPath, withQueryKeyTemplate } from './withQueryKey.ts'

/**
 * Canonical plugin name for `@kubb/plugin-react-query`. Used for driver lookups
 * and cross-plugin dependency references.
 */
export const pluginReactQueryName = 'plugin-react-query' satisfies PluginReactQuery['name']

/**
 * Generates one TanStack Query hook per OpenAPI operation for React. Queries
 * become `useFoo`, with `useFooSuspense` and `useFooInfinite` variants.
 * Mutations become `useFoo`. Each hook is fully typed: query keys, input
 * variables, response data, and error shape all come from the spec.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'kubb/config'
 * import { pluginTs } from '@kubb/plugin-ts'
 * import { pluginReactQuery } from '@kubb/plugin-react-query'
 *
 * export default defineConfig({
 *   input: './petStore.yaml',
 *   output: { path: './src/gen' },
 *   plugins: [
 *     pluginTs(),
 *     pluginReactQuery({
 *       output: { path: './hooks' },
 *       suspense: {},
 *     }),
 *   ],
 * })
 * ```
 */
export const pluginReactQuery = defineExtension<PluginReactQuery>({
  kind: 'plugin',
  meta: { name: pluginReactQueryName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  dependencies: { [pluginTsName]: { optional: true } },
  setup(options) {
    const {
      output = { path: 'hooks', barrel: { type: 'named' } },
      group,
      exclude = [],
      include,
      override = [],
      suspense = false,
      infinite = false,
      mutation = {},
      query = {},
      mutationKey = mutationKeyTransformer,
      queryKey = queryKeyTransformer,
      customOptions,
      hooks = false,
      client,
      returnType = 'data',
      resolver: userResolver,
      macros: userMacros,
    } = options

    const resolver = userResolver ? Resolver.merge<ResolverReactQuery>(resolverReactQuery, ...[userResolver].flat()) : resolverReactQuery

    setResolver(resolver)
    addMacro(...(userMacros ?? []))

    addTemplate(queryOperation)
    addTemplate(suspenseQueryOperation)
    addTemplate(infiniteQueryOperation)
    addTemplate(suspenseInfiniteQueryOperation)
    addTemplate(mutationOperation)
    addTemplate(hookOptionsOperations)
    addTemplate(customHookOptionsFileOperations)
    if (hooks || override.some((entry) => entry.options.hooks === true)) {
      injectFile({ baseName: 'withQueryKey.ts', path: withQueryKeyPath(useConfig()), copy: withQueryKeyTemplate })
    }

    setOptions<PluginReactQuery>({
      output,
      client: resolveContractClient({ plugin: pluginReactQueryName, client, plugins: useConfig().plugins }),
      returnType,
      queryKey,
      query: resolveQueryConfig(query, { importPath: '@tanstack/react-query' }),
      mutationKey,
      mutation: resolveMutationConfig(mutation, { importPath: '@tanstack/react-query' }),
      infinite: resolveInfiniteConfig(infinite),
      suspense,
      customOptions: customOptions ? { name: 'useCustomHookOptions', ...customOptions } : null,
      hooks,
      group: group ?? null,
      exclude,
      include,
      override,
      resolver,
    })
  },
})

export default pluginReactQuery
