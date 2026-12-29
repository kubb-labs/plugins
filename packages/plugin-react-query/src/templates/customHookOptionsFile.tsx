import fs from 'node:fs'
import path from 'node:path'

import { ast } from '@internals/ast'
import { namedFile } from '@internals/shared'
import { hookFileName } from '@internals/tanstack-query'
import { defineTemplate } from '@kubb/kit'
import { File, Function } from '@kubb/renderer-jsx'
import type { PluginReactQuery } from '../types'
import { getHookVariants } from './hookOptions.tsx'

const scriptExtension = /\.[cm]?[jt]sx?$/
const moduleExtensions = ['.ts', '.tsx', '.js', '.jsx', '/index.ts']

function hasModule(filePath: string): boolean {
  const modulePath = filePath.replace(scriptExtension, '')
  return moduleExtensions.some((extension) => fs.existsSync(`${modulePath}${extension}`))
}

function isInside({ folder, filePath }: { folder: string; filePath: string }): boolean {
  const relativePath = path.relative(folder, filePath)
  return relativePath !== '..' && !relativePath.startsWith(`..${path.sep}`) && !path.isAbsolute(relativePath)
}

function toBaseName(filePath: string): `${string}.${string}` {
  return path.basename(filePath) as `${string}.${string}`
}

function toRelativePath({ from, to }: { from: string; to: string }): string {
  const relativePath = path.relative(path.dirname(from), to).split(path.sep).join('/')
  return relativePath.startsWith('.') ? relativePath : `./${relativePath}`
}

/**
 * Scaffolds the user-editable `useCustomHookOptions` file when
 * `pluginReactQuery({ customOptions: { ... }, hooks: true })` is configured. The file is
 * only created when it does not already exist, so user edits persist across
 * regeneration, and only when `importPath` resolves inside the plugin's output folder.
 * `output.clean` removes the edits, so with it every build writes the file.
 *
 * With `group`, one folder holds the starter file and the other folders re-export it.
 */
export const customHookOptionsFileOperations = defineTemplate<PluginReactQuery>({
  kind: ast.node.kinds.operations,
  render({ operations: nodes }, ctx) {
    const { config, resolver, root } = ctx
    const { output, customOptions, query, hooks } = ctx.options

    // The starter file imports the `HookOptions` type, which is only generated alongside the hooks.
    if (!customOptions || !hooks) return null

    const { importPath, name } = customOptions
    const hookOptionsName = resolver.hook.optionsName()
    const customHookOptionsName = resolver.hook.customOptionsName()

    const reactQueryImportPath = query ? query.importPath : '@tanstack/react-query'

    const outputPath = path.resolve(root, output.path)
    const outputDir = output.mode === 'directory' ? outputPath : path.dirname(outputPath)

    const fileName = scriptExtension.test(importPath) ? importPath : `${importPath}.ts`
    const hookNodes = nodes.filter((node) => getHookVariants({ ctx, node }).length > 0)
    const folders = (hookNodes.length > 0 ? hookNodes : nodes.slice(0, 1)).map((node) =>
      path.dirname(ctx.file(node, { name: hookFileName({ resolver, node }) }).path),
    )

    // Every `group` folder resolves a relative `importPath` to a module of its own.
    const [first = outputDir, ...others] = importPath.startsWith('.') ? folders : folders.slice(0, 1)
    const modulePaths = [...new Set([first, ...others].map((folder) => path.resolve(folder, fileName)))]
      // `importPath` bypasses the resolver's output-folder guard, so apply the same boundary here.
      // A module outside the output folder belongs to the user, who creates it themselves.
      .filter((modulePath) => isInside({ folder: outputDir, filePath: modulePath }))

    // `output.clean` removes a module inside the output root during this build, so it has to be written again.
    const isKept = (modulePath: string) => hasModule(modulePath) && !(config.output.clean && isInside({ folder: root, filePath: modulePath }))
    const starterPath = modulePaths.find(isKept) ?? modulePaths[0]
    const missingPaths = modulePaths.filter((modulePath) => !isKept(modulePath))
    if (!starterPath || missingPaths.length === 0) return null

    // Same path `hookOptionsOperations` writes the type to, so the import resolves without a root barrel.
    const hookOptionsPath = namedFile({ ctx, name: hookOptionsName }).path.replace(/[^/\\]+\.ts$/, `${hookOptionsName}.ts`)

    return (
      <>
        {missingPaths.includes(starterPath) && (
          <File baseName={toBaseName(starterPath)} path={starterPath}>
            <File.Import
              names={[
                { name: 'useQueryClient', space: 'value' },
                { name: 'QueryClient', space: 'type' },
              ]}
              path={reactQueryImportPath}
            />
            <File.Import names={[{ name: hookOptionsName, space: 'type' }]} root={starterPath} path={hookOptionsPath} />
            <Function name={customHookOptionsName} params="{ queryClient }: { queryClient: QueryClient }" returnType={`Partial<${hookOptionsName}>`}>
              {`return {
              // TODO: Define custom hook options here
              // Example:
              // useUpdatePet: {
              //   onSuccess: () => {
              //     void queryClient.invalidateQueries({ queryKey: ['pet'] })
              //   }
              // }
            }`}
            </Function>
            <Function
              name={name}
              generics={`T extends keyof ${hookOptionsName}`}
              params="{ hookName, operationId }: { hookName: T, operationId: string }"
              returnType={`${hookOptionsName}[T]`}
              export
            >
              {`const queryClient = useQueryClient()
            const customOptions = ${customHookOptionsName}({ queryClient })
            return customOptions[hookName] ?? {}`}
            </Function>
          </File>
        )}
        {missingPaths
          .filter((modulePath) => modulePath !== starterPath)
          .map((modulePath) => (
            <File key={modulePath} baseName={toBaseName(modulePath)} path={modulePath}>
              <File.Export names={[{ name, space: 'value' }]} path={toRelativePath({ from: modulePath, to: starterPath })} />
            </File>
          ))}
      </>
    )
  },
})
