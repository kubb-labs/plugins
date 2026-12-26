import { resolveOperationName } from '@internals/shared'
import { ensureValidVarName } from '@internals/utils'
import { casing, createResolver } from '@kubb/kit'
import type { PluginContractClient, ResolverClient } from '../types.ts'

/**
 * Default resolver shared by the client plugins. Functions use safe camelCase identifiers and
 * files inherit the built-in casing; classes and tag groups use PascalCase.
 *
 * @example
 * ```ts
 * resolverClient.name('show pet by id')  // 'showPetById'
 * resolverClient.groupName('pet')        // 'PetClient'
 * resolverClient.webhookName('new pet')  // 'parseNewPet'
 * ```
 */
export const resolverClient: ResolverClient = createResolver<PluginContractClient>({
  pluginName: 'plugin-contract-client',
  name: resolveOperationName,
  className(name) {
    return ensureValidVarName(casing.pascal(name))
  },
  groupName(name) {
    return ensureValidVarName(casing.pascal(`${name} Client`))
  },
  propertyName(name) {
    return ensureValidVarName(casing.camel(name))
  },
  webhookName(name) {
    return ensureValidVarName(casing.camel(`parse ${name}`))
  },
})
