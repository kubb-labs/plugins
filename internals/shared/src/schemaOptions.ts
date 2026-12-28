import { ast } from '@internals/ast'
import { memo, useKubb } from '@kubb/kit'
import type { Filter, Override, PrinterContext, Resolver } from '@kubb/kit'

export type FilterOptions = {
  exclude?: Array<Filter>
  include?: Array<Filter>
  override?: Array<Override<unknown>>
  macros?: ReadonlyArray<ast.Macro>
}

type SchemaWriter<TOptions extends FilterOptions> = {
  resolver: Resolver
  options: TOptions
}

type WrittenSchemas<TOptions> = Map<string, { schema: ast.SchemaNode; options: TOptions }>

function isSchemaFilter({ type }: Filter): boolean {
  return type === 'schemaName'
}

// Schemas the plugin leaves out because only excluded schemas, or no included operation, use them.
function getUnusedNames({ resolver, options }: SchemaWriter<FilterOptions>): ReadonlySet<string> {
  const { schemas, operations } = useKubb<PrinterContext>()
  const { exclude = [], include, override, macros = [] } = options
  const schemaExclude = exclude.filter(isSchemaFilter)
  const picksOperations = !!include?.length && !include.some(isSchemaFilter)
  if (!picksOperations && !schemaExclude.length) return new Set()

  const keptOperations = operations
    .map((operation) => ast.macro.apply(operation, macros))
    .filter((operation) => resolver.default.options(operation, { options, exclude, include, override }))
  const isExcluded = (schema: ast.SchemaNode) => resolver.default.options(schema, { options: schemaExclude, exclude: schemaExclude }) === null
  const keptSchemas = schemas.filter((schema) => !isExcluded(schema))

  const usedByExcluded = ast.graph.getUsedNames(schemas.filter(isExcluded), keptSchemas)
  const roots = [...keptOperations, ...keptSchemas.filter(({ name }) => !usedByExcluded.has(name ?? ''))]
  const usedByKept = ast.graph.getUsedNames(roots, keptSchemas)
  const usedByOperations = picksOperations ? ast.graph.getUsedNames(keptOperations, schemas) : null
  const isUnused = (name: string) => (usedByExcluded.has(name) && !usedByKept.has(name)) || usedByOperations?.has(name) === false

  return new Set(schemas.flatMap(({ name }) => (name && isUnused(name) ? [name] : [])))
}

// By the name before the macros, as kit looks up a reference. A schema that a macro renames inherits nothing there either.
function getKeptSchemas({ resolver, options }: SchemaWriter<FilterOptions>): ReadonlyMap<string, ast.SchemaNode> {
  const unused = getUnusedNames({ resolver, options })
  const kept = new Map<string, ast.SchemaNode>()
  for (const node of useKubb<PrinterContext>().schemas) {
    const schema = ast.macro.apply(node, options.macros ?? [])
    if (node.name && !unused.has(schema.name ?? '')) kept.set(node.name, schema)
  }

  return kept
}

function getWrittenSchemas<TOptions extends FilterOptions>({ resolver, options }: SchemaWriter<TOptions>): WrittenSchemas<TOptions> {
  const { exclude, include } = options
  const rules = { options, exclude, override: options.override as Array<Override<TOptions>> }
  const schemas = getKeptSchemas({ resolver, options })

  const written: WrittenSchemas<TOptions> = new Map()
  for (const [name, schema] of schemas) {
    const resolved = resolver.default.options(schema, { ...rules, include })
    if (resolved) written.set(name, { schema, options: resolved })
  }
  if (!include?.some(isSchemaFilter)) return written

  // A `schemaName` include also writes the schemas its matches reference. The loop visits the entries it adds.
  for (const from of written.values()) {
    for (const name of ast.graph.getRefNames(from.schema)) {
      const schema = written.has(name) ? undefined : schemas.get(name)
      const resolved = schema && resolver.default.options(schema, rules)
      if (resolved) written.set(name, { schema, options: resolved })
    }
  }

  return written
}

// A schema without its own override gets the one of a schema that references it. The loop visits the entries it adds.
function inheritOverrides<TOptions extends FilterOptions>({ written, options }: { written: WrittenSchemas<TOptions>; options: TOptions }): void {
  const overridden = [...written.values()].filter((entry) => entry.options !== options)
  for (const from of overridden) {
    for (const name of ast.graph.getRefNames(from.schema)) {
      const target = written.get(name)
      if (target?.options !== options) continue
      target.options = from.options
      overridden.push(target)
    }
  }
}

function resolveSchemaOptions<TOptions extends FilterOptions>({ resolver, options }: SchemaWriter<TOptions>): ReadonlyMap<string, TOptions> {
  const written = getWrittenSchemas({ resolver, options })
  inheritOverrides({ written, options })

  return new Map([...written.values()].map(({ schema, options }) => [schema.name ?? '', options]))
}

/**
 * The options a plugin writes each schema with, by schema name after the macros. A schema gets the first `override` that
 * matches it, else the one of a schema that references it. `resolver` and `options` are the plugin's own, before an
 * `override` applies.
 *
 * Kit decides this in its schema walk (`skippedSchemaNames`, `keepReferenced` and `inheritOverrides` in its `visitor.ts`) and
 * exports no way to read it, so this follows the same rules.
 *
 * Returns `undefined` without an `override`, when every schema gets `options`. Computed once per build and plugin. Reads the
 * current context, so call it in a template or a printer factory.
 */
export function getSchemaOptions<TOptions extends FilterOptions>({
  resolver,
  options,
}: {
  resolver: Resolver
  options: TOptions | undefined
}): ReadonlyMap<string, TOptions> | undefined {
  if (!options?.override?.length) return undefined
  const byPlugin = memo('shared:schemaOptions', () => new Map<FilterOptions, ReadonlyMap<string, TOptions>>())

  return memo(byPlugin, options, () => resolveSchemaOptions({ resolver, options }))
}
