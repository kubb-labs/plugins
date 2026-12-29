import { adapterOas } from '@kubb/adapter-oas'
import { pluginFetch } from '@kubb/plugin-fetch'
import { pluginZod } from '@kubb/plugin-zod'
import { defineConfig } from 'kubb/config'
import { customCodecs } from './codecs.ts'

export default defineConfig({
  root: '.',
  input: './petStore.yaml',
  output: {
    path: './src/gen',
    clean: true,
    barrel: false,
    format: false,
    lint: false,
    extension: { '.ts': '.ts' },
  },
  adapter: adapterOas({ server: { index: 0 } }),
  plugins: [
    pluginZod({
      // infer codec types per direction (request & params: domain -> wire, response: wire -> domain)
      inferred: 'codec',
      output: {
        path: './zod',
        barrel: false,
      },
      printer: {
        nodes: customCodecs,
      },
    }),
    pluginFetch({
      // validate every slot with zod so the codecs run on params, body, and response
      validator: {
        request: 'zod',
        params: 'zod',
        response: 'zod',
      },
      output: {
        path: './clients',
        barrel: false,
      },
    }),
  ],
})
