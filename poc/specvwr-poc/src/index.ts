// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Server part of the SpecVwr proof of concept (task 13, feat-38).
// Spike B (task 46, feat-83-spike-b-reader-a1-light): the RPC "specvwr"
// reads the docs with the reader "A1 light" (reader.ts) from the docs
// folder of SpecMgr (docsdir.ts, REQ e445fab2; no plugin option) and gives
// them to the TUI part as table rows, with the warnings and the number of
// incoming and outgoing references.

import { readdir, readFile } from "node:fs/promises"
import { join, relative, sep } from "node:path"
import { Plugin } from "@opencode/plugin"
import { findDocsDir } from "./docsdir.ts"
import { inDocsDir } from "./paths.ts"
import { fileUuid, readDoc, type ReadDoc } from "./reader.ts"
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
        // The docs folder as SpecMgr finds it; a folder of the input must
        // stay in it (GitHub issue #48).
        const found = await findDocsDir(ctx.location.directory)
        const dir = await inDocsDir(found.dir, ctx.location.directory, (input as { docsDir?: string }).docsDir)
        const files = await listDocs(dir)
        const listed = performance.now()
        const docs: ReadDoc[] = await Promise.all(
          files.map(async (path) => readDoc(relative(dir, path).split(sep).join("/"), await readFile(path))),
        )
        const read = performance.now()
        // Index: ids of all docs (also the hidden types, for the neutral
        // marker) and the incoming references, each referring doc once.
        const ids = new Set(docs.map((d) => d.fields.id).filter((id): id is string => id !== undefined))
        const incoming = new Map<string, number>()
        for (const d of docs) for (const t of new Set(d.references.map((r) => r.target))) incoming.set(t, (incoming.get(t) ?? 0) + 1)
        const rows = docs
          .filter((d) => d.show === "row")
          .map((d) => {
            const targets = [...new Set(d.references.map((r) => r.target))]
            const missing = targets.filter((t) => !ids.has(t)).length
            const warnings = [...d.findings.map((f) => f.message), ...(missing > 0 ? [`⚠ ${missing} missing referenced doc(s)`] : [])]
            return {
              id: d.fields.id ?? "",
              type: d.fields.type ?? "",
              lang: d.language,
              status: d.fields.status ?? "",
              version: d.fields.version ?? "",
              title: d.title,
              file: d.path,
              in: d.fields.id ? (incoming.get(d.fields.id) ?? 0) : 0,
              out: targets.length,
              warnings,
            }
          })
        const end = performance.now()
        return {
          docsDir: dir,
          source: found.source,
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
    })
    return () => registration.dispose()
  },
})
