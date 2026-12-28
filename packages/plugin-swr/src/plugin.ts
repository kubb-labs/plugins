import { addMacro, addTemplate, defineExtension, Resolver, setOptions, setResolver, useConfig } from '@kubb/kit'
import { compatibility } from '../kubb-extension.json'
import { version } from '../package.json'
import { pluginTsName } from '@kubb/plugin-ts'
import { resolveContractClient } from '@internals/client'
import { mutationKeyTransformer, queryKeyTransformer, resolveMutationConfig, resolveQueryConfig } from '@internals/tanstack-query'
import { mutationOperation, queryOperation } from './templates'
import { resolverSwr } from './resolvers/resolverSwr.ts'
import type { PluginSwr, ResolverSwr } from './types.ts'

/**
 * Canonical plugin name for `@kubb/plugin-swr`. Used for driver lookups and cross-plugin
 * dependency references.
 */
export const pluginSwrName = 'plugin-swr' satisfies PluginSwr['name']

/**
 * Generates SWR hooks from OpenAPI operations. Read operations become `useFoo` hooks built on
 * `useSWR` and write operations become `useFoo` hooks built on `useSWRMutation`, wrapping the
 * client functions from a client plugin: `@kubb/plugin-fetch`, `@kubb/plugin-axios`, `@kubb/plugin-ky` or `@kubb/plugin-client`.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'kubb/config'
 * import { pluginTs } from '@kubb/plugin-ts'
 * import { pluginSwr } from '@kubb/plugin-swr'
 *
 * export default defineConfig({
 *   input: './petStore.yaml',
 *   output: { path: './src/gen' },
 *   plugins: [
 *     pluginTs(),
 *     pluginSwr({ output: { path: './hooks' } }),
 *   ],
 * })
 * ```
 */
export const pluginSwr = defineExtension<PluginSwr>({
  kind: 'plugin',
  meta: { name: pluginSwrName, version, compatibility, issues: 'https://github.com/kubb-labs/plugins/issues' },
  dependencies: { [pluginTsName]: { optional: true } },
  setup(options) {
    const {
      output = { path: 'hooks', barrel: { type: 'named' } },
      group,
      exclude = [],
      include,
      override = [],
      mutation = {},
      query = {},
      mutationKey = mutationKeyTransformer,
      queryKey = queryKeyTransformer,
      client,
      returnType = 'data',
      resolver: userResolver,
      macros: userMacros,
    } = options

    const resolver = userResolver ? Resolver.merge<ResolverSwr>(resolverSwr, ...[userResolver].flat()) : resolverSwr

    setResolver(resolver)
    addMacro(...(userMacros ?? []))

    addTemplate(queryOperation)
    addTemplate(mutationOperation)

    setOptions<PluginSwr>({
      output,
      client: resolveContractClient({ plugin: pluginSwrName, client, plugins: useConfig().plugins }),
      returnType,
      queryKey,
      query: resolveQueryConfig(query, { importPath: 'swr' }),
      mutationKey,
      mutation: resolveMutationConfig(mutation, { importPath: 'swr/mutation' }),
      group: group ?? null,
      exclude,
      include,
      override,
      resolver,
    })
  },
})

export default pluginSwr
