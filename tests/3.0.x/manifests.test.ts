import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { isRangeSubset } from 'verkit'
import { describe, expect, test } from 'vitest'

type PackageJSON = {
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  peerDependenciesMeta?: Record<string, { optional?: boolean }>
}
type Manifest = { name: string; runtimeDependencies?: Record<string, string>; compatibility: { kubb: string } }

const packagesDir = new URL('../../packages/', import.meta.url)

function readJSON<T>(url: URL): T {
  return JSON.parse(readFileSync(url, 'utf8')) as T
}

const plugins = readdirSync(packagesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(new URL(`${entry.name}/kubb-extension.json`, packagesDir)))
  .map(({ name: dir }) => ({
    manifest: readJSON<Manifest>(new URL(`${dir}/kubb-extension.json`, packagesDir)),
    pkg: readJSON<PackageJSON>(new URL(`${dir}/package.json`, packagesDir)),
  }))

const rows = plugins.flatMap(({ manifest, pkg }) =>
  Object.entries(manifest.runtimeDependencies ?? {}).map(([name, range]) => ({
    plugin: manifest.name,
    name,
    range,
    peer: pkg.peerDependencies?.[name],
    optional: pkg.peerDependenciesMeta?.[name]?.optional,
  })),
)

// Optional peers a project keeps in `devDependencies`, or that the generated code never imports
const notRuntime = new Set(['@faker-js/faker', 'cypress', 'kubb', 'msw', 'typescript', '@typescript/typescript6'])

describe('Kubb version range', () => {
  const workspace = readFileSync(new URL('../../pnpm-workspace.yaml', import.meta.url), 'utf8')
  // The `catalog` entry this repository installs, then the `peers` entry the plugins publish.
  const [installedRange, peerRange] = [...workspace.matchAll(/^ +'@kubb\/kit': (.+)$/gm)].map((match) => match[1]!)
  const kubbPackages = ['@kubb/kit', '@kubb/renderer-jsx', 'kubb']

  test('publishes one range that covers the installed Kubb', () => {
    expect(kubbPackages.map((name) => workspace.replaceAll("'", '').includes(`    ${name}: ${peerRange}\n`))).toStrictEqual([true, true, true])
    expect(isRangeSubset(installedRange!, peerRange!)).toBe(true)
  })

  test.each(plugins)('$manifest.name runs on the Kubb version of the project', ({ manifest, pkg }) => {
    expect(manifest.compatibility.kubb).toBe(peerRange)
    expect(pkg.peerDependencies).toHaveProperty(['@kubb/kit'])
    expect(kubbPackages.filter((name) => pkg.peerDependencies?.[name] && pkg.peerDependencies[name] !== 'catalog:peers')).toStrictEqual([])
    // A dependency can install the other Kubb major inside the plugin
    expect(kubbPackages.filter((name) => pkg.dependencies?.[name])).toStrictEqual([])
    // Required, `kubb` installs the CLI and Studio in a project that only uses `@kubb/core`, and Yarn warns about the others
    expect(pkg.peerDependencies).toHaveProperty('kubb')
    expect(kubbPackages.filter((name) => pkg.peerDependencies?.[name] && !pkg.peerDependenciesMeta?.[name]?.optional)).toStrictEqual([])
  })
})

describe('runtimeDependencies in kubb-extension.json', () => {
  test('finds runtime dependencies in the plugin manifests', () => {
    expect(rows.length).toBeGreaterThan(0)
  })

  test.each(rows)('$plugin lists $name $range inside its optional peer range $peer', ({ range, peer, optional }) => {
    expect(optional).toBe(true)
    expect(peer && isRangeSubset(range, peer)).toBe(true)
  })

  test.each(plugins.map(({ manifest, pkg }) => ({ plugin: manifest.name, manifest, pkg })))(
    '$plugin lists every optional peer its generated code imports',
    ({ manifest, pkg }) => {
      const imported = Object.keys(pkg.peerDependencies ?? {}).filter((peer) => !peer.startsWith('@kubb/') && !notRuntime.has(peer))

      expect(Object.keys(manifest.runtimeDependencies ?? {}).sort()).toStrictEqual(imported.sort())
    },
  )
})
