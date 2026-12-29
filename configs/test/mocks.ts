import { readFile } from 'node:fs/promises'
import path, { resolve } from 'node:path'
import { createFilePrinter, createKubb } from '@kubb/core'
import type { GenerateOptions, GenerateResult, KubbOptions, UserConfig } from '@kubb/core'
import * as kit from '@kubb/kit'
import type {
  Adapter,
  AdapterType,
  Config,
  TemplateContext,
  PrinterFactory,
  KubbHooks,
  KubbPluginSetupContext,
  Memo,
  NormalizedPlugin,
  Plugin,
  PluginType,
  Template,
} from '@kubb/kit'
import { ast, casing, defineExtension, defineTemplate, Diagnostics, Hookable, memo } from '@kubb/kit'
import type { Options } from 'prettier'
import { format as prettierFormat } from 'prettier'
import pluginTypescript from 'prettier/plugins/typescript'
import { expect, type Mock, vi } from 'vitest'

// Test helpers copied from kubb's former `kubb/kit/testing` entry, so kubb ships no Vitest-backed API.

// Only Kubb v5 has it. Read from the namespace, since a named import of it fails to load on v6.
const { memoryStorage } = kit as unknown as { memoryStorage?: () => unknown }

/**
 * `TConfig` with what {@link inMemory} adds. `storage` is a key of `Config` on Kubb v5 only, so that
 * is `{ storage }` there and nothing on v6.
 */
export type InMemory<TConfig> = TConfig & Pick<Config, Extract<keyof Config, 'storage'>>

/**
 * Makes a build keep its output in memory: `memoryStorage()` on Kubb v5, `output.write: false` on v6.
 */
export function inMemory<TConfig extends UserConfig>(config: TConfig): InMemory<TConfig> {
  if (memoryStorage) return { ...config, storage: memoryStorage() } as InMemory<TConfig>

  return { ...config, output: { ...config.output, write: false } } as InMemory<TConfig>
}

/**
 * Runs a build without `kubb-lock.json` and returns its result, also when the run failed.
 */
export async function build(config: UserConfig, options?: KubbOptions): Promise<GenerateResult> {
  // Kubb v6 throws for a failed run unless `throwOnError` is `false`. v5 has no such option and never throws.
  const generateOptions: GenerateOptions & { throwOnError?: boolean } = { lockfile: false, throwOnError: false }

  return createKubb(config, options).generate(generateOptions)
}

function memoOn(store: Map<string, unknown>): Memo {
  const cached = (key: string, compute: () => unknown) => memo(store, key, compute)
  return Object.assign(cached, {
    get: (key: string) => store.get(key),
    set: (key: string, value: unknown) => void store.set(key, value),
    has: (key: string) => store.has(key),
  }) as unknown as Memo
}

/**
 * A plugin for template tests. It carries the `resolver` and `macros` the render helpers read,
 * whatever fields the installed `NormalizedPlugin` has.
 */
export type MockedPlugin<TOptions extends PluginType = PluginType> = NormalizedPlugin<TOptions> & {
  resolver?: TOptions['resolver']
  macros?: Array<ast.Macro>
}

const printer = createFilePrinter()

// A barrel sorts last among paths of the same length, as in Kubb's file manager.
function compareFiles(a: ast.FileNode, b: ast.FileNode): number {
  const isIndex = (file: ast.FileNode) => /(?:^|[\\/])index\.[^\\/]+$/.test(file.path)

  return a.path.length - b.path.length || Number(isIndex(a)) - Number(isIndex(b))
}

function mergeFile(a: ast.FileNode, b: ast.FileNode): ast.FileNode {
  return {
    ...a,
    banner: b.banner,
    footer: b.footer,
    copy: b.copy ?? a.copy,
    inline: b.inline ?? a.inline,
    sources: [...a.sources, ...b.sources],
    imports: [...a.imports, ...b.imports],
    exports: [...a.exports, ...b.exports],
  }
}

// Prints a file the way Kubb's file manager does: a copied file keeps its content, any other file is printed.
async function parseFile(file: ast.FileNode): Promise<string> {
  if (!file.copy) {
    return printer.isPrintable(file)
      ? printer.print(file)
      : file.sources
          .map((source) => ast.node.getText(source.nodes))
          .filter(Boolean)
          .join('\n\n')
  }

  const content = await readFile(file.copy, 'utf8')
  if (printer.isPrintable(file)) return printer.copy(file, content)

  return [file.banner, content, file.footer]
    .filter((segment): segment is string => Boolean(segment))
    .map((segment) => segment.trimEnd())
    .join('\n')
}

