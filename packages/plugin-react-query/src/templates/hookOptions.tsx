import { ast } from '@internals/ast'
import { resolveClientOperation } from '@internals/client'
import { namedFile } from '@internals/shared'
import { hookFileName, matchesInfinite } from '@internals/tanstack-query'
import { defineTemplate } from '@kubb/kit'
import type { TemplateContext } from '@kubb/kit'
import { File, Type } from '@kubb/renderer-jsx'
import { hookFileVariants } from '../resolvers/resolverReactQuery.ts'
import type { PluginReactQuery } from '../types'
import { classifyOperation } from '@internals/tanstack-query'

type HookVariant = keyof typeof hookFileVariants

/**
 * The hooks this plugin writes for an operation, after its `override`, `include` and `exclude` and the ones of the client plugin.
 */
export function getHookVariants({ ctx, node }: { ctx: TemplateContext<PluginReactQuery>; node: ast.OperationNode }): Array<HookVariant> {
  const { suspense, override, include, exclude, client } = ctx.options

  if (!ast.http.isOperation(node)) return []
  if (!resolveClientOperation({ ctx, node, pluginName: client.pluginName })) return []
  const operationOptions = ctx.resolver.default.options(node, { options: ctx.options, exclude, include, override })
  if (!operationOptions) return []
  const { query, mutation, infinite } = operationOptions
  const infiniteOptions = infinite && typeof infinite === 'object' ? infinite : null

  // A per-operation `query: false` skips the query hooks, matching the templates that emit them.
  const { isQuery, isMutation } = classifyOperation(node, { query, mutation })
  const isSuspense = !!suspense
  const isInfinite = isQuery && !!infiniteOptions && matchesInfinite(node, infiniteOptions)

  const enabled: Record<HookVariant, boolean> = {
    query: isQuery,
    suspenseQuery: isQuery && isSuspense,
    infiniteQuery: isInfinite,
    suspenseInfiniteQuery: isInfinite && isSuspense,
    mutation: isMutation,
  }

  return (Object.keys(hookFileVariants) as Array<HookVariant>).filter((variant) => enabled[variant])
}

/**
 * Emits the `HookOptions` type used by `customOptions`. Enabled when
 * `pluginReactQuery({ customOptions: { ... } })`. The generated type lists
 * every hook keyed by name so user-supplied options stay in sync with the
 * generated hooks at compile time.
 */
export const hookOptionsOperations = defineTemplate<PluginReactQuery>({
  kind: ast.node.kinds.operations,
  render({ operations: nodes }, ctx) {
    const { output, customOptions, hooks } = ctx.options

    if (!customOptions || !hooks) return null

    const name = ctx.resolver.hook.optionsName()
    const resolvedFile = namedFile({ ctx, name })
    const hookOptionsFile = {
      ...resolvedFile,
      baseName: `${name}.ts` as const,
      path: resolvedFile.path.replace(/[^/\\]+\.ts$/, `${name}.ts`),
    }

    const optionsImports: Array<ast.ImportNode> = []
    const hookOptions: Record<string, string> = {}

    for (const node of nodes) {
      for (const namespace of getHookVariants({ ctx, node })) {
        const ns = ctx.resolver[namespace]
        const optionsName = ns.optionsName(node)
        const hookName = ns.name(node)
        // Each hook's options live in that hook's own file.
        const { path } = ctx.file(node, { plugin: ctx.plugin.name, name: hookFileName({ resolver: ctx.resolver, node, variant: hookFileVariants[namespace] }) })
        optionsImports.push(ast.factory.createImport({ names: [{ name: optionsName, space: 'value' }], path }))
        hookOptions[hookName] = `Partial<ReturnType<typeof ${optionsName}>>`
      }
    }

    return (
      <File
        baseName={hookOptionsFile.baseName}
        path={hookOptionsFile.path}
        meta={hookOptionsFile.meta}
        banner={ctx.resolver.default.banner(ctx.meta, { output, config: ctx.config, file: { path: hookOptionsFile.path, baseName: hookOptionsFile.baseName } })}
        footer={ctx.resolver.default.footer(ctx.meta, { output, config: ctx.config, file: { path: hookOptionsFile.path, baseName: hookOptionsFile.baseName } })}
      >
        {optionsImports.map((imp) => (
          <File.Import key={imp.path} {...imp} root={hookOptionsFile.path} />
        ))}
        <Type export name={name}>
          {`{ ${Object.keys(hookOptions)
            .map((key) => `${JSON.stringify(key)}: ${hookOptions[key]}`)
            .join(', ')} }`}
        </Type>
      </File>
    )
  },
})
