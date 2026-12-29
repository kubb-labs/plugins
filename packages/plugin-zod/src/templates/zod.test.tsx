import { ast } from '@internals/ast'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { Resolver } from '@kubb/kit'
import { describe, expect, test } from 'vitest'
import * as z from 'zod'
import * as zMini from 'zod/mini'
import { createMockedAdapter, createMockedPlugin, createMockedPluginDriver, matchFiles, rawSources, renderTemplate, testConfig } from '#mocks'
import type { PrinterZodNodes } from '../printers/printerZod.ts'
import { resolverZod } from '../resolvers/resolverZod.ts'
import type { PluginZod } from '../types.ts'
import { createPrinterZod } from '../printers/printer.ts'
import { zodOperation } from './zodOperation.tsx'
import { zodSchema } from './zodSchema.tsx'
import { resolveMetaOptions } from '../utils.ts'

const temporalNodes: PrinterZodNodes = {
  time() {
    return this.options.direction === 'encode'
      ? 'z.instanceof(Temporal.PlainTime).transform((value) => value.toString())'
      : 'z.iso.time().transform((value) => Temporal.PlainTime.from(value))'
  },
}

const defaultOptions: PluginZod['resolvedOptions'] = {
  inferred: false,
  importPath: 'zod',
  coercion: false,
  guidType: 'uuid',
  regexType: 'literal',
  oneOfType: 'union',
  mini: false,
  output: { path: '.', mode: 'directory' },
  exclude: [],
  include: undefined,
  override: [],
  group: null,
  printer: undefined,
  typeGuards: false,
  compile: false,
  meta: resolveMetaOptions(),
}

const stringSchema = ast.factory.createSchema({ type: ast.schema.types.string, name: 'PetName' })

const numberSchema = ast.factory.createSchema({ type: ast.schema.types.number, name: 'PetAge' })

const integerSchema = ast.factory.createSchema({ type: ast.schema.types.integer, name: 'PetId' })

const booleanSchema = ast.factory.createSchema({ type: ast.schema.types.boolean, name: 'IsActive' })

const enumSchema = ast.factory.createSchema({
  type: ast.schema.types.enum,
  name: 'PetStatus',
  primitive: ast.schema.types.string,
  enumValues: ['available', 'pending', 'sold'],
})

const objectSchema = ast.factory.createSchema({
  type: ast.schema.types.object,
  primitive: ast.schema.types.object,
  name: 'Pet',
  properties: [
    ast.factory.createProperty({ name: 'id', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.integer }) }),
    ast.factory.createProperty({ name: 'name', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
    ast.factory.createProperty({ name: 'status', schema: ast.factory.createSchema({ type: ast.schema.types.string, optional: true }) }),
    ast.factory.createProperty({
      name: 'tags',
      schema: ast.factory.createSchema({ type: ast.schema.types.array, items: [ast.factory.createSchema({ type: ast.schema.types.string })] }),
    }),
  ],
})

const arraySchema = ast.factory.createSchema({
  type: ast.schema.types.array,
  name: 'PetList',
  items: [ast.factory.createSchema({ type: ast.schema.types.string })],
})

const unionSchema = ast.factory.createSchema({
  type: ast.schema.types.union,
  name: 'PetOrCat',
  members: [ast.factory.createSchema({ type: ast.schema.types.string }), ast.factory.createSchema({ type: ast.schema.types.number })],
})

const discriminatedUnionSchema = ast.factory.createSchema({
  type: ast.schema.types.union,
  name: 'Payment',
  discriminatorPropertyName: 'method',
  members: [
    ast.factory.createSchema({ type: ast.schema.types.ref, name: 'CardPayment', ref: '#/components/schemas/CardPayment' }),
    ast.factory.createSchema({ type: ast.schema.types.ref, name: 'WalletPayment', ref: '#/components/schemas/WalletPayment' }),
  ],
})

const intersectionSchema = ast.factory.createSchema({
  type: ast.schema.types.intersection,
  name: 'PetAndOwner',
  members: [
    ast.factory.createSchema({
      type: ast.schema.types.object,
      primitive: ast.schema.types.object,
      properties: [ast.factory.createProperty({ name: 'petName', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) })],
    }),
    ast.factory.createSchema({
      type: ast.schema.types.object,
      primitive: ast.schema.types.object,
      properties: [ast.factory.createProperty({ name: 'ownerName', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) })],
    }),
  ],
})

const schemaWithPattern = ast.factory.createSchema({
  type: ast.schema.types.string,
  name: 'SlugField',
  pattern: '^[a-z0-9-]+$',
})

const additionalPropertiesObjectSchema = ast.factory.createSchema({
  type: ast.schema.types.object,
  primitive: ast.schema.types.object,
  name: 'MetaMap',
  properties: [ast.factory.createProperty({ name: 'id', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.integer }) })],
  additionalProperties: ast.factory.createSchema({ type: ast.schema.types.string }),
})

