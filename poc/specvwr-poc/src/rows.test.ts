// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Unit tests of rows.ts (clickable prototype, task 18, feat-131).
// Run: node --test src/*.test.ts (in poc/specvwr-poc).

import assert from "node:assert/strict"
import { test } from "node:test"
import type { ReadDoc, Reference } from "./reader.ts"
import { buildRows, day, docId } from "./rows.ts"

const A = "aaaaaaaa-0000-4000-8000-000000000001"
const B = "bbbbbbbb-0000-4000-8000-000000000002"
const C = "cccccccc-0000-4000-8000-000000000003"
const F = "ffffffff-0000-4000-8000-000000000004"
const M = "99999999-0000-4000-8000-000000000005"

const ref = (target: string, type: string | null = null): Reference => ({ target, type, place: "text", line: 1, column: 1 })

function doc(id: string, opts: Partial<ReadDoc> & { type?: string; updated?: string; lang?: string } = {}): ReadDoc {
  const lang = opts.lang ?? "en"
  const type = opts.type ?? "req"
  return {
    path: opts.path ?? `${type}/${lang}/${id.slice(0, 2)}/${id}-x.md`,
    fields: { id, type, status: "draft", updated: opts.updated ?? "2026-12-01T10:00:00.000+01:00", version: "1.0.0" },
    title: opts.title ?? `Title ${id.slice(0, 4)}`,
    language: lang,
    show: opts.show ?? "row",
    findings: opts.findings ?? [],
    references: opts.references ?? [],
  }
}

test("one row for each doc, in EN when there is an EN variant", () => {
  const rows = buildRows([doc(A), doc(A, { lang: "de", title: "Titel" })])
  assert.equal(rows.length, 1)
  assert.equal(rows[0].lang, "en")
  assert.deepEqual(rows[0].languages, ["de", "en"])
  assert.deepEqual(rows[0].warnings, [])
})

test("a doc without an EN variant is shown in its first variant, with a warning", () => {
  const rows = buildRows([doc(A, { lang: "de" })])
  assert.equal(rows[0].lang, "de")
  assert.match(rows[0].warnings[0], /no EN variant, shown in DE/)
})

test("outgoing references: ok, missing and hidden, each target once", () => {
  const rows = buildRows([
    doc(A, { references: [ref(B, "req"), ref(B), ref(M), ref(F, "feat")] }),
    doc(B),
    doc(F, { type: "feat", show: "hidden", title: "feat-24" }),
  ])
  const a = rows.find((r) => r.id === A)!
  assert.deepEqual(
    a.out.map((o) => [o.target, o.state]),
    [
      [B, "ok"],
      [M, "missing"],
      [F, "hidden"],
    ],
  )
  assert.equal(a.out[2].type, "feat")
  assert.ok(a.warnings.some((w) => /missing doc in → \(1 of 3\)/.test(w)))
  assert.equal(rows.some((r) => r.id === F), false, "a hidden type has no row")
})

test("incoming references: each referring doc once, from the variant that the row shows", () => {
  const rows = buildRows([
    doc(A, { references: [ref(C), ref(C)] }),
    doc(A, { lang: "de", references: [ref(B)] }),
    doc(B, { references: [ref(C)] }),
    doc(C),
  ])
  const c = rows.find((r) => r.id === C)!
  assert.deepEqual([...c.in].sort(), [A, B])
  const b = rows.find((r) => r.id === B)!
  assert.deepEqual(b.in, [], "the reference of the DE variant does not count")
})

test("sorted by Updated, newest first", () => {
  const rows = buildRows([doc(A, { updated: "2026-12-01" }), doc(B, { updated: "2026-12-20" }), doc(C, { updated: "2026-12-10" })])
  assert.deepEqual(
    rows.map((r) => r.id),
    [B, C, A],
  )
})

test("the date only, as specmgr shows it", () => {
  assert.equal(day("2026-12-07T00:00:00.000Z"), "2026-12-07")
  assert.equal(day("2026-12-20T17:02:32.710+01:00"), "2026-12-20")
  assert.equal(day(undefined), "")
})

test("a doc without an id gets the UUID of its file name", () => {
  const d: ReadDoc = { ...doc(A), fields: { type: "txt" }, path: `txt/en/aa/${A}-invalid.md` }
  assert.equal(docId(d), A)
  assert.equal(buildRows([d])[0].id, A)
})
