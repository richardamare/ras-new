import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

type Report = (diagnostic: { readonly node: unknown; readonly message: string }) => void
type Context = { readonly cwd: string; readonly report: Report }

const status = (text: string): string | undefined => /^---\n[\s\S]*?^status: (\S+)$/m.exec(text)?.[1]

const markdown = (dir: string): ReadonlyArray<string> => readdirSync(dir).filter((name) => name.endsWith(".md"))

const adrProblems = (cwd: string): ReadonlyArray<string> => {
  const adr = join(cwd, "docs/adr")
  const drafts = join(cwd, "docs/drafts")
  const problems: Array<string> = []
  for (const name of markdown(adr)) {
    const text = readFileSync(join(adr, name), "utf8")
    const number = /^(\d{4})-[a-z0-9-]+\.md$/.exec(name)?.[1]
    if (number === undefined) problems.push(`docs/adr/${name}: name must be NNNN-slug.md`)
    if (status(text) !== "accepted") problems.push(`docs/adr/${name}: status must be accepted`)
    if (number !== undefined && !text.includes(`\n# ADR-${number}: `)) {
      problems.push(`docs/adr/${name}: heading must start with "# ADR-${number}: "`)
    }
  }
  for (const name of markdown(drafts)) {
    if (/^\d/.test(name)) problems.push(`docs/drafts/${name}: a draft has no number`)
    if (status(readFileSync(join(drafts, name), "utf8")) !== "proposed") {
      problems.push(`docs/drafts/${name}: status must be proposed`)
    }
  }
  return problems
}

const plugin = {
  meta: { name: "ras" },
  rules: {
    "adr-status": {
      create: (context: Context) => ({
        Program: (node: unknown) => {
          for (const message of adrProblems(context.cwd)) context.report({ node, message })
        }
      })
    }
  }
}

export default plugin