describe('zodGenerator — Schema', () => {
  test.each([false, true])('generates sibling properties for oneOf with mini=%s', async (mini) => {
    const adapter = adapterOas({ validate: false })
    const { node: root } = await adapter.parse({
      type: 'data',
      data: {
        openapi: '3.0.0',
        info: { title: 'oneOf siblings', version: '1' },
        paths: {},
        components: {
          schemas: {
            Pet: {
              type: 'object',
              required: ['a', 'shared'],
              properties: { a: { type: 'string' }, shared: { type: 'string' } },
              oneOf: [
                { type: 'object', properties: { a: { type: 'string' } } },
                { type: 'object', properties: { b: { type: 'string' } } },
              ],
            },
          },
        },
      },
    })
    const options = { ...defaultOptions, mini, importPath: mini ? 'zod/mini' : 'zod' }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'oneOfSiblings' })
    await renderTemplate(zodSchema, root.schemas[0]!, {
      config: testConfig,
      adapter,
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })
    const source = rawSources(driver.fileManager.files)[0]!
    const expression = source.slice(source.indexOf('export const petSchema =') + 'export const petSchema ='.length)
    const schema: z.ZodType = new Function('z', `return ${expression}`)(mini ? zMini : z)

    expect(schema.safeParse({ a: 'x', shared: 'y' }).success).toBe(true)
    expect(schema.safeParse({ shared: 'y' }).success).toBe(false)
    expect(schema.safeParse({ b: 'x', shared: 'y' }).success).toBe(false)
    expect(schema.safeParse({ a: 1, shared: 'y' }).success).toBe(false)
  })

  const schemas: Array<{ name: string; node: ast.SchemaNode; options?: Partial<PluginZod['resolvedOptions']> }> = [
    { name: 'string', node: stringSchema },
    { name: 'number', node: numberSchema },
    { name: 'integer', node: integerSchema },
    { name: 'boolean', node: booleanSchema },
    { name: 'enum', node: enumSchema },
    { name: 'object', node: objectSchema },
    { name: 'array', node: arraySchema },
    // dateType — printer renders based on representation, integration tests cover adapter-level dateType option
    { name: 'dateType string', node: ast.factory.createSchema({ type: ast.schema.types.date, name: 'DateField', representation: 'string' }) },
    { name: 'dateType date', node: ast.factory.createSchema({ type: ast.schema.types.date, name: 'DateField', representation: 'date' }) },
    // a component whose only convertible field is a `time` still needs an input (encode) variant
    {
      name: 'timeType date object',
      node: ast.factory.createSchema({
        type: ast.schema.types.object,
        primitive: ast.schema.types.object,
        name: 'Slot',
        properties: [
          ast.factory.createProperty({
            name: 'startsAt',
            required: true,
            schema: ast.factory.createSchema({ type: ast.schema.types.time, representation: 'date' }),
          }),
        ],
      }),
    },
    // guidType options
    { name: 'guidType guid', node: ast.factory.createSchema({ type: ast.schema.types.uuid, name: 'GuidField' }), options: { guidType: 'guid' } },
    // coercion options
    { name: 'coercion true', node: objectSchema, options: { coercion: true } },
    // inferred
    { name: 'inferred', node: stringSchema, options: { inferred: true } },
    // inferred all-uppercase name — const and type must not collide (issue #332)
    {
      name: 'inferred all-uppercase',
      node: ast.factory.createSchema({
        type: ast.schema.types.object,
        primitive: ast.schema.types.object,
        name: 'SUV',
        properties: [
          ast.factory.createProperty({ name: 'offroadCapability', schema: ast.factory.createSchema({ type: ast.schema.types.boolean, optional: true }) }),
        ],
      }),
      options: { inferred: true },
    },
    // mini mode
    { name: 'mini', node: objectSchema, options: { mini: true, importPath: 'zod/mini' } },
    { name: 'mini inferred', node: stringSchema, options: { mini: true, importPath: 'zod/mini', inferred: true } },
    // importPath custom
    { name: 'importPath custom', node: stringSchema, options: { importPath: '@acme/zod' } },
    // printer override wrapping the built-in handler via this.base
    {
      name: 'printer base wrap',
      node: ast.factory.createSchema({
        type: ast.schema.types.object,
        primitive: ast.schema.types.object,
        name: 'WrappedPet',
        properties: [
          ast.factory.createProperty({ name: 'name', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
          ast.factory.createProperty({ name: 'age', schema: ast.factory.createSchema({ type: ast.schema.types.integer, optional: true }) }),
        ],
      }),
      options: {
        printer: {
          nodes: {
            object(node) {
              return `${this.base(node)}.openapi('WrappedPet')`
            },
          },
        },
      },
    },
    // composite schemas
    { name: 'union', node: unionSchema },
    { name: 'discriminatedUnion', node: discriminatedUnionSchema },
    { name: 'intersection', node: intersectionSchema },
    // regexType: constructor emits new RegExp(...) instead of a regex literal
    { name: 'regexType constructor', node: schemaWithPattern, options: { regexType: 'constructor' } },
    // object with additionalProperties
    { name: 'additionalProperties', node: additionalPropertiesObjectSchema },
    // mini — additional schema types
    {
      name: 'mini printer base wrap',
      node: stringSchema,
      options: {
        mini: true,
        importPath: 'zod/mini',
        printer: {
          nodes: {
            string(node) {
              return `${this.base(node)}.openapi('test')`
            },
          },
        },
      },
    },
  ]

  // Indirect/polymorphic circular reference scenario from issue #3172:
  // Pet (union) → Cat → Pet → ... causes runtime stack overflow without lazy getter support.
  const petPolySchema = ast.factory.createSchema({
    type: ast.schema.types.union,
    name: 'Pet',
    members: [
      ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Cat', ref: '#/components/schemas/Cat' }),
      ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Dog', ref: '#/components/schemas/Dog' }),
    ],
  })

  const catCycleSchema = ast.factory.createSchema({
    type: ast.schema.types.object,
    name: 'Cat',
    properties: [
      ast.factory.createProperty({ name: 'id', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.integer }) }),
      ast.factory.createProperty({
        name: 'archEnemy',
        schema: ast.factory.createSchema({
          type: ast.schema.types.union,
          members: [
            ast.factory.createSchema({ type: ast.schema.types.null }),
            ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Pet', ref: '#/components/schemas/Pet' }),
          ],
        }),
      }),
      ast.factory.createProperty({
        name: 'friends',
        schema: ast.factory.createSchema({
          type: ast.schema.types.array,
          items: [ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Pet', ref: '#/components/schemas/Pet' })],
        }),
      }),
    ],
  })

  test.each(schemas)('$name', async (props) => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, ...props.options }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: props.name })

    await renderTemplate(zodSchema, props.node, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    await matchFiles(driver.fileManager.files, props.name)
  })

  test('catCycle — indirect circular ref uses getter syntax (issue #3172)', async () => {
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: defaultOptions, resolver })
    const driver = createMockedPluginDriver({ name: 'catCycle' })
    driver.input = { node: ast.factory.createInput({ schemas: [petPolySchema, catCycleSchema] }), document: undefined, sources: undefined }

    await renderTemplate(zodSchema, catCycleSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options: defaultOptions,
      resolver,
      printer: createPrinterZod,
    })

    await matchFiles(driver.fileManager.files, 'catCycle')
  })

  // A directly self-referential schema (its own initializer references itself, like discord's
  // errorDetailsSchema) is implicitly `any` under strict (TS7022), so it must be annotated
  // `: z.ZodType`. This is the inverse of catCycle, whose object getters defer the self-reference.
  const errorDetailsSchema = ast.factory.createSchema({
    type: ast.schema.types.union,
    name: 'ErrorDetails',
    members: [
      ast.factory.createSchema({ type: ast.schema.types.ref, name: 'ErrorDetails', ref: '#/components/schemas/ErrorDetails' }),
      ast.factory.createSchema({ type: ast.schema.types.string }),
    ],
  })

  test.each([
    [false, 'z.ZodType'],
    [true, 'z.ZodMiniType'],
  ])('selfRefCycle — directly self-referential schema with mini: %s is annotated %s', async (mini, annotation) => {
    const options = { ...defaultOptions, mini }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'selfRefCycle' })
    driver.input = { node: ast.factory.createInput({ schemas: [errorDetailsSchema] }), document: undefined, sources: undefined }

    await renderTemplate(zodSchema, errorDetailsSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    expect(source).toContain(`export const errorDetailsSchema: ${annotation} =`)
  })

  test.each(
    [false, true].flatMap((required) => [{}, { nullable: true }, { optional: true }, { nullish: true }].map((itemModifiers) => ({ required, itemModifiers }))),
  )('nullable recursive object typechecks and validates with required=$required and itemModifiers=$itemModifiers', async ({ required, itemModifiers }) => {
    const node = ast.factory.createSchema({
      type: ast.schema.types.object,
      name: 'Foo',
      nullable: true,
      description: 'This is Foo schema.',
      properties: [
        ast.factory.createProperty({
          name: 'baz',
          required,
          schema: ast.factory.createSchema({
            type: ast.schema.types.array,
            description: 'This is baz property.',
            items: [ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Foo', ref: '#/components/schemas/Foo', ...itemModifiers })],
          }),
        }),
      ],
    })
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: defaultOptions, resolver })
    const driver = createMockedPluginDriver({ name: 'nullableRecursive' })
    driver.input = { node: ast.factory.createInput({ schemas: [node] }), document: undefined, sources: undefined }
    await renderTemplate(zodSchema, node, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options: defaultOptions,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    // Only `nullable` on the item itself reaches the array: `optional` and `nullish` belong to a property.
    const item = 'nullable' in itemModifiers ? 'z.ZodNullable<typeof fooSchema>' : 'typeof fooSchema'
    expect(source).toContain(required ? `get baz(): z.ZodArray<${item}>` : `get baz(): z.ZodOptional<z.ZodArray<${item}>>`)
    expect(source).toContain('nullable' in itemModifiers ? 'return z.array(fooSchema.nullable())' : 'return z.array(fooSchema)')
    const directory = await fs.mkdtemp(path.join(path.dirname(fileURLToPath(import.meta.url)), '.nullable-recursive-'))
    try {
      const file = path.join(directory, 'schema.ts')
      await fs.writeFile(
        file,
        `${source}
const value: z.infer<typeof fooSchema> = { baz: [null, { baz: [] }] }
// @ts-expect-error The schema retains its object type.
const invalid: z.infer<typeof fooSchema> = 42
if (!fooSchema.safeParse(null).success || !fooSchema.safeParse(value).success || fooSchema.safeParse({ baz: ['invalid'] }).success) throw new Error('Invalid recursive validation')
if (fooSchema.safeParse({}).success !== ${!required}) throw new Error('Invalid required property')
`,
      )
      const compiler = path.join(path.dirname(createRequire(import.meta.url).resolve('typescript/package.json')), 'bin/tsc')
      execFileSync(process.execPath, [compiler, '--ignoreConfig', '--strict', '--skipLibCheck', '--module', 'nodenext', '--target', 'es2022', file], {
        stdio: 'inherit',
      })
      execFileSync(process.execPath, [path.join(directory, 'schema.js')], { stdio: 'pipe' })
    } finally {
      await fs.rm(directory, { recursive: true, force: true })
    }
  })

  describe('meta', () => {
    const node = ast.factory.createSchema({
      type: ast.schema.types.object,
      name: 'Pet',
      title: 'Pet',
      description: 'A pet in the store.',
      deprecated: true,
      examples: [{ name: 'Rex' }],
      properties: [
        ast.factory.createProperty({
          name: 'name',
          required: true,
          schema: ast.factory.createSchema({ type: ast.schema.types.string, description: 'The pet name.', deprecated: true, examples: ['Rex'] }),
        }),
      ],
    })

    // Runtime metadata for every field but `deprecated`, which stays JSDoc.
    const runtimeMeta = resolveMetaOptions({ title: 'schema', description: 'schema', examples: 'schema' })

    async function render(options: Partial<PluginZod['resolvedOptions']>, schema: ast.SchemaNode = node): Promise<string> {
      const resolvedOptions = { ...defaultOptions, ...options }
      const resolver = Resolver.merge(resolverZod)
      const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: resolvedOptions, resolver })
      const driver = createMockedPluginDriver({ name: 'meta' })
      driver.input = { node: ast.factory.createInput({ schemas: [schema] }), document: undefined, sources: undefined }
      await renderTemplate(zodSchema, schema, {
        config: testConfig,
        adapter: createMockedAdapter(),
        driver,
        plugin,
        options: resolvedOptions,
        resolver,
        printer: createPrinterZod,
      })
      const source = rawSources(driver.fileManager.files).join('\n')
      // Drop the banner and the import.
      return source.slice(source.indexOf('\n\n', source.indexOf('import ')) + 2).trim()
    }

    test('prints every field as JSDoc by default, with no runtime metadata', async () => {
      const source = await render({})
      expect(source).toBe(await render({ meta: resolveMetaOptions('jsdoc') }))
      expect(source).not.toMatch(/\.meta\(|\.describe\(/)
    })

    test('runtime fields share one .meta() call, with deprecated as JSDoc', async () => {
      expect(await render({ meta: runtimeMeta })).toMatchInlineSnapshot(`
        "/**
         * @deprecated
         */
        export const petSchema = z.object({
          /**
           * @deprecated
           */
          name: z.string().meta({ description: 'The pet name.', examples: ['Rex'] }),
        }).meta({ title: 'Pet', description: 'A pet in the store.', examples: [{"name":"Rex"}] })"
      `)
    })

    test("'jsdoc' prints every field as a comment, on the schema and its properties", async () => {
      expect(await render({ meta: resolveMetaOptions('jsdoc') })).toMatchInlineSnapshot(`
        "/**
         * Pet
         * A pet in the store.
         * @deprecated
         * @example {"name":"Rex"}
         */
        export const petSchema = z.object({
          /**
           * The pet name.
           * @deprecated
           * @example 'Rex'
           */
          name: z.string(),
        })"
      `)
    })

    test("['jsdoc', 'schema'] prints both, false prints neither", async () => {
      const both = await render({ meta: resolveMetaOptions(['jsdoc', 'schema']) })
      expect(both).toContain('/**\n * Pet\n * A pet in the store.\n * @deprecated\n * @example {"name":"Rex"}\n */')
      expect(both).toContain(`.meta({ title: 'Pet', description: 'A pet in the store.', deprecated: true, examples: [{"name":"Rex"}] })`)
      expect(await render({ meta: resolveMetaOptions(false) })).not.toMatch(/\/\*\*|\.meta\(|\.describe\(/)
    })

    test('mini prints the runtime fields as a z.meta() check', async () => {
      expect(await render({ mini: true, importPath: 'zod/mini', meta: runtimeMeta })).toMatchInlineSnapshot(`
        "/**
         * @deprecated
         */
        export const petSchema = z.object({
          /**
           * @deprecated
           */
          name: z.string().check(z.meta({ description: 'The pet name.', examples: ['Rex'] })),
        }).check(z.meta({ title: 'Pet', description: 'A pet in the store.', examples: [{"name":"Rex"}] }))"
      `)
    })

    describe('multiple examples', () => {
      const tag = ast.factory.createSchema({
        type: ast.schema.types.object,
        name: 'Tag',
        examples: [
          { id: 1, label: 'dog' },
          { id: 2, label: 'cat' },
        ],
        properties: [
          ast.factory.createProperty({
            name: 'label',
            required: true,
            schema: ast.factory.createSchema({ type: ast.schema.types.string, examples: ['dog', 'cat', 'bird'] }),
          }),
          ast.factory.createProperty({
            name: 'weight',
            schema: ast.factory.createSchema({ type: ast.schema.types.number, examples: [0, 1.5, null] }),
          }),
        ],
      })

      test("'schema' keeps every example, in order, in one .meta() call", async () => {
        expect(await render({ meta: runtimeMeta }, tag)).toMatchInlineSnapshot(`
          "export const tagSchema = z.object({
            label: z.string().meta({ examples: ['dog', 'cat', 'bird'] }),
            weight: z.number().optional().meta({ examples: [0, 1.5, null] }),
          }).meta({ examples: [{"id":1,"label":"dog"}, {"id":2,"label":"cat"}] })"
        `)
      })

      test("'jsdoc' prints one @example line per example", async () => {
        expect(await render({ meta: resolveMetaOptions('jsdoc') }, tag)).toMatchInlineSnapshot(`
          "/**
           * @example {"id":1,"label":"dog"}
           * @example {"id":2,"label":"cat"}
           */
          export const tagSchema = z.object({
            /**
             * @example 'dog'
             * @example 'cat'
             * @example 'bird'
             */
            label: z.string(),
            /**
             * @example 0
             * @example 1.5
             * @example null
             */
            weight: z.number().optional(),
          })"
        `)
      })

      test.each([
        { mini: false, zod: z },
        { mini: true, zod: zMini },
      ])('the examples reach the Zod registry with mini=$mini', async ({ mini, zod }) => {
        const source = await render(mini ? { mini, importPath: 'zod/mini', meta: runtimeMeta } : { meta: runtimeMeta }, tag)
        const schema = new Function('z', `${source.replace('export const', 'const')}\nreturn tagSchema`)(zod) as z.ZodObject

        expect(zod.globalRegistry.get(schema)?.examples).toEqual([
          { id: 1, label: 'dog' },
          { id: 2, label: 'cat' },
        ])
        expect(zod.globalRegistry.get(schema.shape.label)?.examples).toEqual(['dog', 'cat', 'bird'])
        expect(zod.globalRegistry.get(schema.shape.weight)?.examples).toEqual([0, 1.5, null])
      })
    })

    describe('description only', () => {
      const owner = ast.factory.createSchema({
        type: ast.schema.types.object,
        name: 'Owner',
        description: 'An owner.',
        properties: [
          ast.factory.createProperty({
            name: 'name',
            required: true,
            schema: ast.factory.createSchema({ type: ast.schema.types.string, description: 'The owner name.' }),
          }),
        ],
      })

      test.each([
        { mini: false, zod: z, call: (text: string) => `.describe('${text}')` },
        { mini: true, zod: zMini, call: (text: string) => `.check(z.describe('${text}'))` },
      ])('prints the shorter describe call and registers the description with mini=$mini', async ({ mini, zod, call }) => {
        const source = await render(mini ? { mini, importPath: 'zod/mini', meta: runtimeMeta } : { meta: runtimeMeta }, owner)
        expect(source).toContain(`name: z.string()${call('The owner name.')},`)
        expect(source).toContain(`})${call('An owner.')}`)
        expect(source).not.toContain('.meta(')

        const schema = new Function('z', `${source.replace('export const', 'const')}\nreturn ownerSchema`)(zod) as z.ZodObject
        expect(zod.globalRegistry.get(schema)).toEqual({ description: 'An owner.' })
        expect(zod.globalRegistry.get(schema.shape.name)).toEqual({ description: 'The owner name.' })
      })
    })
  })
})

