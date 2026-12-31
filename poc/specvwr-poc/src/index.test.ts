// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the server part (index.ts) and the RPC definition (rpc.ts)
// without OpenCode: the plugin is set up with a fake context that records
// the handlers of the RPC, and the method "rows" is called with the test set
// of feat-8 (tests/fixtures/reference-docs/). Task 100.140 of
// feat-144-task-24-ci-code-gates: the coverage counts index.ts and rpc.ts.
// Run with Node 24: node --test src/index.test.ts

import assert from "node:assert/strict"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { after, before, test } from "node:test"
import plugin from "./index.ts"
import { SpecVwr } from "./rpc.ts"
import { VARIABLE } from "./docsdir.ts"
import { FolderNotFound, PathOutsideDocsDir } from "./paths.ts"

const DOCS = fileURLToPath(new URL("../../../tests/fixtures/reference-docs/docs/", import.meta.url))

type Rows = (input: unknown) => Promise<Record<string, unknown> & { rows: Array<Record<string, unknown>> }>

// Sets the plugin up in a project folder and returns the handler "rows" and
// the dispose function that setup returns.
async function setUp(project: string): Promise<{ rows: Rows; disposed: () => boolean; dispose: () => void }> {
  let handlers: { rows: Rows } | undefined
  let disposed = false
  const ctx = {
    location: { directory: project },
    rpc: {
      register: async (definition: unknown, h: { rows: Rows }) => {
        assert.equal(definition, SpecVwr)
        handlers = h
        return { dispose: () => { disposed = true } }
      },
    },
  }
  const p = plugin as unknown as { id: string; setup: (c: typeof ctx) => Promise<() => void> }
  const dispose = await p.setup(ctx)
  assert.ok(handlers, "the plugin registers the RPC")
  return { rows: handlers.rows, disposed: () => disposed, dispose }
}

let saved: string | undefined
let project = ""
let missing = ""

before(async () => {
  // The variable of the environment would win over the .env file.
  saved = process.env[VARIABLE]
  delete process.env[VARIABLE]
  project = await mkdtemp(join(tmpdir(), "specvwr-index-"))
  await writeFile(join(project, ".env"), `${VARIABLE}=${DOCS}\n`)
  missing = await mkdtemp(join(tmpdir(), "specvwr-index-missing-"))
  await writeFile(join(missing, ".env"), `${VARIABLE}=${join(missing, "no-such-folder")}\n`)
})

after(async () => {
  if (saved === undefined) delete process.env[VARIABLE]
  else process.env[VARIABLE] = saved
  await rm(project, { recursive: true, force: true })
  await rm(missing, { recursive: true, force: true })
})

test("rpc.ts: the RPC specvwr has the method rows with an object input", () => {
  const def = SpecVwr as unknown as { id: string; methods: Record<string, { input: { type: string; additionalProperties: boolean } }> }
  assert.equal(def.id, "specvwr")
  assert.equal(def.methods.rows.input.type, "object")
  assert.equal(def.methods.rows.input.additionalProperties, false)
})

test("index.ts: the plugin id, and setup returns a dispose function", async () => {
  assert.equal((plugin as unknown as { id: string }).id, "specvwr-poc")
  const s = await setUp(project)
  assert.equal(s.disposed(), false)
  s.dispose()
  assert.equal(s.disposed(), true)
})

test("rows: the docs folder from the .env file, the rows of the test set, the counts and the times", async () => {
  const { rows } = await setUp(project)
  const r = await rows({})
  assert.equal(r.source, ".env")
  assert.ok(typeof r.docsDir === "string" && (r.docsDir as string).length > 0)
  assert.ok((r.files as number) > 100, "the test set has some hundred files")
  assert.ok(r.rows.length > 0 && r.rows.length < (r.files as number), "hidden types are not rows")
  assert.ok((r.hidden as number) > 0, "ADR, FEAT and SYSRS docs are hidden")
  assert.equal(r.withWarnings, r.rows.filter((x) => (x.warnings as string[]).length > 0).length)
  for (const key of ["ms", "listMs", "readMs", "indexMs"]) assert.equal(typeof r[key], "number")
  const row = r.rows[0]
  for (const key of ["id", "type", "lang", "status", "version", "title", "file", "in", "out", "warnings"]) assert.ok(key in row, `a row has ${key}`)
})

test("rows: the incoming and outgoing references are counted, and a missing target gives a warning", async () => {
  const { rows } = await setUp(project)
  const r = await rows({})
  // Since the prototype (PR #132), `in` and `out` are the lists of the
  // referring and referred docs, not their numbers.
  assert.ok(r.rows.some((x) => (x.in as unknown[]).length > 0), "some doc is referred to")
  assert.ok(r.rows.some((x) => (x.out as unknown[]).length > 0), "some doc refers to another")
  assert.ok(r.rows.some((x) => (x.warnings as string[]).some((w) => /^⚠ missing doc in →/.test(w))), "a reference to a missing doc gives a warning (its text since PR #132)")
  // A doc without an id (case no-id) has no incoming references.
  assert.ok(r.rows.filter((x) => x.id === "").every((x) => (x.in as unknown[]).length === 0))
})

test("rows: a folder inside the docs folder is read; the path check rejects a folder outside (GitHub issue #48)", async () => {
  const { rows } = await setUp(project)
  const all = await rows({})
  const inside = await rows({ docsDir: join(DOCS, "req") })
  assert.ok(inside.files as number > 0 && (inside.files as number) < (all.files as number))
  await assert.rejects(rows({ docsDir: join(DOCS, "..") }), PathOutsideDocsDir)
  await assert.rejects(rows({ docsDir: tmpdir() }), PathOutsideDocsDir)
  await assert.rejects(rows({ docsDir: join(DOCS, "no-such-folder") }), FolderNotFound)
})

test("rows: a docs folder that does not exist is a setup error", async () => {
  // Since the prototype (PR #132), a setup error is an answer with the
  // message, so that the TUI part can show it, and no longer an exception.
  const { rows } = await setUp(missing)
  const r = (await rows({})) as Record<string, unknown> & { rows: unknown[] }
  assert.match(r.setupError as string, /^✖/)
  assert.equal(typeof r.setupKind, "string")
  assert.deepEqual(r.rows, [])
})
