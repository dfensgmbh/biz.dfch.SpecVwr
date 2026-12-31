// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the docs folder resolver (WP-26.1, feat-153) with the setup
// cases of feat-8 (tests/fixtures/setup/) and the decisions on spike B,
// findings 10 and 11. Run with `just test-plugin`.

import assert from "node:assert/strict"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { findDocsFolder, findEnvFile, readVariable, SetupError } from "./docs-folder.ts"

const SETUP = fileURLToPath(new URL("../../../tests/fixtures/setup/", import.meta.url))
const NO_ENV = {}
const setupError = (part: string) => (e: unknown) => e instanceof SetupError && e.message.startsWith("✖") && e.message.includes(part)

test("setup env-docs-dir: the folder from the .env file", async () => {
  const d = await findDocsFolder(join(SETUP, "env-docs-dir"), NO_ENV)
  assert.equal(d.dir, join(SETUP, "env-docs-dir", "specs"))
  assert.equal(d.source, ".env")
  assert.equal(d.envFile, join(SETUP, "env-docs-dir", ".env"))
  assert.deepEqual(d.warnings, [])
})

test("setup env-without-docs-dir: .env without the variable gives docs, no error", async () => {
  const d = await findDocsFolder(join(SETUP, "env-without-docs-dir"), NO_ENV)
  assert.equal(d.dir, join(SETUP, "env-without-docs-dir", "docs"))
  assert.equal(d.source, "default")
})

test("setup no-env: docs, no error", async () => {
  const d = await findDocsFolder(join(SETUP, "no-env"), NO_ENV)
  assert.equal(d.dir, join(SETUP, "no-env", "docs"))
  assert.equal(d.source, "default")
  assert.equal(d.envFile, undefined)
})

test("setup env-missing-docs-dir and no-docs-dir: an error with ✖ that names the folder", async () => {
  await assert.rejects(findDocsFolder(join(SETUP, "env-missing-docs-dir"), NO_ENV), setupError("does-not-exist"))
  await assert.rejects(findDocsFolder(join(SETUP, "no-docs-dir"), NO_ENV), setupError(join(SETUP, "no-docs-dir", "docs")))
})

test("the environment wins over the .env file; a relative value is resolved against the location", async () => {
  const d = await findDocsFolder(join(SETUP, "env-docs-dir"), { SPECMGR_DOCS_DIR: "../no-env/docs" })
  assert.equal(d.dir, join(SETUP, "no-env", "docs"))
  assert.equal(d.source, "environment")
})

test("a set but empty variable gives docs and the .env file is not read, as in specmgr (finding 11, case 1)", async () => {
  // env-docs-dir has a .env file with SPECMGR_DOCS_DIR=specs.
  await assert.rejects(findDocsFolder(join(SETUP, "env-docs-dir"), { SPECMGR_DOCS_DIR: "" }), setupError("default docs"))
  const d = await findDocsFolder(join(SETUP, "no-env"), { SPECMGR_DOCS_DIR: "" })
  assert.equal(d.source, "default")
  assert.equal(d.envFile, undefined)
})

test("the .env file is found in a folder above the location; its value is resolved against the location", async () => {
  await assert.rejects(findDocsFolder(join(SETUP, "env-docs-dir", "specs"), NO_ENV), setupError(join("specs", "specs")))
})

test("a .env file that cannot be read is an error with ✖", async () => {
  const io = {
    isFile: async (p: string) => p === resolve("/work", ".env"),
    readText: async () => {
      throw new Error("EACCES: permission denied")
    },
  }
  await assert.rejects(findDocsFolder("/work", NO_ENV, io), setupError("cannot be read"))
  const io2 = { ...io, readText: async () => Promise.reject("locked") }
  await assert.rejects(findDocsFolder("/work", NO_ENV, io2), setupError("(locked)"))
})

test("a value with ${...}, an escape or several lines gives a setup warning (finding 10)", async () => {
  const io = {
    isFile: async (p: string) => p === resolve("/work", ".env"),
    readText: async () => 'SPECMGR_DOCS_DIR="${HOME}\\docs"\n',
    isDirectory: async () => true,
  }
  const d = await findDocsFolder("/work", NO_ENV, io)
  assert.equal(d.source, ".env")
  assert.equal(d.warnings.length, 2)
  assert.ok(d.warnings.every((w) => w.startsWith("⚠ SPECMGR_DOCS_DIR in")))
  assert.match(d.warnings.join(" "), /escape/)
  assert.match(d.warnings.join(" "), /\$\{\.\.\.\}/)
})

test("readVariable: export, quotes, comments, the last value wins", () => {
  const v = (text: string) => readVariable(text, "SPECMGR_DOCS_DIR")?.value
  assert.equal(v("SPECMGR_DOCS_DIR=specs\n"), "specs")
  assert.equal(v("export SPECMGR_DOCS_DIR = 'my docs' # note\n"), "my docs")
  assert.equal(v('SPECMGR_DOCS_DIR="a#b"\n'), "a#b")
  assert.equal(v("SPECMGR_DOCS_DIR=x # comment\nSPECMGR_DOCS_DIR=y\n"), "y")
  assert.equal(v("\uFEFFSPECMGR_DOCS_DIR=bom\r\n"), "bom")
  assert.equal(v("# SPECMGR_DOCS_DIR=x\nOTHER=1\n"), undefined)
})

test("readVariable: the features of python-dotenv that SpecVwr does not read", () => {
  const unread = (text: string) => readVariable(text, "SPECMGR_DOCS_DIR")?.unread
  assert.deepEqual(unread("SPECMGR_DOCS_DIR=docs\n"), [])
  assert.deepEqual(unread('SPECMGR_DOCS_DIR="C:\\new\\docs"\n'), ["an escape with \\ in double quotes"])
  assert.deepEqual(unread("SPECMGR_DOCS_DIR='C:\\new\\docs'\n"), [])
  assert.deepEqual(unread("SPECMGR_DOCS_DIR=${HOME}/docs\n"), ["${...}"])
  assert.deepEqual(unread("SPECMGR_DOCS_DIR='${HOME}/docs'\n"), [])
  assert.deepEqual(unread('SPECMGR_DOCS_DIR="first\nsecond"\n'), ["a value over several lines"])
})

test("findEnvFile: no .env up to the root", async () => {
  assert.equal(await findEnvFile("/a/b", async () => false), undefined)
})
