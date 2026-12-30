import { isEncodedBody } from '../mediaTypes.ts'
import type { MediaType } from '../mediaTypes.ts'
import { baseContentType, isJsonMediaType, jsonReplacer, notNullish, toValue } from '../serializers.ts'
import type { BodyEncoding } from '../serializers.ts'

// An object or array, which is sent as JSON text. A file and a date are not.
function isObjectPart(value: unknown): boolean {
  return typeof value === 'object' && value !== null && !(value instanceof Blob) && !(value instanceof Date)
}

// The media type a part is sent with, or `undefined` to leave it to the transport.
function resolvePartType({ value, encoding }: { value: unknown; encoding: BodyEncoding }): string | undefined {
  const { contentType, style, explode, allowReserved } = encoding
  // A list or a wildcard leaves the choice to the caller, who sends a typed `Blob`. A quoted parameter can hold both characters.
  if (!contentType || /[,*]/.test(contentType.replace(/"(?:\\.|[^"\\])*"/g, ''))) return undefined
  // OpenAPI 3.1 ignores `contentType` next to a style field. OpenAPI 3.0 does not in multipart, so an object or JSON part keeps it.
  const styled = style !== undefined || explode !== undefined || allowReserved !== undefined
  return styled && !isObjectPart(value) && !isJsonMediaType(contentType) ? undefined : contentType
}

function appendFormDataValue({
  formData,
  key,
  value,
  contentType,
}: {
  formData: FormData
  key: string
  value: unknown
  contentType?: string | undefined
}): void {
  if (value === undefined || value === null) return
  if (value instanceof Blob) {
    // A file keeps its own media type and name.
    if (value.type || !contentType) formData.append(key, value)
    else formData.append(key, new Blob([value], { type: contentType }), (value as Blob & { name?: string }).name ?? 'blob')
    return
  }
  // A JSON part sends a scalar as JSON too, so a string arrives quoted.
  const isJson = isObjectPart(value) || isJsonMediaType(contentType)
  const encoded = isJson ? JSON.stringify(value, jsonReplacer) : toValue(value)
  // A part's media type can only be set by wrapping the value in a typed Blob. A text part without one is `text/plain`.
  const isTyped = contentType && (isJson || baseContentType(contentType) !== 'text/plain')
  formData.append(key, isTyped ? new Blob([encoded], { type: contentType }) : encoded)
}

const formDelimiters: Partial<Record<string, string>> = { spaceDelimited: ' ', pipeDelimited: '|' }

function toFormData(body: Record<string, unknown>, encoding: Record<string, BodyEncoding> | undefined): FormData {
  const formData = new FormData()
  for (const [key, value] of Object.entries(body)) {
    const partEncoding = encoding?.[key] ?? {}
    const { style, explode } = partEncoding
    // `explode: false`, the default for the delimited styles, sends an array of scalars as one part, its items joined by the style's delimiter.
    if (
      Array.isArray(value) &&
      !(explode ?? (style !== 'spaceDelimited' && style !== 'pipeDelimited')) &&
      value.every((item) => typeof item !== 'object' || item === null || item instanceof Date)
    ) {
      const delimiter = formDelimiters[style ?? 'form'] ?? ','
      formData.append(key, value.filter(notNullish).map(toValue).join(delimiter))
      continue
    }
    for (const item of Array.isArray(value) ? value : [value]) {
      appendFormDataValue({ formData, key, value: item, contentType: resolvePartType({ value: item, encoding: partEncoding }) })
    }
  }
  return formData
}

/**
 * The `multipart/form-data` handler, which follows `config.styles.body`.
 */
export const multipartFormData: MediaType = {
  encode: (body, { config }) => (isEncodedBody(body) ? body : toFormData(body as Record<string, unknown>, config.styles?.body)),
  decode: (response) => response.formData(),
}