/**
 * The part of Kubb's file manager that template tests use. Kubb exports no file manager, so this one
 * stores and merges files the same way.
 */
export type MockedFileManager = {
  add(...files: Array<ast.FileNode>): Array<ast.FileNode>
  upsert(...files: Array<ast.FileNode>): Array<ast.FileNode>
  dispatch(options: { result: ast.FileNode | Array<ast.FileNode> | undefined | null; pointer?: string }): void
  readonly files: Array<ast.FileNode>
}

function createMockedFileManager(): MockedFileManager {
  const cache = new Map<string, ast.FileNode>()

  // Files with the same path in one call always merge. A stored file merges only on `mergeStored`.
  function store(files: Array<ast.FileNode>, mergeStored: boolean): Array<ast.FileNode> {
    const batch = new Set<string>()

    return files.map((file) => {
      const stored = cache.get(file.path)
      const merged = ast.factory.createFile(stored && (mergeStored || batch.has(file.path)) ? mergeFile(stored, file) : file)
      cache.set(merged.path, merged)
      batch.add(merged.path)

      return merged
    })
  }

  return {
    add: (...files) => store(files, false),
    upsert: (...files) => store(files, true),
    dispatch({ result }) {
      if (result) store([result].flat(), true)
    },
    get files() {
      return [...cache.values()].sort(compareFiles)
    },
  }
}

/**
 * A driver for template tests, with a `getResolver` the test can replace.
 */
export type MockedPluginDriver = {
  config: Config
  getPlugin: (pluginName: string) => MockedPlugin | undefined
  getResolver: (pluginName: string) => unknown
  memo: Memo
  fileManager: MockedFileManager
  hooks?: Hookable<KubbHooks>
  input?: { node: ast.InputNode; document: unknown; sources: Array<string> | undefined } | null
}

function pluginNotFoundError({ pluginName, requiredBy }: { pluginName: string; requiredBy?: string }) {
  const by = requiredBy ? ` by "${requiredBy}"` : ''
  const help = requiredBy ? ` (required by "${requiredBy}")` : ''

  return new Diagnostics.Error({
    code: Diagnostics.code.pluginNotFound,
    severity: 'error',
    message: `Plugin "${pluginName}" is required${by} but not found. Make sure it is included in your Kubb config.`,
    help: `Add "${pluginName}" to the \`plugins\` array in kubb.config.ts${help}, or remove the dependency on it.`,
    location: { kind: 'config' },
    ...(requiredBy ? { plugin: requiredBy } : {}),
  })
}

/**
 * Creates a driver for template tests. `getPlugin` and `getResolver` return `options.plugin` and
 * its resolver for any name, and files land in a {@link MockedFileManager}.
 */
export type MockedPluginDriverOptions = { name?: string; plugin?: MockedPlugin; config?: Config }

export function createMockedPluginDriver(options: MockedPluginDriverOptions = {}): MockedPluginDriver {
  return {
    config: options.config ?? ({ root: '.', output: { path: './path' } } as Config),
    getPlugin: (_pluginName: string) => options.plugin,
    getResolver: (_pluginName: string) => options.plugin?.resolver,
    memo: memoOn(new Map()),
    fileManager: createMockedFileManager(),
  }
}

/**
 * A `setup` context. `setOptions` and `injectFile` are spies, for Kubb v5, where `setup` calls them.
 */
export type MockedSetupContext<TFactory extends PluginType = PluginType> = KubbPluginSetupContext<TFactory> & {
  plugin: { name: string }
  memo: { get(key: string): unknown }
  setOptions: Mock<(options: unknown) => void>
  injectFile: Mock<(file: ast.FileNode) => void>
}

/**
 * Creates a `setup` context for the plugin `plugin-mock`. `requirePlugin` fails for names `plugins` does not list.
 */
export type MockedSetupContextOptions<TFactory extends PluginType = PluginType> = { plugins?: Array<string>; options?: TFactory['options'] }

