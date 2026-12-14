import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { Hookable, createKubb } from '@kubb/core'
import { parserTs } from '@kubb/parser-ts'
import { type Config, Diagnostics, fsStorage, type KubbHooks } from 'kubb/kit'
import { expect } from 'vitest'

/**
 * A config without the keys `buildCase` sets: `root`, `parsers`, `storage` and the output `path`.
 */
export type CaseConfig = {
  input: string
  adapter?: Config['adapter']
  output?: Omit<Config['output'], 'path'>
  plugins: Array<unknown>
}

/**
 * Builds `config` in a temp folder, with its output in `./<name>` as in a project, so a path such as the one
 * `.mcp.json` holds stays the same between runs. `config.input` is relative to `root`.
 * Returns each file's text by its path relative to the output folder.
 *
 * @example
 * `const output = await buildCase(packageDir, 'queryDisabled', config)`
 */
export async function buildCase(root: string, name: string, config: CaseConfig): Promise<Map<string, string>> {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `kubb-case-${name}-`))
  const outputPath = path.join(tmpDir, name)

  try {
    const { files, diagnostics } = await createKubb(
      {
        ...config,
        root: tmpDir,
        input: path.resolve(root, config.input),
        parsers: [parserTs()],
        storage: fsStorage(),
        output: { ...config.output, path: `./${name}` },
      } as Config,
      { hooks: new Hookable<KubbHooks>() },
    ).safeBuild()

    expect(Diagnostics.hasError(diagnostics)).toBe(false)

    const output = new Map<string, string>()
    for (const file of files) {
      output.set(path.relative(outputPath, file.path).split(path.sep).join('/'), await fs.readFile(file.path, 'utf-8'))
    }

    return output
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true })
  }
}

async function listFiles(folder: string): Promise<Array<string>> {
  const entries = await fs.readdir(folder, { recursive: true, withFileTypes: true }).catch(() => [])

  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(folder, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
    .sort()
}

/**
 * Compares the generated files with the `expected` folder, within the top-level folders it holds.
 * A changed, missing or extra file fails. `vitest -u` rewrites a changed or new file.
 * A folder that does not exist yet compares every generated file.
 */
export async function expectFolder(output: Map<string, string>, expected: string): Promise<void> {
  const expectedFiles = await listFiles(expected)
  const folders = new Set(expectedFiles.map((file) => file.split('/')[0]))
  const own = [...output.keys()].filter((file) => folders.size === 0 || folders.has(file.split('/')[0])).sort()

  expect(own.length).toBeGreaterThan(0)
  // Paths that differ only in case overwrite each other on macOS and Windows.
  expect(new Set(own.map((file) => file.toLowerCase())).size).toBe(own.length)

  for (const file of own) {
    await expect(output.get(file)).toMatchFileSnapshot(path.join(expected, file))
  }

  expect(expectedFiles.filter((file) => !output.has(file))).toStrictEqual([])
}
