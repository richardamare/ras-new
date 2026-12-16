import { dirname, relative, resolve, sep } from "node:path"

type Source = { readonly value: unknown }
type Node = { readonly source?: Source | null }
type Report = (diagnostic: { readonly node: unknown; readonly message: string }) => void
type Context = { readonly cwd: string; readonly filename: string; readonly report: Report }

const workspacePackage = (cwd: string, file: string): string | undefined => {
  const [group, name] = relative(cwd, file).split(sep)
  return (group === "apps" || group === "packages") && name !== undefined ? `${group}/${name}` : undefined
}

const check = (context: Context, node: Node) => {
  const specifier = node.source?.value
  if (typeof specifier !== "string" || !specifier.startsWith(".")) return
  const from = workspacePackage(context.cwd, context.filename)
  const to = workspacePackage(context.cwd, resolve(dirname(context.filename), specifier))
  if (from !== undefined && from !== to) {
    context.report({
      node,
      message: `${from} reaches into ${to ?? "the repository root"} by path; import the package's exports instead`
    })
  }
}

const plugin = {
  meta: { name: "boundaries" },
  rules: {
    package: {
      create: (context: Context) => ({
        ImportDeclaration: (node: Node) => check(context, node),
        ExportNamedDeclaration: (node: Node) => check(context, node),
        ExportAllDeclaration: (node: Node) => check(context, node),
        ImportExpression: (node: Node) => check(context, node)
      })
    }
  }
}

export default plugin
