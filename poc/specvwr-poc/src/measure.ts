// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Measurements of the SpecVwr proof of concept (task 13, feat-38) for the
// questions of TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1:
// 1 (A1: read and parse all docs, find the UUIDs in the free text),
// 3 (A3: one `specmgr lint` call for one doc),
// 4 (B1 own data structures against B2 SQLite in memory: build, search,
// filter, sort). The index stays in memory and is never written to disk.

import { execFile } from "node:child_process"
import { readdir, readFile } from "node:fs/promises"
import { dirname, join, sep } from "node:path"

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g

export interface Doc {
  readonly path: string
  readonly id: string
  readonly type: string
  readonly status: string
  readonly title: string
  readonly body: string
  readonly refs: readonly string[]
}

const ms = (start: number) => Math.round((performance.now() - start) * 10) / 10

export function parse(path: string, text: string): Doc {
  let id = ""
  let type = ""
  let status = ""
  let body = text
  const fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)
  if (fm) {
    body = text.slice(fm[0].length)
    for (const line of fm[1].split(/\r?\n/)) {
      const kv = /^(id|type|status):\s*['"]?([^'"]*)['"]?\s*$/.exec(line)
      if (kv?.[1] === "id") id = kv[2]
      if (kv?.[1] === "type") type = kv[2]
      if (kv?.[1] === "status") status = kv[2]
    }
  }
  const title = /^# (.+)$/m.exec(body)?.[1].trim() ?? ""
  const refs = [...new Set(body.match(UUID) ?? [])].filter((u) => u !== id)
  return { path, id, type, status, title, body, refs }
}

function lint(command: string, args: string[], cwd: string): Promise<{ ms: number; ok: boolean; output: string }> {
  const start = performance.now()
  return new Promise((done) => {
    // PYTHONUTF8: on Windows, specmgr fails with UnicodeEncodeError when it
    // prints a symbol (for example ✗) to a pipe (measured 2026-12-16).
    execFile(command, args, { timeout: 60000, cwd, env: { ...process.env, PYTHONUTF8: "1" } }, (error, stdout, stderr) =>
      done({ ms: ms(start), ok: !error, output: `${stdout}${stderr}`.slice(-400) }),
    )
  })
}

export async function measure(docsDir: string, lintDoc: boolean): Promise<Record<string, unknown>> {
  const result: Record<string, unknown> = { docsDir, platform: process.platform, arch: process.arch }
  const total = performance.now()

  // A1: list, read and parse.
  let t = performance.now()
  const entries = await readdir(docsDir, { withFileTypes: true, recursive: true })
  const files = entries.filter((e) => e.isFile() && e.name.endsWith(".md")).map((e) => join(e.parentPath, e.name)).sort()
  result.a1ListMs = ms(t)
  t = performance.now()
  const texts = await Promise.all(files.map((f) => readFile(f, "utf8")))
  result.a1ReadMs = ms(t)
  t = performance.now()
  const docs = texts.map((text, i) => parse(files[i], text))
  result.a1ParseMs = ms(t)
  result.docs = docs.length
  result.refs = docs.reduce((n, d) => n + d.refs.length, 0)
  result.withoutId = docs.filter((d) => !d.id).length

  // B1: own data structures.
  t = performance.now()
  const byId = new Map(docs.map((d) => [d.id, d]))
  const incoming = new Map<string, string[]>()
  for (const d of docs) for (const r of d.refs) incoming.set(r, [...(incoming.get(r) ?? []), d.id])
  result.b1BuildMs = ms(t)
  t = performance.now()
  const b1Search = docs.filter((d) => d.title.toLowerCase().includes("lorem") || d.body.toLowerCase().includes("postgresql"))
  result.b1SearchMs = ms(t)
  t = performance.now()
  const b1Filter = docs.filter((d) => d.type === "req" && d.status === "draft")
  result.b1FilterMs = ms(t)
  t = performance.now()
  const b1Sorted = [...docs].sort((a, b) => a.title.localeCompare(b.title))
  result.b1SortMs = ms(t)
  result.b1Hits = { search: b1Search.length, filter: b1Filter.length, sorted: b1Sorted.length, ids: byId.size, incoming: incoming.size }
  // References to docs that are not in the folder (warning, REQ 19241fc9).
  result.b1MissingRefs = docs.reduce((n, d) => n + d.refs.filter((r) => !byId.has(r)).length, 0)
  // Languages from the sharded layout docs/<type>/<language>/<2-hex>/<file>.
  const langs = new Map<string, number>()
  for (const d of docs) {
    const parts = d.path.split(sep)
    const lang = parts.length >= 3 ? parts[parts.length - 3] : "?"
    langs.set(lang, (langs.get(lang) ?? 0) + 1)
  }
  result.languages = Object.fromEntries(langs)

  // B2: SQLite in memory (bun:sqlite is part of the Bun runtime of OpenCode).
  try {
    t = performance.now()
    const { Database } = await import("bun:sqlite")
    result.b2ImportMs = ms(t)
    t = performance.now()
    const db = new Database(":memory:")
    db.run("CREATE TABLE doc (id TEXT PRIMARY KEY, type TEXT, status TEXT, title TEXT, path TEXT)")
    db.run("CREATE TABLE ref (src TEXT, dst TEXT)")
    db.run("CREATE INDEX ref_dst ON ref (dst)")
    db.run("CREATE VIRTUAL TABLE doc_fts USING fts5 (id UNINDEXED, title, body)")
    const insDoc = db.prepare("INSERT OR IGNORE INTO doc VALUES (?, ?, ?, ?, ?)")
    const insRef = db.prepare("INSERT INTO ref VALUES (?, ?)")
    const insFts = db.prepare("INSERT INTO doc_fts VALUES (?, ?, ?)")
    db.transaction(() => {
      for (const d of docs) {
        insDoc.run(d.id || d.path, d.type, d.status, d.title, d.path)
        insFts.run(d.id || d.path, d.title, d.body)
        for (const r of d.refs) insRef.run(d.id, r)
      }
    })()
    result.b2BuildMs = ms(t)
    t = performance.now()
    const b2Search = db.query("SELECT id FROM doc_fts WHERE doc_fts MATCH 'lorem OR postgresql'").all()
    result.b2SearchMs = ms(t)
    t = performance.now()
    const b2Filter = db.query("SELECT id FROM doc WHERE type = 'req' AND status = 'draft'").all()
    result.b2FilterMs = ms(t)
    t = performance.now()
    const b2Sorted = db.query("SELECT id FROM doc ORDER BY title").all()
    result.b2SortMs = ms(t)
    result.b2Hits = { search: b2Search.length, filter: b2Filter.length, sorted: b2Sorted.length }
    db.close()
  } catch (error) {
    result.b2Error = String(error)
  }

  result.totalMs = ms(total)

  // A3: one specmgr lint call for one doc (only when asked; it starts uvx).
  // The CLI needs the extra [mcp] (without it, typer is missing), and the
  // file must be a doc in the sharded layout (not README.md); specmgr finds
  // the docs folder from its working folder (the parent of docsDir).
  const doc = docs.find((d) => d.id && d.type === "req")
  if (lintDoc && doc) {
    result.a3Lint = await lint("uvx", ["--from", "biz-dfch-specmgr[mcp]==0.40.0", "specmgr", "lint", doc.path], dirname(docsDir))
  }
  return result
}
