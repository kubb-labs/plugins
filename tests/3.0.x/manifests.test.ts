import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { isRangeSubset } from 'verkit'
import { describe, expect, test } from 'vitest'

type PackageJSON = {
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  peerDependenciesMeta?: Record<string, { optional?: boolean }>
}
type Manifest = { name: string; runtimeDependencies?: Record<string, string>; compatibility?: { kubb?: string } }

// The `kubb` range of `catalog:peer` in pnpm-workspace.yaml
const peerRange = '^5.45.0 || ^6.0.0-beta.0'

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
const notRuntime = new Set(['@faker-js/faker', 'cypress', 'msw', 'typescript', '@typescript/typescript6'])

describe('Kubb version range', () => {
  // A plugin that lists `@kubb/kit` as a dependency can load another kit than the build.
  test.each(plugins.map(({ manifest, pkg }) => ({ plugin: manifest.name, manifest, pkg })))(
    '$plugin runs on the kubb the project installs',
    ({ manifest, pkg }) => {
      expect(pkg.peerDependencies?.kubb).toBe('catalog:peer')
      expect(manifest.compatibility?.kubb).toBe(peerRange)
      expect(Object.keys(pkg.dependencies ?? {}).filter((name) => name.startsWith('@kubb/') && !name.startsWith('@kubb/plugin-'))).toStrictEqual([])
    },
  )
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
      const imported = Object.keys(pkg.peerDependencies ?? {}).filter(
        (peer) => pkg.peerDependenciesMeta?.[peer]?.optional && !peer.startsWith('@kubb/') && !notRuntime.has(peer),
      )

      expect(Object.keys(manifest.runtimeDependencies ?? {}).sort()).toStrictEqual(imported.sort())
    },
  )
})
