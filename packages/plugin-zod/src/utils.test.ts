import { ast } from '@internals/ast'
import { describe, expect, test } from 'vitest'
import {
  applyMiniModifiers,
  applyModifiers,
  lengthChecksMini,
  lengthConstraints,
  metaComments,
  numberChecksMini,
  numberConstraints,
  omitUnwrapChain,
  pickMeta,
  propertyJSDoc,
  propertyMeta,
  resolveMetaOptions,
  schemaMetaComments,
} from './utils.ts'

describe('numberConstraints', () => {
  test('no constraints returns empty string', () => {
    expect(numberConstraints({})).toBe('')
  })

  test('all constraints combined', () => {
    expect(numberConstraints({ min: 1, max: 99, exclusive: { min: 0, max: 100 } })).toBe('.min(1).max(99).gt(0).lt(100)')
  })
})

describe('lengthConstraints', () => {
  test('no constraints returns empty string', () => {
    expect(lengthConstraints({})).toBe('')
  })

  test('regexType constructor emits new RegExp(...)', () => {
    expect(lengthConstraints({ pattern: '^\\d+$', regexType: 'constructor' })).toBe('.regex(new RegExp("^\\\\d+$"))')
  })
})

describe('numberChecksMini', () => {
  test('no constraints returns empty string', () => {
    expect(numberChecksMini({})).toBe('')
  })

  test('all constraints combined', () => {
    expect(numberChecksMini({ min: 1, max: 99, exclusive: { min: 0, max: 100 } })).toBe('.check(z.minimum(1), z.maximum(99), z.gt(0), z.lt(100))')
  })
})

describe('lengthChecksMini', () => {
  test('no constraints returns empty string', () => {
    expect(lengthChecksMini({})).toBe('')
  })

  test('all constraints combined', () => {
    expect(lengthChecksMini({ min: 1, max: 10, pattern: '^[a-z]+$' })).toBe('.check(z.minLength(1), z.maxLength(10), z.regex(/^[a-z]+$/))')
  })

  test('regexType constructor emits new RegExp(...)', () => {
    expect(lengthChecksMini({ pattern: '^\\d+$', regexType: 'constructor' })).toBe('.check(z.regex(new RegExp("^\\\\d+$")))')
  })
})

describe('applyModifiers', () => {
  test('nullish (explicit flag) takes priority over nullable+optional', () => {
    expect(applyModifiers({ value: 'z.string()', nullish: true, nullable: true, optional: true })).toBe('z.string().nullish()')
  })

  test('default value (object)', () => {
    expect(applyModifiers({ value: 'z.object({})', defaultValue: {} })).toBe('z.object({}).default({})')
    expect(applyModifiers({ value: 'outputSchema', optional: true, defaultValue: { path: 'types' } })).toBe('outputSchema.optional().default({"path":"types"})')
  })

  test('bigint schema coerces a numeric default to a BigInt literal', () => {
    const schema = ast.factory.createSchema({ type: 'bigint' })
    expect(applyModifiers({ value: 'z.bigint()', schema, defaultValue: 1 })).toBe("z.bigint().default(BigInt('1'))")
  })

  test('array schema emits an array-literal default', () => {
    const schema = ast.factory.createSchema({ type: 'array', items: [ast.factory.createSchema({ type: 'string' })] })
    expect(applyModifiers({ value: 'z.array(z.string())', schema, defaultValue: ['a', 'b'] })).toBe('z.array(z.string()).default(["a","b"])')
  })

  test('array schema drops a non-array default', () => {
    const schema = ast.factory.createSchema({ type: 'array', items: [ast.factory.createSchema({ type: 'string' })] })
    expect(applyModifiers({ value: 'z.array(z.string())', schema, defaultValue: {} })).toBe('z.array(z.string())')
  })

  test('ignores an empty examples array', () => {
    expect(applyModifiers({ value: 'z.string()', meta: { examples: [] } })).toBe('z.string()')
  })

  test('all modifiers combined', () => {
    expect(
      applyModifiers({ value: 'z.string()', optional: true, nullable: true, defaultValue: 'x', meta: { description: 'desc', examples: ['a'] } }),
    ).toMatchInlineSnapshot(`"z.string().nullish().default('x').meta({ description: 'desc', examples: ['a'] })"`)
  })

  test('prints every metadata field in one .meta() call', () => {
    expect(
      applyModifiers({ value: 'z.string()', meta: { title: 'Name', description: 'desc', deprecated: true, examples: ['a', null] } }),
    ).toMatchInlineSnapshot(`"z.string().meta({ title: 'Name', description: 'desc', deprecated: true, examples: ['a', null] })"`)
  })

  test('keeps every example, in order, whatever its type', () => {
    expect(applyModifiers({ value: 'z.unknown()', meta: { examples: ['a', 1, true, null, { id: 1 }, [1, 2]] } })).toMatchInlineSnapshot(
      `"z.unknown().meta({ examples: ['a', 1, true, null, {"id":1}, [1,2]] })"`,
    )
  })

  test('prints .describe() when the description is the only field', () => {
    expect(applyModifiers({ value: 'z.string()', optional: true, meta: { description: "it's" } })).toMatchInlineSnapshot(
      `"z.string().optional().describe('it\\'s')"`,
    )
  })

  test('prints .meta() when the description comes with another field', () => {
    expect(applyModifiers({ value: 'z.string()', meta: { description: 'desc', title: 'T' } })).toBe("z.string().meta({ title: 'T', description: 'desc' })")
    expect(applyModifiers({ value: 'z.string()', meta: { description: 'desc', deprecated: true } })).toBe(
      "z.string().meta({ description: 'desc', deprecated: true })",
    )
    expect(applyModifiers({ value: 'z.string()', meta: { description: 'desc', examples: ['a'] } })).toBe(
      "z.string().meta({ description: 'desc', examples: ['a'] })",
    )
  })

  test('an empty examples list does not stop .describe()', () => {
    expect(applyModifiers({ value: 'z.string()', meta: { description: 'desc', examples: [] } })).toBe("z.string().describe('desc')")
  })
})

