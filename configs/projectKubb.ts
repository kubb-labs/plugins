import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import type { Rolldown } from 'tsdown'

// Each Kubb module the plugins import, with the entry of `kubb` that exports the same module.
const kubbEntries: Record<string, string> = {
  '@kubb/kit': 'kubb/kit',
  '@kubb/renderer-jsx': 'kubb/jsx',
  '@kubb/renderer-jsx/jsx-runtime': 'kubb/jsx/jsx-runtime',
}
const loader = fileURLToPath(new URL('../internals/utils/src/loadKubb.ts', import.meta.url))
const prefix = '\0project-kubb:'

async function getExportNames(id: string): Promise<Array<string>> {
  const file = createRequire(path.resolve('package.json')).resolve(id)
  const names = Object.keys(await import(pathToFileURL(file).href))

  return names.filter((name) => name !== 'default' && name !== 'module.exports')
}

function codePlugin(format: Rolldown.ModuleFormat): Rolldown.Plugin {
  const [load, call] = format === 'cjs' ? ['requireKubb', 'require'] : ['await importKubb', 'import']

  return {
    name: 'project-kubb',
    resolveId: {
      order: 'pre',
      handler(source, importer) {
        if (!(source in kubbEntries) || importer?.startsWith(prefix)) return null

        return { id: `${prefix}${source}`, moduleSideEffects: false }
      },
    },
    async load(id) {
      if (!id.startsWith(prefix)) return null
      const source = id.slice(prefix.length)
      const names = await getExportNames(source)

      return [
        `import { importKubb, requireKubb } from ${JSON.stringify(loader)}`,
        `const kubb = ${load}('${source}', [() => ${call}('${kubbEntries[source]}'), () => ${call}('${source}')])`,
        ...names.map((name) => `export const ${name} = kubb.${name}`),
      ].join('\n')
    },
    moduleParsed({ id, importedIds }) {
      const direct = !id.startsWith(prefix) && importedIds.find((imported) => imported in kubbEntries)
      if (direct)
        this.error(`${id} imports "${direct}" directly, so the plugin fails where a package manager hides that package. Keep it out of \`neverBundle\`.`)
    },
  }
}

const declarationPlugin: Rolldown.Plugin = {
  name: 'project-kubb-declarations',
  renderChunk: (code) => ({
    code: Object.keys(kubbEntries).reduce((result, id) => result.replaceAll(`"${id}"`, `"#${id.slice(1)}"`), code),
    map: null,
  }),
}

/**
 * Lets a published plugin run on the Kubb version of the project, in every package manager and without extra installs.
 *
 * The source imports `@kubb/kit`. As a dependency, that can be the other Kubb major. As a required peer, Yarn Plug'n'Play
 * needs it in the project itself. So the built code loads it through the `kubb` of the project, or else on its own.
 * The declarations do the same through `imports` in the `package.json` of the plugin.
 */
export function projectKubb({
  options,
  format,
  declarations,
}: {
  options: Rolldown.InputOptions
  format: Rolldown.ModuleFormat
  declarations: boolean
}): Rolldown.InputOptions {
  // Last, since the declaration build adds some of its imports while it renders.
  if (declarations) return { ...options, plugins: [options.plugins, declarationPlugin] }

  // Drops the exports of Kubb that the plugin does not use.
  return { ...options, treeshake: { propertyReadSideEffects: false }, plugins: [codePlugin(format), options.plugins] }
}
