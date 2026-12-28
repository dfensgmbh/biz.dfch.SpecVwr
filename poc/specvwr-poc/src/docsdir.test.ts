// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the docs folder (spike B, feat-83; REQ e445fab2 and 31d2ae86)
// with the setup cases of feat-8 (tests/fixtures/setup/README.md).
// Run with Node 24: node --test src/docsdir.test.ts

import assert from "node:assert/strict"
import { chmod, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { findDocsDir, readVariable, SetupError } from "./docsdir.ts"

const SETUP = fileURLToPath(new URL("../../../tests/fixtures/setup/", import.meta.url))
const NO_ENV = {}

test("setup env-docs-dir: the folder from the .env file", async () => {
  const d = await findDocsDir(join(SETUP, "env-docs-dir"), NO_ENV)
  assert.equal(d.dir, join(SETUP, "env-docs-dir", "specs"))
  assert.equal(d.source, ".env")
})

test("setup env-without-docs-dir: .env without the variable gives docs, no error", async () => {
  const d = await findDocsDir(join(SETUP, "env-without-docs-dir"), NO_ENV)
  assert.equal(d.dir, join(SETUP, "env-without-docs-dir", "docs"))
  assert.equal(d.source, "default")
})

test("setup no-env: docs, no error", async () => {
  const d = await findDocsDir(join(SETUP, "no-env"), NO_ENV)
  assert.equal(d.dir, join(SETUP, "no-env", "docs"))
  assert.equal(d.source, "default")
})

test("setup env-missing-docs-dir: an error with ✖ that names the folder", async () => {
  await assert.rejects(findDocsDir(join(SETUP, "env-missing-docs-dir"), NO_ENV), (e: unknown) => e instanceof SetupError && e.message.startsWith("✖") && e.message.includes("does-not-exist") && e.kind === "not-found")
})

test("setup no-docs-dir: an error with ✖ that names the folder", async () => {
  await assert.rejects(findDocsDir(join(SETUP, "no-docs-dir"), NO_ENV), (e: unknown) => e instanceof SetupError && e.message.includes(join(SETUP, "no-docs-dir", "docs")))
})

test("the environment wins over the .env file; a relative value is resolved against the location", async () => {
  const d = await findDocsDir(join(SETUP, "env-docs-dir"), { SPECMGR_DOCS_DIR: "../no-env/docs" })
  assert.equal(d.dir, join(SETUP, "no-env", "docs"))
  assert.equal(d.source, "environment")
})

test("the .env file is found in a folder above the location; its value is resolved against the location", async () => {
  // Location specs/: the .env of env-docs-dir is found above it, and "specs"
  // is resolved against the location (REQ e445fab2, note of 2026-12-20), so
  // the folder is specs/specs, which does not exist.
  await assert.rejects(
    findDocsDir(join(SETUP, "env-docs-dir", "specs"), NO_ENV),
    (e: unknown) => e instanceof SetupError && e.message.includes(join("specs", "specs")) && e.message.includes("from the .env"),
  )
})

test("a .env file that cannot be read is an error with ✖ (Linux only)", async (t) => {
  if (process.platform === "win32" || process.getuid?.() === 0) {
    t.skip("chmod 000 does not block reading on Windows or for root")
    return
  }
  const work = await mkdtemp(join(tmpdir(), "specvwr-env-"))
  try {
    await mkdir(join(work, "docs"))
    await writeFile(join(work, ".env"), "SPECMGR_DOCS_DIR=docs\n")
    await chmod(join(work, ".env"), 0o000)
    await assert.rejects(findDocsDir(work, NO_ENV), (e: unknown) => e instanceof SetupError && e.message.includes("cannot be read") && e.kind === "env-unreadable")
  } finally {
    await rm(work, { recursive: true, force: true })
  }
})

test("readVariable: export, quotes, comments, the last value wins", () => {
  assert.equal(readVariable("SPECMGR_DOCS_DIR=specs\n", "SPECMGR_DOCS_DIR"), "specs")
  assert.equal(readVariable("export SPECMGR_DOCS_DIR = 'my docs' # note\n", "SPECMGR_DOCS_DIR"), "my docs")
  assert.equal(readVariable('SPECMGR_DOCS_DIR="a#b"\n', "SPECMGR_DOCS_DIR"), "a#b")
  assert.equal(readVariable("SPECMGR_DOCS_DIR=x # comment\nSPECMGR_DOCS_DIR=y\n", "SPECMGR_DOCS_DIR"), "y")
  assert.equal(readVariable("# SPECMGR_DOCS_DIR=x\nOTHER=1\n", "SPECMGR_DOCS_DIR"), undefined)
})
