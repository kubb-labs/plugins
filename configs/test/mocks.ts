import path, { resolve } from 'node:path'
import { createFilePrinter, createKubb } from '@kubb/core'
import type { Adapter, AdapterType, Config, TemplateContext, PrinterFactory, Memo, NormalizedPlugin, PluginType, Template } from '@kubb/kit'
import { ast, casing, defineExtension, defineTemplate, Diagnostics, memo } from '@kubb/kit'
import type { Options } from 'prettier'
import { format as prettierFormat } from 'prettier'
import pluginTypescript from 'prettier/plugins/typescript'
import { expect } from 'vitest'

// Test helpers copied from kubb's former `kubb/kit/testing` entry, so kubb ships no Vitest-backed API.

/**
 * Stands in for the hook emitter that Kubb v5 puts on a context. No test listens to it, and Kubb v6 has none.
 */
const noHooks = {
  hook: () => () => {},
  callHook: async () => {},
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
  hooks?: typeof noHooks
  input?: { node: ast.InputNode; document: unknown; sources: Array<string> | undefined } | null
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
      if (!plugin) {
        throw new Diagnostics.Error({
          code: Diagnostics.code.pluginNotFound,
          severity: 'error',
          message: `Plugin "${pluginName}" is required by "${opts.plugin.name}" but not found. Make sure it is included in your Kubb config.`,
          help: `Add "${pluginName}" to the \`plugins\` array in kubb.config.ts (required by "${opts.plugin.name}"), or remove the dependency on it.`,
          location: { kind: 'config' },
          plugin: opts.plugin.name,
        })
      }
      return plugin
    },
    meta: opts.meta ?? {},
    schemas: opts.driver.input?.node.schemas ?? [],
    memo: opts.driver.memo,
    addFile: async (...files: Array<ast.FileNode>) => opts.driver.fileManager.add(...files),
    upsertFile: async (...files: Array<ast.FileNode>) => opts.driver.fileManager.upsert(...files),
    getFile: (path: string) => opts.driver.fileManager.files.find((file) => file.path === path),
    hooks: opts.driver.hooks ?? noHooks,
    warn: (message: string) => console.warn(message),
    error: (message: string) => console.error(message),
    info: (message: string) => console.info(message),
    dispatch: (options: Parameters<MockedFileManager['dispatch']>[0]) => opts.driver.fileManager.dispatch(options),
  } as unknown as Omit<TemplateContext<TOptions>, 'printer'>
}

type Visitor = Record<'start' | 'end', (visitContext: unknown) => unknown>

type RenderInBuildOptions = {
  ctx: { plugin: { name: string; options?: object }; memo: Memo; resolver?: unknown; getResolver?: (name: string) => unknown }
  printer?: PrinterFactory
  render: (ctx: TemplateContext) => ReturnType<Template['render']>
}

// The members core defines on the context of a plugin itself. They read the plugins of the build, so a test cannot replace them.
const coreMembers = new Set(['plugin', 'getResolver', 'resolver', 'options', 'from', 'file', 'printer'])

type BuildPlugin = { name: string; options: object; resolver?: unknown }

/**
 * Runs `render` in a build of Kubb v6, where core runs the templates. The build has the plugin under test and one empty
 * plugin for every other name the test reads, and its context gets the members of `ctx`.
 */
