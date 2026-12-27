// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Unit tests of view.ts (clickable prototype, task 18, feat-131).
// Run: node --test src/*.test.ts (in poc/specvwr-poc).

import assert from "node:assert/strict"
import { test } from "node:test"
import type { Row } from "./rows.ts"
import { back, barWindow, bodyLines, clean, scrollTo, trailEntries, wrap, matches, nextCell, pageCount, pageOf, push, refItems, refsText, search, shown, trailText, warningText, type Step } from "./view.ts"

const A = "aaaaaaaa-0000-4000-8000-000000000001"
const B = "bbbbbbbb-0000-4000-8000-000000000002"
const M = "99999999-0000-4000-8000-000000000005"
const F = "ffffffff-0000-4000-8000-000000000004"

function row(id: string, over: Partial<Row> = {}): Row {
  return { id, type: "req", lang: "en", languages: ["en"], status: "draft", updated: "2026-12-20", version: "1.0.0", title: "Show the Docs in a Table", file: "x.md", out: [], in: [], warnings: [], ...over }
}

test("clean removes escape sequences, controls, bidi and zero-width characters and marks the change", () => {
  const ESC = String.fromCharCode(27)
  const BEL = String.fromCharCode(7)
  const input = `a${ESC}[31mred${ESC}[0m${ESC}]0;title${BEL}b${String.fromCharCode(0x202e)}c${String.fromCharCode(0x200b)}d${String.fromCharCode(1)}`
  assert.deepEqual(clean(input), { text: "aredbcd", changed: true })
  assert.deepEqual(clean("plain"), { text: "plain", changed: false })
  assert.equal(shown(`x${ESC}[2Jy`), "! xy")
})

test("clean cuts long text", () => {
  const c = clean("x".repeat(130), 120)
  assert.equal(c.text.length, 120)
  assert.ok(c.text.endsWith("…"))
})

test("the search finds a part of a word in all columns and ignores the case, also for umlauts", () => {
  const r = row(A, { title: "Größe der Tabelle", warnings: ["⚠ unsupported type: xyz"] })
  assert.ok(matches(r, "tab"))
  assert.ok(matches(r, "GRÖSSE") === false, "ß is not ss")
  assert.ok(matches(r, "GRÖ"))
  assert.ok(matches(r, "unsupported"))
  assert.ok(matches(r, "aaaaaaaa"))
  assert.ok(matches(r, "  "), "an empty search finds all")
  assert.equal(search([r, row(B, { title: "Other" })], "table").length, 0)
  assert.equal(search([r, row(B, { title: "Other" })], "other").length, 1)
})

test("the cells: ← and → stop at the first and the last cell", () => {
  assert.equal(nextCell("title", -1), "title")
  assert.equal(nextCell("title", 1), "refs")
  assert.equal(nextCell("refs", 1), "uuid")
  assert.equal(nextCell("uuid", 1), "uuid")
})

test("pages", () => {
  assert.equal(pageCount(0, 7), 1)
  assert.equal(pageCount(15, 7), 3)
  assert.equal(pageOf(0, 7), 0)
  assert.equal(pageOf(7, 7), 1)
})

test("warning text: the first warning and +n", () => {
  assert.equal(warningText(row(A)), "")
  assert.equal(warningText(row(A, { warnings: ["⚠ one", "⚠ two", "⚠ three"] })), "⚠ one +2")
})

test("the list of references: a missing doc and a hidden type cannot be opened", () => {
  const a = row(A, {
    out: [
      { target: B, type: "req", title: "B", state: "ok" },
      { target: M, type: "", title: "", state: "missing" },
      { target: F, type: "feat", title: "feat-24", state: "hidden" },
    ],
    in: [B],
  })
  const b = row(B, { title: "Doc B", status: "accepted" })
  const items = refItems(a, new Map([[A, a], [B, b]]))
  assert.deepEqual(
    items.out.map((i) => [i.target, i.note]),
    [
      [B, ""],
      [undefined, "⚠ no doc with this UUID"],
      [undefined, "FEAT - not shown"],
    ],
  )
  assert.equal(items.out[0].title, "Doc B")
  assert.deepEqual(items.in.map((i) => i.target), [B])
})

