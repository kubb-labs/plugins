import { ast } from '@kubb/kit'

/**
 * Returns the names of `imp`, each marked as a type, for an import that only types use.
 *
 * @example
 * ```tsx
 * <File.Import names={asType(imp)} path={imp.path} root={file.path} />
 * ```
 */
export function asType(imp: ast.ImportNode): Array<ast.ModuleName> {
  return ast.file.getNames(imp).map((item) => ({ ...item, space: 'type' }))
}
