// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the reference extractor (WP-26.1, feat-153): the rule for a
// line break inside a typed reference (REQ
// 87389da8-30de-42ef-929c-1fac77c9dea4; QA
// 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020) with the cases
// ref-linebreak and ref-linebreak-boundary of the test set of feat-8.
// Run with `just test-plugin`.

import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { readDoc } from "./reader.ts"
import { references } from "./references.ts"

const SET = fileURLToPath(new URL("../../../tests/fixtures/reference-docs/docs/", import.meta.url))
const read = async (rel: string) => readDoc(rel, await readFile(SET + rel))
const typed = (body: string) => references(body, undefined).map((r) => [r.type, r.target.slice(0, 8)])
const A = "bd9c66b3-ad3c-4d6d-9a3d-1fa7bc8960a9"

test("edge case ref-linebreak: two typed references across a line break (REQ and DEC)", async () => {
  const d = await read("txt/en/b2/b23e95d2-1bac-5e19-b43f-ab5fd0b7a0f4-typed-references-across-a-line-break-lorem.md")
  assert.deepEqual(
    d.references.map((r) => r.type),
    ["req", "dec"],
  )
})

test("edge case ref-linebreak-boundary: no typed reference across a list item or a blank line", async () => {
  const d = await read("txt/en/11/1113b001-0503-56fe-b743-f7b7a0b1f56b-no-typed-reference-across-a-block-lorem.md")
  assert.deepEqual(
    d.references.map((r) => r.type),
    [null, null],
  )
})

test("line break inside a paragraph and on the continuation line of a list item", () => {
  assert.deepEqual(typed(`as REQ\n${A} says`), [["req", "bd9c66b3"]])
  assert.deepEqual(typed(`- see DEC \n  ${A} for`), [["dec", "bd9c66b3"]])
  assert.deepEqual(typed(`1. see GOL\n   ${A}`), [["gol", "bd9c66b3"]])
})

test("the line, the column and the place of a reference across a line break", () => {
  const r = references(`## Related Artifacts\n- REQ\n  ${A}`, undefined, 10)
  assert.deepEqual(
    r.map((x) => [x.type, x.place, x.line, x.column]),
    [["req", "related", 12, 3]],
  )
})

test("no typed reference across a boundary of a block", () => {
  // a blank line, a heading, a table row, the next list item, a fence
  assert.deepEqual(typed(`REQ\n\n${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`REQ\n# ${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`# Title REQ\n${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`| a REQ |\n${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`REQ\n| ${A} |`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`- a REQ\n- ${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`a REQ\n\`\`\`\n${A}\n\`\`\``), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`\`\`\`\nREQ\n\`\`\`\n${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`\`\`\`\nREQ\n${A}\n\`\`\``), [[null, "bd9c66b3"]])
})

test("no typed reference when the type word is part of a word or not at the end", () => {
  assert.deepEqual(typed(`XREQ\n${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`REQ.\n${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`REQ\nx ${A}`), [[null, "bd9c66b3"]])
  assert.deepEqual(typed(`req\n${A}`), [[null, "bd9c66b3"]])
})

test("a reference to the doc itself is left out, also across a line break", () => {
  assert.deepEqual(references(`REQ\n${A}`, A), [])
})
