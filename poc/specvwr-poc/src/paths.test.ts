// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the path check of the RPC (GitHub issue #48). Run with Node 24:
// node --test poc/specvwr-poc/src/paths.test.ts

import assert from "node:assert/strict"
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, before, test } from "node:test"
import { FolderNotFound, inDocsDir, isInside, PathOutsideDocsDir } from "./paths.ts"

let work = ""
let docs = ""
let outside = ""

before(async () => {
  work = await mkdtemp(join(tmpdir(), "specvwr-paths-"))
  docs = join(work, "project", "docs")
  outside = join(work, "secret")
  await mkdir(join(docs, "req", "en"), { recursive: true })
  await mkdir(join(work, "project", "docs-other"), { recursive: true })
  await mkdir(join(docs, "..x"), { recursive: true })
  await mkdir(outside, { recursive: true })
  await writeFile(join(outside, "secret.md"), "# secret\n")
})

after(async () => {
  await rm(work, { recursive: true, force: true })
})

test("isInside: the root and its subfolders are inside", () => {
  assert.equal(isInside("/a/docs", "/a/docs"), true)
  assert.equal(isInside("/a/docs", "/a/docs/req/en"), true)
  assert.equal(isInside("/a/docs", "/a/docs/..x"), true)
})

test("isInside: the parent, a sibling with the same prefix and another root are outside", () => {
  assert.equal(isInside("/a/docs", "/a"), false)
  assert.equal(isInside("/a/docs", "/a/docs-other"), false)
  assert.equal(isInside("/a/docs", "/b/docs"), false)
})

test("inDocsDir: no folder or an empty folder gives the docs folder", async () => {
  const root = await inDocsDir(docs, work, undefined)
  assert.equal(await inDocsDir(docs, work, ""), root)
})

test("inDocsDir: a folder inside the docs folder is accepted, relative or absolute", async () => {
  const sub = await inDocsDir(docs, join(work, "project"), "docs/req/en")
  assert.equal(await inDocsDir(docs, work, join(docs, "req", "en")), sub)
  assert.ok(sub.endsWith(join("req", "en")))
})

test("inDocsDir: a folder that starts with .. but is inside is accepted", async () => {
  const sub = await inDocsDir(docs, docs, "..x")
  assert.ok(sub.endsWith("..x"))
})

test("inDocsDir: a path that leaves the docs folder is rejected", async () => {
  const base = join(work, "project")
  for (const requested of ["..", "../secret", "docs/../../secret", outside, join(work, "project", "docs-other")]) {
    await assert.rejects(inDocsDir(docs, base, requested), PathOutsideDocsDir, requested)
  }
})

test("inDocsDir: a link inside the docs folder that points outside is rejected", async (t) => {
  const link = join(docs, "link")
  try {
    // A junction on Windows needs no extra rights; on Linux it is a symbolic link.
    await symlink(outside, link, process.platform === "win32" ? "junction" : "dir")
  } catch (error) {
    t.skip(`cannot create a link: ${String(error)}`)
    return
  }
  await assert.rejects(inDocsDir(docs, docs, "link"), PathOutsideDocsDir)
})

test("inDocsDir: a folder inside that does not exist is FolderNotFound", async () => {
  await assert.rejects(inDocsDir(docs, docs, "missing"), FolderNotFound)
})

test("inDocsDir: a path outside that does not exist is PathOutsideDocsDir, not ENOENT", async () => {
  // From poc/try, "../..." is poc/... (a folder named "..."), seen on 2026-12-21.
  await assert.rejects(inDocsDir(docs, join(work, "project", "try"), "../..."), PathOutsideDocsDir)
  await assert.rejects(inDocsDir(docs, docs, "../missing"), PathOutsideDocsDir)
})
