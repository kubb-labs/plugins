import { ast } from '@internals/ast'
import { describe, expect, test } from 'vitest'
import type { KeyVariant } from '../types.ts'
import { mutationKeyTransformer } from './MutationKey.tsx'
import { queryKeyTransformer } from './QueryKey.tsx'

const getPetByIdNode = ast.factory.createOperation({
  operationId: 'getPetById',
  method: 'GET',
  path: '/pet/{petId}',
  parameters: [
    ast.factory.createParameter({ name: 'petId', in: 'path', schema: ast.factory.createSchema({ type: 'string' }), required: true }),
    ast.factory.createParameter({ name: 'page', in: 'query', schema: ast.factory.createSchema({ type: 'integer' }) }),
  ],
})

// Kubb v5 can pass an operation without a method and path. v6 types require both.
const withoutPath = ast.factory.createOperation({ operationId: 'event' } as Parameters<typeof ast.factory.createOperation>[0])

const keys = (variant: KeyVariant, node: ast.OperationNode = getPetByIdNode) => queryKeyTransformer({ node, casing: 'camelcase', variant })

describe('queryKeyTransformer', () => {
  test('returns no entries for an operation without a path', () => {
    expect(keys('query', withoutPath)).toEqual([])
  })

  test('leaves cookies out of the key, since they often hold a session token', () => {
    const node = ast.factory.createOperation({
      operationId: 'getPrefs',
      method: 'GET',
      path: '/prefs',
      parameters: [ast.factory.createParameter({ name: 'theme', in: 'cookie', schema: ast.factory.createSchema({ type: 'string' }) })],
    })

    expect(keys('query', node)).toEqual(["{ url: '/prefs' }"])
  })
})

describe('mutationKeyTransformer', () => {
  test('returns no entries for an operation without a path', () => {
    expect(mutationKeyTransformer({ node: withoutPath, casing: 'camelcase', variant: 'mutation' })).toEqual([])
  })
})
