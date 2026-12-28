export { setupClient } from './deprecated.ts'
export { default, pluginClient, pluginClientName } from './plugin.ts'
export { resolverClient } from './resolvers/resolverClient.ts'
export { clientDependencies, clientParts, resolveClientOptions } from './setup.ts'
export type {
  ClientOptions,
  ClientResolvedOptions,
  Options,
  PluginClient,
  PluginClientOptions,
  PluginClientResolvedOptions,
  ResolvedOptions,
  ResolverClient,
} from './types.ts'
