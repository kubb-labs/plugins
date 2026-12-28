import { defineConfig } from 'oxlint'

// A config of its own, because `typeAware` also turns on the type-aware rules that `oxlint.config.ts` does not use.
export default defineConfig({
  plugins: ['typescript'],
  categories: { correctness: 'off' },
  options: { typeAware: true },
  ignorePatterns: [
    '**/dist/**',
    // Generated code.
    'examples/*/src/**',
    '**/__snapshots__/**',
    // Tests also cover the deprecated APIs, which work until v6.
    '**/*.test.ts',
    '**/*.test.tsx',
    // Holds only the deprecated exports of the plugin.
    'packages/plugin-client/src/deprecated.ts',
  ],
  rules: {
    'typescript/no-deprecated': [
      'error',
      {
        // Our own deprecated exports and options, which the plugins support until v6. The first two come from `@internals/tanstack-query`.
        allow: ['Transformer', 'cursorParam', { from: 'file', name: ['DeprecatedTsNode', 'Options', 'ResolvedOptions', 'setupClient'] }],
      },
    ],
  },
})
