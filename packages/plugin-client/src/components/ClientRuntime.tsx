import { groupServersByName } from '@internals/ast'
import { objectKey } from '@internals/utils'
import { getStream } from '@internals/shared'
import path from 'node:path'

import { ast, text } from '@kubb/kit'
import { Code, File } from '@kubb/renderer-jsx'
import { buildSecuritySchemes } from '../builders/security.ts'
import { hasQueryStyles } from '../builders/styles.ts'
import type { KubbReactNode } from '@kubb/renderer-jsx'

function buildServersExport(servers: Array<ast.InputServer> | undefined): string | null {
  const named = groupServersByName(servers)
  if (!named.size) return null
  const entries = [...named].map(([name, { url }]) => `${objectKey(name)}: ${text.quote(url)}`)
  return `/**\n * The servers from the spec by name, for \`baseURL\`.\n */\nexport const servers = { ${entries.join(', ')} } as const`
}

// The form media types, each in its own file under `templates/mediaTypes/`, so a document ships only the ones it uses.
const formMediaTypes = {
  // Alphabetical, the order the runtime registers them in.
  'application/x-www-form-urlencoded': { file: 'mediaTypes/urlencoded', name: 'urlencoded' },
  'multipart/form-data': { file: 'mediaTypes/formData', name: 'multipartFormData' },
} as const

/**
 * Writes the runtime a document needs into `.kubb/`: the optional media type, serializer and `sse.ts` files, and a
 * `config.ts` that imports them, which `client.ts` passes to `setConfig`. The footer of `client.ts` gets the named
 * `servers` and `securitySchemes`, and `client.ts` re-exports `sse.ts`. `templates` is the folder the runtime is copied
 * from, set by the plugins that ship it, so a custom client from `@kubb/plugin-client` gets none of this.
 */
export function ClientRuntime({
  nodes,
  root,
  templates,
  baseURL,
  servers,
  auth,
  importPath,
}: {
  nodes: Array<ast.OperationNode>
  root: string
  templates?: string
  baseURL?: string
  servers?: Array<ast.InputServer>
  auth?: Array<ast.AuthScheme>
  /** With `importPath` the runtime comes from that module, so only `spec.ts` is written, with the `servers` and `securitySchemes` of this spec. */
  importPath?: string
}): KubbReactNode {
  if (!templates) return null
  if (importPath !== undefined) {
    const specFooter = [buildServersExport(servers), buildSecuritySchemes(auth)].filter(Boolean).join('\n')
    return specFooter ? <File baseName="spec.ts" path={path.resolve(root, 'spec.ts')} footer={specFooter} /> : null
  }
  const hasParameter = (match: (parameter: ast.ParameterNode) => boolean) => nodes.some((node) => node.parameters.some(match))
  const streams = nodes.some((node) => getStream(node) !== null)
  const requestTypes = new Set(nodes.flatMap((node) => (node.requestBody?.content ?? []).map((entry) => ast.mediaType.getBase(entry))))
  const forms = Object.entries(formMediaTypes)
    .filter(([contentType]) => requestTypes.has(contentType))
    .map(([contentType, mediaType]) => ({ contentType, ...mediaType }))
  const queryStyles = nodes.some(hasQueryStyles)

  const serializers = [
    queryStyles
      ? { key: 'query', file: 'serializers/queryStyles', name: 'serializeStyledQuery' }
      : { key: 'query', file: 'serializers/query', name: 'serializeQuery' },
    hasParameter((parameter) => parameter.in === 'path' && (parameter.style === 'label' || parameter.style === 'matrix'))
      ? { key: 'path', file: 'serializers/pathStyles', name: 'serializeStyledPath' }
      : { key: 'path', file: 'serializers/path', name: 'serializePath' },
    hasParameter((parameter) => parameter.in === 'header') ? { key: 'header', file: 'serializers/headers', name: 'serializeHeaders' } : null,
    hasParameter((parameter) => parameter.in === 'cookie') ? { key: 'cookie', file: 'serializers/cookies', name: 'serializeCookies' } : null,
  ].filter((serializer) => serializer !== null)
  const imports = [...forms, ...(streams ? [{ file: 'sse', name: 'streamMediaTypes' }] : []), ...serializers]
  // `pathStyles.ts` builds on `path.ts`, and the urlencoded media type on `queryStyles.ts`.
  const files = new Set([
    ...imports.map(({ file }) => file),
    'serializers/path',
    ...(forms.some(({ name }) => name === 'urlencoded') ? ['serializers/queryStyles'] : []),
  ])

  const baseURLExpression = baseURL ? (baseURL.includes('${') ? `\`${baseURL.replaceAll('`', '\\`')}\`` : JSON.stringify(baseURL)) : undefined
  const mediaTypes = [...forms.map(({ contentType, name }) => `${text.quote(contentType)}: ${name}`), streams ? '...streamMediaTypes' : null].filter(Boolean)
  const config = [
    baseURLExpression ? `baseURL: ${baseURLExpression}` : null,
    mediaTypes.length ? `mediaTypes: { ${mediaTypes.join(', ')} }` : null,
    `serializer: { ${serializers.map(({ key, name }) => `${key}: ${name}`).join(', ')} }`,
  ].filter(Boolean)
  const footer = [buildServersExport(servers), buildSecuritySchemes(auth)].filter(Boolean).join('\n') || undefined
  const configPath = path.resolve(root, '.kubb/config.ts')
  const runtimePath = (file: string) => path.resolve(root, '.kubb', `${file}.ts`)

  return (
    <>
      {[...files].map((file) => (
        <File key={file} baseName={`${path.basename(file)}.ts`} path={runtimePath(file)} copy={path.join(templates, `${file}.ts`)} />
      ))}
      <File baseName="config.ts" path={configPath}>
        {imports.map(({ file, name }) => (
          <File.Import key={name} names={[{ name, space: 'value' }]} root={configPath} path={runtimePath(file)} />
        ))}
        <File.Import names={[{ name: 'ClientConfig', space: 'type' }]} root={configPath} path={runtimePath('core')} />
        <Code name="defaultConfig">
          {`/**\n * The config \`client.ts\` starts with: what this spec needs from the runtime.\n */\nexport const defaultConfig: ClientConfig = { ${config.join(', ')} }`}
        </Code>
      </File>
      {(footer || streams) && (
        <File baseName="client.ts" path={path.resolve(root, '.kubb/client.ts')} footer={footer}>
          {streams && <File.Export names={[{ name: '*', space: 'value' }]} path="./sse.ts" />}
        </File>
      )}
    </>
  )
}