describe('zodGenerator — Operation', () => {
  const operations: Array<{ name: string; node: ast.OperationNode; options?: Partial<PluginZod['resolvedOptions']> }> = [
    {
      name: 'listPets — GET with query params',
      node: ast.factory.createOperation({
        operationId: 'listPets',
        method: 'GET',
        path: '/pets',
        tags: ['pets'],
        parameters: [ast.factory.createParameter({ name: 'limit', in: 'query', schema: ast.factory.createSchema({ type: ast.schema.types.integer }) })],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'A paged array of pets',
          }),
          ast.factory.createResponse({
            statusCode: 'default',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Unexpected error',
          }),
        ],
      }),
    },
    {
      name: 'showPetById — GET with path param',
      node: ast.factory.createOperation({
        operationId: 'showPetById',
        method: 'GET',
        path: '/pets/{petId}',
        tags: ['pets'],
        parameters: [
          ast.factory.createParameter({ name: 'petId', in: 'path', schema: ast.factory.createSchema({ type: ast.schema.types.string }), required: true }),
        ],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Expected response',
          }),
          ast.factory.createResponse({
            statusCode: 'default',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Unexpected error',
          }),
        ],
      }),
    },
    {
      name: 'addPet — POST with request body',
      node: ast.factory.createOperation({
        operationId: 'addPet',
        method: 'POST',
        path: '/pet',
        tags: ['pet'],
        requestBody: {
          content: [
            ast.factory.createContent({
              contentType: 'application/json',
              schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            }),
          ],
        },
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Successful operation',
          }),
          ast.factory.createResponse({
            statusCode: '405',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Invalid input',
          }),
        ],
      }),
    },
    {
      name: 'deletePet — DELETE with no response body',
      node: ast.factory.createOperation({
        operationId: 'deletePet',
        method: 'DELETE',
        path: '/pets/{petId}',
        tags: ['pets'],
        parameters: [
          ast.factory.createParameter({ name: 'petId', in: 'path', schema: ast.factory.createSchema({ type: ast.schema.types.string }), required: true }),
        ],
        responses: [
          ast.factory.createResponse({ statusCode: '204', description: 'No content', schema: ast.factory.createSchema({ type: ast.schema.types.void }) }),
        ],
      }),
    },
    {
      name: 'findPetsByStatus — GET with query param enum',
      node: ast.factory.createOperation({
        operationId: 'findPetsByStatus',
        method: 'GET',
        path: '/pet/findByStatus',
        tags: ['pet'],
        parameters: [
          ast.factory.createParameter({
            name: 'status',
            in: 'query',
            schema: ast.factory.createSchema({ type: ast.schema.types.enum, primitive: ast.schema.types.string, enumValues: ['available', 'pending', 'sold'] }),
          }),
        ],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Successful operation',
          }),
        ],
      }),
    },
    {
      name: 'placeOrderPatch — PATCH with path params + request body + multiple status codes',
      node: ast.factory.createOperation({
        operationId: 'placeOrderPatch',
        method: 'PATCH',
        path: '/store/order/:orderId',
        tags: ['store'],
        parameters: [
          ast.factory.createParameter({ name: 'orderId', in: 'path', schema: ast.factory.createSchema({ type: ast.schema.types.integer }), required: true }),
        ],
        requestBody: {
          content: [
            ast.factory.createContent({
              contentType: 'application/json',
              schema: ast.factory.createSchema({
                type: ast.schema.types.object,
                primitive: ast.schema.types.object,
                properties: [],
                description: 'Order payload',
              }),
            }),
          ],
        },
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Successful operation',
          }),
          ast.factory.createResponse({
            statusCode: '405',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Invalid input',
          }),
        ],
      }),
    },
    {
      name: 'noTagsOperation — GET with no tags',
      node: ast.factory.createOperation({
        operationId: 'getConfig',
        method: 'GET',
        path: '/config',
        tags: [],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Config',
          }),
        ],
      }),
    },
    {
      name: 'getPets — GET with header params',
      node: ast.factory.createOperation({
        operationId: 'getPets',
        method: 'GET',
        path: '/pets',
        tags: ['pets'],
        parameters: [
          ast.factory.createParameter({
            name: 'X-Request-Id',
            in: 'header',
            schema: ast.factory.createSchema({ type: ast.schema.types.string }),
            required: true,
          }),
          ast.factory.createParameter({ name: 'X-Correlation-Id', in: 'header', schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
        ],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Pets',
          }),
        ],
      }),
    },
    {
      name: 'getCookies — GET with cookie params',
      node: ast.factory.createOperation({
        operationId: 'getCookies',
        method: 'GET',
        path: '/cookies',
        tags: ['cookies'],
        parameters: [
          ast.factory.createParameter({ name: 'session', in: 'cookie', schema: ast.factory.createSchema({ type: ast.schema.types.string }), required: true }),
          ast.factory.createParameter({ name: 'theme', in: 'cookie', schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
        ],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'The cookies the request sent',
          }),
        ],
      }),
    },
    {
      name: 'addPet — POST mini mode',
      node: ast.factory.createOperation({
        operationId: 'addPetMini',
        method: 'POST',
        path: '/pet',
        tags: ['pet'],
        requestBody: {
          content: [
            ast.factory.createContent({
              contentType: 'application/json',
              schema: ast.factory.createSchema({
                type: ast.schema.types.object,
                primitive: ast.schema.types.object,
                properties: [ast.factory.createProperty({ name: 'name', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) })],
              }),
            }),
          ],
        },
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Created',
          }),
        ],
      }),
      options: { mini: true, importPath: 'zod/mini' },
    },
    {
      name: 'listPets — GET inferred',
      node: ast.factory.createOperation({
        operationId: 'listPetsInferred',
        method: 'GET',
        path: '/pets',
        tags: ['pets'],
        parameters: [ast.factory.createParameter({ name: 'limit', in: 'query', schema: ast.factory.createSchema({ type: ast.schema.types.integer }) })],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Pets list',
          }),
        ],
      }),
      options: { inferred: true },
    },
    {
      name: 'createPet — POST with coercion',
      node: ast.factory.createOperation({
        operationId: 'createPet',
        method: 'POST',
        path: '/pets',
        tags: ['pets'],
        requestBody: {
          content: [
            ast.factory.createContent({
              contentType: 'application/json',
              schema: ast.factory.createSchema({
                type: ast.schema.types.object,
                primitive: ast.schema.types.object,
                properties: [
                  ast.factory.createProperty({ name: 'age', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.number }) }),
                  ast.factory.createProperty({ name: 'name', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
                ],
              }),
            }),
          ],
        },
        responses: [
          ast.factory.createResponse({
            statusCode: '201',
            schema: ast.factory.createSchema({ type: ast.schema.types.object, primitive: ast.schema.types.object, properties: [] }),
            description: 'Created',
          }),
        ],
      }),
      options: { coercion: true },
    },
    // The `$ref` half needs a resolvable component registry, so the real-spec config in
    // tests/3.0.x covers that instead.
    {
      name: 'direction-branching printer node prints both directions',
      node: ast.factory.createOperation({
        operationId: 'bookSlot',
        method: 'POST',
        path: '/slots',
        tags: ['slots'],
        requestBody: {
          content: [
            ast.factory.createContent({
              contentType: 'application/json',
              schema: ast.factory.createSchema({
                type: ast.schema.types.object,
                primitive: ast.schema.types.object,
                properties: [
                  ast.factory.createProperty({
                    name: 'startsAt',
                    required: true,
                    schema: ast.factory.createSchema({ type: ast.schema.types.time, representation: 'string' }),
                  }),
                ],
              }),
            }),
          ],
        },
        responses: [
          ast.factory.createResponse({
            statusCode: '201',
            schema: ast.factory.createSchema({
              type: ast.schema.types.object,
              primitive: ast.schema.types.object,
              properties: [
                ast.factory.createProperty({
                  name: 'startsAt',
                  required: true,
                  schema: ast.factory.createSchema({ type: ast.schema.types.time, representation: 'string' }),
                }),
              ],
            }),
            description: 'Booked',
          }),
        ],
      }),
      options: { printer: { nodes: temporalNodes } },
    },
    {
      name: 'multiContentType — GET with json and xml response body',
      node: ast.factory.createOperation({
        operationId: 'getPetById',
        method: 'GET',
        path: '/pet/{petId}',
        tags: ['pet'],
        responses: [
          ast.factory.createResponse({
            statusCode: '200',
            description: 'Successful operation',
            content: ['application/json', 'application/xml'].map((contentType) =>
              ast.factory.createContent({
                contentType,
                schema: ast.factory.createSchema({
                  type: ast.schema.types.object,
                  primitive: ast.schema.types.object,
                  properties: [
                    ast.factory.createProperty({ name: 'name', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
                  ],
                }),
              }),
            ),
          }),
        ],
      }),
    },
  ]

  test.each(operations)('$name', async (props) => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, ...props.options }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: props.name })

    await renderTemplate(zodOperation, props.node, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    await matchFiles(driver.fileManager.files, props.name)
  })
})

