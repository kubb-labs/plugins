import { asType } from '@internals/ast'
import { ast, type FileTarget, type Group, type Output, type RefName, type Resolver } from '@kubb/kit'

// Kubb v5 has `resolver.imports` and v6 does not, so its type is written out here.
type CustomImports = {
  imports(options: {
    node: ast.SchemaNode
    root: string
    output: Output
    group?: Group
    checks: boolean
    name: (schemaName: string) => string
  }): Array<ast.ImportNode>
}

/**
 * Whether the config replaces the deprecated `resolver.imports`. Its result then decides the imports, so the printer adds none itself.
 */
export function hasCustomImports(resolver: Resolver): boolean {
  return Object.hasOwn(resolver, 'imports')
}

type ImportContext = {
  root: string
  plugin: { name: string }
  resolver: Resolver
  options: { output: Output; group?: Group | null }
  file: (node: ast.SchemaNode) => FileTarget
  from: () => { resolver: { name: (name: string) => RefName } }
  memo: (key: `${string}:missing-imports`, compute: () => boolean) => boolean
  warn: (message: string, options: { code: 'KUBB_DEPRECATED'; help: string }) => void
}

export type WithMissingImportsOptions<TPrinter> = {
  ctx: ImportContext
  /**
   * The schema that `printer` prints.
   */
  node: ast.SchemaNode
  printer: TPrinter
  /**
   * The refs the printer names without being in `node`, such as the enum of a discriminant.
   */
  refs?: Array<ast.SchemaNode>
  /**
   * @default `String(printer.print(node))`
   */
  printText?: (node: ast.SchemaNode) => string
  /**
   * The names a reference to a schema can print, such as the schema and its input variant.
   */
  toNames: (schemaName: string) => Array<string>
  /**
   * The file that gets the imports.
   */
  filePath: string
  /**
   * @default 'value'
   */
  space?: 'type' | 'value'
}

type ImportingPrinter = {
  options: { from?: unknown; nodes?: unknown }
  print: (node: ast.SchemaNode) => unknown
  drainImports: () => Array<ast.ImportNode>
}

function readCustomImports({
  ctx,
  node,
  toNames,
  checks,
}: Pick<WithMissingImportsOptions<ImportingPrinter>, 'ctx' | 'node' | 'toNames'> & { checks: boolean }): Array<ast.ImportNode> {
  const { root, options } = ctx
  const resolver = ctx.resolver as Resolver & CustomImports
  const variants = toNames('').map((_, index) => (schemaName: string) => toNames(schemaName)[index] ?? schemaName)

  return variants.flatMap((name) => resolver.imports({ node, root, output: options.output, group: options.group ?? undefined, checks, name }))
}

/**
 * The printer, with an import for each schema name it prints without one: in a `printer.nodes` handler, with a printer that has
 * no `from`, or with a config that replaces `resolver.imports`. The next major adds only the imports of the printer, so this warns.
 */
export function withMissingImports<TPrinter extends ImportingPrinter>({
  ctx,
  node,
  printer,
  refs = [],
  printText = (schema) => String(printer.print(schema) ?? ''),
  toNames,
  filePath,
  space = 'value',
}: WithMissingImportsOptions<TPrinter>): TPrinter {
  const isCustom = hasCustomImports(ctx.resolver)
  // The built-in handlers import what they print. A name they leave out is a word in a comment, a property name, or a schema that
  // the spec does not have, and no config change adds an import for it.
  const canWarn = isCustom || !printer.options.from || !!printer.options.nodes
  // A type names the schema of a `contentSchema` only in its JSDoc.
  const checks = space === 'value'
  const scanned = refs.length ? ast.factory.createSchema({ type: 'intersection', members: [node, ...refs] }) : node

  function findImports(isDeclared: (name: string) => boolean): Array<ast.ImportNode> {
    if (isCustom) return readCustomImports({ ctx, node: scanned, toNames, checks })
    const missing = ast.graph.getImportedNames(scanned, { checks }).filter((schemaName) => !toNames(schemaName).some(isDeclared))
    if (!missing.length) return []

    const { resolver } = ctx.from()
    return missing.flatMap((schemaName) => {
      const path = resolver.name(schemaName).import?.path ?? ctx.file(ast.factory.createSchema({ type: 'unknown', name: schemaName })).path
      return toNames(schemaName).map((name) => ast.factory.createImport({ names: [{ name, space }], path }))
    })
  }

  return {
    ...printer,
    drainImports() {
      const declared = printer.drainImports()
      const declaredNames = new Set(declared.flatMap((entry) => ast.file.getNames(entry).map((item) => item.name)))
      const candidates = findImports((name) => declaredNames.has(name))
      if (!candidates.length) return declared

      const printed = new Set(printText(node).match(/[\w$]+/g))
      // Printing again also declared the same imports again.
      printer.drainImports()
      const missing = candidates.filter((entry) => ast.file.getNames(entry).some((item) => printed.has(item.name) && !declaredNames.has(item.name)))
      if (!missing.length) return declared

      if (canWarn) {
        ctx.memo(`${ctx.plugin.name}:missing-imports`, () => {
          const reason = isCustom
            ? 'A resolver replaces `imports`'
            : `The printer prints a schema name it does not import${node.name ? `, in "${node.name}"` : ''}`
          ctx.warn(`${reason}. The next major of ${ctx.plugin.name} does not add this import.`, {
            code: 'KUBB_DEPRECATED',
            help: 'In the `printer.nodes` handler that prints the name, pass its import to `this.import`. For a schema of this plugin, read it from `this.options.from.resolver.name(schemaName).import`.',
          })
          return true
        })
      }

      const imports = missing.map((entry) =>
        ast.factory.createImport({ names: space === 'type' ? asType(entry) : ast.file.getNames(entry), path: entry.path, root: filePath }),
      )
      return [...declared, ...imports]
    },
  }
}
