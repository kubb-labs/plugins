import type { ast } from '@kubb/kit'

/** The server at `index`, else the first one. */
export function getServer({ servers, index = 0 }: { servers: ReadonlyArray<ast.InputServer> | undefined; index?: number }): ast.InputServer | undefined {
  return servers?.[index] ?? servers?.[0]
}

/** Named servers by name. The first server with a name wins. */
export function groupServersByName(servers: ReadonlyArray<ast.InputServer> | undefined): Map<string, ast.InputServer> {
  const named = new Map<string, ast.InputServer>()
  for (const server of servers ?? []) if (server.name && !named.has(server.name)) named.set(server.name, server)
  return named
}