describe('zodGenerator — transformers', () => {
  test('schema transformer — removes optional properties from object', async () => {
    const removeOptionalProperties: ast.Macro = {
      name: 'remove-optional-properties',
      schema(node) {
        if ('properties' in node) {
          return { ...node, properties: node.properties.filter((p) => p.required) }
        }
        return node
      },
    }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: defaultOptions, resolver, macros: [removeOptionalProperties] })
    const driver = createMockedPluginDriver({ name: 'transformers removeOptionalProperties' })

    await renderTemplate(zodSchema, objectSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options: defaultOptions,
      resolver,
      printer: createPrinterZod,
    })

    await matchFiles(driver.fileManager.files, 'transformers removeOptionalProperties')
  })

  test('schema transformer — maps integer type to string', async () => {
    const integerToString: ast.Macro = {
      name: 'integer-to-string',
      schema(node) {
        if (node.type === ast.schema.types.integer) return { ...node, type: ast.schema.types.string }
        return node
      },
    }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: defaultOptions, resolver, macros: [integerToString] })
    const driver = createMockedPluginDriver({ name: 'transformers integerToString' })

    const schemaWithInteger = ast.factory.createSchema({
      type: ast.schema.types.object,
      primitive: ast.schema.types.object,
      name: 'Order',
      properties: [
        ast.factory.createProperty({ name: 'id', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.integer }) }),
        ast.factory.createProperty({ name: 'quantity', schema: ast.factory.createSchema({ type: ast.schema.types.integer, optional: true }) }),
        ast.factory.createProperty({ name: 'status', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
      ],
    })

    await renderTemplate(zodSchema, schemaWithInteger, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options: defaultOptions,
      resolver,
      printer: createPrinterZod,
    })

    await matchFiles(driver.fileManager.files, 'transformers integerToString')
  })
})

