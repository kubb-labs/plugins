import { ast } from '@internals/ast'
import type { Config, PluginType } from '@kubb/kit'
import { memoryStorage } from '@kubb/kit'
import type { PluginTs } from '@kubb/plugin-ts'
import { resolverTs } from '@kubb/plugin-ts'
import { expect, test } from 'vitest'
import { createMockedAdapter, createMockedPlugin, createMockedPluginDriver, rawSources, renderTemplate } from '#mocks'
import type { MockedPlugin } from '#mocks'
import { resolverClient } from '../resolvers/resolverClient.ts'
import type { ClientOptions, ClientResolvedOptions, ResolverClient } from '../types.ts'
import { createWebhookTemplate } from './webhook.tsx'

type PluginFetch = PluginType<'plugin-fetch', ClientOptions, ClientResolvedOptions, ResolverClient>

const webhook = createWebhookTemplate<PluginFetch>()

const config: Config = { root: '.', input: '', output: { path: 'test' }, plugins: [], parsers: [], adapter: createMockedAdapter(), storage: memoryStorage() }

const options: PluginFetch['resolvedOptions'] = {
  output: { path: '.', mode: 'directory' },
  exclude: [],
  include: undefined,
  override: [],
  group: null,
  baseURL: undefined,
  throwOnErrorDefault: true,
  validator: false,
  auth: { mode: 'optional' },
  returnType: 'full',
  sdk: undefined,
  resolver: resolverClient,
}

const tsPlugin = createMockedPlugin<PluginTs>({
  name: 'plugin-ts',
  options: { output: { path: '.', mode: 'directory' }, group: null } as PluginTs['resolvedOptions'],
  resolver: resolverTs,
})

const body = (contentType: string, required = true) => ({
  required,
  content: [ast.factory.createContent({ contentType, schema: ast.factory.createSchema({ type: 'object', properties: [] }) })],
})

async function render(node: ast.OperationNode): Promise<string> {
  const driver = createMockedPluginDriver({ name: node.operationId, plugin: tsPlugin as unknown as MockedPlugin })
  await renderTemplate(webhook, node, {
    config,
    adapter: createMockedAdapter(),
    driver,
    plugin: createMockedPlugin<PluginFetch>({ name: 'plugin-fetch', options, resolver: resolverClient }),
    options,
    resolver: resolverClient,
  })
  return rawSources(driver.fileManager.files).join('\n')
}

test.each([
  ['application/json', 'JSON.parse(rawBody)'],
  ['application/x-www-form-urlencoded', 'Object.fromEntries(new URLSearchParams(rawBody))'],
  ['text/plain', 'const body = rawBody as'],
])('reads a %s body', async (contentType, expected) => {
  const source = await render(
    ast.factory.createOperation({ direction: 'receive', operationId: 'post_newPet', name: 'newPet', method: 'POST', requestBody: body(contentType) }),
  )

  expect(source).toContain('export async function parsePostNewPet(request: Request)')
  expect(source).toContain(expected)
})

test('reads an optional body only when the request has one', async () => {
  const source = await render(
    ast.factory.createOperation({ direction: 'receive', operationId: 'post_ping', method: 'POST', requestBody: body('application/json', false) }),
  )

  expect(source).toContain('body?: ')
  expect(source).toContain('const body = rawBody ? (JSON.parse(rawBody) as')
})

test('leaves out the body of a media type that is not text', async () => {
  const source = await render(
    ast.factory.createOperation({ direction: 'receive', operationId: 'post_upload', name: 'upload', method: 'POST', requestBody: body('multipart/form-data') }),
  )

  expect(source).toContain('Promise<{ rawBody: string }>')
  expect(source).not.toContain('const body')
})

test('writes nothing for a received message without an HTTP method', async () => {
  const source = await render(
    ast.factory.createOperation({ direction: 'receive', operationId: 'onUserSignedUp', name: 'userSignedUp', requestBody: body('application/json') }),
  )

  expect(source).toBe('')
})
