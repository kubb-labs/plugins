import type { Override, PluginType } from '@kubb/kit'
import type { ReturnTypeOption } from '@internals/client'
import type { ClientOptions, ClientResolvedOptions, ResolverClient } from './clientTypes.ts'

export type * from './clientTypes.ts'
export type { ReturnTypeOption } from '@internals/client'

/**
 * Omits keys from every member of a union, where the built-in `Omit` would collapse the union into one shape.
 */
export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

/**
 * Options for `pluginClient`. It takes the shared client options, without the ones this plugin does not use,
 * plus the required `importPath`.
 *
 * @example
 * ```ts
 * pluginClient({ importPath: '../../../client' })
 * ```
 */
export type PluginClientOptions = DistributiveOmit<ClientOptions, 'sdk' | 'returnType' | 'baseURL' | 'override'> & {
  /**
   * Shape of the value a generated operation resolves to. `'full'` and `'data'` import `withUnwrap` or `unwrapResult`
   * and their types from your `importPath` module, so that module must export them.
   *
   * @default 'plain'
   * @example
   * ```ts
   * pluginClient({ importPath: '../../client', returnType: 'full' })
   * // await getPetById({ path: { petId: 1 } }).unwrap()
   * ```
   */
  returnType?: ReturnTypeOption
  /**
   * Applies different options to operations that match a pattern.
   * `sdk`, `returnType`, and `baseURL` are not available, because this plugin generates standalone operations and your client module owns the base URL.
   */
  override?: Array<Override<Omit<PluginClientResolvedOptions, 'throwOnErrorDefault' | 'sdk' | 'returnType' | 'baseURL'>>>
  /**
   * Import specifier of your own client module, written into every generated import exactly as given.
   * It must resolve from the generated file, so use a relative path, a package name, or an alias.
   *
   * @example
   * ```ts
   * pluginClient({ importPath: '../../../client' }) // relative to src/gen/clients/<tag>/
   * pluginClient({ importPath: '@my-org/api-client' }) // a package
   * ```
   */
  importPath: string
}

/**
 * Options after `pluginClient` applies its defaults.
 */
export type PluginClientResolvedOptions = ClientResolvedOptions & { importPath: string }
/**
 * Plugin type of `@kubb/plugin-client`, registered in the Kubb plugin registry.
 */
export type PluginClient = PluginType<'plugin-client', PluginClientOptions, PluginClientResolvedOptions, ResolverClient>

declare global {
  namespace Kubb {
    interface PluginRegistry {
      'plugin-client': PluginClient
    }
  }
}

/** @deprecated Use `PluginClientOptions`. Removed in the next major. */
export type Options = PluginClientOptions

/** @deprecated Use `PluginClientResolvedOptions`. Removed in the next major. */
export type ResolvedOptions = PluginClientResolvedOptions