describe('zodGenerator — inferred aliases', () => {
  test('an inferred type name keeps a status range in lower case', () => {
    expect(resolverZod.schema.type('listPetsStatus2xxSchema')).toBe('ListPetsStatus2xxSchemaType')
  })

  const slotSchema = ast.factory.createSchema({
    type: ast.schema.types.object,
    primitive: ast.schema.types.object,
    name: 'Slot',
    properties: [
      ast.factory.createProperty({
        name: 'startsAt',
        required: true,
        schema: ast.factory.createSchema({ type: ast.schema.types.time, representation: 'string' }),
      }),
    ],
  })

  const bookSlot = ast.factory.createOperation({
    operationId: 'bookSlot',
    method: 'POST',
    path: '/slots/{day}',
    tags: ['slots'],
    parameters: [ast.factory.createParameter({ name: 'day', in: 'path', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) })],
    requestBody: { content: [ast.factory.createContent({ contentType: 'application/json', schema: slotSchema })] },
    responses: [ast.factory.createResponse({ statusCode: '200', schema: slotSchema, description: 'ok' })],
  })

  function resolveOptions(inferred: PluginZod['resolvedOptions']['inferred']): PluginZod['resolvedOptions'] {
    return { ...defaultOptions, inferred, printer: { nodes: temporalNodes } }
  }

  async function renderSchema(node: ast.SchemaNode, options: PluginZod['resolvedOptions']) {
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: `alias-${node.name}` })
    await renderTemplate(zodSchema, node, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })
    return rawSources(driver.fileManager.files)[0]
  }

  async function renderOperation(node: ast.OperationNode, options: PluginZod['resolvedOptions']) {
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: `alias-${node.operationId}` })
    await renderTemplate(zodOperation, node, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })
    return rawSources(driver.fileManager.files)[0]
  }

  // A custom `format: uri` codec: `URL` is the domain value, its string the wire value. Request schemas take
  // the `URL` and transform it to the wire string, response schemas transform the wire string back.
  const encodeUrl = 'z.instanceof(URL).transform((url) => url.href)'
  const decodeUrl = 'z.url().transform((value) => new URL(value))'
  const urlCodec: PrinterZodNodes = {
    url() {
      return this.options.direction === 'encode' ? encodeUrl : decodeUrl
    },
  }

  const getResource = ast.factory.createOperation({
    operationId: 'getResource',
    method: 'GET',
    path: '/resources/{resource}',
    tags: ['resources'],
    parameters: [
      ast.factory.createParameter({ name: 'resource', in: 'path', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.url }) }),
    ],
    responses: [
      ast.factory.createResponse({
        statusCode: '200',
        description: 'ok',
        schema: ast.factory.createSchema({
          type: ast.schema.types.object,
          primitive: ast.schema.types.object,
          properties: [ast.factory.createProperty({ name: 'resource', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.url }) })],
        }),
      }),
    ],
  })

  test('a custom codec printer node prints the encode transform for request schemas and the decode transform for responses', async () => {
    const source = await renderOperation(getResource, { ...defaultOptions, inferred: 'codec', printer: { nodes: urlCodec } })
    expect(source).toContain(`export const getResourcePathResourceSchema = ${encodeUrl}`)
    expect(source).toContain('resource: getResourcePathResourceSchema,')
    expect(source).toContain(`resource: ${decodeUrl},`)
  })

  test("a custom codec printer node: 'codec' types the request side from z.input and the response from z.output, true keeps z.infer", async () => {
    const direction = await renderOperation(getResource, { ...defaultOptions, inferred: 'codec', printer: { nodes: urlCodec } })
    expect(direction).toContain('export type GetResourcePathSchemaType = z.input<typeof getResourcePathSchema>')
    expect(direction).toContain('export type GetResourceStatus200SchemaType = z.output<typeof getResourceStatus200Schema>')

    const infer = await renderOperation(getResource, { ...defaultOptions, inferred: true, printer: { nodes: urlCodec } })
    expect(infer).toContain('export type GetResourcePathSchemaType = z.infer<typeof getResourcePathSchema>')
    expect(infer).toContain('export type GetResourceStatus200SchemaType = z.infer<typeof getResourceStatus200Schema>')
    expect(infer).toContain('resource: getResourcePathResourceSchema,')
  })

  test('inferred: true keeps z.infer for a codec component and its encode variant', async () => {
    const source = await renderSchema(slotSchema, resolveOptions(true))
    expect(source).toContain('export type SlotSchemaType = z.infer<typeof slotSchema>')
    expect(source).toContain('export type SlotInputSchemaType = z.infer<typeof slotInputSchema>')
  })

  test("inferred: 'codec' reads the encode variant from its input and the component from its output", async () => {
    const source = await renderSchema(slotSchema, resolveOptions('codec'))
    expect(source).toContain('export type SlotSchemaType = z.output<typeof slotSchema>')
    expect(source).toContain('export type SlotInputSchemaType = z.input<typeof slotInputSchema>')
  })

  test('mini: true emits the encode variant of a codec component', async () => {
    const source = await renderSchema(slotSchema, { ...resolveOptions('codec'), mini: true, importPath: 'zod/mini' })
    expect(source).toContain('export const slotSchema = z.object({\n  startsAt: z.iso.time().transform((value) => Temporal.PlainTime.from(value)),')
    expect(source).toContain('export const slotInputSchema = z.object({\n  startsAt: z.instanceof(Temporal.PlainTime).transform((value) => value.toString()),')
    expect(source).toContain('export type SlotInputSchemaType = z.input<typeof slotInputSchema>')
  })

  test('mini: true encodes request bodies and decodes responses', async () => {
    const source = await renderOperation(bookSlot, { ...resolveOptions('codec'), mini: true, importPath: 'zod/mini' })
    expect(source).toMatch(/export const bookSlotBodySchema = [^\n]*\n\s*startsAt: z\.instanceof\(Temporal\.PlainTime\)/)
    expect(source).toMatch(/export const bookSlotStatus200Schema = [^\n]*\n\s*startsAt: z\.iso\.time\(\)\.transform/)
  })

  test('imports the encode variant of a ref the document does not know by name, as a macro rename leaves it', async () => {
    const booking = ast.factory.createSchema({
      type: ast.schema.types.object,
      name: 'Booking',
      properties: [
        ast.factory.createProperty({
          name: 'slot',
          required: true,
          schema: ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Slot', ref: '#/components/schemas/Slot', schema: slotSchema }),
        }),
      ],
    })
    const source = await renderSchema(booking, resolveOptions('codec'))
    expect(source).toContain('slot: slotInputSchema')
    expect(source).toContain("import { slotInputSchema, slotSchema } from './slotSchema'")
  })

  test('mini: true without a printer override emits no encode variant', async () => {
    const source = await renderSchema(slotSchema, { ...defaultOptions, inferred: 'codec', mini: true, importPath: 'zod/mini' })
    expect(source).not.toContain('slotInputSchema')
  })

  test('inferred: true keeps z.infer for every operation schema', async () => {
    const source = await renderOperation(bookSlot, resolveOptions(true))
    expect(source).not.toMatch(/z\.(input|output)</)
    expect(source).toContain('export type BookSlotOptionsSchemaType = z.infer<typeof bookSlotOptionsSchema>')
  })

  test('inferred: true writes a response type for an operation without responses', async () => {
    const node = ast.factory.createOperation({ operationId: 'listPets', method: 'GET', path: '/pets', tags: ['pets'], responses: [] })

    expect(await renderOperation(node, resolveOptions(true))).toContain('export type ListPetsResponseSchemaType = z.infer<typeof listPetsResponseSchema>')
    expect(await renderOperation(node, resolveOptions(false))).not.toContain('listPetsResponseSchema')
  })

  test("inferred: 'codec' reads request schemas from their input and response schemas from their output", async () => {
    const source = await renderOperation(bookSlot, resolveOptions('codec'))
    expect(source).toContain('export type BookSlotBodySchemaType = z.input<typeof bookSlotBodySchema>')
    expect(source).toContain('export type BookSlotPathSchemaType = z.input<typeof bookSlotPathSchema>')
    expect(source).toContain('export type BookSlotOptionsSchemaType = z.input<typeof bookSlotOptionsSchema>')
    expect(source).toContain('export type BookSlotStatus200SchemaType = z.output<typeof bookSlotStatus200Schema>')
    expect(source).toContain('export type BookSlotResponsesSchemaType = z.output<typeof bookSlotResponsesSchema>')
    expect(source).not.toContain('z.infer')
  })
})

