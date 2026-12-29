import { http } from '@internals/ast'
import type { ast } from '@kubb/kit'
import { Function } from '@kubb/renderer-jsx'
import type { KubbReactNode } from '@kubb/renderer-jsx'
import { responseReturn } from '../utils.ts'

export type ResponseProps = {
  typeName: string
  /** The helper's name, from `resolver.handler.responseName`. */
  name: string
  response: ast.ResponseNode
}

export function Response({ name, typeName, response }: ResponseProps): KubbReactNode {
  // Optional, since a handler passes on the `data` it got, which may be left out.
  const params = `data?: ${typeName}`

  return (
    <Function name={name} export params={params}>
      {`
    ${responseReturn('data', http.status.toCode(response), response)}`}
    </Function>
  )
}
