import { ast } from '@internals/ast'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { type Config, Resolver, type Template } from '@kubb/kit'
import { pluginTsName } from '@kubb/plugin-ts'
import { pluginValibotName, pluginZodName, resolveValidatorLibrary } from './builders/validatorLibrary.ts'
import { createClientTemplates } from './templates/client.tsx'
import { createSdkTemplate } from './templates/sdk.tsx'
import { defaultMacros } from './macros.ts'
import { resolverClient } from './resolvers/resolverClient.ts'
import type { ClientOptions, ClientResolvedOptions, ContractClientFactory, ResolverClient } from './types.ts'

// Resolved from a file directly in `src/`, so the same `../templates/` path works from `dist/`.
const templatePath = (name: string) => fileURLToPath(new URL(`../templates/${name}`, import.meta.url))

/**
 * Applies the client option defaults and merges a user `resolver` over the built-in one.
 */
export function resolveClientOptions(options: ClientOptions): ClientResolvedOptions {
  const {
    output = { path: 'clients', barrel: { type: 'named' } },
    exclude = [],
    include,
    override = [],
    baseURL,
    importPath,
    throwOnErrorDefault = true,
    validator = false,
    auth,
    returnType = 'full',
    group,
    sdk,
    resolver: userResolver,
  } = options

  return {
    output,
    exclude,
    include,
    override,
    group: group ?? null,
    baseURL,
    importPath,
    throwOnErrorDefault,
    validator,
    auth: { mode: auth?.mode ?? 'optional' },
    returnType,
    sdk: sdk ? { mode: sdk.mode ?? 'tag', name: sdk.name } : undefined,
    resolver: userResolver ? Resolver.merge<ResolverClient>(resolverClient, ...[userResolver].flat()) : resolverClient,
  }
}

export type ClientPartsOptions = {
  config: Pick<Config, 'root' | 'output'>
  resolved: ClientResolvedOptions
  macros?: ClientOptions['macros']
  /**
   * The path of the plugin's own `client.ts`, which holds its transport.
   */
  client: string
}

function runtimeFiles({ config, client }: Pick<ClientPartsOptions, 'config' | 'client'>): Array<ast.UserFileNode> {
  const root = path.resolve(config.root, config.output.path)
  const files = [
    ['serializers.ts', templatePath('serializers.ts')],
    ['mediaTypes.ts', templatePath('mediaTypes.ts')],
    ['types.ts', templatePath('types.ts')],
    ['auth.ts', templatePath('auth.ts')],
    ['retry.ts', templatePath('retry.ts')],
    ['core.ts', templatePath('core.ts')],
    ['client.ts', client],
    ['standardSchema.ts', templatePath('standardSchema.ts')],
  ] as const

  return files.map(([baseName, copy]) => {
    // `client.ts` re-exports `core.ts` and `types.ts` and narrows some of their names to the transport's request and
    // response. A source that is not exported keeps them out of the barrel, so each name has one declaration there.
    const sources = baseName === 'core.ts' || baseName === 'types.ts' ? [ast.factory.createSource({ name: baseName, nodes: [] })] : undefined

    return { baseName, path: path.resolve(root, '.kubb', baseName), copy, sources }
  })
}

export type ClientParts = {
  options: ClientResolvedOptions
  resolver: ResolverClient
  macros: Array<ast.Macro>
  templates: Array<Template<ContractClientFactory>>
  files: Array<ast.UserFileNode>
}

/**
 * The parts a client plugin returns from its `setup`: options, resolver, macros, client or SDK templates, and the `.kubb/` runtime with the plugin's own `client.ts`.
 *
 * @example
 * ```ts
 * setup(options, { config }) {
 *   return clientParts({ config, resolved: resolveClientOptions(options), macros: options.macros, client })
 * }
 * ```
 */
export function clientParts({ config, resolved, macros = [], client }: ClientPartsOptions): ClientParts {
  const templates = templatePath('')

  return {
    options: resolved,
    resolver: resolved.resolver,
    macros: [...defaultMacros, ...macros],
    templates: resolved.sdk ? [createSdkTemplate({ templates })] : createClientTemplates({ templates }),
    // With `importPath` the runtime comes from the module it points at, so only the template writes `spec.ts`.
    files: resolved.importPath === undefined ? runtimeFiles({ config, client }) : [],
  }
}

/**
 * Declares `plugin-ts` as optional, and the schema plugin of the `validator` library as required once a direction is on.
 */
export function clientDependencies(options: Pick<ClientOptions, 'validator'>) {
  const library = resolveValidatorLibrary(options.validator)

  return {
    [pluginTsName]: { optional: true },
    [pluginZodName]: { optional: library !== 'zod' },
    [pluginValibotName]: { optional: library !== 'valibot' },
  }
}
