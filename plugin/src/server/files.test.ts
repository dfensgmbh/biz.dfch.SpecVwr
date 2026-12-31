// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the listing and reading of the doc files (WP-26.1, feat-153):
// each file on its own (spike B, finding 12) and a limit of files at the
// same time (finding 15). Run with `just test-plugin`.

import assert from "node:assert/strict"
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { listDocs, READ_LIMIT, readDocs } from "./files.ts"

const SET = fileURLToPath(new URL("../../../tests/fixtures/reference-docs/docs/", import.meta.url))
const ID = "12682c70-07ab-4469-ad29-2d5c115e2ed3"
const doc = `---\nid: ${ID}\ntype: req\nversion: 1.0.0\n---\n\n# T\n`

test("listDocs: only .md and .svg files with a UUID at the start, sorted, with / as separator", async () => {
  const dir = await mkdtemp(join(tmpdir(), "specvwr-files-"))
  try {
    await mkdir(join(dir, "req", "en", "12"), { recursive: true })
    await writeFile(join(dir, "req", "en", "12", `${ID}-t.md`), doc)
    await writeFile(join(dir, "req", "en", "12", `${ID}-t.txt`), doc)
    await writeFile(join(dir, "README.md"), "# x\n")
    await writeFile(join(dir, `${ID}.svg`), "<svg/>")
    assert.deepEqual(await listDocs(dir), [`${ID}.svg`, `req/en/12/${ID}-t.md`])
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test("readDocs: the test set of feat-8 is read without an error and in the order of the list", async () => {
  const files = await listDocs(SET)
  // The test set in the repository has about 200 files.
  assert.ok(files.length > 100)
  const docs = await readDocs(SET, files)
  assert.deepEqual(
    docs.map((d) => d.path),
    files,
  )
  assert.equal(docs.filter((d) => d.findings.some((f) => f.kind === "not-readable")).length, 0)
})

test("readDocs: a file that cannot be read is a row with a warning, the others are read", async () => {
  const files = [`req/en/12/${ID}-a.md`, `req/en/12/${ID}-b.md`, `${ID}-c.md`]
  const read = async (path: string) => {
    if (path.includes("-b.md")) throw Object.assign(new Error("denied"), { code: "EACCES" })
    if (path.includes("-c.md")) throw new Error("locked")
    return new TextEncoder().encode(doc)
  }
  const docs = await readDocs("/docs", files, 2, read)
  assert.deepEqual(
    docs.map((d) => [d.show, d.findings.map((f) => f.kind)]),
    [
      ["row", []],
      ["row", ["not-readable"]],
      ["row", ["outside-layout", "not-readable"]],
    ],
  )
  assert.equal(docs[1].findings[0].message, "⚠ the file cannot be read: EACCES")
  assert.equal(docs[1].language, "en")
  assert.match(docs[2].findings[1].message, /locked/)
})

test("readDocs: at most limit files are read at the same time", async () => {
  const files = Array.from({ length: 50 }, (_, i) => `req/en/12/${ID}-${i}.md`)
  let open = 0
  let most = 0
  const read = async () => {
    open++
    most = Math.max(most, open)
    await new Promise((resolve) => setTimeout(resolve, 1))
    open--
    return new TextEncoder().encode(doc)
  }
  const docs = await readDocs("/docs", files, 7, read)
  assert.equal(docs.length, 50)
  assert.equal(most, 7)
  assert.ok(READ_LIMIT >= 1 && READ_LIMIT < 1024)
})

test("readDocs: no files, and a limit that is not a positive integer", async () => {
  assert.deepEqual(await readDocs("/docs", []), [])
  await assert.rejects(readDocs("/docs", [], 0), RangeError)
  await assert.rejects(readDocs("/docs", [], 1.5), RangeError)
})
