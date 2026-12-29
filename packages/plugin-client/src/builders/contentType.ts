import { http } from '@internals/ast'
import { getContentTypeInfo, getResponseContentTypeInfo, getStream } from '@internals/shared'
import { ast, text } from '@kubb/kit'

/**
 * Builds the `contentType` entry baked into the call config. It holds the request default when the operation has a body
 * and `response` set to the streamed media type when it streams items, or `text/event-stream` when it offers events next to
 * another type, and is `null` with neither.
 *
 * `merge` is `true` when the generated function must destructure `contentType` from `options` and merge it over the
 * baked defaults, because the caller can also pick a response content type or a stream must keep its `Accept`.
 */
export function buildContentType({ node }: { node: ast.HttpOperationNode }): { literal: string | null; merge: boolean } {
  const { defaultContentType } = getContentTypeInfo(node)
  const hasRequestBody = Boolean(http.requestBody.getSchema(node))
  // The first declared type is the default; the caller overrides it on `contentType`.
  const requestContentType = hasRequestBody ? defaultContentType : null
  // A stream asks for its own media type, and a response that offers events next to JSON asks for the events, so a client whose
  // default `Accept` prefers JSON, such as axios, gets the stream. The caller picks another type with `contentType.response`.
  const stream = getStream(node)
  const streamType = stream?.shape ? ast.mediaType.getBase(getResponseContentTypeInfo(node).defaultContentType) : null
  const response = streamType || stream?.hasEventStream ? `response: ${text.quote(streamType ?? 'text/event-stream')}` : null

  if (!requestContentType) return { literal: response && `contentType: { ${response} }`, merge: false }

  // When the caller can also pick a response content type, or a stream must keep its `Accept`, a partial `contentType` would
  // replace the baked default through `...config`, so merge the caller's choice over it instead.
  const merge = Boolean(response) || getResponseContentTypeInfo(node).isMultipleContentTypes
  const defaults = [`request: ${text.quote(requestContentType)}`, response].filter(Boolean).join(', ')

  return {
    merge,
    literal: merge
      ? `contentType: { ${defaults}, ...(typeof contentType === 'string' ? { request: contentType } : contentType) }`
      : `contentType: { ${defaults} }`,
  }
}