test("the doc view: headings are marked, each line is cleaned", () => {
  const lines = bodyLines(`# Title\n\ntext ${String.fromCharCode(27)}[31mred\n## Section ##`)
  assert.deepEqual(lines, [
    { text: "Title", heading: true },
    { text: "", heading: false },
    { text: "! text red", heading: false },
    { text: "Section", heading: true },
  ])
})

test("the trail: Esc goes back one step, up to the table", () => {
  let t: Step[] = [{ kind: "table" }]
  t = push(t, { kind: "refs", id: A })
  t = push(t, { kind: "doc", id: B })
  assert.equal(t.length, 3)
  t = back(t)
  assert.deepEqual(t[t.length - 1], { kind: "refs", id: A })
  t = back(back(t))
  assert.deepEqual(t, [{ kind: "table" }])
  const byId = new Map([[A, row(A, { type: "rsk", title: "Docs folder too large" })]])
  assert.equal(trailText([{ kind: "table" }, { kind: "refs", id: A }], byId), "Table › References of RSK Docs folder too large")
})

test("wrap: long lines wrap at a space and keep the indent of a list item", () => {
  assert.deepEqual(wrap("short", 20), ["short"])
  assert.deepEqual(wrap("one two three four five", 10), ["one two", "three four", "five"])
  assert.deepEqual(wrap("- item with a long text", 12), ["- item with", "  a long", "  text"])
  assert.deepEqual(wrap("x".repeat(25), 10), ["x".repeat(10), "x".repeat(10), "x".repeat(5)])
})

test("bodyLines wraps instead of cutting", () => {
  const lines = bodyLines("word ".repeat(30).trim(), 40)
  assert.ok(lines.length > 1)
  assert.ok(lines.every((l) => l.text.length <= 40))
  assert.equal(lines.map((l) => l.text).join(" "), "word ".repeat(30).trim())
})

test("scrollTo keeps the selected line in the window", () => {
  assert.equal(scrollTo(0, 0, 10), 0)
  assert.equal(scrollTo(12, 0, 10), 3)
  assert.equal(scrollTo(5, 3, 10), 3)
  assert.equal(scrollTo(2, 3, 10), 2)
})

test("barWindow: one line with the selected item, … where items are cut off", () => {
  const labels = ["Copy UUID", "DEC Show a Warning", "QA Walkthrough", "REQ Support the Types", "REQ Show an Error"]
  const w = barWindow(labels, 0, 40)
  assert.ok(w.text.length <= 40)
  assert.ok(w.text.startsWith("[Copy UUID]"))
  assert.ok(w.text.endsWith("…"))
  const end = barWindow(labels, 4, 40)
  assert.ok(end.text.startsWith("…"))
  assert.ok(end.text.includes("[REQ Show an Error]"))
  assert.equal(barWindow([], 0, 40).text, "")
})

test("trailEntries: short entries with the type and the start of the title, not the UUID", () => {
  const byId = new Map([
    [A, row(A, { type: "qa", title: "Session" })],
    [B, row(B, { type: "req" })],
  ])
  assert.deepEqual(trailEntries([{ kind: "table" }, { kind: "refs", id: A }, { kind: "doc", id: B }], byId), ["Table", "References of QA Session", "REQ Show the Docs in a Table"])
  assert.deepEqual(trailEntries([{ kind: "doc", id: B }], byId, 10), ["REQ Show the …"])
  assert.deepEqual(trailEntries([{ kind: "doc", id: "cccccccc-0000" }], byId), ["? cccccccc"])
})

test("refsText: the arrows have labels", () => {
  assert.equal(refsText(row(A, { in: [B, B], out: [] })), "← 2 in  → 0 out")
})
