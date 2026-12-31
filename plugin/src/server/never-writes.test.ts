// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests that the server part never writes to the docs folder (feat-153,
// REQ-007; REQ c2f70569-d631-49ed-8d81-060b5e4334f4): the plugin reads a
// copy of the test set of feat-8 through its RPC handlers, and no file or
// folder of the project is created, changed or deleted; and no module of
// the server part imports an API that can write. Run with
// `just test-plugin`.

import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { cp, lstat, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import plugin from "./plugin.ts"
import type { DocResult, RowsResult } from "./service.ts"

const SET = fileURLToPath(new URL("../../../tests/fixtures/reference-docs/docs/", import.meta.url))
const SERVER = fileURLToPath(new URL("./", import.meta.url))

// Each file and folder below dir with its kind, size, time of the last
// change and, for a file, the SHA-256 of its content. The time of the last
// access is left out, because a read may change it.
async function snapshot(dir: string): Promise<Map<string, string>> {
  const result = new Map<string, string>()
  for (const rel of (await readdir(dir, { recursive: true })).sort()) {
    const path = join(dir, rel)
    const s = await lstat(path)
    const hash = s.isFile() ? createHash("sha256").update(await readFile(path)).digest("hex") : ""
    result.set(rel, [s.isFile() ? "file" : s.isDirectory() ? "dir" : "other", s.size, s.mtimeMs, s.mode, hash].join(" "))
  }
  return result
}

test("REQ-007: rows and doc through the RPC create, change and delete no file of the project", async () => {
  const project = await mkdtemp(join(tmpdir(), "specvwr-never-writes-"))
  const saved = process.env.SPECMGR_DOCS_DIR
  delete process.env.SPECMGR_DOCS_DIR
  try {
    await cp(SET, join(project, "docs"), { recursive: true })
    await writeFile(join(project, ".env"), "SPECMGR_DOCS_DIR=docs\n")
    const before = await snapshot(project)
    assert.ok(before.size > 100)

    type Handlers = { rows: (i: unknown) => Promise<RowsResult>; doc: (i: unknown) => Promise<DocResult> }
    let handlers: Handlers | undefined
    const ctx = {
      location: { directory: project },
      rpc: { register: async (_definition: unknown, h: Handlers) => ((handlers = h), { dispose: () => {} }) },
    }
    const dispose = await (plugin as unknown as { setup: (c: typeof ctx) => Promise<() => void> }).setup(ctx)
    assert.ok(handlers)
    for (const language of [undefined, "en", "de"]) {
      const r: RowsResult = await handlers.rows(language === undefined ? {} : { language })
      assert.equal(r.status, "ok")
      const rows: readonly { path: string }[] = (r as Extract<RowsResult, { status: "ok" }>).rows
      assert.ok(rows.length > 100)
      for (const row of rows) assert.equal((await handlers.doc({ path: row.path })).status, "ok", row.path)
    }
    for (const bad of ["../.env", "docs/x.md", "new.md"]) assert.equal((await handlers.doc({ path: bad })).status, "unknown-path")
    dispose()

    assert.deepEqual(await snapshot(project), before)
  } finally {
    if (saved !== undefined) process.env.SPECMGR_DOCS_DIR = saved
    await rm(project, { recursive: true, force: true })
  }
})

// The modules that the server part may import, and from node:fs/promises
// only the functions that read. A new import, for example writeFile,
// node:fs or node:child_process, makes this test fail, so that a change of
// REQ-007 is a decision and not an accident.
const ALLOWED: Readonly<Record<string, readonly string[] | "any">> = {
  "node:fs/promises": ["readdir", "readFile", "stat"],
  "node:path": "any",
  yaml: "any",
  "@opencode/plugin": "any",
}

test("REQ-007: no module of the server part imports an API that can write", async () => {
  const modules = (await readdir(SERVER)).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).sort()
  assert.ok(modules.includes("plugin.ts") && modules.includes("files.ts"))
  for (const file of modules) {
    const code = await readFile(join(SERVER, file), "utf8")
    assert.doesNotMatch(code, /\brequire\s*\(|\bimport\s*\(|process\.binding/, `${file}: no dynamic import`)
    const imports = [...code.matchAll(/^import\s+(?:type\s+)?(?:\{([^}]*)\}|(\w+))?[^"\n]*?(?:from\s+)?"([^"]+)"/gm)]
    // Each import statement is checked, also one that the pattern misses.
    assert.equal(imports.length, code.match(/^import\b/gm)?.length ?? 0, `${file}: an import that the test cannot read`)
    for (const m of imports) {
      const [, names, defaultName, source] = m
      if (source.startsWith("./")) continue
      const allowed = ALLOWED[source]
      assert.ok(allowed !== undefined, `${file}: the import of ${source} is not allowed`)
      if (allowed === "any") continue
      assert.equal(defaultName, undefined, `${file}: no default import of ${source}`)
      for (const name of (names ?? "").split(",").map((n) => n.trim()).filter((n) => n !== "")) {
        assert.ok(allowed.includes(name), `${file}: ${name} of ${source} is not allowed`)
      }
    }
  }
})
