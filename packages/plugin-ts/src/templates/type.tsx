import { ast } from '@internals/ast'
import { buildOptionsSchema, buildResponses, getEnumNames, requirePrinter, resolveContentTypeVariants, toResponseContent } from '@internals/shared'
import { defineTemplate, type TemplateContext } from '@kubb/kit'
import { File } from '@kubb/renderer-jsx'
import { Type } from '../components/Type.tsx'
import type { GetEnumOptions, PluginTs, ResolvedEnumOptions } from '../types'
import { buildParams, buildResponseComments, collectDiscriminantEnumRefs, enumTypeName, isInlineConstEnum, resolveInlineEnumNames } from '../utils.ts'

/**
 * Adds the enums that discriminants print as enum members (`PetType.cat`) to the refs `resolver.imports` reads.
 */
function withDiscriminantEnumRefs({
  node,
  enumOptions,
  enumSchemaNames,
  getEnumOptions,
}: {
  node: ast.SchemaNode
  enumOptions: ResolvedEnumOptions
  enumSchemaNames: ReadonlySet<string>
  getEnumOptions: GetEnumOptions | undefined
}): ast.SchemaNode {
  const refs = collectDiscriminantEnumRefs({ node, enumOptions, enumSchemaNames, getEnumOptions })

  return refs.length ? ast.factory.createSchema({ type: 'intersection', members: [node, ...refs] }) : node
}

/**
 * Returns the lookup for the `enum` options each schema is written with. Without an `override`, every schema has the options of the plugin.
 */
function createGetEnumOptions(ctx: TemplateContext<PluginTs>): GetEnumOptions | undefined {
  const { enum: enumOptions, override } = ctx.options
  if (!override?.length) return undefined
  const types = ctx.from()

  return (schemaName) => types.options(schemaName)?.enum ?? enumOptions
}

/**
 * Built-in template for `@kubb/plugin-ts`. Emits one TypeScript file per
 * schema in the spec plus per-operation request, response, and parameter
 * types. Register your own `Template<PluginTs>` with `addTemplate` to change how
 * TypeScript output is produced.
 */
export const typeSchema = defineTemplate<PluginTs>({
  kind: ast.node.kinds.schema,
  render(node, ctx) {
    const { enum: enumOptions, output, group } = ctx.options
    const { resolver, root } = ctx
    const getEnumOptions = createGetEnumOptions(ctx)
    const printer = requirePrinter(ctx).with({ getEnumOptions })

    if (enumOptions.type !== 'inlineLiteral') node = resolveInlineEnumNames({ node, owner: node.name ?? '', resolver, enumOptions })
    if (!node.name) {
      return
    }
    // Enum schema names, so the ref handler and the imports
    // name callback can use the suffixed type name (e.g. `StatusKey`) for those refs.
    const enumSchemaNames = getEnumNames(ctx.options.macros)
    const importName = (schemaName: string) =>
      enumTypeName({ resolver, name: schemaName, enumOptions: getEnumOptions?.(schemaName) ?? enumOptions, isEnum: enumSchemaNames.has(schemaName) })

    const imports = resolver.imports({
      node: withDiscriminantEnumRefs({ node, enumOptions, enumSchemaNames, getEnumOptions }),
      root,
      output,
      group: group ?? undefined,
      name: importName,
    })

    const enumNode = ast.schema.narrow(node, ast.schema.types.enum)
    // An inline `const` (single-value enum the adapter did not register) renders as a literal type,
    // so it keeps its plain name instead of the suffixed enum-key name.
    const isEnumSchema = !!enumNode && !isInlineConstEnum(enumNode, enumSchemaNames)

    const meta = {
      name: enumOptions.type === 'asConst' && isEnumSchema ? resolver.enum.keyName(node, enumOptions.typeSuffix) : resolver.name(node.name),
      file: ctx.file(node),
    } as const

    const schemaPrinter = printer.with({ name: meta.name, description: node.description })

    return (
      <File {...meta.file}>
        {imports.map((imp) => (
          <File.Import key={[node.name, imp.path].join('-')} names={ast.imports.asType(imp)} root={meta.file.path} path={imp.path} />
        ))}
        <Type name={meta.name} node={node} enum={enumOptions} resolver={resolver} printer={schemaPrinter} />
      </File>
    )
  },
})

