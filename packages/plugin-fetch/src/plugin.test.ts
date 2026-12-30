import { readFileSync } from 'node:fs'
import { createKubb } from '@kubb/core'
import { defineExtension, Diagnostics } from '@kubb/kit'
import { clientDependencies } from '@kubb/plugin-client'
import { describe, expect, test } from 'vitest'
import { pluginFetch } from './plugin.ts'
import type { PluginFetchOptions } from './types.ts'

function buildWith(options: PluginFetchOptions, pluginNames: Array<string>) {
  const plugins = pluginNames.map((name) => defineExtension({ kind: 'plugin', meta: { name } })())

  return createKubb({ input: './petStore.yaml', output: { path: './gen', write: false }, plugins: [...plugins, pluginFetch(options)] }).generate({
    throwOnError: false,
  })
}

describe('pluginFetch setup', () => {
  test("validator: 'zod' fails with KUBB_MISSING_DEPENDENCY when plugin-zod is not registered", async () => {
    const { diagnostics } = await buildWith({ validator: 'zod' }, ['plugin-ts'])

    expect(diagnostics).toContainEqual(
      expect.objectContaining({ code: 'KUBB_MISSING_DEPENDENCY', message: 'Plugin "plugin-zod" is required by "plugin-fetch" but not found.' }),
    )
  })

  test("validator: 'valibot' requires plugin-valibot, and not plugin-zod", async () => {
    const withoutValibot = await buildWith({ validator: 'valibot' }, ['plugin-ts', 'plugin-zod'])
    const withValibot = await buildWith({ validator: 'valibot' }, ['plugin-ts', 'plugin-valibot'])

    expect(withoutValibot.diagnostics).toContainEqual(
      expect.objectContaining({ code: 'KUBB_MISSING_DEPENDENCY', message: 'Plugin "plugin-valibot" is required by "plugin-fetch" but not found.' }),
    )
    expect(Diagnostics.hasError(withValibot.diagnostics)).toBe(false)
  })

  test("returnType: 'plain' is rejected by the Options type", () => {
    // @ts-expect-error 'plain' belongs to plugin-client, the bundled runtime does not typecheck with it
    const options: PluginFetchOptions = { returnType: 'plain' }

    expect(options).toBeDefined()
  })
})

type Manifest = {
  optionalDependencies: Array<string>
  options: Array<{ key: string; choices?: Array<{ value: unknown }> }>
}

// Keyed by the library type, so a new validator library fails typecheck until it is listed here.
const validatorLibraries: Record<Extract<PluginFetchOptions['validator'], string>, true> = { zod: true, valibot: true }

// These four share clientDependencies, so their manifests must list what it can require.
const clientPlugins = ['plugin-client', 'plugin-fetch', 'plugin-axios', 'plugin-ky']

function readManifest(name: string): Manifest {
  return JSON.parse(readFileSync(new URL(`../../${name}/kubb-extension.json`, import.meta.url), 'utf8'))
}

describe('client kubb-extension.json', () => {
  test.each(clientPlugins)('%s lists every plugin clientDependencies can require', (name) => {
    expect(readManifest(name).optionalDependencies).toEqual(expect.arrayContaining(Object.keys(clientDependencies({ validator: false }))))
  })

  test.each(clientPlugins)('%s offers every validator library as a choice', (name) => {
    const validator = readManifest(name).options.find((option) => option.key === 'validator')

    expect(validator?.choices?.map((choice) => choice.value)).toEqual(expect.arrayContaining(Object.keys(validatorLibraries)))
  })
})
