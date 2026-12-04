import { adapterOas } from '@kubb/adapter-oas'
import { describe, expect, test } from 'vitest'
import * as z from 'zod'
import * as mini from 'zod/mini'
import { printerZod } from './printerZod.ts'
import { printerZodMini } from './printerZodMini.ts'

const fields = ['a', 'b', 'c', 'd', 'e']
const present = (...keys: Array<string>) => ({ required: keys })
const closedObject = (not: unknown) => ({
  type: 'object',
  additionalProperties: false,
  properties: Object.fromEntries(['id', ...fields].map((name) => [name, { type: 'string' }])),
  not,
})
// "At most one field is set", as protobuf-to-OpenAPI converters write it for a oneof of more than four fields.
const someButNotOne = { allOf: [{ anyOf: fields.map((name) => present(name)) }, { not: { oneOf: fields.map((name) => present(name)) } }] }

const document = {
  openapi: '3.1.0',
  info: { title: 'presence', version: '1' },
  paths: {},
  components: {
    schemas: {
      AtMostOne: closedObject(someButNotOne),
      ExactlyOne: closedObject({ anyOf: [someButNotOne, { not: { anyOf: fields.map((name) => present(name)) } }] }),
      AtMostOnePair: closedObject({ anyOf: [present('a', 'b'), present('a', 'c'), present('b', 'c')] }),
      OneOfKeys: { oneOf: [present('a'), present('b', 'c')] },
      OwnKeys: { oneOf: [present('toString'), present('a')] },
      Counted: { type: 'object', properties: { count: { type: 'number' } } },
      NextToRef: { allOf: [{ $ref: '#/components/schemas/Counted' }, { oneOf: [present('a'), present('b')] }] },
      Single: { oneOf: [present('a')] },
      ExtendsSingle: { allOf: [{ $ref: '#/components/schemas/Single' }, { type: 'object', properties: { d: { type: 'string' } } }] },
      ExtendsOneOfKeys: { allOf: [{ $ref: '#/components/schemas/OneOfKeys' }, { type: 'object', properties: { d: { type: 'string' } } }] },
      OneOfObjects: {
        oneOf: [
          { type: 'object', properties: { a: { type: 'string' } }, required: ['a'] },
          { type: 'object', properties: { b: { type: 'string' } }, required: ['b'] },
        ],
      },
    },
  },
}

describe.each([
  { name: 'Zod', createPrinter: printerZod, runtime: z, check: 'z.unknown().refine((value) => ' },
  { name: 'Zod Mini', createPrinter: printerZodMini, runtime: mini, check: 'z.pipe(z.unknown().check(z.refine((value) => ' },
])('$name oneOf of members that only require keys', async ({ createPrinter, runtime, check }) => {
  const { node: root } = await adapterOas({ validate: false }).parse({ type: 'data', data: JSON.stringify(document) })
  const print = (name: string, options: { oneOfType?: 'union' | 'xor'; coercion?: { numbers: boolean } } = {}) =>
    createPrinter(options).print(root.schemas.find((node) => node.name === name)!)
  const evaluate = (code: string | null, scope: Record<string, unknown> = {}): z.ZodType =>
    new Function('z', ...Object.keys(scope), `return ${code}`)(runtime, ...Object.values(scope))

  test.each([
    { input: { id: '1' }, valid: true },
    { input: { id: '1', a: 'x' }, valid: true },
    { input: { a: 'x' }, valid: true },
    { input: { id: '1', a: 'x', b: 'y' }, valid: false },
    { input: { a: 'x', b: 'y', c: 'z', d: 'w', e: 'v' }, valid: false },
  ])('checks at most one of five fields for $input', ({ input, valid }) => {
    expect(evaluate(print('AtMostOne')).safeParse(input).success).toBe(valid)
  })

  test.each([
    { input: { id: '1' }, valid: false },
    { input: { id: '1', a: 'x' }, valid: true },
    { input: { id: '1', a: 'x', b: 'y' }, valid: false },
  ])('checks exactly one of five fields for $input', ({ input, valid }) => {
    expect(evaluate(print('ExactlyOne')).safeParse(input).success).toBe(valid)
  })

  test.each([
    { input: { id: '1' }, valid: true },
    { input: { id: '1', a: 'x' }, valid: true },
    { input: { id: '1', a: 'x', c: 'y' }, valid: false },
  ])('checks at most one of three fields, written as forbidden pairs, for $input', ({ input, valid }) => {
    expect(evaluate(print('AtMostOnePair')).safeParse(input).success).toBe(valid)
  })

  test('accepts other keys and checks the raw input for the keys of exactly one member', () => {
    const code = print('OneOfKeys')
    const schema = evaluate(code)

    expect(code).toContain(check)
    expect(schema.parse({ a: 1, other: 2 })).toEqual({ a: 1 })
    expect(schema.parse({ b: 1, c: 2, other: 3 })).toEqual({ b: 1, c: 2 })
    expect(schema.safeParse({ b: 1 }).success).toBe(false)
    expect(schema.safeParse({ a: 1, b: 2, c: 3 }).success).toBe(false)
    expect(schema.safeParse({}).success).toBe(false)
    expect(schema.safeParse('a').success).toBe(false)
  })

  test('finds only own keys, not inherited ones such as toString', () => {
    const schema = evaluate(print('OwnKeys'))

    expect(schema.parse({ a: 1 })).toEqual({ a: 1 })
    expect(schema.parse({ toString: 1 })).toEqual({ toString: 1 })
    expect(schema.safeParse({}).success).toBe(false)
  })

  test('merges with a $ref sibling that coerces its property', () => {
    const counted = evaluate(print('Counted', { coercion: { numbers: true } }))
    const schema = evaluate(print('NextToRef', { coercion: { numbers: true } }), { Counted: counted })

    expect(schema.parse({ count: '1', a: 'x' })).toEqual({ count: 1, a: 'x' })
    expect(schema.parse({ count: '1', b: 'y' })).toEqual({ count: 1, b: 'y' })
    expect(schema.safeParse({ count: '1', a: 'x', b: 'y' }).success).toBe(false)
  })

  test('keeps its keys and checks as the base of an allOf with properties', () => {
    const extendsSingle = evaluate(print('ExtendsSingle'), { Single: evaluate(print('Single')) })
    const extendsOneOfKeys = evaluate(print('ExtendsOneOfKeys'), { OneOfKeys: evaluate(print('OneOfKeys')) })

    expect(extendsSingle.parse({ a: 1, d: 'x', other: 2 })).toEqual({ a: 1, d: 'x' })
    expect(extendsSingle.safeParse({ d: 'x' }).success).toBe(false)
    expect(extendsOneOfKeys.parse({ b: 1, c: 2, d: 'x' })).toEqual({ b: 1, c: 2, d: 'x' })
    expect(extendsOneOfKeys.safeParse({ a: 1, b: 2, c: 3, d: 'x' }).success).toBe(false)
  })

  test("prints the members as declared under oneOfType 'xor'", () => {
    const code = print('OneOfKeys', { oneOfType: 'xor' })

    expect(code).toMatch(/^z\.xor\(\[\s+z\.object\(/)
    expect(evaluate(code).safeParse({ a: 1, other: 2 }).success).toBe(true)
    expect(evaluate(code).safeParse({ a: 1, b: 2, c: 3 }).success).toBe(false)
  })

  test('keeps members that declare their properties strict', () => {
    const schema = evaluate(print('OneOfObjects'))

    expect(schema.safeParse({ a: 'x' }).success).toBe(true)
    expect(schema.safeParse({ a: 'x', other: 1 }).success).toBe(false)
  })
})
