import { ast, type HttpOperationNode, type InputServer, type OperationNode, type ParameterNode, type WebhookNode } from '@kubb/ast'
import { memo } from '@kubb/kit'

export const isOperation = ast.http.isOperation
export const isCallback = ast.http.isCallback
export const isWebhook = ast.http.isWebhook
export * as requestBody from './requestBody.ts'
export * as responses from './responses.ts'
export * as status from './status.ts'

/** The server's URL when it is absolute and has no template variables, else `undefined`. */
export function getBaseURL(server: InputServer | undefined): string | undefined {
  if (!server || server.variables || server.url.includes('{') || !server.url.includes('://')) return undefined
  return URL.canParse(server.url) ? server.url : undefined
}

export type ParameterGroups = Record<'path' | 'query' | 'header' | 'cookie', Array<ParameterNode>>

// Every plugin's generator visits the same node, so the groups are built once per node.
const parametersByNode = new WeakMap<Pick<HttpOperationNode, 'parameters'>, ParameterGroups>()

/** The operation's parameters by location, with a `querystring` parameter in `query`. A repeated name keeps its first parameter. */
export function groupParameters(node: Pick<HttpOperationNode, 'parameters'>): ParameterGroups {
  return memo(parametersByNode, node, () => {
    const group = (...locations: Array<ParameterNode['in']>) => {
      const seen = new Set<string>()
      return locations.flatMap((location) =>
        node.parameters.filter((param) => {
          if (param.in !== location || seen.has(param.name)) return false
          seen.add(param.name)
          return true
        }),
      )
    }
    // A `querystring` parameter left whole, such as a JSON one, is sent as the query string, so it joins the query group.
    return { path: group('path'), query: group('query', 'querystring'), header: group('header'), cookie: group('cookie') }
  })
}

export type RequestGroups = {
  path: boolean
  query: boolean
  body: boolean
  headers: boolean
  cookies: boolean
  /** `cookies` is never required: a browser sends its cookies itself. */
  required: { path: boolean; query: boolean; headers: boolean; body: boolean }
  /** No group holds a required member. */
  isOptional: boolean
  contentTypes: Array<string>
  /** More than one body media type has a schema, so a caller must pick one. */
  hasContentTypeChoice: boolean
}

const requestGroupsByNode = new WeakMap<Pick<HttpOperationNode, 'parameters' | 'requestBody'>, RequestGroups>()

/** Which request groups are present, which hold a required member, and the body's media types. Built once per operation. */
export function getRequestGroups(node: Pick<HttpOperationNode, 'parameters' | 'requestBody'>): RequestGroups {
  return memo(requestGroupsByNode, node, () => {
    const { path, query, header, cookie } = groupParameters(node)
    const content = node.requestBody?.content ?? []
    const body = Boolean(content[0]?.schema)
    const required = {
      path: path.some((param) => param.required),
      query: query.some((param) => param.required),
      headers: header.some((param) => param.required),
      body: body && node.requestBody?.required === true,
    }

    return {
      path: path.length > 0,
      query: query.length > 0,
      body,
      headers: header.length > 0,
      cookies: cookie.length > 0,
      required,
      isOptional: !required.path && !required.query && !required.headers && !required.body,
      contentTypes: content.map((entry) => entry.contentType),
      hasContentTypeChoice: content.filter((entry) => entry.schema).length > 1,
    }
  })
}

// Every plugin's template gets the same operation for a webhook, so names resolved for it match across plugins.
const operationsByWebhook = new WeakMap<WebhookNode, OperationNode>()

/**
 * A webhook or callback as an operation, for the builders and resolvers that take an operation.
 * It keeps the `operationId` and `pointer`, so every plugin resolves the same names for it.
 * An HTTP webhook becomes an HTTP operation without a path. Any other message becomes an operation without a protocol.
 */
export function toOperation(node: WebhookNode): OperationNode {
  return memo(operationsByWebhook, node, () => {
    const { kind: _kind, name: _name, address: _address, callback: _callback, protocol: _protocol, method, ...operation } = node
    return method ? ast.factory.createOperation({ ...operation, method, path: '' }) : ast.factory.createOperation(operation)
  })
}
