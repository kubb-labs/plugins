import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterOas } from '@kubb/adapter-oas'
import { pluginFaker } from '@kubb/plugin-faker'
import { pluginFetch } from '@kubb/plugin-fetch'
import { pluginTs, resolverTs } from '@kubb/plugin-ts'
import { pluginZod } from '@kubb/plugin-zod'
import type { PrinterZodNodes } from '@kubb/plugin-zod'
import { ast } from 'kubb/kit'
import { describe, test } from 'vitest'
import { buildCase, type CaseConfig, expectFolder } from './buildCase.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Cases whose options hold functions, which `blueprint.cases` in kubb-extension.json cannot store as JSON.
const cases: Array<{ name: string; config: CaseConfig }> = [
  {
    // The macro strips `description` from every schema node, so the type files hold no `@description` tag.
    name: 'transformerStripDescriptions',
    config: {
      input: '../../schemas/3.0.x/simple.yaml',
      output: { barrel: false },
      adapter: adapterOas({ validate: false, enums: 'root' }),
      plugins: [
        pluginTs({
          output: { path: './types', barrel: false, mode: 'directory' },
          operations: 'export',
          macros: [
            {
              name: 'strip-descriptions',
              schema(node) {
                return { ...node, example: 'test', description: undefined }
              },
            },
          ],
        }),
      ],
    },
  },
  {
    // A custom `name` maps distinct schemas onto one identifier, so the allocator has to split them again.
    name: 'componentsWithPrefix',
    config: {
      input: '../../schemas/3.0.x/nameCollisions.yaml',
      output: { barrel: false },
      adapter: adapterOas({ validate: false }),
      plugins: [pluginTs({ resolver: { name: (name) => `Api${resolverTs.name(name)}` } }), pluginZod(), pluginFetch({ validator: 'zod' }), pluginFaker()],
    },
  },
  {
    name: 'macros',
    config: {
      input: '../../schemas/3.0.x/petStore.yaml',
      output: { barrel: false },
      adapter: adapterOas({ validate: false, enums: 'root' }),
      plugins: [
        pluginTs({ output: { path: './types', barrel: false, mode: 'directory' } }),
        pluginFaker({
          output: { path: './faker', barrel: false, mode: 'directory' },
          macros: [
            {
              name: 'pet-status-values',
              schema(node) {
                if (node.name === 'Pet' && 'properties' in node) {
                  return {
                    ...node,
                    properties: node.properties.map((property) =>
                      property.name === 'status'
                        ? { ...property, schema: ast.factory.createSchema({ type: 'enum', primitive: 'string', enumValues: ['pending'] }) }
                        : property,
                    ),
                  }
                }
                return node
              },
            },
          ],
        }),
      ],
    },
  },
  {
    name: 'directionalPrinterNode',
    config: {
      input: '../../schemas/3.0.x/petStore.yaml',
      output: { barrel: false },
      adapter: adapterOas({ validate: false, enums: 'root' }),
      plugins: [
        pluginZod({
          output: { path: './zod', barrel: false, mode: 'directory' },
          printer: {
            nodes: {
              datetime() {
                return this.options.direction === 'encode'
                  ? 'z.instanceof(Temporal.Instant).transform((value) => value.toString())'
                  : 'z.iso.datetime().transform((value) => Temporal.Instant.from(value))'
              },
            } satisfies PrinterZodNodes,
          },
        }),
      ],
    },
  },
]

describe('options that hold functions', () => {
  test.each(cases)('$name', async ({ name, config }) => {
    const output = await buildCase(__dirname, name, config)

    await expectFolder(output, path.join(__dirname, '__snapshots__', 'functionOptions', name))
  })
})
