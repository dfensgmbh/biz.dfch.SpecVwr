// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Server part of the SpecVwr proof of concept (task 13, feat-38).
// Spike B (task 46, feat-83-spike-b-reader-a1-light): the RPC "specvwr"
// reads the docs with the reader "A1 light" (reader.ts) from the docs
// folder of SpecMgr (docsdir.ts, REQ e445fab2; no plugin option) and gives
// them to the TUI part as table rows, with the warnings and the number of
// incoming and outgoing references.
// Clickable prototype (task 18, feat-131): the rows come from rows.ts (one
// row for each doc in EN, the references for the list of mockup 3), each
// call reads the docs again and says when (readAt), and the method doc
// gives the content of one doc. An error of the setup (REQ
// 31d2ae86-09f0-48bb-ab80-76c08a279afd) is an answer with setupError, so
// that the TUI part shows it (mockup 5b).

import { readdir, readFile, realpath } from "node:fs/promises"
import { join, relative, resolve, sep } from "node:path"
import { Plugin } from "@opencode/plugin"
import { findDocsDir, SetupError } from "./docsdir.ts"
import { inDocsDir, isInside, PathOutsideDocsDir } from "./paths.ts"
import { fileUuid, readDoc, splitFrontmatter, type ReadDoc } from "./reader.ts"
import { buildRows } from "./rows.ts"
import { SpecVwr } from "./rpc.ts"

async function listDocs(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((e) => e.isFile() && /\.(md|svg)$/.test(e.name) && fileUuid(e.name) !== undefined)
    .map((e) => join(e.parentPath, e.name))
    .sort()
}

const round = (ms: number) => Math.round(ms * 10) / 10

export default Plugin.define({
  id: "specvwr-poc",
  async setup(ctx) {
    const registration = await ctx.rpc.register(SpecVwr, {
      rows: async (input) => {
        const start = performance.now()
        const readAt = new Date().toISOString()
        // The docs folder as SpecMgr finds it; a folder of the input must
        // stay in it (GitHub issue #48).
        let found
        try {
          found = await findDocsDir(ctx.location.directory)
        } catch (error) {
          if (error instanceof SetupError) return { setupError: error.message, setupKind: error.kind, readAt, rows: [] }
          throw error
        }
        const dir = await inDocsDir(found.dir, ctx.location.directory, (input as { docsDir?: string }).docsDir)
        const files = await listDocs(dir)
        const listed = performance.now()
        const docs: ReadDoc[] = await Promise.all(
          files.map(async (path) => readDoc(relative(dir, path).split(sep).join("/"), await readFile(path))),
        )
        const read = performance.now()
        const rows = buildRows(docs)
        const end = performance.now()
        return {
          docsDir: dir,
          source: found.source,
          readAt,
          files: files.length,
          hidden: docs.filter((d) => d.show === "hidden").length,
          withWarnings: rows.filter((r) => r.warnings.length > 0).length,
          ms: round(end - start),
          listMs: round(listed - start),
          readMs: round(read - listed),
          indexMs: round(end - read),
          rows,
        }
      },
      // One doc by its path below the docs folder (the field file of a
      // row); the path must stay in the docs folder (GitHub issue #48).
      doc: async (input) => {
        const found = await findDocsDir(ctx.location.directory)
        const root = await realpath(found.dir)
        const requested = (input as { path: string }).path
        const target = await realpath(resolve(root, requested))
        if (!isInside(root, target)) throw new PathOutsideDocsDir(requested, root)
        const bytes = await readFile(target)
        const doc = readDoc(requested, bytes)
        const text = new TextDecoder("utf-8").decode(bytes).replace(/^\uFEFF/, "")
        const split = splitFrontmatter(text)
        const body = requested.endsWith(".svg") ? "(an SVG doc: the image is not shown in the terminal)" : typeof split === "object" ? split.body : text
        return { path: requested, fields: doc.fields, title: doc.title, language: doc.language, findings: doc.findings.map((f) => f.message), body }
      },
    })
    return () => registration.dispose()
  },
})
