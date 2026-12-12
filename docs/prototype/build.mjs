import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { build } from "vite"
import tailwind from "@tailwindcss/vite"

const root = import.meta.dirname
const src = join(root, "src")
const result = await build({
  root,
  configFile: false,
  publicDir: false,
  envDir: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  resolve: { alias: { "~": src } },
  plugins: [tailwind()],
  build: {
    write: false,
    lib: { entry: join(src, "app-shell.jsx"), formats: ["iife"], name: "Desktop" },
    minify: true,
    cssCodeSplit: false
  }
})
const outputs = [result].flat().flatMap((r) => r.output)
const bundle = outputs.find((o) => o.type === "chunk").code.replaceAll("</script", "<\\/script")
const html = await readFile(join(root, "workspace.html"), "utf8")
await writeFile(
  join(root, "desktop.html"),
  html.replace("</body>", () => "<script>" + bundle + "</script></body>")
)
console.log(join(root, "desktop.html"))
