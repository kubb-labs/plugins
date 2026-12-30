import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

function assertMissing(error: unknown): void {
  const { code } = Object(error) as { code?: unknown }
  // `ERR_MODULE_NOT_FOUND` from an import, `MODULE_NOT_FOUND` from a `require` and from Yarn Plug'n'Play.
  if (!String(code).endsWith('MODULE_NOT_FOUND')) throw error
}

/**
 * Loads `id` the way `@kubb/adapter-oas` does. A project without `kubb` always has the adapter, but a strict package
 * manager such as Yarn Plug'n'Play does not let a plugin load the adapter's own dependencies.
 */
function loadFromAdapter(id: string): unknown {
  try {
    const adapter = createRequire(require.resolve('@kubb/adapter-oas'))
    return createRequire(adapter.resolve('@kubb/kit'))(id)
  } catch (cause) {
    assertMissing(cause)
    throw new Error('A Kubb plugin cannot find Kubb. Install `kubb`, or `@kubb/core` with `@kubb/adapter-oas`.', { cause })
  }
}

/**
 * Loads the Kubb module `id` in the version of the project. Tries each of `loaders`, then the one `@kubb/adapter-oas` uses.
 *
 * @example
 * `const kit = await importKubb('@kubb/kit', [() => import('kubb/kit'), () => import('@kubb/kit')])`
 */
export async function importKubb(id: string, loaders: ReadonlyArray<() => Promise<unknown>>): Promise<unknown> {
  for (const load of loaders) {
    try {
      return await load()
    } catch (error) {
      assertMissing(error)
    }
  }

  return loadFromAdapter(id)
}

/**
 * {@link importKubb} for the CommonJS build, which cannot wait for an import.
 */
export function requireKubb(id: string, loaders: ReadonlyArray<() => unknown>): unknown {
  for (const load of loaders) {
    try {
      return load()
    } catch (error) {
      assertMissing(error)
    }
  }

  return loadFromAdapter(id)
}
