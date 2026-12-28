import { ast } from '@internals/ast'
import { getCircularNames, requirePrinter, withMissingImports } from '@internals/shared'
import { File } from '@kubb/renderer-jsx'
import { defineTemplate } from '@kubb/kit'
import { Zod } from '../components/Zod.tsx'
import type { PluginZod } from '../types.ts'
import { aliasKind, schemaMetaComments } from '../utils.ts'
import { containsDirectionalNode } from '../printers/printerZod.ts'
import type { PrinterZodOptions } from '../printers/printerZod.ts'
import type { Direction } from '@internals/shared/types'

/**
 * Writes one file per schema: the Zod schema, plus an `Input` variant when encoding differs from decoding.
 */
export const zodSchema = defineTemplate<PluginZod>({
  kind: ast.node.kinds.schema,
  render(node, ctx) {
    const { compile, mini, inferred, typeGuards, importPath, meta: metaOptions } = ctx.options
    const printer = requirePrinter(ctx)

    if (!node.name) {
      return null
    }

    const isZodImport = importPath === 'zod' || importPath === 'zod/mini'
    const printerOptions = printer.options as PrinterZodOptions
    const cyclicSchemas = getCircularNames(ctx)

    // Rendered twice: the canonical schema decodes, the `${name}InputSchema` variant encodes.
    const hasDirectionalNode = containsDirectionalNode({ node, printerOptions, mini })

    const meta = {
      name: ctx.resolver.name(node.name),
      file: ctx.file(node),
    } as const

    const isName = typeGuards ? ctx.resolver.schema.isName(node.name) : null
    const assertName = typeGuards ? ctx.resolver.schema.assertName(node.name) : null

    const toSchemaPrinter = (direction: Direction) =>
      withMissingImports({
        ctx,
        node,
        printer: printer.with({ direction }),
        toNames: (schemaName) => [ctx.resolver.name(schemaName), ctx.resolver.schema.inputName(schemaName)],
        filePath: meta.file.path,
      })
    const comments = schemaMetaComments(node, metaOptions)

    return (
      <File {...meta.file}>
        <File.Import names={[isZodImport ? { name: '*', alias: 'z', space: 'value' } : { name: 'z', space: 'value' }]} path={importPath} />
        <Zod
          name={meta.name}
          node={node}
          printer={toSchemaPrinter('decode')}
          inferTypeName={inferred ? ctx.resolver.schema.typeName(node.name) : null}
          inferKind={aliasKind(inferred, 'decode')}
          typeGuards={typeGuards}
          isName={isName}
          assertName={assertName}
          mini={mini}
          cyclic={cyclicSchemas.has(node.name)}
          compile={compile}
          comments={comments}
        />
        {hasDirectionalNode && (
          <Zod
            name={ctx.resolver.schema.inputName(node.name)}
            node={node}
            printer={toSchemaPrinter('encode')}
            inferTypeName={inferred ? ctx.resolver.schema.inputTypeName(node.name) : null}
            inferKind={aliasKind(inferred, 'encode')}
            typeGuards={typeGuards}
            isName={typeGuards ? ctx.resolver.schema.isName(ctx.resolver.schema.inputName(node.name)) : null}
            assertName={typeGuards ? ctx.resolver.schema.assertName(ctx.resolver.schema.inputName(node.name)) : null}
            mini={mini}
            cyclic={cyclicSchemas.has(node.name)}
            compile={compile}
            comments={comments}
          />
        )}
      </File>
    )
  },
})
