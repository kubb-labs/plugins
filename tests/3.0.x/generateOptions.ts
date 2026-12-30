import type { GenerateOptions } from '@kubb/core'

// `throwOnError` is the default. It is the one option Kubb v5 and v6 share, which lets the assignment below type check
// on both.
const options = { lockfile: false, throwOnError: true }

/**
 * Options for every `generate()` call in these tests.
 *
 * Kubb v5 writes a `kubb-lock.json` unless `lockfile` is `false`. Kubb v6 has no lockfile and no such option.
 */
export const generateOptions: GenerateOptions = options
