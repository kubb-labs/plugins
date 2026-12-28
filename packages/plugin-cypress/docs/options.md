# Options

Pass these options to `pluginCypress()`. It also takes the shared [`group`](https://kubb.dev/docs/5.x/reference/plugin-options#group), [`include`](https://kubb.dev/docs/5.x/reference/plugin-options#include), [`exclude`](https://kubb.dev/docs/5.x/reference/plugin-options#exclude), [`override`](https://kubb.dev/docs/5.x/reference/plugin-options#override), and [`macros`](https://kubb.dev/docs/5.x/reference/plugin-options#macros) options with their shared defaults.

## Options overview

| Option                                                                    | Purpose                                                                                                  | Default                                          |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [`output`](https://kubb.dev/docs/5.x/reference/plugin-options#output)     | Where files are written.                                                                                 | `{ path: 'cypress', barrel: { type: 'named' } }` |
| [`baseURL`](#baseurl)                                                     | Base URL prepended to every request.                                                                     | None                                             |
| [`resolver`](https://kubb.dev/docs/5.x/reference/plugin-options#resolver) | Customize generated names and file paths. Takes one patch. `resolverCypress` adds no members of its own. | `resolverCypress`                                |

## Option details

### baseURL

Base URL that Kubb writes into each helper's request URL, so it needs no runtime setup. The adapter's server URL is not used.

|          |          |
| -------- | -------- |
| Type     | `string` |
| Required | `false`  |

| Value                            | Helper URL                                              | Resolved by                        |
| -------------------------------- | ------------------------------------------------------- | ---------------------------------- |
| None (default)                   | `` `/pets/${path.petId}` ``                             | Cypress, against its own `baseUrl` |
| `'https://staging.petstore.dev'` | `` `https://staging.petstore.dev/pets/${path.petId}` `` | The helper                         |
