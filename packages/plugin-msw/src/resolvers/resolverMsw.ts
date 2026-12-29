import { memoName } from '@internals/shared'
import { casing, createResolver, operationKey } from '@kubb/kit'
import type { PluginMsw } from '../types.ts'

/**
 * Default resolver used by `@kubb/plugin-msw`. Decides the names and file
 * paths for every generated MSW handler. Function names get a `Handler`
 * suffix; the aggregate export is always `handlers`.
 *
 * The top-level `name` applies the `handler` suffix, and `file.name` names each file from the `operationId`, so a `name`
 * override leaves the files alone. Operation-specific naming is grouped under the `handler` namespace.
 *
 * @example Resolve a handler name
 * ```ts
 * import { resolverMsw } from '@kubb/plugin-msw'
 *
 * resolverMsw.name('addPet') // 'addPetHandler'
 * resolverMsw.handler.responseName(node, 200) // 'addPetHandlerResponse200'
 * ```
 */
export const resolverMsw = createResolver<PluginMsw>({
  pluginName: 'plugin-msw',
  file: {
    // The default handler name, not `this.name`, so a `name` override renames identifiers and leaves files alone.
    name(node) {
      return node.kind === 'Operation' ? casing.camel(node.operationId, { suffix: 'handler' }) : undefined
    },
  },
  name(name) {
    return memoName({ resolver: this, slot: 'shared:names', name, compute: () => casing.camel(name, { suffix: 'handler' }) })
  },
  handler: {
    name(node) {
      const name = this.name(node.operationId)
      return this.resolveName({ key: operationKey(node, 'handler', 'name'), name })
    },
    responseName(node, statusCode) {
      const name = `${this.handler.name(node)}Response${statusCode}`
      return this.resolveName({ key: operationKey(node, 'handler', 'response', statusCode), name })
    },
    listName() {
      return this.resolveName({ key: ['handlers', 'list'], name: 'handlers' })
    },
  },
})
