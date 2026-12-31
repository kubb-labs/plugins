import path from 'node:path'
import { createFilePrinter, createKubb } from '@kubb/core'
import type { Adapter, AdapterType, Config, NormalizedPlugin, PluginType, PrinterFactory, Template, TemplateContext } from '@kubb/kit'
import { ast, casing, defineExtension, defineTemplate, Diagnostics } from '@kubb/kit'
import type { Options } from 'prettier'
import { format as prettierFormat } from 'prettier'
import pluginTypescript from 'prettier/plugins/typescript'
import { expect } from 'vitest'

/**
 * A plugin for template tests. It carries the `resolver` and `macros` the render helpers read,
 * whatever fields the installed `NormalizedPlugin` has.
 */
export type MockedPlugin<TOptions extends PluginType = PluginType> = NormalizedPlugin<TOptions> & {
  resolver?: TOptions['resolver']
  macros?: Array<ast.Macro>
}

/**
 * The other plugins and the schemas a template test renders with, and the files it rendered.
 */
export type MockedPluginDriver = {
  getPlugin: (pluginName: string) => MockedPlugin | undefined
  getResolver: (pluginName: string) => unknown
  fileManager: { files: Array<ast.FileNode> }
  input?: { node: ast.InputNode; document: unknown; sources: Array<string> | undefined } | null
}

/**
 * Creates a driver for template tests. `getPlugin` and `getResolver` return `plugin` and its resolver for any name.
 */
export function createMockedPluginDriver({ plugin }: { name?: string; plugin?: MockedPlugin; config?: Config } = {}): MockedPluginDriver {
  return {
    getPlugin: () => plugin,
    getResolver: () => plugin?.resolver,
    fileManager: { files: [] },
  }
}

/**
 * Creates an adapter whose `parse` returns `{ node }` with an empty `InputNode` unless `parse` is set.
 */
export function createMockedAdapter<TOptions extends AdapterType = AdapterType>({ parse }: { parse?: Adapter<TOptions>['parse'] } = {}): Adapter<TOptions> {
  return {
    name: 'oas',
    meta: { name: 'oas' },
    options: {},
    parse: parse ?? (async () => ({ node: ast.factory.createInput(), document: null })),
    validate: async () => {},
  } as unknown as Adapter<TOptions>
}

export type MockedPluginOptions<TOptions extends PluginType> = {
  name: TOptions['name']
  options: TOptions['resolvedOptions']
  resolver?: TOptions['resolver']
  macros?: Array<ast.Macro>
}

/**
 * Creates a plugin with the given name, options, resolver and macros.
 */
export function createMockedPlugin<TOptions extends PluginType = PluginType>(params: MockedPluginOptions<TOptions>): MockedPlugin<TOptions> {
  return { ...params } as unknown as MockedPlugin<TOptions>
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

// The plugins a template in this repository can read. A build has to know them before it renders.
const pluginNames = ['plugin-ts', 'plugin-zod', 'plugin-valibot', 'plugin-faker', 'plugin-axios', 'plugin-fetch', 'plugin-ky', 'plugin-client']

function definePlugin({ name, setup }: { name: string; setup: () => object }): NormalizedPlugin {
  return defineExtension({ kind: 'plugin', meta: { name }, setup } as Parameters<typeof defineExtension>[0])() as NormalizedPlugin
}

/**
 * Renders a template for a node, or for every operation with an `'Operations'` template, in a build with the plugins of
 * `driver`. The files land on `driver.fileManager`, and the operations reach `render` as one `OperationsNode`.
 */
export async function renderTemplate<TOptions extends PluginType>(
  template: Template<TOptions>,
  node: ast.SchemaNode | ast.OperationNode | Array<ast.OperationNode>,
  { config, adapter, driver, plugin, options, resolver, printer, meta }: RenderTemplateOptions<TOptions>,
): Promise<void> {
  const macros = plugin.macros ?? []
  const transform = <TNode extends ast.SchemaNode | ast.OperationNode>(item: TNode): TNode => (macros.length ? ast.macro.apply(item, macros) : item)
  const input = Array.isArray(node) ? ast.factory.createOperations({ operations: node.map(transform) }) : transform(node)
  const render = template.render as (node: unknown, ctx: TemplateContext) => ReturnType<Template['render']>

  const others = pluginNames.flatMap((name) => {
    const other = name === plugin.name ? undefined : driver.getPlugin(name)
    if (!other) return []

    const provides = name === 'plugin-ts' ? { types: { resolver: (own: unknown) => own } } : undefined
    return [definePlugin({ name, setup: () => ({ options: other.options, resolver: driver.getResolver(name), provides }) })]
  })
  const own = definePlugin({
    name: plugin.name,
    setup: () => ({
      options,
      resolver,
      printer,
      // Kubb runs an `Operations` template once, also for a document without operations.
      templates: [defineTemplate({ kind: 'Operations', render: (_node, ctx) => render(input, ctx) })],
    }),
  })

  const { files, diagnostics } = await createKubb({
    ...config,
    input: config.input || {},
    // A test without an `input` pins the banner without a `Source:` line.
    output: { ...config.output, write: false, barrel: false, defaultBanner: config.input ? 'full' : 'simple' },
    adapter: {
      ...adapter,
      parse: async () => ({ node: ast.factory.createInput({ schemas: driver.input?.node.schemas ?? [], meta }), document: null }),
    },
    plugins: [...others, own],
  } as unknown as Config).generate({ throwOnError: false })

  const problem = diagnostics.find((diagnostic) => 'severity' in diagnostic && diagnostic.severity === 'error')
  if (problem) throw new Diagnostics.Error(problem as ConstructorParameters<typeof Diagnostics.Error>[0])

  driver.fileManager.files.push(...files)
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
