// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the index builder and the rows (WP-26.2, feat-154) with the
// edge cases of the test set of feat-8 (tests/fixtures/reference-docs/
// CASES.md) and small inline docs. Run with `just test-plugin`.

import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import { before, test } from "node:test"
import { listDocs, readDocs } from "./files.ts"
import { buildIndex, type DocsIndex } from "./index-builder.ts"
import { readDoc } from "./reader.ts"
import { rows, type Row } from "./rows.ts"

const SET = fileURLToPath(new URL("../../../tests/fixtures/reference-docs/docs/", import.meta.url))
const enc = (s: string) => new TextEncoder().encode(s)
const A = "aaaaaaaa-0000-4000-8000-000000000001"
const B = "bbbbbbbb-0000-4000-8000-000000000002"
const C = "cccccccc-0000-4000-8000-000000000003"
const doc = (path: string, fm: string, body = "# T\n") => readDoc(path, enc(`---\n${fm}---\n\n${body}`))
const kinds = (r: Row | undefined) => (r?.findings ?? []).map((f) => f.kind).sort()

let index: DocsIndex
let en: Row[]
let de: Row[]
const row = (list: Row[], path: string) => list.find((r) => r.path === path)

before(async () => {
  index = buildIndex(await readDocs(SET, await listDocs(SET)))
  en = rows(index)
  de = rows(index, "de")
})

test("integrity: every reference and finding belongs to a variant of the index", () => {
  for (const path of index.outgoing.keys()) assert.ok(index.variants.has(path), path)
  for (const path of index.findings.keys()) assert.ok(index.variants.has(path), path)
  for (const list of index.incoming.values()) for (const i of list) assert.ok(index.variants.has(i.sourcePath), i.sourcePath)
  for (const d of index.docs.values()) for (const v of d.variants) assert.equal(index.variants.get(v.path), v)
})

test("edge cases sysrs and adr-folder: kept for the neutral marker, without a row", () => {
  assert.equal(index.docs.get("e3c165e6-8b7b-5c8b-a2d2-6356dc397720")?.show, "hidden")
  assert.equal(index.docs.get("b46db138-39d8-5e3c-a536-e96002813d45")?.show, "hidden")
  assert.equal(en.filter((r) => r.uuid === "e3c165e6-8b7b-5c8b-a2d2-6356dc397720").length, 0)
})

test("edge case no-id: the UUID of the file name, a row with the warning (finding 13)", () => {
  const r = row(en, "req/en/71/714bf312-2ff9-5cc1-ace7-863a5ddaf8aa-invalid-doc.md")
  assert.equal(r?.uuid, "714bf312-2ff9-5cc1-ace7-863a5ddaf8aa")
  assert.deepEqual(kinds(r), ["no-id"])
})

test("edge case duplicate-id: both rows, each with a warning and its own type", () => {
  const list = en.filter((r) => r.uuid === "4d4737a4-3828-574b-9d0b-bba306687533")
  assert.deepEqual(
    list.map((r) => [r.type, kinds(r)]),
    [
      ["gol", ["duplicate-id"]],
      ["txt", ["duplicate-id"]],
    ],
  )
})

test("edge case hub: 40 incoming references", () => {
  assert.equal(row(en, "gol/en/cb/cbfda6f0-b7c0-51bd-a93d-f0b485a72305-hub-goal-lorem-ipsum-referenced-by-many.md")?.incoming, 40)
})

test("edge case missing-ref: a warning for each missing reference, with the UUID as detail", () => {
  const r = row(en, "req/en/d9/d966fe64-ffd2-5517-9648-e269d53bff17-missing-references-lorem-ipsum.md")
  const missing = (r?.findings ?? []).filter((f) => f.kind === "missing-reference")
  assert.ok(missing.length >= 1)
  assert.ok(missing.every((f) => f.cell === "references" && /^[0-9a-f-]{36}$/.test(f.detail) && !index.docs.has(f.detail)))
})

test("edge case unsupported-refs: a reference to ADR or SYSRS is not a missing reference", () => {
  const r = row(en, "txt/en/33/333f3d9d-d5e2-55d6-be81-0d49cbecb57f-references-to-unsupported-types-lorem.md")
  assert.deepEqual(kinds(r), [])
  assert.equal(r?.outgoing, 2)
})

test("edge case en-de: one row per language, the language cell lists both", () => {
  const uuid = "8cffc20f-b576-571b-a8d0-97e7cef2ab47"
  assert.deepEqual(
    en.filter((r) => r.uuid === uuid).map((r) => [r.language, r.languages]),
    [["en", ["de", "en"]]],
  )
  assert.deepEqual(
    de.filter((r) => r.uuid === uuid).map((r) => r.language),
    ["de"],
  )
})

test("edge case de-only: with EN selected, the DE row with a warning that EN is missing", () => {
  const r = en.find((x) => x.uuid === "e15588a5-58b6-5e92-a505-1f77c34572eb")
  assert.equal(r?.language, "de")
  assert.deepEqual(kinds(r), ["missing-language"])
  assert.deepEqual(kinds(de.find((x) => x.uuid === "e15588a5-58b6-5e92-a505-1f77c34572eb")), [])
})

test("edge case layout: a row in EN with a warning; references to it resolve to it", () => {
  const r = row(en, "req/en/c73e6f1e-59bd-5351-8ea3-8fb9b9b9e328-outside-the-layout.md")
  assert.equal(r?.language, "en")
  assert.deepEqual(kinds(r), ["outside-layout"])
  assert.ok(index.docs.has("c73e6f1e-59bd-5351-8ea3-8fb9b9b9e328"))
})

