import { ast } from '@internals/ast'
import { buildOperationComments } from '@internals/shared'
import { text } from '@kubb/kit'
import { code, defineTemplate, operationKey } from '@kubb/kit'
import type { RefName, Template, TemplateContext } from '@kubb/kit'
import { File, Function } from '@kubb/renderer-jsx'
import { resolveRuntimeModules } from '../builders/runtimeModules.ts'
import { pluginValibotName, pluginZodName, resolveValidatorLibrary } from '../builders/validatorLibrary.ts'
import type { ContractClientFactory } from '../types.ts'

/**
 * How to turn the text of a received request into its body, by media type. `null` for a body that is not text,
 * such as a file upload, which the parser leaves to the caller.
 */
function bodyExpression(contentType: string | undefined): string | null {
  if (!contentType) return null
  const base = ast.mediaType.getBase(contentType)
  if (ast.mediaType.isJson(contentType)) return 'JSON.parse(rawBody)'
  if (base === 'application/x-www-form-urlencoded') return 'Object.fromEntries(new URLSearchParams(rawBody))'
  return base.startsWith('text/') ? 'rawBody' : null
}

type Part = { type: RefName; schema: RefName | null }

type WebhookParts = {
  /** The parsed body, or `null` for no body or one that is not text. `optional` when the spec does not require it. */
  body: (Part & { read: string; optional: boolean }) | null
  /** The declared headers, or `null` when the spec declares none. */
  headers: (Part & { literal: string }) | null
}

/** The resolver of the schema plugin `validator` names, with imports, or `null` when validation is off. */
function schemaSource<TFactory extends ContractClientFactory>(ctx: TemplateContext<TFactory>) {
  const library = resolveValidatorLibrary(ctx.options.validator)
  if (!library) return null
  const plugin = library === 'valibot' ? pluginValibotName : pluginZodName
  return ctx.getPlugin(plugin)?.options ? ctx.from(plugin).resolver : null
}

/** Resolves the body and headers a parse function returns, each with its type and, when `validator` is on, its schema. */
function resolveWebhookParts<TFactory extends ContractClientFactory>(node: ast.OperationNode, ctx: TemplateContext<TFactory>): WebhookParts {
  const schemas = schemaSource(ctx)
  const types = ctx.from('types').resolver

  const read = bodyExpression(node.requestBody?.content?.find((entry) => entry.schema)?.contentType)
  const params = ast.http.groupParameters(node).header
  const [header] = params
  const entries = params.map((param) => `${text.quote(param.name)}: request.headers.get(${text.quote(param.name)}) ?? undefined`)

  return {
    body: read ? { read, optional: !node.requestBody?.required, type: types.response.body(node), schema: schemas?.response.body(node) ?? null } : null,
    headers: header
      ? { literal: `{ ${entries.join(', ')} }`, type: types.param.headers(node, header), schema: schemas?.param.headers(node, header) ?? null }
      : null,
  }
}

/**
 * One `const` line of a parse function: the value, validated when it has a schema, cast to its type.
 * An `optional` value is read only when the request has text, so an empty request gives `undefined`.
 */
function assignment(name: string, value: string, { type, schema }: Part, optional = false): string {
  const read = `${schema ? `await validateStandardSchema(${schema}, ${value})` : value} as ${type}`
  return `const ${name} = ${optional ? `rawBody ? (${read}) : undefined` : read}`
}

/**
 * Builds the template that writes one `parse<Name>` function per webhook and callback. The function reads a web
 * `Request` your server received into the typed body and headers, validated when `validator` is on. It also returns
 * the request text as `rawBody`, which a signature check needs.
 */
export function createWebhookTemplate<TFactory extends ContractClientFactory>({ custom = false }: { custom?: boolean } = {}): Template<TFactory> {
  return defineTemplate<TFactory>({
    kind: ast.node.kinds.operation,
    direction: ['receive'],
    render(node, ctx) {
      // Only an HTTP request can be read from a `Request`. A message from a queue has no method.
      if (!node.method) return null

      const file = ctx.file(node)
      const name = ctx.resolver.resolveName({ key: operationKey(node), name: ctx.resolver.webhookName(node.operationId) })
      const { body, headers } = resolveWebhookParts(node, ctx)
      const parts = [
        body && { name: 'body', key: body.optional ? 'body?' : 'body', ...body },
        headers && { name: 'headers', key: 'headers', ...headers },
      ].filter((part) => part !== null)
      const schemaNames = parts.flatMap((part) => (part.schema ? [part.schema] : []))
      const modules = resolveRuntimeModules({ root: ctx.root, file: file.path, importPath: ctx.options.importPath, custom })

      const lines = [
        'const rawBody = await request.text()',
        body && assignment('body', body.read, body, body.optional),
        headers && assignment('headers', headers.literal, headers),
        `return { ${[...parts.map((part) => part.name), 'rawBody'].join(', ')} }`,
      ].filter(Boolean)

      return (
        <File {...file}>
          {schemaNames.length > 0 && (
            <File.Import names={[{ name: 'validateStandardSchema', space: 'value' }]} root={modules.standardSchema.root} path={modules.standardSchema.path} />
          )}
          {code.join(parts.map((part) => part.type)).imports.map((imp) => (
            <File.Import key={imp.path} names={ast.imports.asType(imp)} root={file.path} path={imp.path} />
          ))}
          {code.join(schemaNames).imports.map((imp) => (
            <File.Import key={imp.path} names={ast.file.getNames(imp)} root={file.path} path={imp.path} />
          ))}
          <Function
            name={name}
            export
            async
            params="request: Request"
            returnType={`{ ${[...parts.map((part) => `${part.key}: ${part.type}`), 'rawBody: string'].join('; ')} }`}
            JSDoc={{
              comments: [
                `Reads the \`${node.name ?? node.operationId}\` ${node.callback ? 'callback' : 'webhook'} from a request your server received.`,
                ...buildOperationComments(node, { splitLines: true }),
              ],
            }}
          >
            {lines.join('\n\n')}
          </Function>
        </File>
      )
    },
  })
}