export function createMockedSetupContext<TFactory extends PluginType = PluginType>({
  plugins = [],
  options = {} as TFactory['options'],
}: MockedSetupContextOptions<TFactory> = {}): MockedSetupContext<TFactory> {
  const registered = plugins.map((name) => ({ name, meta: { name } }) as unknown as Plugin)
  const ctx = {
    config: { root: '.', output: { path: './gen' }, plugins: registered } as unknown as Config,
    options,
    plugin: { name: 'plugin-mock', meta: { name: 'plugin-mock' } },
    setOptions: vi.fn(),
    injectFile: vi.fn(),
    requirePlugin: vi.fn((pluginName: string) => {
      const plugin = registered.find((entry) => entry.name === pluginName)
      if (!plugin) throw pluginNotFoundError({ pluginName })
      return plugin
    }) as KubbPluginSetupContext<TFactory>['requirePlugin'],
    memo: memoOn(new Map()),
  }
  return ctx as unknown as MockedSetupContext<TFactory>
}

/**
 * Runs the `setup` of `plugin` with `ctx`, and returns the options and files it registered.
 */
export async function runSetup(
  plugin: { setup?: unknown; options?: unknown },
  ctx: Pick<MockedSetupContext, 'setOptions' | 'injectFile'> = createMockedSetupContext(),
): Promise<{ options: unknown; files: Array<ast.FileNode> }> {
  const setup = plugin.setup as ((options: unknown, ctx: unknown) => unknown) | undefined
  const returned = (await setup?.(plugin.options ?? {}, ctx)) as { options?: unknown; files?: Array<ast.FileNode> } | undefined

  // Kubb v6 returns both from `setup`. v5 hands them to `ctx.setOptions` and `ctx.injectFile`.
  return {
    options: returned?.options ?? ctx.setOptions.mock.lastCall?.[0],
    files: returned?.files ?? ctx.injectFile.mock.calls.map(([file]) => file),
  }
}

type PluginRecord = { resolver: unknown; templates: Array<Template> }

// Kubb v6 keeps what a plugin registered on its record, in the memo of the build. v5 has no record.
function pluginRecord(memo: { get(key: string): unknown }, name: string): PluginRecord | undefined {
  return (memo.get('kit:records') as Map<string, PluginRecord> | undefined)?.get(name)
}

/**
 * Returns the templates a plugin registered during a mocked setup, in the order it added them.
 */
export function registeredTemplates(ctx: Pick<MockedSetupContext, 'plugin' | 'memo'>): Array<Template> {
  const { name } = ctx.plugin

  return pluginRecord(ctx.memo, name)?.templates ?? (ctx.memo.get(`${name}:templates`) as Array<Template> | undefined) ?? []
}

/**
 * Creates an adapter whose `parse` returns `{ node }` with an empty `InputNode` unless `options.parse` is set.
 */
export type MockedAdapterOptions<TOptions extends AdapterType = AdapterType> = {
  name?: TOptions['name']
  resolvedOptions?: TOptions['resolvedOptions']
  parse?: Adapter<TOptions>['parse']
}

export function createMockedAdapter<TOptions extends AdapterType = AdapterType>(options: MockedAdapterOptions<TOptions> = {}): Adapter<TOptions> {
  const name = (options.name ?? 'oas') as TOptions['name']

  return {
    name,
    meta: { name },
    options: (options.resolvedOptions ?? {}) as TOptions['resolvedOptions'],
    parse: options.parse ?? (async () => ({ node: ast.factory.createInput(), document: null })),
    validate: async () => {},
  } as Adapter<TOptions>
}

/**
 * Creates a plugin with the given name, options, resolver and macros.
 */
export type MockedPluginOptions<TOptions extends PluginType = PluginType> = {
  name: TOptions['name']
  options: TOptions['resolvedOptions']
  resolver?: TOptions['resolver']
  macros?: Array<ast.Macro>
  dependencies?: Array<string>
}

export function createMockedPlugin<TOptions extends PluginType = PluginType>(params: MockedPluginOptions<TOptions>): MockedPlugin<TOptions> {
  return {
    name: params.name,
    options: params.options,
    resolver: params.resolver,
    macros: params.macros,
    dependencies: params.dependencies,
    hooks: {},
  } as unknown as MockedPlugin<TOptions>
}

export type RenderTemplateOptions<TOptions extends PluginType> = {
  config: Config
  adapter: Adapter
  meta?: ast.InputMeta
  driver: MockedPluginDriver
  plugin: MockedPlugin<TOptions>
  options: TOptions['resolvedOptions']
  resolver: TOptions['resolver']
  /** The plugin's `printer` factory. The template reads its result as `ctx.printer`. */
  printer?: PrinterFactory<TOptions>
}