async function renderInCoreBuild({ ctx, printer, render }: RenderInBuildOptions, others: Array<string> = []): Promise<void> {
  const { name } = ctx.plugin
  const missing = new Set<string>()
  const failures: Array<unknown> = []
  const paths = new Set<string>()
  const files: Array<ast.FileNode> = []
  const rendered = new AbortController()

  // Core builds the printer before the first `render`, so this is the first place that has the context of the build.
  const withMocks = (real: TemplateContext) => {
    const plugins = real.plugins as unknown as Array<BuildPlugin>
    const requirePlugin = (ctx as { requirePlugin?: (name: string) => unknown }).requirePlugin ?? real.requirePlugin
    const mocks = Object.fromEntries(Object.entries(Object.getOwnPropertyDescriptors(ctx)).filter(([key]) => !coreMembers.has(key)))
    Object.defineProperties(real, {
      ...mocks,
      requirePlugin: {
        configurable: true,
        enumerable: true,
        value(pluginName: string) {
          const plugin = requirePlugin(pluginName)
          if (plugins.some((item) => item.name === pluginName)) return plugin
          // The build has no plugin of that name yet, so it runs again with one.
          missing.add(pluginName)
          throw new Error(`"${pluginName}" is not in the build`)
        },
      },
    })
    for (const plugin of plugins) {
      const own = plugin.name === name
      // The resolver and the options under test as they are, where a build would merge them over its defaults.
      const resolver = (own ? ctx.resolver : undefined) ?? ctx.getResolver?.(plugin.name)
      if (resolver) plugin.resolver = resolver
      if (own && ctx.plugin.options) plugin.options = ctx.plugin.options
    }
    ;(real.resolver as { setTags?: (tags: unknown) => void }).setTags?.(real.meta.tags)
  }
  const attempt = async <T>(run: () => T): Promise<Awaited<T> | undefined> => {
    try {
      return await run()
    } catch (error) {
      failures.push(error)
      return undefined
    }
  }

  const stub = (pluginName: string) => defineExtension({ kind: 'plugin', meta: { name: pluginName } })()
  // Kit sets the JSX renderer on every plugin it defines.
  const { renderer } = stub(name) as { renderer?: (output: unknown) => unknown }
  const plugin = defineExtension({
    kind: 'plugin',
    meta: { name },
    renderer(output: unknown) {
      const result = renderer ? renderer(output) : output
      for (const file of [result].flat() as Array<ast.FileNode | null | undefined>) if (file?.path) paths.add(file.path)
      return result
    },
    setup: () => ({
      // A printer factory is not async, so its failure is kept here.
      printer(real) {
        try {
          withMocks(real as unknown as TemplateContext)
          return printer?.(real as never) as never
        } catch (error) {
          failures.push(error)
          return undefined as never
        }
      },
      // Core runs an `Operations` template once, without schemas or operations in the document.
      templates: [defineTemplate({ kind: 'Operations', render: (_node, real) => attempt(() => render(real as unknown as TemplateContext)) as never })],
    }),
  } as Parameters<typeof defineExtension>[0])()
  // Runs after the plugin under test, so it reads the files as core keeps them, before the build inlines, prints and copies them.
  const collector = defineExtension({
    kind: 'plugin',
    meta: { name: 'plugin-mock-files' },
    setup: () => ({
      templates: [
        defineTemplate({
          kind: 'Operations',
          render(_node, real) {
            for (const filePath of paths) files.push(real.getFile(filePath)!)
            rendered.abort()
            return null
          },
        }),
      ],
    }),
  })()
  const config = {
    root: '.',
    input: {},
    output: { path: '.', write: false },
    adapter: createMockedAdapter(),
    plugins: [...others.map(stub), plugin, collector],
  }
  const result = await createKubb(config as unknown as Config, { signal: rendered.signal })
    .generate({ throwOnError: false })
    .catch((error: unknown) => {
      if (!rendered.signal.aborted) throw error
      return { diagnostics: [] }
    })
  const diagnostics: ReadonlyArray<object> = result.diagnostics

  if (missing.size) return renderInCoreBuild({ ctx, printer, render }, [...others, ...missing])
  if (failures.length) throw failures[0]
  const problem = diagnostics.find((diagnostic) => 'severity' in diagnostic && diagnostic.severity === 'error')
  if (problem) throw new Diagnostics.Error(problem as ConstructorParameters<typeof Diagnostics.Error>[0])

  const { dispatch } = ctx as { dispatch?: MockedFileManager['dispatch'] }
  dispatch?.({ result: files })
}

/**
 * Runs `render` as a template of `ctx.plugin` in the build of the installed Kubb, so it gets the `ctx` and the JSX
 * rendering of a build on every Kubb version. `ctx` is what the template reads, with the `getResolver` of the test.
 * `plugins` names the other plugins `ctx` is read for after the build, which Kubb v6 needs to know before it.
 */
