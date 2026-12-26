import { ast } from '@internals/ast'
import { getPerContentTypeName, requirePrinter, resolveContentTypeVariants, toResponseContent } from '@internals/shared'
import { jsDocEscape } from '@internals/utils'
import { createImportAliases, filterUsedImports } from '../utils/imports.ts'
import { defineTemplate } from '@kubb/kit'
import { buildParams, enumTypeName, pluginTsName } from '@kubb/plugin-ts'
import { File, Function, Raw } from '@kubb/renderer-jsx'
import { Faker } from '../components/Faker.tsx'
import type { PluginFaker } from '../types.ts'
import { buildResponseMockSchema, canOverrideSchema, dateParserName, localeToFakerImport, resolveFakerTypeUsage, resolveTypeReference } from '../utils.ts'

type RenderUnit = {
  schema: ast.SchemaNode | null
  name: string
  typeName: string
  description?: string
  keysToOmit?: Array<string> | null
  skipImportNames?: Array<string>
  /** Factories a union unit picks one of. */
  factories?: Array<RenderUnit>
}

/**
 * Built-in template for `@kubb/plugin-faker`. Emits one `createX` factory
 * per schema in the spec plus per-operation request/response factories. Each
 * factory returns a value matching the corresponding TypeScript type from
 * `@kubb/plugin-ts`.
 */
export const fakerSchema = defineTemplate<PluginFaker>({
  kind: ast.node.kinds.schema,
  render(node, ctx) {
    const { output, group, dateParser, regexGenerator, seed, locale, typeMode } = ctx.options
    const pluginTs = ctx.requirePlugin(pluginTsName)
    const printer = requirePrinter(ctx)

    if (!node.name) {
      return
    }

    const tsResolver = ctx.getResolver(pluginTsName)

    const schemaName = node.name
    const isEnumSchema = !!ast.schema.narrow(node, ast.schema.types.enum)
    const schemaTypeName = enumTypeName({ resolver: tsResolver, name: schemaName, enumOptions: pluginTs.options?.enum, isEnum: isEnumSchema })
    const types = ctx.from(pluginTsName)
    const meta = {
      name: ctx.resolver.name(schemaName),
      file: ctx.file(node),
      typeName: schemaTypeName,
    } as const
    const canOverride = canOverrideSchema(node)
    const printerInstance = printer.with({ schemaName, typeName: meta.typeName })
    const fakerText = printerInstance.print(node) ?? 'undefined'
    const typeReference = resolveTypeReference({
      node,
      canOverride,
      name: meta.name,
      type: types.ref(node, meta.typeName),
      filePath: meta.file.path,
    })

    const imports = ctx.resolver.imports({ node, root: ctx.root, output, group: group ?? undefined, checks: true })
    const usedImports = filterUsedImports(imports, fakerText)

    return (
      <File {...meta.file}>
        <File.Import
          names={[locale ? { name: localeToFakerImport(locale), alias: 'faker', space: 'value' } : { name: 'faker', space: 'value' }]}
          path="@faker-js/faker"
        />
        {regexGenerator === 'randexp' && <File.Import names={[{ name: 'default', alias: 'RandExp', space: 'value' }]} path={'randexp'} />}
        {dateParser !== 'faker' && <File.Import names={[{ name: 'default', alias: dateParserName(dateParser), space: 'value' }]} path={dateParser} />}
        {typeReference.import && <File.Import names={ast.imports.asType(typeReference.import)} root={meta.file.path} path={typeReference.import.path} />}
        {usedImports.map((imp, index) => (
          <File.Import key={index} names={ast.file.getNames(imp)} root={meta.file.path} path={imp.path} />
        ))}
        {seed !== undefined ? <Raw name="faker-seed">{`faker.seed(${JSON.stringify(seed)})`}</Raw> : undefined}
        <Faker
          name={meta.name}
          typeName={typeReference.typeName}
          description={node.description}
          node={node}
          printer={printerInstance}
          canOverride={canOverride}
          typeMode={typeMode}
        />
      </File>
    )
  },
})