describe('resolveMetaOptions', () => {
  test('defaults to JSDoc for every field', () => {
    expect(resolveMetaOptions()).toEqual({ title: ['jsdoc'], description: ['jsdoc'], deprecated: ['jsdoc'], examples: ['jsdoc'] })
  })

  test('a single placement applies to every field', () => {
    expect(resolveMetaOptions(false)).toEqual({ title: [], description: [], deprecated: [], examples: [] })
    expect(resolveMetaOptions(['jsdoc', 'schema', 'jsdoc'])).toEqual({
      title: ['jsdoc', 'schema'],
      description: ['jsdoc', 'schema'],
      deprecated: ['jsdoc', 'schema'],
      examples: ['jsdoc', 'schema'],
    })
  })

  test('an object keeps the default for each field it omits', () => {
    expect(resolveMetaOptions({ description: 'schema', examples: false })).toEqual({
      title: ['jsdoc'],
      description: ['schema'],
      deprecated: ['jsdoc'],
      examples: [],
    })
  })
})

describe('propertyMeta', () => {
  const pet = ast.factory.createSchema({ type: 'object', title: 'Pet', description: 'A pet.', deprecated: true, examples: [{ id: 1 }], properties: [] })
  const ref = (fields: Partial<ast.SchemaNode> = {}) =>
    ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet', schema: pet, ...fields } as Parameters<
      typeof ast.factory.createSchema
    >[0])
  const runtime = resolveMetaOptions('schema')

  test('a ref adds none of the referenced schema metadata at runtime', () => {
    const schema = ref()
    expect(propertyMeta({ schema, meta: ast.ref.mergeSchema(schema), options: runtime }).schemaMeta).toEqual({})
  })

  test('a ref adds the metadata set beside the $ref at runtime', () => {
    const schema = ref({ description: 'The ordered pet.' })
    expect(propertyMeta({ schema, meta: ast.ref.mergeSchema(schema), options: runtime }).schemaMeta).toEqual({ description: 'The ordered pet.' })
  })

  test('the JSDoc of a ref describes the referenced schema', () => {
    const schema = ref()
    expect(propertyMeta({ schema, meta: ast.ref.mergeSchema(schema), options: resolveMetaOptions('jsdoc') }).jsDoc).toContain('A pet.')
  })

  test('a non-ref keeps all of its own metadata', () => {
    const schema = ast.factory.createSchema({ type: 'string', title: 'Name', description: 'The name.' })
    expect(propertyMeta({ schema, meta: ast.ref.mergeSchema(schema), options: runtime }).schemaMeta).toEqual({ title: 'Name', description: 'The name.' })
  })
})