describe('zodGenerator — Type Guards', () => {
  const testSchema = ast.factory.createSchema({
    type: ast.schema.types.object,
    primitive: ast.schema.types.object,
    name: 'Pet',
    properties: [
      ast.factory.createProperty({ name: 'id', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.integer }) }),
      ast.factory.createProperty({ name: 'name', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
    ],
  })

  test('typeGuards: true generates both is* and assert*', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, typeGuards: true }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'typeguards-true' })

    await renderTemplate(zodSchema, testSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files)[0]
    expect(source).toBeDefined()
    expect(source).toContain('export const isPet = (data: unknown): data is z.input<typeof petSchema> => petSchema.validate(data)')
    expect(source).toContain('export function assertPet(data: unknown): asserts data is z.input<typeof petSchema>')
    expect(source).toContain('if (!petSchema.validate(data))')
    expect(source).toContain('petSchema.parse(data)')
  })

  test('typeGuards: { is: true, assert: false } generates only is*', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, typeGuards: { is: true, assert: false } }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'typeguards-is-only' })

    await renderTemplate(zodSchema, testSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files)[0]
    expect(source).toBeDefined()
    expect(source).toContain('export const isPet = (data: unknown): data is z.input<typeof petSchema> => petSchema.validate(data)')
    expect(source).not.toContain('assertPet')
  })

  test('typeGuards: { is: false, assert: true } generates only assert*', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, typeGuards: { is: false, assert: true } }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'typeguards-assert-only' })

    await renderTemplate(zodSchema, testSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files)[0]
    expect(source).toBeDefined()
    expect(source).not.toContain('isPet')
    expect(source).toContain('export function assertPet(data: unknown): asserts data is z.input<typeof petSchema>')
  })

  test('typeGuards with inferred: true narrows to the input type, not the inferred alias', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, typeGuards: true, inferred: true }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'typeguards-inferred' })

    await renderTemplate(zodSchema, testSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files)[0]
    expect(source).toBeDefined()
    expect(source).toContain('export type PetSchemaType = z.infer<typeof petSchema>')
    expect(source).toContain('export const isPet = (data: unknown): data is z.input<typeof petSchema> => petSchema.validate(data)')
    expect(source).toContain('export function assertPet(data: unknown): asserts data is z.input<typeof petSchema>')
  })

  test('typeGuards with mini: true uses z.validate and z.parse', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, typeGuards: true, mini: true, importPath: 'zod/mini' }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'typeguards-mini' })

    await renderTemplate(zodSchema, testSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files)[0]
    expect(source).toBeDefined()
    expect(source).toContain('export const isPet = (data: unknown): data is z.input<typeof petSchema> => z.validate(petSchema, data)')
    expect(source).toContain('export function assertPet(data: unknown): asserts data is z.input<typeof petSchema>')
    expect(source).toContain('if (!z.validate(petSchema, data))')
    expect(source).toContain('z.parse(petSchema, data)')
  })
})