async function renderInBuild({ ctx, printer, render }: RenderInBuildOptions, plugins?: Array<string>): Promise<void> {
  const { name } = ctx.plugin
  const plugin = defineExtension({
    kind: 'plugin',
    meta: { name },
    // Kit runs an `Operations` template once, without schemas or operations in the document.
    setup: () => ({ printer, templates: [defineTemplate({ kind: 'Operations', render: (_node, templateContext) => render(templateContext) })] }),
  })()
  const setup = plugin.setup as ((options: object, ctx: unknown) => unknown) | undefined
  // Kit on v5 hands the options and files it got to `setOptions` and `injectFile`. Kit on v6 returns them.
  const setupContext = { config: { plugins: [] }, plugin: { name }, memo: ctx.memo, setOptions() {}, injectFile() {} }
  const returned = (await setup?.({}, setupContext)) as { visitor?: Visitor } | undefined

  // Kubb v6 reads the resolver from the record of the plugin. v5 asks `ctx.getResolver`, which already returns the one under test.
  const record = (ctx.memo.get('kit:records') as Map<string, { resolver: unknown }> | undefined)?.get(name)
  if (record && ctx.getResolver) record.resolver = ctx.getResolver(name) ?? record.resolver

  // Kit on v5 registers the two ends of its visitor as hooks. The first betas of v6 return the visitor from `setup`.
  const { hooks } = plugin as unknown as { hooks?: Record<string, Visitor['start']> }
  const start = returned?.visitor?.start ?? hooks?.['kubb:plugin:visit:start']
  const end = returned?.visitor?.end ?? hooks?.['kubb:plugin:visit:end']
  // Later, core runs the templates itself, so only a build renders one.
  if (!start || !end) return renderInCoreBuild({ ctx, printer, render }, plugins)

  const visitContext = { hooks: noHooks, dispatch: (_options: { result: Array<ast.FileNode> }) => {}, ...ctx }
  // Kit on v5 hands its files to `ctx.dispatch`. Kit on v6 returns them from each step of the visitor.
  const collect = (result: unknown) => {
    if (Array.isArray(result)) visitContext.dispatch({ result })
  }
  collect(await start(visitContext))
  // Without registered templates, kit on v5 takes the plugin for one that also writes schema files.
  ctx.memo.set(`${name}:templates`, undefined)
  collect(await end(visitContext))
}

/**
 * The context a template of `ctx.plugin` gets, with the `file` and `from` of the installed Kubb. `plugins` names the other
 * plugins the test reads from that context.
 */
export async function createTemplateContext(ctx: { plugin: { name: string }; memo: Memo }, plugins?: Array<string>): Promise<TemplateContext> {
  const { promise, resolve: resolveContext } = Promise.withResolvers<TemplateContext>()
  await renderInBuild(
    {
      ctx,
      render(templateContext) {
        resolveContext(templateContext)
        return null
      },
    },
    plugins,
  )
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

  // A build prints every file, also the ones `printFile` cannot, such as JSON.
  const plugin = defineExtension({ kind: 'plugin', meta: { name: 'plugin-mock' }, setup: () => ({ options: {}, files }) })()
  const { files: printed } = await createKubb({ output: { path: '.', write: false }, plugins: [plugin] }).generate({ throwOnError: true })
  const processed = new Map<string, string>()

  for (const file of files) {
    if (!file?.path || processed.has(file.path)) continue

    const text = printed.find((entry) => entry.path === file.path)!.text!
    const code = file.baseName.endsWith('.json') || !format ? text : await format(text)
    processed.set(file.path, code)

    const snapshotPath = path.join('__snapshots__', ...(pre ? [casing.camel(pre)] : []), file.baseName)
    await expect(code).toMatchFileSnapshot(snapshotPath)
  }

  return processed
}

const printer = createFilePrinter()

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

// The cast stands in for `storage`, which `Config` requires on Kubb v5 and does not have on v6.
export const testConfig = {
  root: '.',
  input: {},
  output: { path: 'test' },
  plugins: [],
  adapter: createMockedAdapter(),
} as unknown as Config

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