function createMockedPluginContext<TOptions extends PluginType>(opts: RenderTemplateOptions<TOptions>): Omit<TemplateContext<TOptions>, 'printer'> {
  // A real build registers the plugin under test, so it can look itself up by name.
  const getPlugin = (name: string) => (name === opts.plugin.name ? opts.plugin : opts.driver.getPlugin(name))
  return {
    config: opts.config,
    root: resolve(opts.config.root, opts.config.output.path),
    adapter: opts.adapter,
    resolver: opts.resolver,
    plugin: { ...opts.plugin, options: opts.options },
    getPlugin,
    getResolver: (name: string) => (name === opts.plugin.name ? opts.resolver : opts.driver.getResolver(name)),
    requirePlugin: (pluginName: string) => {
      const plugin = getPlugin(pluginName)
      if (!plugin) throw pluginNotFoundError({ pluginName, requiredBy: opts.plugin.name })
      return plugin
    },
    meta: opts.meta ?? {},
    schemas: opts.driver.input?.node.schemas ?? [],
    memo: opts.driver.memo,
    addFile: async (...files: Array<ast.FileNode>) => opts.driver.fileManager.add(...files),
    upsertFile: async (...files: Array<ast.FileNode>) => opts.driver.fileManager.upsert(...files),
    getFile: (path: string) => opts.driver.fileManager.files.find((file) => file.path === path),
    hooks: opts.driver.hooks ?? new Hookable<KubbHooks>(),
    warn: (message: string) => console.warn(message),
    error: (message: string) => console.error(message),
    info: (message: string) => console.info(message),
    dispatch: (options: Parameters<MockedFileManager['dispatch']>[0]) => opts.driver.fileManager.dispatch(options),
  } as unknown as Omit<TemplateContext<TOptions>, 'printer'>
}

type Visitor = Record<'start' | 'end', (visitContext: unknown) => Promise<void> | void>

/**
 * Runs `render` as a template of `ctx.plugin` through kit's own visitor, so it gets the `ctx` and the JSX rendering of a
 * build on every Kubb version. `ctx` is what core passes to the visitor, with kit's `getResolver`.
 */
async function renderInBuild({
  ctx,
  printer,
  render,
}: {
  ctx: { plugin: { name: string }; memo: Memo; getResolver?: (name: string) => unknown }
  printer?: PrinterFactory
  render: (ctx: TemplateContext) => ReturnType<Template['render']>
}): Promise<void> {
  const { name } = ctx.plugin
  const plugin = defineExtension({
    kind: 'plugin',
    meta: { name },
    // Kit runs an `Operations` template once, without schemas or operations in the document.
    setup: () => ({ printer, templates: [defineTemplate({ kind: 'Operations', render: (_node, templateContext) => render(templateContext) })] }),
  })()
  const setup = plugin.setup as ((options: object, ctx: unknown) => unknown) | undefined
  const returned = (await setup?.({}, { ...createMockedSetupContext(), plugin: { name }, memo: ctx.memo })) as { visitor?: Visitor } | undefined

  // Kubb v6 reads the resolver from the record. v5 asks `ctx.getResolver`, which already returns the one under test.
  const record = pluginRecord(ctx.memo, name)
  if (record && ctx.getResolver) record.resolver = ctx.getResolver(name) ?? record.resolver

  // Kubb v6 returns the visitor from `setup`. v5 registers its two ends as hooks.
  const hooks = plugin.hooks as unknown as Record<string, Visitor['start'] | undefined>
  const start = returned?.visitor?.start ?? hooks['kubb:plugin:visit:start']!
  const end = returned?.visitor?.end ?? hooks['kubb:plugin:visit:end']!
  const visitContext = { hooks: new Hookable<KubbHooks>(), dispatch: () => {}, ...ctx }
  await start(visitContext)
  // Without registered templates, kit on v5 takes the plugin for one that also writes schema files.
  ctx.memo.set(`${name}:templates`, undefined)
  await end(visitContext)
}

/**
 * The context a template of `ctx.plugin` gets, with the `file` and `from` of the installed kit.
 */
export async function createTemplateContext(ctx: { plugin: { name: string }; memo: Memo }): Promise<TemplateContext> {
  const { promise, resolve: resolveContext } = Promise.withResolvers<TemplateContext>()
  await renderInBuild({
    ctx,
    render(templateContext) {
      resolveContext(templateContext)
      return null
    },
  })
  return promise
}