describe('zodGenerator — Compile Option', () => {
  test('compile option wraps schema in z.compile', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: true }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileSchema' })

    await renderTemplate(zodSchema, objectSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    expect(source).toContain('export const petSchema = z.compile(z.object(')
  })

  test('compile option in mini mode wraps schema in z.compile', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: true, mini: true, importPath: 'zod/mini' }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileMiniSchema' })

    await renderTemplate(zodSchema, objectSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    expect(source).toContain("import * as z from 'zod/mini'")
    expect(source).toContain('export const petSchema = z.compile(z.object(')
    expect(source).toContain('status: z.optional(z.string())')
    expect(source).toContain('tags: z.optional(z.array(z.string()))')
  })

  test('compile option on operation wraps schemas in z.compile but leaves bare ref', async () => {
    const operationWithRefAndInline: ast.OperationNode = ast.factory.createOperation({
      operationId: 'getPet',
      method: 'GET',
      path: '/pets/{petId}',
      tags: ['pets'],
      parameters: [
        ast.factory.createParameter({ name: 'petId', in: 'path', schema: ast.factory.createSchema({ type: ast.schema.types.string }), required: true }),
      ],
      responses: [
        ast.factory.createResponse({
          statusCode: '200',
          schema: ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Pet', ref: '#/components/schemas/Pet' }),
          description: 'A pet ref',
        }),
        ast.factory.createResponse({
          statusCode: '400',
          schema: ast.factory.createSchema({
            type: ast.schema.types.object,
            primitive: ast.schema.types.object,
            properties: [ast.factory.createProperty({ name: 'message', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) })],
          }),
          description: 'Error',
        }),
      ],
    })

    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: true }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileOperation' })

    await renderTemplate(zodOperation, operationWithRefAndInline, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    // Parameter schema is wrapped
    expect(source).toContain('export const getPetPathPetIdSchema = z.compile(z.string())')
    // Bare ref response is NOT wrapped (since Pet schema is already compiled at declaration)
    expect(source).toContain('export const getPetStatus200Schema = petSchema')
    // Inline object response is wrapped
    expect(source).toContain('export const getPetStatus400Schema = z.compile(z.object(')
    // Response union (single ref member) is NOT wrapped
    expect(source).toContain('export const getPetResponseSchema = getPetStatus200Schema')
    // Error union (single ref member) is NOT wrapped
    expect(source).toContain('export const getPetErrorSchema = getPetStatus400Schema')
  })

  test('compile with { strict: true } wraps schema with { strict: true } option', async () => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: { strict: true } }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileStrictSchema' })

    await renderTemplate(zodSchema, objectSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    expect(source).toContain('export const petSchema = z.compile(z.object(')
    expect(source).toContain('{ strict: true })')
  })

  test('compile with { strict: true } skips cyclic schemas', async () => {
    const cyclicNodeSchema: ast.SchemaNode = ast.factory.createSchema({
      type: ast.schema.types.object,
      name: 'TreeNode',
      primitive: ast.schema.types.object,
      properties: [
        ast.factory.createProperty({ name: 'value', required: true, schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
        ast.factory.createProperty({
          name: 'children',
          schema: ast.factory.createSchema({
            type: ast.schema.types.array,
            items: [ast.factory.createSchema({ type: ast.schema.types.ref, name: 'TreeNode', ref: '#/components/schemas/TreeNode' })],
          }),
        }),
      ],
    })

    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: { strict: true } }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileStrictCyclic' })
    driver.input = { node: ast.factory.createInput({ schemas: [cyclicNodeSchema] }), document: undefined, sources: undefined }

    await renderTemplate(zodSchema, cyclicNodeSchema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    // Cyclic schema must NOT be wrapped in z.compile, preventing runtime strict compilation failures
    expect(source).not.toContain('z.compile(')
    expect(source).toContain('export const treeNodeSchema')
  })

  test.each([
    { mini: false, importPath: 'zod' },
    { mini: true, importPath: 'zod/mini' },
  ])('compile with { strict: true } leaves schemas Zod cannot compile uncompiled (mini: $mini)', async ({ mini, importPath }) => {
    const bigint = () => ast.factory.createSchema({ type: ast.schema.types.bigint })
    const operation = ast.factory.createOperation({
      operationId: 'getPet',
      method: 'GET',
      path: '/pets/{petId}',
      tags: ['pets'],
      parameters: [ast.factory.createParameter({ name: 'petId', in: 'path', schema: bigint(), required: true })],
      responses: [
        ast.factory.createResponse({
          statusCode: '200',
          schema: ast.factory.createSchema({
            type: ast.schema.types.object,
            primitive: ast.schema.types.object,
            properties: [ast.factory.createProperty({ name: 'id', required: true, schema: bigint() })],
          }),
        }),
        ast.factory.createResponse({
          statusCode: '201',
          schema: ast.factory.createSchema({ type: ast.schema.types.ref, name: 'PetId', ref: '#/components/schemas/PetId', nullable: true, schema: bigint() }),
        }),
      ],
    })

    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: { strict: true }, mini, importPath }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileStrictCoerced' })

    await renderTemplate(zodOperation, operation, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    // A coerced root, a ref to one and a union with one throw under strict.
    expect(source).toContain('export const getPetPathPetIdSchema = z.coerce.bigint()')
    expect(source).toContain(`export const getPetStatus201Schema = ${mini ? 'z.nullable(petIdSchema)' : 'petIdSchema.nullable()'}`)
    expect(source).toContain('export const getPetResponseSchema = z.union([getPetStatus200Schema, getPetStatus201Schema])')
    // Zod runs a coerced property on its runtime parser, so the object still compiles.
    expect(source).toContain('export const getPetStatus200Schema = z.compile(z.object(')
    expect(source).toContain('export const getPetPathSchema = z.compile(z.object(')

    const body = source.slice(source.indexOf('export const')).replaceAll('export const', 'const')
    expect(() => new Function('z', 'petIdSchema', body)(mini ? zMini : z, (mini ? zMini : z).coerce.bigint())).not.toThrow()
  })

  test('compile with { strict: true } skips schemas that reach a cycle through a ref', async () => {
    const treeRef = ast.factory.createSchema({ type: ast.schema.types.ref, name: 'TreeNode', ref: '#/components/schemas/TreeNode' })
    const treeNode = ast.factory.createSchema({
      type: ast.schema.types.object,
      name: 'TreeNode',
      primitive: ast.schema.types.object,
      properties: [ast.factory.createProperty({ name: 'parent', schema: treeRef })],
    })
    const forest = ast.factory.createSchema({
      type: ast.schema.types.object,
      name: 'Forest',
      primitive: ast.schema.types.object,
      properties: [ast.factory.createProperty({ name: 'root', schema: treeRef })],
    })
    const operation = ast.factory.createOperation({
      operationId: 'getForest',
      method: 'GET',
      path: '/forest',
      tags: ['forest'],
      responses: [
        ast.factory.createResponse({
          statusCode: '200',
          schema: ast.factory.createSchema({ type: ast.schema.types.ref, name: 'Forest', ref: '#/components/schemas/Forest', nullable: true, schema: forest }),
        }),
        ast.factory.createResponse({ statusCode: '201', schema: ast.factory.createSchema({ type: ast.schema.types.string }) }),
      ],
    })

    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, compile: { strict: true } }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileStrictReachesCycle' })
    driver.input = { node: ast.factory.createInput({ schemas: [treeNode, forest] }), document: undefined, sources: undefined }

    await renderTemplate(zodOperation, operation, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const source = rawSources(driver.fileManager.files).join('\n')
    expect(source).toContain('export const getForestStatus200Schema = forestSchema.nullable()')
    expect(source).toContain('export const getForestStatus201Schema = z.compile(z.string(), { strict: true })')
    expect(source).toContain('export const getForestResponseSchema = z.union([getForestStatus200Schema, getForestStatus201Schema])')
  })

  test.each([
    { name: 'a coerced scalar', schema: integerSchema, options: { coercion: true }, compiled: false },
    { name: 'an object with coerced properties', schema: objectSchema, options: { coercion: true }, compiled: true },
    {
      name: 'a z.xor',
      schema: ast.factory.createSchema({
        type: ast.schema.types.union,
        name: 'PetRef',
        strategy: 'one',
        members: [ast.factory.createSchema({ type: ast.schema.types.string }), ast.factory.createSchema({ type: ast.schema.types.boolean })],
      }),
      options: { oneOfType: 'xor' },
      compiled: false,
    },
  ] as const)('compile with { strict: true } on $name', async ({ schema, options: overrides, compiled }) => {
    const options: PluginZod['resolvedOptions'] = { ...defaultOptions, ...overrides, compile: { strict: true } }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options, resolver })
    const driver = createMockedPluginDriver({ name: 'compileStrictUnsupported' })

    await renderTemplate(zodSchema, schema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options,
      resolver,
      printer: createPrinterZod,
    })

    const expression = rawSources(driver.fileManager.files)
      .join('\n')
      .replace(/^[^]*?export const \w+ = /, '')
    expect(expression.startsWith('z.compile(')).toBe(compiled)
    expect(() => new Function('z', `return ${expression}`)(z)).not.toThrow()
  })
})

