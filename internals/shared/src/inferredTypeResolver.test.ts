import type { Resolver } from '@kubb/kit'
import { createResolver } from '@kubb/kit'
import { describe, expect, it } from 'vitest'
import { createInferredTypeResolver, type InferredSchemaResolver } from './inferredTypeResolver.ts'

describe('createInferredTypeResolver', () => {
  it('names a type the way the schema plugin exports it, also through resolveName', () => {
    const resolver = createResolver({ pluginName: 'plugin-example', name: (name: string) => `${name}Schema` })
    const schemas = Object.assign(resolver, { schema: { type: (name: string) => `${name}Type` } }) as unknown as InferredSchemaResolver
    const types = createInferredTypeResolver<Resolver>(schemas)

    expect(types.resolveName({ key: 'headers', name: types.name('petHeaders') })).toBe('petHeadersSchemaType')
  })
})
