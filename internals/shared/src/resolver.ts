import { ast } from '@internals/ast'
import { ensureValidVarName } from '@internals/utils'
import { casing, memo } from '@kubb/kit'
import type { FileTarget, TemplateContext, Group, Output, PrinterContext, Resolver, ResolverFileParams } from '@kubb/kit'

export type NameSlot = 'shared:names' | 'shared:typeNames' | 'shared:types' | 'shared:operationNames'

/**
 * Returns the name `compute` built the first time `resolver` saw `name` in `slot`. Give each resolver method its
 * own slot, since methods that share a slot get each other's names.
 */
export function memoName({ resolver, slot, name, compute }: { resolver: Resolver; slot: NameSlot; name: string; compute: () => string }): string {
  return memo(
    resolver.memo(slot, () => new Map<string, string>()),
    name,
    compute,
  )
}

/**
 * The shared top-level `name` of the operation plugins, computed once per operation name and build.
 */
export function resolveOperationName(this: Resolver, name: string): string {
  return memoName({ resolver: this, slot: 'shared:operationNames', name, compute: () => ensureValidVarName(casing.camel(name)) })
}

type NamedFileOptions = Pick<ResolverFileParams, 'name' | 'tag'> & {
  ctx: Pick<TemplateContext, 'config' | 'meta' | 'options' | 'resolver' | 'root'>
  extname?: ResolverFileParams['extname']
}

/** `ctx.file(node)` for a file that no single node owns, such as `handlers.ts`: path, banner and footer from the current plugin. */
export function namedFile({ ctx, ...entry }: NamedFileOptions): FileTarget {
  const { output, group } = ctx.options as { output: Output; group?: Group | null }
  const file = ctx.resolver.file({ extname: '.ts', ...entry, root: ctx.root, output, group: group ?? undefined })
  const fileContext = { output, config: ctx.config, file: { path: file.path, baseName: file.baseName } }

  return {
    baseName: file.baseName,
    path: file.path,
    meta: file.meta,
    banner: ctx.resolver.default.banner(ctx.meta, fileContext),
    footer: ctx.resolver.default.footer(ctx.meta, fileContext),
  }
}

type SchemasContext = Pick<PrinterContext, 'memo' | 'schemas'>

/**
 * Names of the schemas in a circular reference chain, computed once per build.
 */
export function getCircularNames(ctx: SchemasContext): ReadonlySet<string> {
  return ctx.memo('shared:circularNames', () => ast.graph.getCircularNames(ctx.schemas))
}

/**
 * Names of the schemas whose type is `enum` after `macros`, the ones of the plugin that prints the enums. Computed once
 * per build and list of macros.
 */
export function getEnumNames({ ctx, macros }: { ctx: SchemasContext; macros?: ReadonlyArray<ast.Macro> }): ReadonlySet<string> {
  // Released plugins keep a `Set` under `shared:enumNames`, and a config can mix plugin versions.
  const namesByMacros = ctx.memo('shared:enumNamesByMacros', () => new Map<ReadonlyArray<ast.Macro> | undefined, ReadonlySet<string>>())

  return memo(namesByMacros, macros, () => {
    const schemas = ctx.schemas.map((schema) => ast.macro.apply(schema, macros ?? []))
    return new Set(schemas.flatMap((schema) => (schema.type === 'enum' && schema.name ? [schema.name] : [])))
  })
}

declare global {
  namespace Kubb {
    interface MemoRegistry {
      'shared:operationTypeNames': Array<string>
      'shared:names': Map<string, string>
      'shared:typeNames': Map<string, string>
      'shared:types': Map<string, string>
      'shared:operationNames': Map<string, string>
    }
  }
}
