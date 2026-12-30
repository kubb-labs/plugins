import { namedFile } from '@internals/shared'
import { ast, casing, code, defineTemplate } from '@kubb/kit'
import { Const, File, Function } from '@kubb/renderer-jsx'
import type { PluginMsw } from '../types'

/**
 * Aggregate template enabled by `pluginMsw({ handlers: true })`. Emits a
 * `handlers.ts` file that re-exports every generated handler in operation
 * order, ready to spread into `setupServer(...handlers)` or
 * `setupWorker(...handlers)`.
 */
export const handlersOperations = defineTemplate<PluginMsw>({
  kind: ast.node.kinds.operations,
  render({ operations: nodes }, ctx) {
    const handlersName = ctx.resolver.handler.listName()
    const createHandlersName = ctx.resolver.resolveName({ key: ['handlers', 'create'], name: casing.camel(handlersName, { prefix: 'create' }) })
    const file = namedFile({ ctx, name: handlersName })

    const own = ctx.from().resolver
    const handlerRefs = nodes.map((node) => own.handler.name(node))
    const { imports } = code.join(handlerRefs)
    const handlers = handlerRefs.map((ref) => `${ref}(undefined, options)`)

    return (
      <File {...file}>
        {imports.map((imp) => (
          <File.Import key={imp.path} names={ast.file.getNames(imp)} root={file.path} path={imp.path} />
        ))}
        <Function name={createHandlersName} export params="options?: { baseURL?: string }">
          {`return [${handlers.join(', ')}] as const`}
        </Function>
        <Const name={handlersName} export>
          {`${createHandlersName}()`}
        </Const>
      </File>
    )
  },
})
