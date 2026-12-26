import { ast } from '@internals/ast'
import { buildOperationComments } from '@internals/shared'
import { text } from '@kubb/kit'
import { code, defineTemplate, operationKey } from '@kubb/kit'
import type { Template } from '@kubb/kit'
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

      const { validator, importPath } = ctx.options
      const file = ctx.file(node)
      const name = ctx.resolver.resolveName({ key: operationKey(node), name: ctx.resolver.webhookName(node.operationId) })

      const library = resolveValidatorLibrary(validator)
      const schemaPlugin = library === 'valibot' ? pluginValibotName : library === 'zod' ? pluginZodName : null
      const schemas = schemaPlugin && ctx.getPlugin(schemaPlugin)?.options ? ctx.from(schemaPlugin).resolver : null
      const types = ctx.from('types').resolver

      const content = node.requestBody?.content?.find((entry) => entry.schema)
      const read = bodyExpression(content?.contentType)
      const headerParams = ast.http.groupParameters(node).header
      const validate = (schema: unknown, value: string) => (schema ? `await validateStandardSchema(${schema}, ${value})` : value)

      const body = read ? { type: types.response.body(node), schema: schemas?.response.body(node) ?? null } : null
      const headers = headerParams.length
        ? { type: types.param.headers(node, headerParams[0]!), schema: schemas?.param.headers(node, headerParams[0]!) ?? null }
        : null
      const headersLiteral = `{ ${headerParams.map((param) => `${text.quote(param.name)}: request.headers.get(${text.quote(param.name)}) ?? undefined`).join(', ')} }`

      const typeNames = [body?.type, headers?.type].filter((ref) => ref !== undefined)
      const schemaNames = [body?.schema, headers?.schema].filter((ref) => ref !== undefined && ref !== null)
      const modules = resolveRuntimeModules({ root: ctx.root, file: file.path, importPath, custom })

      const fields = [body && `body: ${body.type}`, headers && `headers: ${headers.type}`, 'rawBody: string'].filter(Boolean)
      const kind = node.callback ? 'callback' : 'webhook'

      return (
        <File {...file}>
          {schemaNames.length > 0 && (
            <File.Import names={[{ name: 'validateStandardSchema', space: 'value' }]} root={modules.standardSchema.root} path={modules.standardSchema.path} />
          )}
          {code.join(typeNames).imports.map((imp) => (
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
            returnType={`{ ${fields.join('; ')} }`}
            JSDoc={{
              comments: [
                `Reads the \`${node.name ?? node.operationId}\` ${kind} from a request your server received.`,
                ...buildOperationComments(node, { splitLines: true }),
              ],
            }}
          >
            {'const rawBody = await request.text()'}
            <br />
            {body && `const body = ${validate(body.schema, read!)} as ${body.type}`}
            {body && <br />}
            {headers && `const headers = ${validate(headers.schema, headersLiteral)} as ${headers.type}`}
            {headers && <br />}
            {`return { ${[body && 'body', headers && 'headers', 'rawBody'].filter(Boolean).join(', ')} }`}
          </Function>
        </File>
      )
    },
  })
}