export const fakerOperation = defineTemplate<PluginFaker>({
  kind: ast.node.kinds.operation,
  render(node, ctx) {
    const { output, group, dateParser, regexGenerator, seed, locale, typeMode } = ctx.options
    ctx.requirePlugin(pluginTsName)
    const printer = requirePrinter(ctx)

    const tsResolver = ctx.getResolver(pluginTsName)

    const { path: pathParams, query: queryParams, header: headerParams, cookie: cookieParams } = ast.http.groupParameters(node)
    const paramGroups = (
      [
        { params: pathParams, name: ctx.resolver.param.path, typeName: tsResolver.param.path },
        { params: queryParams, name: ctx.resolver.param.query, typeName: tsResolver.param.query },
        { params: headerParams, name: ctx.resolver.param.headers, typeName: tsResolver.param.headers },
        { params: cookieParams, name: ctx.resolver.param.cookies, typeName: tsResolver.param.cookies },
      ] as const
    )
      .filter((group) => group.params.length > 0)
      .map((group) => ({
        schema: buildParams({ params: group.params }),
        name: group.name(node, group.params[0]!),
        typeName: group.typeName(node, group.params[0]!),
      }))
    // Expands a content array into render units: one faker per content type plus a union faker
    // (named `baseName`) when more than one content type carries a schema, else a single faker.
    function expandContentUnits(
      entries: Array<ast.ContentNode>,
      baseName: string,
      tsBaseName: string,
      description: string | undefined,
      decorate?: (schema: ast.SchemaNode) => ast.SchemaNode,
    ): Array<RenderUnit> {
      const withSchema = entries.filter((entry) => entry.schema)
      if (withSchema.length <= 1) {
        const primary = withSchema[0] ?? entries[0]
        if (!primary?.schema) return []
        return [
          {
            schema: decorate ? decorate(primary.schema) : primary.schema,
            name: baseName,
            typeName: tsBaseName,
            description,
            keysToOmit: primary.keysToOmit,
          },
        ]
      }
      const variants = resolveContentTypeVariants(entries, baseName)
      const unionSchema = ast.factory.createSchema({
        type: 'union',
        members: variants.map((variant) => ast.factory.createSchema({ type: 'ref', name: variant.name, schema: variant.schema })),
      })
      const variantUnits = variants.map((variant) => ({
        schema: decorate ? decorate(variant.schema) : variant.schema,
        name: variant.name,
        typeName: getPerContentTypeName(tsBaseName, variant.suffix),
        description,
        keysToOmit: variant.keysToOmit,
      }))
      return [...variantUnits, { schema: unionSchema, name: baseName, typeName: tsBaseName, description, factories: variantUnits }]
    }

    const responseUnits = node.responses.flatMap((response) =>
      expandContentUnits(
        (response.content ?? []).map((entry, _, content) => toResponseContent(entry, content)),
        ctx.resolver.response.status(node, response.statusCode),
        tsResolver.response.status(node, response.statusCode),
        response.description,
      ),
    )
    const dataUnits = expandContentUnits(
      node.requestBody?.content ?? [],
      ctx.resolver.response.body(node),
      tsResolver.response.body(node),
      node.requestBody?.description,
      (schema) => ({ ...schema, description: node.requestBody?.description ?? schema.description }),
    )
    const responseName = ctx.resolver.response.response(node)
    const importedResponseNames = new Set(ast.http.responses.getImportedNames(node.responses).map((name) => ctx.resolver.name(name)))
    const hasResponseNameCollision = importedResponseNames.has(responseName)
    const localHelperNames = new Set([
      ...paramGroups.map((group) => group.name),
      ...responseUnits.map((unit) => unit.name),
      ...dataUnits.map((unit) => unit.name),
      ...(hasResponseNameCollision ? [] : [responseName]),
    ])

    const types = ctx.from(pluginTsName)
    const meta = {
      file: ctx.file(node),
    } as const

    function resolveMockImports(schema: ast.SchemaNode) {
      return ctx.resolver
        .imports({ node: schema, root: ctx.root, output, group: group ?? undefined, checks: true })
        .filter((entry) => entry.path !== meta.file.path)
    }

    function renderEntry({ schema, name, typeName, description, keysToOmit, skipImportNames = [], factories }: RenderUnit) {
      if (!schema) {
        return null
      }
      if (factories) {
        return renderFactoryUnion({ name, typeName, description, factories }, schema)
      }

      if (schema.type === ast.schema.types.object && keysToOmit?.length) {
        schema = { ...schema, properties: schema.properties.filter((property) => !keysToOmit?.includes(property.name)) }
        keysToOmit = undefined
      }

      const canOverride = canOverrideSchema(schema)
      const printerInstance = printer.with({ schemaName: name, typeName, nestedInObject: !!keysToOmit?.length })
      const fakerText = printerInstance.print(schema) ?? 'undefined'
      const usedImports = filterUsedImports(resolveMockImports(schema), fakerText, skipImportNames)
      const importAliases = createImportAliases({ imports: usedImports, reservedNames: localHelperNames })
      const { imports } = importAliases
      const rewrittenFakerText = importAliases.rewrite(fakerText)
      const typeReference = resolveTypeReference({
        node: schema,
        canOverride,
        name,
        type: types.ref(node, typeName),
        filePath: meta.file.path,
      })

      return (
        <>
          {typeReference.import && <File.Import names={ast.imports.asType(typeReference.import)} root={meta.file.path} path={typeReference.import.path} />}
          {imports.map((imp, index) => (
            <File.Import key={index} names={ast.file.getNames(imp)} root={meta.file.path} path={imp.path} />
          ))}
          <Faker
            name={name}
            typeName={typeReference.typeName}
            description={description}
            node={schema}
            printer={{ ...printerInstance, print: () => rewrittenFakerText }}
            canOverride={canOverride}
            typeMode={typeMode}
            keysToOmit={keysToOmit}
          />
        </>
      )
    }

    // A union of local factories, such as one per status or per content type. `data ?? arrayElement([...])` alone
    // would return a partial object override as is, without the fields the picked factory generates.
    function renderFactoryUnion(
      { name, typeName, description, factories }: Omit<RenderUnit, 'schema'> & { factories: Array<RenderUnit> },
      schema: ast.SchemaNode,
    ) {
      const reference = (unit: Pick<RenderUnit, 'name' | 'typeName'>, unitSchema: ast.SchemaNode) =>
        resolveTypeReference({ node: unitSchema, canOverride: true, name: unit.name, type: types.ref(node, unit.typeName), filePath: meta.file.path })
      const typeReference = reference({ name, typeName }, schema)
      // An object override merges into an object factory. Any other override (an array, a scalar) is complete, so it is returned as is.
      const objectMembers = factories.flatMap((unit) => {
        if (!unit.schema || !canOverrideSchema(unit.schema)) return []
        const target = ast.ref.getSchema(unit.schema)
        // An unresolved ref has no known shape, so it could be an array factory that would throw on an object.
        if (target.type === 'ref' || target.type === 'array' || target.type === 'tuple' || ast.schema.is(target, 'scalar')) return []
        return [`() => ${unit.name}(data as ${resolveFakerTypeUsage(unit.schema, reference(unit, unit.schema).typeName, true).dataType})`]
      })
      const generated = `data ?? faker.helpers.arrayElement([${factories.map((unit) => `${unit.name}()`).join(', ')}])`
      const body = objectMembers.length
        ? `typeof data === 'object' && data !== null && !Array.isArray(data) ? faker.helpers.arrayElement([${objectMembers.join(', ')}])() : ${generated}`
        : generated

      return (
        <>
          {typeReference.import && <File.Import names={ast.imports.asType(typeReference.import)} root={meta.file.path} path={typeReference.import.path} />}
          <Function
            export
            name={name}
            JSDoc={{ comments: description ? [`@description ${jsDocEscape(description)}`] : [] }}
            params={`data?: Partial<${typeReference.typeName}>`}
            returnType={typeReference.typeName}
          >
            {`return (${body}) as ${typeReference.typeName}`}
          </Function>
        </>
      )
    }

    const responseUnionSchema = hasResponseNameCollision ? null : buildResponseMockSchema(node, ctx.resolver)
    // A union of status factories, not the inline union of a single response schema.
    const statusMembers = responseUnionSchema?.type === 'union' ? (responseUnionSchema.members ?? []) : []
    const statusUnits = statusMembers.flatMap((member) => responseUnits.filter((unit) => unit.name === ast.ref.getName(member)))

    return (
      <File {...meta.file}>
        <File.Import
          names={[locale ? { name: localeToFakerImport(locale), alias: 'faker', space: 'value' } : { name: 'faker', space: 'value' }]}
          path="@faker-js/faker"
        />
        {regexGenerator === 'randexp' && <File.Import names={[{ name: 'default', alias: 'RandExp', space: 'value' }]} path={'randexp'} />}
        {dateParser !== 'faker' && <File.Import names={[{ name: 'default', alias: dateParserName(dateParser), space: 'value' }]} path={dateParser} />}
        {seed !== undefined ? <Raw name="faker-seed">{`faker.seed(${JSON.stringify(seed)})`}</Raw> : undefined}
        {paramGroups.map((group) => renderEntry(group))}
        {responseUnits.map((unit) => renderEntry(unit))}
        {dataUnits.map((unit) => renderEntry(unit))}
        {renderEntry({
          schema: responseUnionSchema,
          name: responseName,
          typeName: tsResolver.response.response(node),
          skipImportNames: responseUnits.map((unit) => unit.name),
          factories: statusMembers.length && statusUnits.length === statusMembers.length ? statusUnits : undefined,
        })}
      </File>
    )
  },
})

/**
 * Writes one file per webhook and callback with the factories of the request the API sends, named like an operation's.
 */
export const fakerWebhook = defineTemplate<PluginFaker>({
  kind: ast.node.kinds.webhook,
  render(node, ctx) {
    return fakerOperation.render.call(ctx, ast.http.toOperation(node), ctx)
  },
})