describe('meta placement', () => {
  const schema = { title: 'Pet', description: 'A pet', deprecated: true, examples: [{ id: 1 }] }

  test('pickMeta keeps only the fields placed in the target', () => {
    const options = resolveMetaOptions({ title: 'schema', description: 'schema', examples: 'schema' })
    expect(pickMeta(schema, options, 'schema')).toEqual({ title: 'Pet', description: 'A pet', deprecated: undefined, examples: [{ id: 1 }] })
    expect(pickMeta(schema, options, 'jsdoc')).toEqual({ title: undefined, description: undefined, deprecated: true, examples: undefined })
  })

  test('metaComments prints the JSDoc fields in order', () => {
    expect(metaComments(schema, resolveMetaOptions('jsdoc'))).toEqual(['Pet', 'A pet', '@deprecated', '@example {"id":1}'])
  })

  test('metaComments prints one @example line per example', () => {
    expect(metaComments({ examples: ['a', 2, null, { id: 1 }] }, resolveMetaOptions('jsdoc'))).toEqual([
      "@example 'a'",
      '@example 2',
      '@example null',
      '@example {"id":1}',
    ])
  })

  test('pickMeta keeps all examples and drops an empty list', () => {
    expect(pickMeta({ examples: ['a', 'b'] }, resolveMetaOptions('schema'), 'schema').examples).toEqual(['a', 'b'])
    expect(pickMeta({ examples: [] }, resolveMetaOptions('schema'), 'schema').examples).toBeUndefined()
  })

  test('schemaMetaComments keeps the metadata of a ref, not of its target', () => {
    const target = ast.factory.createSchema({ type: 'object', name: 'Pet', description: 'A pet.', deprecated: true, properties: [] })
    const ref = (fields: { description?: string } = {}) =>
      ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet', schema: target, ...fields })

    expect(schemaMetaComments(ref({ description: 'Create a new pet' }))).toEqual(['Create a new pet'])
    expect(schemaMetaComments(ref())).toEqual([])
  })

  test('propertyJSDoc splits lines and escapes a closing comment', () => {
    expect(propertyJSDoc([])).toBe('')
    expect(propertyJSDoc(['First\nSecond */ end'])).toBe('/**\n * First\n * Second * / end\n */\n')
  })
})

describe('applyMiniModifiers', () => {
  test('value only — no modifiers', () => {
    expect(applyMiniModifiers({ value: 'z.string()' })).toBe('z.string()')
  })

  test('nullish wraps with z.nullish() and skips individual nullable/optional', () => {
    expect(applyMiniModifiers({ value: 'z.string()', nullish: true, nullable: true, optional: true })).toBe('z.nullish(z.string())')
  })

  test('nullable and optional both applied when not nullish', () => {
    expect(applyMiniModifiers({ value: 'z.string()', nullable: true, optional: true })).toBe('z.optional(z.nullable(z.string()))')
  })

  test('default value', () => {
    expect(applyMiniModifiers({ value: 'z.string()', defaultValue: 'hi' })).toMatchInlineSnapshot(`"z._default(z.string(), 'hi')"`)
  })

  test('default value (object)', () => {
    expect(applyMiniModifiers({ value: 'z.object({})', defaultValue: {} })).toBe('z._default(z.object({}), {})')
  })

  test('adds metadata as a z.meta() check', () => {
    expect(applyMiniModifiers({ value: 'z.string()', optional: true, meta: { description: 'desc', deprecated: true } })).toMatchInlineSnapshot(
      `"z.optional(z.string()).check(z.meta({ description: 'desc', deprecated: true }))"`,
    )
  })

  test('adds a lone description as a z.describe() check', () => {
    expect(applyMiniModifiers({ value: 'z.string()', optional: true, meta: { description: 'desc' } })).toBe("z.optional(z.string()).check(z.describe('desc'))")
  })
})

describe('omitUnwrapChain', () => {
  test('non-ref schema needs no unwrap', () => {
    expect(omitUnwrapChain(ast.factory.createSchema({ type: 'object', nullable: true }))).toBe('')
  })

  test('plain ref needs no unwrap', () => {
    expect(omitUnwrapChain(ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet' }))).toBe('')
  })

  test('nullable ref unwraps once', () => {
    expect(omitUnwrapChain(ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet', nullable: true }))).toBe('.unwrap()')
  })

  test('optional ref unwraps once', () => {
    expect(omitUnwrapChain(ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet', optional: true }))).toBe('.unwrap()')
  })

  test('nullish ref unwraps twice', () => {
    expect(omitUnwrapChain(ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet', nullish: true }))).toBe('.unwrap().unwrap()')
  })

  test('nullable ref with a default unwraps twice', () => {
    expect(omitUnwrapChain(ast.factory.createSchema({ type: 'ref', name: 'Pet', ref: '#/components/schemas/Pet', nullable: true, default: {} }))).toBe(
      '.unwrap().unwrap()',
    )
  })

  test('reads modifiers from the resolved ref target, not the usage site', () => {
    const node = ast.factory.createSchema({
      type: 'ref',
      name: 'Pet',
      ref: '#/components/schemas/Pet',
      schema: ast.factory.createSchema({ type: 'object', nullable: true }),
    })
    expect(omitUnwrapChain(node)).toBe('.unwrap()')
  })
})
