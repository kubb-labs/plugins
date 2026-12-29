import { memoName } from '@internals/shared'
import { ensureValidVarName } from '@internals/utils'
import { casing, createResolver, operationKey, resolverCasedFile, resolverOperationParams, resolverOperationResponse } from '@kubb/kit'
import type { PluginTs } from '../types.ts'

/**
 * Default resolver used by `@kubb/plugin-ts`. Decides the names and file paths
 * for generated TypeScript types. Other plugins should read the build's resolver
 * through `ctx.getResolver(pluginTsName)` to share its name allocations.
 *
 * The `default` helpers are supplied by `createResolver`. This plugin overrides the top-level `name`
 * to use PascalCase for value and type names and `file` to write PascalCase file paths (dotted names
 * become `/`-joined), and groups the operation-specific naming under the `param`, `response`, and
 * `enum` namespaces.
 *
 * @example Resolve a type and file name
 * ```ts
 * import { resolverTs } from '@kubb/plugin-ts'
 *
 * resolverTs.name('list pets')                     // 'ListPets'
 * resolverTs.response.status(node, 200)            // 'ListPetsStatus200'
 * ```
 */
export const resolverTs = createResolver<PluginTs>({
  pluginName: 'plugin-ts',
  name(name) {
    return memoName({ resolver: this, slot: 'shared:names', name, compute: () => ensureValidVarName(casing.pascal(name)) })
  },
  ...resolverCasedFile(casing.pascal),
  ...resolverOperationParams,
  response: {
    ...resolverOperationResponse.response,
    options(node) {
      const name = this.name(`${node.operationId} Options`)
      return this.resolveName({ key: operationKey(node, 'response', 'options'), name })
    },
  },
  enum: {
    keyName(node, enumTypeSuffix = 'Key') {
      return `${this.name(node.name ?? '')}${enumTypeSuffix}`
    },
  },
})
