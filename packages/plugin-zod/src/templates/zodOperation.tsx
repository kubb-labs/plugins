import { ast } from '@internals/ast'
import { buildOperationSchemaEntries, requirePrinter, withMissingImports } from '@internals/shared'
import { File } from '@kubb/renderer-jsx'
import { defineTemplate } from '@kubb/kit'
import { Zod } from '../components/Zod.tsx'
import type { PluginZod } from '../types.ts'
import { aliasKind, schemaMetaComments } from '../utils.ts'
import type { Direction } from '@internals/shared/types'

/**
 * Writes one file per operation with the schemas of its parameters, request body and responses.
 */
export const zodOperation = defineTemplate<PluginZod>({
  kind: ast.node.kinds.operation,
  render(node, ctx) {
    if (!ast.http.isOperation(node)) return null
    const { compile, inferred, importPath, meta: metaOptions } = ctx.options
    const printer = requirePrinter(ctx)

    const isZodImport = importPath === 'zod' || importPath === 'zod/mini'

    const meta = {
      file: ctx.file(node),
    } as const

    // The schemas of this file by name, so a union of them can tell what its members print.
    const siblings = new Map<string, ast.SchemaNode>()

    function renderSchemaEntry({
      schema,
      name,
      keysToOmit,
      direction = 'decode',
    }: {
      schema: ast.SchemaNode | null
      name: string
      keysToOmit?: Array<string> | null
      direction?: Direction
    }) {
      if (!schema) return null
      siblings.set(name, schema)

      const schemaPrinter = withMissingImports({
        ctx,
        node: schema,
        printer: printer.with({ keysToOmit, direction }),
        toNames: (schemaName) => [ctx.resolver.name(schemaName), ctx.resolver.schema.inputName(schemaName)],
        filePath: meta.file.path,
      })

      return (
        <>
          {/* Operation schemas reference (and import) the component schemas, which carry the
              `z.ZodType` annotation at their own definition when cyclic. Annotating the operation
              schema too would only erase its inferred type to `unknown`, breaking typed consumers
              (e.g. the MCP server's request types), so it is never marked cyclic here. */}
          <Zod
            name={name}
            node={schema}
            printer={schemaPrinter}
            inferTypeName={inferred ? ctx.resolver.schema.type(name) : null}
            inferKind={aliasKind(inferred, direction)}
            cyclic={false}
            compile={compile}
            siblings={siblings}
            comments={schemaMetaComments(schema, metaOptions)}
          />
        </>
      )
    }

    const entries = buildOperationSchemaEntries({ node, resolver: ctx.resolver, inferred: !!inferred })

    return (
      <File {...meta.file}>
        <File.Import names={[isZodImport ? { name: '*', alias: 'z', space: 'value' } : { name: 'z', space: 'value' }]} path={importPath} />
        {entries.map(renderSchemaEntry)}
      </File>
    )
  },
})