export const typeOperation = defineTemplate<PluginTs>({
  kind: ast.node.kinds.operation,
  render(node, ctx) {
    const { enum: enumOptions, group, output, operations } = ctx.options
    const { resolver, root } = ctx
    const getEnumOptions = createGetEnumOptions(ctx)
    const printer = requirePrinter(ctx).with({ getEnumOptions })
    // A single output file also holds the schemas, so marking it inline would drop them. Operation types stay exported there.
    const inline = operations === 'inline' && output.mode !== 'file'

    const meta = {
      file: ctx.file(node),
    } as const

    // Enum schema names, so the ref handler and the imports
    // name callback can use the suffixed type name (e.g. `StatusKey`) for those refs.
    const enumSchemaNames = getEnumNames(ctx.options.macros)
    const importName = (schemaName: string) =>
      enumTypeName({ resolver, name: schemaName, enumOptions: getEnumOptions?.(schemaName) ?? enumOptions, isEnum: enumSchemaNames.has(schemaName) })
    const inlinePrinter = inline ? printer : null

    function renderSchemaType({
      schema,
      name,
      keysToOmit,
      comments,
    }: {
      schema: ast.SchemaNode | null
      name: string
      keysToOmit?: Array<string> | null
      comments?: Array<string>
    }) {
      if (!schema) return null
      if (!inline && enumOptions.type !== 'inlineLiteral') schema = resolveInlineEnumNames({ node: schema, owner: node.operationId, resolver, enumOptions })

      const imports = resolver.imports({
        node: withDiscriminantEnumRefs({ node: schema, enumOptions, enumSchemaNames, getEnumOptions }),
        root,
        output,
        group: group ?? undefined,
        name: importName,
      })

      const schemaPrinter = printer.with({ name, description: schema.description, comments, keysToOmit })

      return (
        <>
          {imports.map((imp) => (
            <File.Import key={[name, imp.path].join('-')} names={ast.imports.asType(imp)} root={meta.file.path} path={imp.path} />
          ))}
          <Type name={name} node={schema} enum={enumOptions} resolver={resolver} printer={schemaPrinter} inline={inline} />
        </>
      )
    }

    /**
     * Emits an individual type per content type plus a plain union alias under `baseName`. Shared by
     * the request body and multi-content-type responses. The response record discriminates these
     * variants by content type in {@link buildResponses}; the standalone alias stays a plain union so
     * query hooks and `result.data` keep the bare body.
     */
    function buildContentTypeVariants(
      entries: Array<{ contentType: string; schema?: ast.SchemaNode | null; keysToOmit?: Array<string> | null }>,
      baseName: string,
      pointer: string | undefined,
      { decorate, comments }: { decorate?: (schema: ast.SchemaNode) => ast.SchemaNode; comments?: Array<string> },
    ) {
      const variants = resolveContentTypeVariants(entries, baseName)
      // Inline, content types that print the same type would repeat it in the union (`Order | Order`).
      const keys = variants.map((variant) => (inlinePrinter ? `${inlinePrinter.print(variant.schema)}:${variant.keysToOmit ?? ''}` : variant.name))
      const members = variants.filter((_, index) => keys.indexOf(keys[index]!) === index)
      const unionSchema = ast.factory.createSchema({
        type: 'union',
        pointer,
        members: members.map((variant) => ast.factory.createSchema({ type: 'ref', name: variant.name })),
      })
      return (
        <>
          {variants.map((variant) =>
            renderSchemaType({
              schema: decorate ? decorate(variant.schema) : variant.schema,
              name: variant.name,
              keysToOmit: variant.keysToOmit,
            }),
          )}
          {renderSchemaType({ schema: unionSchema, name: baseName, comments })}
        </>
      )
    }

    const { path, query, header, cookie } = ast.http.groupParameters(node)

    const paramGroupTypes = (
      [
        [path, resolver.param.path],
        [query, resolver.param.query],
        [header, resolver.param.headers],
        [cookie, resolver.param.cookies],
      ] as const
    ).map(
      ([params, resolveName]) =>
        params.length > 0 &&
        renderSchemaType({ schema: buildParams({ params, serializedExamples: true }), name: resolveName.call(resolver.param, node, params[0]!) }),
    )

    const requestBodyContent = node.requestBody?.content ?? []

    function buildRequestType() {
      if (requestBodyContent.length === 0) return null
      if (requestBodyContent.length === 1) {
        const entry = requestBodyContent[0]!
        if (!entry.schema) return null
        return renderSchemaType({
          schema: {
            ...entry.schema,
            pointer: node.requestBody!.pointer ?? entry.schema.pointer,
            description: node.requestBody!.description ?? entry.schema.description,
          },
          name: resolver.response.body(node),
          keysToOmit: entry.keysToOmit,
        })
      }
      // Multiple content types — generate individual types + union alias
      return buildContentTypeVariants(requestBodyContent, resolver.response.body(node), node.requestBody!.pointer, {
        decorate: (schema) => ({ ...schema, description: node.requestBody!.description ?? schema.description }),
      })
    }

    const requestType = buildRequestType()

    const responseTypes = node.responses.map((res) => {
      const content = (res.content ?? []).map((entry, _, content) => toResponseContent(entry, content))
      const variants = content.filter((entry) => entry.schema)
      // Multiple content types for a single status code — generate per-variant types + a plain union.
      // The `<Name>Responses` record discriminates them by content type (see buildResponses).
      if (variants.length > 1) {
        return buildContentTypeVariants(variants, resolver.response.status(node, res.statusCode), res.pointer, { comments: buildResponseComments(res) })
      }
      const primary = variants[0] ?? content[0]
      return renderSchemaType({
        schema: primary?.schema ? { ...primary.schema, pointer: res.pointer ?? primary.schema.pointer } : ast.factory.createSchema({ type: 'unknown' }),
        name: resolver.response.status(node, res.statusCode),
        keysToOmit: primary?.keysToOmit,
        comments: buildResponseComments(res),
      })
    })

    // Responses that share a header set, such as rate-limit headers on every status code, alias the first one instead of repeating it.
    const headerTypeNames = new Map<string, string>()
    const responseHeaderTypes = node.responses.map((res) => {
      if (!res.headers?.length) return null
      const name = resolver.response.headers(node, res.statusCode)
      // Nested schema names carry the status code (`<Op>Status200<Header>`, `<Op>Statusdefault<Header>`), so they are compared without it.
      const statusPrefix = new RegExp(`"${resolver.response.status(node, res.statusCode).replace(/[$.]/g, '\\$&')}`, 'gi')
      const key = JSON.stringify(res.headers, (prop, value) => (prop === 'pointer' ? undefined : value)).replace(statusPrefix, '"')
      const first = headerTypeNames.get(key)
      if (first) return renderSchemaType({ schema: ast.factory.createSchema({ type: 'ref', name: first }), name })
      headerTypeNames.set(key, name)
      return renderSchemaType({ schema: buildParams({ params: res.headers, serializedExamples: true }), name })
    })

    const optionsType = renderSchemaType({
      schema: buildOptionsSchema(node, resolver, { pairContentTypes: true }),
      name: resolver.response.options(node),
    })

    const responsesType = renderSchemaType({
      // A stream variant next to another content type comes back as the unread body, as the client's `SuccessVariant` types it.
      schema: buildResponses(node, resolver, { streamData: ast.factory.createSchema({ type: 'ref', name: 'ReadableStream<Uint8Array>' }) }),
      name: resolver.response.responses(node),
    })

    function buildResponseType() {
      const hasSchema = (res: ast.ResponseNode) => (res.content ?? []).some((entry) => entry.schema)
      const responseName = resolver.response.response(node)

      const responsesWithSchema = node.responses.filter(hasSchema)
      const importedNames = new Set(ast.http.responses.getImportedNames(responsesWithSchema).map(importName))

      if (importedNames.has(responseName)) {
        return null
      }

      return renderSchemaType({
        schema: {
          ...(ast.http.responses.getUnion(node, resolver) ?? ast.factory.createSchema({ type: 'unknown' })),
          description: 'Union of all possible responses',
        },
        name: responseName,
      })
    }

    const responseType = buildResponseType()

    return (
      <File {...meta.file} inline={inline}>
        {paramGroupTypes}
        {responseTypes}
        {responseHeaderTypes}
        {requestType}
        {optionsType}
        {responsesType}
        {responseType}
      </File>
    )
  },
})
