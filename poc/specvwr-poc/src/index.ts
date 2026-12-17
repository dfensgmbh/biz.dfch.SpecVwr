// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Server part of the SpecVwr proof of concept (task 13, feat-38).
// Step 2: reads the docs (variant A1: SpecVwr parses the Markdown files
// itself) and gives them to the TUI part through the RPC "specvwr".
// Only the frontmatter fields id and type and the H1 title are read.

import { readdir, readFile } from "node:fs/promises"
import { join, relative, resolve, sep } from "node:path"
import { Plugin } from "@opencode/plugin"
import { measure, parse } from "./measure.ts"
import { SpecVwr, type DocInfo } from "./rpc.ts"

async function listMarkdown(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((e) => e.isFile() && e.name.endsWith(".md"))
    .map((e) => join(e.parentPath, e.name))
    .sort()
}

function parseDoc(text: string, file: string): DocInfo {
  let id = ""
  let type = ""
  let body = text
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)
  if (match) {
    body = text.slice(match[0].length)
    for (const line of match[1].split(/\r?\n/)) {
      const kv = /^(id|type):\s*['"]?([^'"]*)['"]?\s*$/.exec(line)
      if (kv?.[1] === "id") id = kv[2]
      if (kv?.[1] === "type") type = kv[2]
    }
  }
  const title = /^# (.+)$/m.exec(body)?.[1].trim() ?? ""
  return { file, id, type, title }
}

export default Plugin.define({
  id: "specvwr-poc",
  async setup(ctx) {
    const docsDir = resolve(ctx.location.directory, String(ctx.options.docsDir ?? "docs"))
    const registration = await ctx.rpc.register(SpecVwr, {
      docs: async (input) => {
        const limit = (input as { limit?: number }).limit ?? 10
        const files = await listMarkdown(docsDir)
        const docs: DocInfo[] = []
        for (const path of files.slice(0, limit)) {
          docs.push(parseDoc(await readFile(path, "utf8"), relative(docsDir, path)))
        }
        return { docsDir, total: files.length, docs }
      },
      rows: async (input) => {
        // Step 3 (C1): all docs of a folder as table rows; the title is
        // passed raw, so the table shows what it does with escape sequences.
        const start = performance.now()
        const dir = resolve(ctx.location.directory, (input as { docsDir?: string }).docsDir ?? docsDir)
        const files = await listMarkdown(dir)
        const rows = []
        for (const path of files) {
          const d = parse(path, await readFile(path, "utf8"))
          const parts = relative(dir, path).split(sep)
          rows.push({ id: d.id, type: d.type, lang: parts.length >= 3 ? parts[parts.length - 3] : "", status: d.status, title: d.title, file: relative(dir, path) })
        }
        return { docsDir: dir, ms: Math.round(performance.now() - start), rows }
      },
      measure: async (input) => {
        const { docsDir: dir, lint } = input as { docsDir: string; lint?: boolean }
        return await measure(resolve(ctx.location.directory, dir), lint ?? false)
      },
    })
    return () => registration.dispose()
  },
})