describe('custom imports', () => {
  const codecImport = ast.factory.createImport({ names: [{ name: 'myCodec' }], path: 'my-codec/zod' })
  const bigintSchema = ast.factory.createSchema({ type: ast.schema.types.bigint, name: 'Counter' })

  async function render(schema: ast.SchemaNode, options: Partial<PluginZod['resolvedOptions']>, document: Array<ast.SchemaNode> = []) {
    const resolved: PluginZod['resolvedOptions'] = { ...defaultOptions, ...options }
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: resolved, resolver })
    const driver = createMockedPluginDriver({ name: 'customImports' })
    driver.input = { node: ast.factory.createInput({ schemas: document }), document: undefined, sources: undefined }

    await renderTemplate(zodSchema, schema, {
      config: testConfig,
      adapter: createMockedAdapter(),
      driver,
      plugin,
      options: resolved,
      resolver,
      printer: createPrinterZod,
    })

    return driver.fileManager.files
  }

  test('`this.import` in a printer.nodes handler adds the import to the file', async () => {
    const files = await render(bigintSchema, {
      printer: {
        nodes: {
          bigint() {
            this.import(codecImport)
            return 'myCodec.uint64()'
          },
        },
      },
    })

    expect(files[0]?.imports.map((imp) => imp.path)).toContain('my-codec/zod')
  })

  test('files whose schema does not reach the handler get no import', async () => {
    const files = await render(ast.factory.createSchema({ type: ast.schema.types.string, name: 'PetName' }), {
      printer: {
        nodes: {
          bigint() {
            this.import(codecImport)
            return 'myCodec.uint64()'
          },
        },
      },
    })

    expect(files[0]?.imports.map((imp) => imp.path)).not.toContain('my-codec/zod')
  })

  test('imports a ref inside a contentSchema or contains, and no ref the printer does not print', async () => {
    const ref = (name: string) => ast.factory.createSchema({ type: 'ref', name, ref: `#/components/schemas/${name}` })
    const files = await render(
      ast.factory.createSchema({
        type: 'object',
        name: 'Payment',
        properties: [
          ast.factory.createProperty({
            name: 'lastError',
            schema: ast.factory.createSchema({ type: 'string', content: { mediaType: 'application/json', schema: ref('PaymentError') } }),
          }),
          ast.factory.createProperty({
            name: 'labels',
            schema: ast.factory.createSchema({ type: 'array', items: [ast.factory.createSchema({ type: 'string' })], contains: { schema: ref('Label') } }),
          }),
          ast.factory.createProperty({
            name: 'tags',
            // `minContains: 0` checks nothing, so it prints no check and needs no import.
            schema: ast.factory.createSchema({
              type: 'array',
              items: [ast.factory.createSchema({ type: 'string' })],
              contains: { schema: ref('Tag'), min: 0 },
            }),
          }),
        ],
      }),
      {},
    )

    expect(files[0]?.imports.flatMap((imp) => ast.file.getNames(imp).map((item) => item.alias ?? item.name))).toEqual([
      'z',
      'labelSchema',
      'paymentErrorSchema',
    ])
  })

  test('imports a ref to a schema a macro renamed, which the document only knows by its old name', async () => {
    const pet = ast.factory.createSchema({ type: 'object', name: 'Pet', properties: [] })
    const files = await render(
      ast.factory.createSchema({
        type: 'object',
        name: 'Owner',
        properties: [
          ast.factory.createProperty({ name: 'pet', schema: ast.factory.createSchema({ type: 'ref', name: 'Animal', ref: '#/components/schemas/Animal' }) }),
        ],
      }),
      {},
      [pet],
    )

    expect(files[0]?.imports.flatMap((imp) => ast.file.getNames(imp).map((item) => item.alias ?? item.name))).toEqual(['z', 'animalSchema'])
  })
})

describe('zodGenerator — without a printer', () => {
  const operationNode = ast.factory.createOperation({
    operationId: 'listPets',
    method: 'GET',
    path: '/pets',
    responses: [ast.factory.createResponse({ statusCode: '200', schema: ast.factory.createSchema({ type: 'string' }) })],
  })

  test.each([
    { name: 'zodSchema', template: zodSchema, node: objectSchema },
    { name: 'zodOperation', template: zodOperation, node: operationNode },
  ])('$name throws a diagnostic naming the plugin', async ({ template, node }) => {
    const resolver = Resolver.merge(resolverZod)
    const plugin = createMockedPlugin<PluginZod>({ name: 'plugin-zod', options: defaultOptions, resolver })
    const driver = createMockedPluginDriver({ name: 'noPrinter' })

    await expect(
      renderTemplate(template, node, { config: testConfig, adapter: createMockedAdapter(), driver, plugin, options: defaultOptions, resolver }),
    ).rejects.toThrow('Plugin "plugin-zod" has no printer')
    expect(driver.fileManager.files).toHaveLength(0)
  })
})
