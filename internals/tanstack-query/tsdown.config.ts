import { defineConfig, type UserConfig } from 'tsdown'

const shared: Partial<UserConfig> = {
  platform: 'node',
  sourcemap: true,
  shims: true,
  fixedExtension: false,
  deps: {
    neverBundle: [/^react/, /^@kubb\//, /^kubb\//, /@internals/],
  },
}

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: 'esm',
    dts: { tsconfig: '../../tsconfig.dts.json' },
    ...shared,
  },
  {
    entry: { index: 'src/index.ts' },
    format: 'cjs',
    dts: false,
    ...shared,
  },
])