/**
 * Renders a template for a node, or for every operation with an `'Operations'` template, and collects its files on
 * `opts.driver.fileManager`. The operations reach `render` as one `OperationsNode`.
 */
export async function renderTemplate<TOptions extends PluginType>(
  template: Template<TOptions>,
  node: ast.SchemaNode | ast.OperationNode | Array<ast.OperationNode>,
  opts: RenderTemplateOptions<TOptions>,
): Promise<void> {
  const macros = opts.plugin.macros ?? []
  const apply = <TNode extends ast.SchemaNode | ast.OperationNode>(item: TNode): TNode => (macros.length ? ast.macro.apply(item, macros) : item)
  const transformed = Array.isArray(node) ? ast.factory.createOperations({ operations: node.map(apply) }) : apply(node)
  const render = template.render as (node: unknown, ctx: TemplateContext) => ReturnType<Template['render']>

  await renderInBuild({
    ctx: createMockedPluginContext(opts),
    printer: opts.printer as PrinterFactory | undefined,
    render: (ctx) => render(transformed, ctx),
  })
}

async function matchFilesBase(
  files: Array<ast.FileNode> | undefined,
  { format, pre }: { format?: (source?: string) => string | Promise<string>; pre?: string } = {},
): Promise<Map<string, string> | undefined> {
  if (!files?.length) return

  const processed = new Map<string, string>()

  for (const file of files) {
    if (!file?.path || processed.has(file.path)) continue

    const parsed = await parseFile(file)
    const code = file.baseName.endsWith('.json') || !format ? parsed : await format(parsed)
    processed.set(file.path, code)

    const snapshotPath = path.join('__snapshots__', ...(pre ? [casing.camel(pre)] : []), file.baseName)
    await expect(code).toMatchFileSnapshot(snapshotPath)
  }

  return processed
}

/**
 * Prints a generated file the way Kubb writes it.
 */
export function printFile(file: ast.FileNode): string {
  return printer.print(file)
}

const formatOptions: Options = {
  tabWidth: 2,
  printWidth: 160,
  parser: 'typescript',
  singleQuote: true,
  semi: false,
  bracketSameLine: false,
  endOfLine: 'auto',
  plugins: [pluginTypescript],
}

export async function format(source?: string): Promise<string> {
  if (!source) return ''
  return prettierFormat(source, formatOptions)
}

/**
 * Renders the driver's `.ts` files to their raw, unformatted source. Snapshots run through
 * prettier (see {@link format}), which silently repairs whitespace, so guarding the template's
 * own output means inspecting this raw text instead.
 */
export function rawSources(files: Array<ast.FileNode> | undefined): Array<string> {
  return (files ?? []).filter((file) => file.baseName.endsWith('.ts')).map((file) => printFile(file))
}

/**
 * Guards the raw (pre-prettier) output every template emits. Prettier repairs whitespace before
 * snapshotting, so without this check a template could regress to double blank lines or a blank
 * line straight after an opening bracket and no snapshot would notice.
 */
function assertCleanRawOutput(files: Array<ast.FileNode> | undefined): void {
  for (const source of rawSources(files)) {
    expect(source, 'raw output has no double blank lines').not.toMatch(/\n[ \t]*\n[ \t]*\n/)
    expect(source, 'raw output has no blank line right after an opening bracket').not.toMatch(/[([{][ \t]*\n[ \t]*\n/)
  }
}

export function matchFiles(files: Array<ast.FileNode> | undefined, pre?: string) {
  assertCleanRawOutput(files)
  return matchFilesBase(files, { format, pre })
}

export const testConfig: Config = inMemory({
  root: '.',
  input: {},
  output: { path: 'test' },
  plugins: [],
  adapter: createMockedAdapter(),
})

/**
 * Dispatches on plugin name (the built-in mock is name-agnostic); unknown names fall back to `plugin-ts`.
 */
export function createMultiPluginDriver(name: string, plugins: Record<string, { resolver?: unknown }>) {
  const fallback = plugins['plugin-ts']
  const driver = createMockedPluginDriver({ name })
  return {
    ...driver,
    getPlugin: (pluginName: string) => plugins[pluginName] ?? fallback,
    getResolver: (pluginName: string) => plugins[pluginName]?.resolver ?? fallback?.resolver,
  } as typeof driver
}
