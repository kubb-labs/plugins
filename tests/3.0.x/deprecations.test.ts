import { adapterOas } from '@kubb/adapter-oas'
import { Hookable, createKubb } from '@kubb/core'
import { parserTs } from '@kubb/parser-ts'
import { pluginAxios } from '@kubb/plugin-axios'
import { pluginClient } from '@kubb/plugin-client'
import { pluginCypress } from '@kubb/plugin-cypress'
import { pluginFaker } from '@kubb/plugin-faker'
import { pluginFetch } from '@kubb/plugin-fetch'
import { pluginKy } from '@kubb/plugin-ky'
import { pluginMcp } from '@kubb/plugin-mcp'
import { pluginMsw } from '@kubb/plugin-msw'
import { pluginReactQuery } from '@kubb/plugin-react-query'
import { pluginRedoc } from '@kubb/plugin-redoc'
import { pluginSwr } from '@kubb/plugin-swr'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginValibot } from '@kubb/plugin-valibot'
import { pluginVueQuery } from '@kubb/plugin-vue-query'
import { pluginZod } from '@kubb/plugin-zod'
import { type Config, Diagnostics, type KubbHooks, memoryStorage } from 'kubb/kit'
import { describe, expect, test } from 'vitest'

const petStore = '../../schemas/3.0.x/petStore.yaml'

// The plugins print neither `propertyNames` nor `not`, but the descriptions name the schemas these point at.
const unprintedRefs = {
  openapi: '3.1.0',
  info: { title: 'Unprinted refs', version: '1.0.0' },
  paths: {},
  components: {
    schemas: {
      Kind: { type: 'string', pattern: '^a' },
      Shape: { type: 'object', properties: { size: { type: 'integer' } } },
      Pet: {
        type: 'object',
        properties: {
          names: {
            type: 'object',
            description: 'Names by Kind',
            propertyNames: { $ref: '#/components/schemas/Kind' },
            additionalProperties: { type: 'string' },
          },
          owner: { description: 'Anything but a Shape', not: { $ref: '#/components/schemas/Shape' } },
        },
      },
    },
  },
}

async function findDeprecations(input: Config['input'], plugins: Array<unknown>) {
  const { diagnostics } = await createKubb(
    {
      root: import.meta.dirname,
      input,
      output: { path: './gen', barrel: false },
      adapter: adapterOas({ validate: false }),
      parsers: [parserTs()],
      storage: memoryStorage(),
      plugins,
    } as Config,
    { hooks: new Hookable<KubbHooks>() },
  ).safeBuild()
  expect(Diagnostics.hasError(diagnostics)).toBe(false)

  return diagnostics.filter(({ code, severity }) => code === Diagnostics.code.deprecated && severity === 'warning')
}

describe('deprecated Kubb APIs', () => {
  test.each([
    {
      name: 'axios, cypress, faker, mcp, msw, react-query, redoc, ts and zod',
      plugins: () => [pluginTs(), pluginZod(), pluginAxios(), pluginReactQuery(), pluginFaker(), pluginMsw(), pluginCypress(), pluginRedoc(), pluginMcp()],
    },
    { name: 'fetch, swr and valibot', plugins: () => [pluginTs(), pluginValibot(), pluginFetch(), pluginSwr()] },
    { name: 'ky and vue-query', plugins: () => [pluginTs(), pluginKy(), pluginVueQuery()] },
    { name: 'client', plugins: () => [pluginTs(), pluginClient()] },
  ])('$name use none', async ({ plugins }) => {
    expect(await findDeprecations(petStore, plugins())).toStrictEqual([])
  })

  test('a description that names an unprinted schema is not a missing import', async () => {
    expect(await findDeprecations(unprintedRefs, [pluginTs(), pluginZod(), pluginValibot(), pluginFaker()])).toStrictEqual([])
  })
})
