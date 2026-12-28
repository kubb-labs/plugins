import { ast } from '@internals/ast'
import { buildOperationSchemaEntries, getCircularNames, requirePrinter, schemaComments, withMissingImports } from '@internals/shared'
import { defineTemplate } from '@kubb/kit'
import { File } from '@kubb/renderer-jsx'
import { Valibot } from '../components/Valibot.tsx'
import { containsDirectionalNode } from '../printers/printerValibot.ts'
import type { PluginValibot } from '../types.ts'
import type { Direction } from '@internals/shared/types'

// A request schema is typed by the value the caller passes, every other schema by the value it returns.
const inferKinds = { encode: 'InferInput', decode: 'InferOutput' } as const

/**
 * Built-in template for `@kubb/plugin-valibot`. Emits one Valibot schema per schema in the spec,
 * plus the parameter, request, and response schemas of each operation.
 */
export const valibotSchema = defineTemplate<PluginValibot>({
  kind: ast.node.kinds.schema,
  render(node, ctx) {
    const { inferred, typeGuards, importPath } = ctx.options
    const printer = requirePrinter(ctx)

    if (!node.name) {
      return
    }

    const cyclicSchemas = getCircularNames(ctx)
    const printerOptions = printer.options
    // Rendered twice: the schema decodes, and its `${name}InputSchema` variant encodes.
    const hasDirectionalNode = containsDirectionalNode({ node, printerOptions })
    const inputName = ctx.resolver.schema.inputName(node.name)
    const meta = {
      name: ctx.resolver.name(node.name),
      file: ctx.file(node),
    } as const
    const toSchemaPrinter = (direction: Direction) =>
      withMissingImports({
        ctx,
        node,
        printer: printer.with({ direction }),
        toNames: (schemaName) => [ctx.resolver.name(schemaName), ctx.resolver.schema.inputName(schemaName)],
        filePath: meta.file.path,
      })

    return (
      <File {...meta.file}>
        <File.Import names={[{ name: '*', alias: 'v', space: 'value' }]} path={importPath} />
        <Valibot
          name={meta.name}
          node={node}
          printer={toSchemaPrinter('decode')}
          inferTypeName={inferred ? ctx.resolver.schema.typeName(node.name) : null}
          typeGuards={typeGuards}
          isName={ctx.resolver.schema.isName(node.name)}
          assertName={ctx.resolver.schema.assertName(node.name)}
          cyclic={cyclicSchemas.has(node.name)}
          comments={schemaComments(node)}
        />
        {hasDirectionalNode && (
          <Valibot
            name={inputName}
            node={node}
            printer={toSchemaPrinter('encode')}
            inferTypeName={inferred ? ctx.resolver.schema.inputTypeName(node.name) : null}
            inferKind="InferInput"
            typeGuards={typeGuards}
            isName={ctx.resolver.schema.isName(inputName)}
            assertName={ctx.resolver.schema.assertName(inputName)}
            cyclic={cyclicSchemas.has(node.name)}
            comments={schemaComments(node)}
          />
        )}
      </File>
    )
  },
})

export const valibotOperation = defineTemplate<PluginValibot>({
  kind: ast.node.kinds.operation,
  render(node, ctx) {
    if (!ast.http.isOperation(node)) return null
    const { inferred, importPath } = ctx.options
    const printer = requirePrinter(ctx)

    const meta = {
      file: ctx.file(node),
    } as const

    const cyclicSchemas = getCircularNames(ctx)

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
      // A circular const is typed `v.GenericSchema`, which `v.omit` does not take, so its object prints here without the keys.
      const refName = schema.type === 'ref' ? ast.ref.getName(schema) : null
      const target = ast.ref.getTarget(schema)
      if (keysToOmit?.length && target && refName && cyclicSchemas.has(refName)) {
        const declaresKey = (node: ast.SchemaNode) => keysToOmit.some((propertyName) => ast.schema.findProperties({ node, propertyName }).length > 0)
        // Drops the keys from an object, from every `allOf` member, and from a `$ref` member that declares one, which prints inline.
        const withoutKeys = (node: ast.SchemaNode, seen = new Set<ast.SchemaNode>()): ast.SchemaNode => {
          if (node.type === 'object') return { ...node, properties: node.properties.filter((property) => !keysToOmit.includes(property.name)) }
          if (node.type === 'intersection') return { ...node, members: (node.members ?? []).map((member) => withoutKeys(member, seen)) }
          const next = ast.ref.getTarget(node)
          if (!next || seen.has(next) || !declaresKey(next)) return node

          // A copy per branch: the set stops a cycle, and a schema that two members reference prints inline in both.
          return withoutKeys(next, new Set(seen).add(next))
        }
        const inline = withoutKeys(target)
        if (inline.type === 'object' || inline.type === 'intersection') return renderSchemaEntry({ schema: inline, name, direction })
      }

      const schemaPrinter = withMissingImports({
        ctx,
        node: schema,
        printer: printer.with({ keysToOmit, direction }),
        toNames: (schemaName) => [ctx.resolver.name(schemaName), ctx.resolver.schema.inputName(schemaName)],
        filePath: meta.file.path,
      })

      return (
        <>
          {/* A circular component schema carries the `v.GenericSchema` annotation at its own definition.
              Annotating the operation schema too would erase its inferred type to `unknown`. */}
          <Valibot
            name={name}
            node={schema}
            printer={schemaPrinter}
            inferTypeName={inferred ? ctx.resolver.schema.type(name) : null}
            inferKind={inferKinds[direction]}
            comments={schemaComments(schema)}
          />
        </>
      )
    }

    const entries = buildOperationSchemaEntries({ node, resolver: ctx.resolver, inferred: !!inferred })

    return (
      <File {...meta.file}>
        <File.Import names={[{ name: '*', alias: 'v', space: 'value' }]} path={importPath} />
        {entries.map(renderSchemaEntry)}
      </File>
    )
  },
})