test("one row for each doc with rows in the test set, sorted by path", () => {
  const withRows = [...index.docs.values()].filter((d) => d.show === "row").length
  const duplicates = [...index.byId.values()].filter((l) => l.length > 1).reduce((n, l) => n + l.length - 1, 0)
  assert.equal(en.length, withRows + duplicates)
  assert.deepEqual(
    en.map((r) => r.path),
    [...en.map((r) => r.path)].sort(),
  )
})

test("each doc counts once, the shown variant counts, a self reference and a hidden doc do not", () => {
  const index2 = buildIndex([
    doc(`req/en/aa/${A}-a.md`, `id: ${A}\ntype: req\nstatus: draft\nversion: 1.0.0\ncreated: '2026-12-01'\nupdated: '2026-12-02'\n`, `# A\n\nREQ ${B} and ${B} and ${A}.\n`),
    doc(`req/de/aa/${A}-a.md`, `id: ${A}\ntype: req\n`, `# A de\n\nSiehe ${C}.\n`),
    doc(`req/en/bb/${B}-b.md`, `id: ${B}\ntype: req\n`, `# B\n`),
    doc(`adr/en/cc/${C}-c.md`, `id: ${C}\ntype: adr\n`, `# C\n\n${B}\n`),
  ])
  const r = rows(index2)
  const a = r.find((x) => x.uuid === A)
  const b = r.find((x) => x.uuid === B)
  assert.deepEqual([a?.outgoing, a?.incoming, b?.incoming], [1, 0, 1])
  assert.deepEqual([a?.status, a?.version, a?.created, a?.updated, a?.title], ["draft", "1.0.0", "2026-12-01", "2026-12-02", "A"])
  assert.equal(r.find((x) => x.uuid === C), undefined)
  const aDe = rows(index2, "de").find((x) => x.uuid === A)
  assert.deepEqual([aDe?.title, aDe?.outgoing, aDe?.status], ["A de", 1, ""])
  assert.deepEqual(kinds(rows(index2, "de").find((x) => x.uuid === B)), ["missing-language"])
})

test("the type of a doc is that of its EN variant, else of its first variant; a type-less variant gives \"\"", () => {
  const index2 = buildIndex([
    doc(`dec/de/aa/${A}-a.md`, `id: ${A}\ntype: DEC\n`),
    doc(`req/en/aa/${A}-a.md`, `id: ${A}\ntype: REQ\n`),
    doc(`req/fr/bb/${B}-b.md`, `id: ${B}\ntype: GOL\n`),
    doc(`req/it/bb/${B}-b.md`, `id: ${B}\ntype: UC\n`),
    doc(`req/en/cc/${C}-c.md`, `id: ${C}\n`),
    readDoc("README.md", enc("# not a doc\n")),
  ])
  assert.equal(index2.docs.get(A)?.type, "req")
  assert.equal(index2.docs.get(B)?.type, "gol")
  assert.equal(index2.docs.get(C)?.type, "")
  assert.equal(index2.variants.size, 5)
  const fr = rows(index2, "pt").find((x) => x.uuid === B)
  assert.equal(fr?.language, "fr")
  assert.deepEqual(kinds(fr), ["missing-language"])
})

test("a missing REQ is a warning, a missing ADR, FEAT or SYSRS gets the neutral marker (REQ 8cc825b6)", () => {
  const index2 = buildIndex([doc(`req/en/aa/${A}-a.md`, `id: ${A}\ntype: req\n`, `# A\n\nREQ ${B}, ADR ${C}.\n`)])
  const r = rows(index2)[0]
  assert.deepEqual(
    r.findings.map((f) => [f.kind, f.detail]),
    [["missing-reference", B]],
  )
})

test("a variant with another type than the EN variant is an invalid doc (D1 of 2026-12-28, issue #156)", () => {
  const index2 = buildIndex([
    doc(`req/en/aa/${A}-a.md`, `id: ${A}\ntype: req\n`),
    doc(`req/de/aa/${A}-a.md`, `id: ${A}\ntype: dec\n`),
    doc(`req/fr/aa/${A}-a.md`, `id: ${A}\ntype: REQ\n`),
    doc(`req/it/aa/${A}-a.md`, `id: ${A}\n`),
    doc(`dec/de/bb/${B}-b.md`, `id: ${B}\ntype: dec\n`),
    doc(`req/fr/bb/${B}-b.md`, `id: ${B}\ntype: req\n`),
  ])
  const f = (path: string) => (index2.findings.get(path) ?? []).map((x) => [x.kind, x.cell, x.detail])
  assert.deepEqual(f(`req/de/aa/${A}-a.md`), [["type-differs-from-en", "type", "req"]])
  assert.deepEqual(f(`req/en/aa/${A}-a.md`), [])
  // The same type in another case is the same type.
  assert.deepEqual(f(`req/fr/aa/${A}-a.md`), [])
  // A variant without a type has the finding no-type only.
  assert.deepEqual(f(`req/it/aa/${A}-a.md`), [["no-type", "type", ""]])
  // Without an EN variant there is no such finding.
  assert.deepEqual(f(`req/fr/bb/${B}-b.md`), [])
  const de = rows(index2, "de").find((r) => r.uuid === A)
  assert.deepEqual(kinds(de), ["type-differs-from-en"])
})

test("edge case de-other-type: the DE variant with the type DEC is an invalid doc, the EN row is not (issue #156)", () => {
  const uuid = "804c0896-ddb1-5f0a-a80f-344aa15cdd6d"
  assert.equal(index.docs.get(uuid)?.type, "req")
  assert.deepEqual(kinds(de.find((r) => r.uuid === uuid)), ["type-differs-from-en"])
  assert.deepEqual(kinds(en.find((r) => r.uuid === uuid)), [])
})
