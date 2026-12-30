import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    testTimeout: 30_000,
    exclude: ['**/node_modules/**', '**/dist/**', '**/mocks/**', '**/*.bench.ts'],
    coverage: {
      exclude: [
        '**/**/plugin.ts', // exclude because we have e2e
        '**/dist/**',
        '**/mocks/**',
        '**/examples/**',
        '**/docs/**',
        '**/configs/**',
        '**/scripts/**',
        '**/index.ts',
        '**/types.ts',
        '**/jsx-runtime.ts',
        '**/bin/**',
        '**/tests/**',
        '**/coverage/**',
        '**/__snapshots__/**',
        '**/packages/*/test?(s)/**',
        '**/*.d.ts',
        'test?(s)/**',
        'test?(-*).?(c|m)[jt]s?(x)',
        '**/*{.,-}{test,spec}.?(c|m)[jt]s?(x)',
        '**/__tests__/**',
        '**/*.bench.ts',
        '**/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsdown,build}.config.*',
        '**/.rc.{?(c|m)js,yml}',
      ],
    },
  },
  resolve: {
    // Vite looks up a `#` name only in the `imports` of a package that has them, so the path in tsconfig.json is not enough.
    alias: { '#mocks': fileURLToPath(new URL('./test/mocks.ts', import.meta.url)) },
    tsconfigPaths: true,
  },
})
