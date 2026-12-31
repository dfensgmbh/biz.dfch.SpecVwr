// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the docs service, the RPC definition and the plugin entry
// (WP-26.3, feat-155), without OpenCode: the plugin is set up with a fake
// context that records the handlers of the RPC, as in the proof of concept.
// Run with `just test-plugin`.

import assert from "node:assert/strict"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import plugin from "./plugin.ts"
import { SpecVwr } from "./rpc.ts"
import { DocsService, type DocResult, type RowsResult } from "./service.ts"

const FIXTURES = fileURLToPath(new URL("../../../tests/fixtures/", import.meta.url))
const DOCS = join(FIXTURES, "reference-docs", "docs")
const ok = (r: RowsResult) => {
  assert.equal(r.status, "ok")
  return r as Extract<RowsResult, { status: "ok" }>
}

test("rows: the docs folder from the environment, all rows of the language, the languages", async () => {
  const service = new DocsService(FIXTURES, { env: { SPECMGR_DOCS_DIR: DOCS } })
  const r = ok(await service.rows())
  assert.equal(r.docsDir, DOCS)
  assert.equal(r.source, "environment")
  assert.deepEqual(r.warnings, [])
  assert.deepEqual(r.languages, ["de", "en"])
  assert.ok(r.files > 100 && r.rows.length > 100)
  assert.ok(r.rows.every((x) => x.language === "en" || x.findings.some((f) => f.kind === "missing-language")))
  assert.ok(r.ms >= 0)
  const de = ok(await service.rows("de"))
  assert.ok(de.rows.some((x) => x.language === "de"))
})

test("rows: an error of the setup is an answer, and doc then knows no path", async () => {
  const service = new DocsService(FIXTURES, { env: { SPECMGR_DOCS_DIR: DOCS } })
  const first = ok(await service.rows())
  const path = first.rows[0].path
  assert.equal(service.doc(path).status, "ok")
  const missing = new DocsService(FIXTURES, { env: { SPECMGR_DOCS_DIR: "no-such-folder" } })
  const r = await missing.rows()
  assert.equal(r.status, "setup-error")
  assert.match((r as { message: string }).message, /^✖ the docs folder is not found/)
  // The same service: after a setup error, the old index is dropped.
  const env: Record<string, string> = { SPECMGR_DOCS_DIR: DOCS }
  const changing = new DocsService(FIXTURES, { env })
  ok(await changing.rows())
  env.SPECMGR_DOCS_DIR = "no-such-folder"
  assert.equal((await changing.rows()).status, "setup-error")
  assert.equal(changing.doc(path).status, "unknown-path")
})

test("rows: another error than one of the setup is not hidden", async () => {
  const io = { isDirectory: async () => true, isFile: async () => true, readText: async () => Promise.reject(new SyntaxError("x")) }
  const service = new DocsService("/work", { env: {}, io })
  const r = await service.rows()
  // A .env file that cannot be read is an error of the setup.
  assert.equal(r.status, "setup-error")
  const broken = new DocsService("/work", { env: {}, io: { isFile: async () => { throw new TypeError("broken") } } })
  await assert.rejects(broken.rows(), TypeError)
})

test("doc: the body and the fields of a variant of the last read; no path reaches the file system", async () => {
  const service = new DocsService(FIXTURES, { env: { SPECMGR_DOCS_DIR: DOCS }, now: () => 0 })
  assert.equal(service.doc("req/en/12/x.md").status, "unknown-path")
  const r = ok(await service.rows())
  assert.equal(r.ms, 0)
  const row = r.rows.find((x) => x.path.startsWith("req/en/"))!
  const d = service.doc(row.path) as Extract<DocResult, { status: "ok" }>
  assert.deepEqual([d.status, d.uuid, d.language, d.title], ["ok", row.uuid, "en", row.title])
  assert.ok(d.body.length > 0)
  for (const bad of ["../../package.json", resolve(DOCS, row.path), `${row.path}/../${row.path}`, ""]) {
    const u = service.doc(bad)
    assert.equal(u.status, "unknown-path", bad)
    assert.match((u as { message: string }).message, /^✖ not a doc of the last read/)
  }
})

test("the RPC definition: the methods rows and doc, no method takes a folder", () => {
  const def = SpecVwr as unknown as { id: string; methods: Record<string, { input: { properties: Record<string, unknown> } }> }
  assert.equal(def.id, "specvwr")
  assert.deepEqual(Object.keys(def.methods).sort(), ["doc", "rows"])
  assert.deepEqual(Object.keys(def.methods.rows.input.properties), ["language"])
  assert.deepEqual(Object.keys(def.methods.doc.input.properties), ["path"])
})

test("the plugin registers the RPC for the location and removes it at the end", async () => {
  type Handlers = { rows: (i: unknown) => Promise<RowsResult>; doc: (i: unknown) => Promise<DocResult> }
  let handlers: Handlers | undefined
  let disposed = false
  const ctx = {
    location: { directory: join(FIXTURES, "setup", "env-docs-dir") },
    rpc: {
      register: async (definition: unknown, h: Handlers) => {
        assert.equal(definition, SpecVwr)
        handlers = h
        return { dispose: () => { disposed = true } }
      },
    },
  }
  const saved = process.env.SPECMGR_DOCS_DIR
  delete process.env.SPECMGR_DOCS_DIR
  try {
    const p = plugin as unknown as { id: string; setup: (c: typeof ctx) => Promise<() => void> }
    assert.equal(p.id, "specvwr")
    const dispose = await p.setup(ctx)
    assert.ok(handlers)
    const r = await handlers.rows({})
    assert.equal(r.status, "ok")
    assert.equal((r as { source: string }).source, ".env")
    assert.equal((await handlers.rows({ language: "de" })).status, "ok")
    assert.equal((await handlers.doc({ path: "x.md" })).status, "unknown-path")
    dispose()
    assert.ok(disposed)
  } finally {
    if (saved !== undefined) process.env.SPECMGR_DOCS_DIR = saved
  }
})
