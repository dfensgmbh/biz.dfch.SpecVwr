// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Clickable prototype (task 18, feat-131-task-18-clickable-prototype): the
// logic of the TUI part without OpenTUI, so that `node --test` tests it:
// the cleaning of each value, the search, the cells of a row that the user
// can select, the list of references (mockup 3), the lines of the doc view
// (mockup 4) and the trail (the way back with Esc).

import type { OutRef, Row } from "./rows.ts"

// Question 5 of TXT 6eeeb7ec (proof of concept): the TextTable of OpenTUI
// does not filter control characters or escape sequences. clean() removes
// CSI and OSC sequences, C0 and C1 control characters, bidi controls and
// zero-width characters (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; threats
// T01, T02), and cuts long text. A changed value is marked with "!".
const CSI = /\u001b\[[0-?]*[ -\/]*[@-~]/g
const OSC = /\u001b\][^\u0007\u001b]*(\u0007|\u001b\\)?/g
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g

export function clean(text: string, max = 120): { text: string; changed: boolean } {
  const removed = text.replace(OSC, "").replace(CSI, "").replace(CONTROL, "")
  const changed = removed !== text
  const cut = removed.length > max ? `${removed.slice(0, max - 1)}…` : removed
  return { text: cut, changed }
}

// A cleaned value with the mark "! " when the cleaning changed it.
export function shown(text: string, max = 120): string {
  const c = clean(text, max)
  return c.changed ? `! ${c.text}` : c.text
}

// The search of the prototype: a part of a word in the values of all
// columns, upper and lower case ignored, also for umlauts (REQ
// 80be3836-6781-4659-b3c1-d66bb3f51cad). Not in the body of a doc.
export function matches(row: Row, query: string): boolean {
  const q = query.trim().toLocaleLowerCase()
  if (q === "") return true
  const values = [row.type, row.status, row.updated, row.languages.join(" "), row.title, row.id, ...row.warnings, refsText(row)]
  return values.some((v) => v.toLocaleLowerCase().includes(q))
}

export function search(rows: readonly Row[], query: string): Row[] {
  return rows.filter((r) => matches(r, query))
}

// With labels (session with the client, 2026-12-27, QA eee0d81d, 4.0050):
// ← the docs that refer to this doc, → the docs that this doc refers to.
export function refsText(row: Row): string {
  return `← ${row.in.length} in  → ${row.out.length} out`
}

// The first warning, and "+n" when there are more.
export function warningText(row: Row, max = 44): string {
  if (row.warnings.length === 0) return ""
  const first = shown(row.warnings[0], max)
  return row.warnings.length > 1 ? `${first} +${row.warnings.length - 1}` : first
}

// The cells of the selected row that the user can select with ← and →,
// and what Enter does (decided by the project lead on 2026-12-26: only the
// arrows, Enter and Esc).
export const CELLS = ["title", "refs", "uuid"] as const
export type CellName = (typeof CELLS)[number]

export function nextCell(cell: CellName, step: 1 | -1): CellName {
  const i = CELLS.indexOf(cell)
  return CELLS[Math.min(CELLS.length - 1, Math.max(0, i + step))]
}

// The rows of one page, and the number of pages.
export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, size)))
}

export function pageOf(index: number, size: number): number {
  return Math.floor(Math.max(0, index) / Math.max(1, size))
}

// One entry of the list of references (mockup 3). target is the id of the
// doc that Enter opens, or undefined when there is no doc to open.
export interface RefItem {
  readonly direction: "out" | "in"
  readonly type: string
  readonly title: string
  readonly status: string
  readonly id: string
  readonly note: string
  readonly target: string | undefined
}

function outItem(o: OutRef, byId: ReadonlyMap<string, Row>): RefItem {
  const row = byId.get(o.target)
  if (o.state === "missing") return { direction: "out", type: "⚠", title: "missing doc", status: "", id: o.target, note: "⚠ no doc with this UUID", target: undefined }
  if (o.state === "hidden") return { direction: "out", type: o.type.toUpperCase(), title: o.title, status: "", id: o.target, note: `${o.type.toUpperCase()} - not shown`, target: undefined }
  return { direction: "out", type: o.type.toUpperCase(), title: row?.title ?? o.title, status: row?.status ?? "", id: o.target, note: "", target: row === undefined ? undefined : o.target }
}

export function refItems(row: Row, byId: ReadonlyMap<string, Row>): { out: RefItem[]; in: RefItem[] } {
  const out = row.out.map((o) => outItem(o, byId))
  const incoming = row.in.map((id): RefItem => {
    const r = byId.get(id)
    return { direction: "in", type: (r?.type ?? "").toUpperCase(), title: r?.title ?? "", status: r?.status ?? "", id, note: "", target: r === undefined ? undefined : id }
  })
  return { out, in: incoming }
}

// The lines of the doc view (mockup 4): each line of the body cleaned; a
// heading is marked, so that the structure is clear without a Markdown
// view (the body as cleaned plain text, decided by the project lead on
// 2026-12-26).
export interface BodyLine {
  readonly text: string
  readonly heading: boolean
}

// Long lines wrap at a space, so that no text is cut (first try by the
// project lead, 2026-12-26); a word longer than the width is split. The
// indent of a list item is kept on the next lines.
export function wrap(text: string, width: number): string[] {
  const w = Math.max(10, width)
  if (text.length <= w) return [text]
  const indent = /^(\s*(?:[-*+] |\d+\. )?)/.exec(text)?.[1] ?? ""
  const pad = " ".repeat(Math.min(indent.length, Math.floor(w / 2)))
  const out: string[] = []
  let rest = text
  let first = true
  while (rest.length > 0) {
    const room = first ? w : w - pad.length
    if (rest.length <= room) {
      out.push(first ? rest : pad + rest)
      break
    }
    let cut = rest.lastIndexOf(" ", room)
    if (cut <= 0) cut = room
    out.push((first ? "" : pad) + rest.slice(0, cut).trimEnd())
    rest = rest.slice(cut).trimStart()
    first = false
  }
  return out
}

export function bodyLines(body: string, width = 200): BodyLine[] {
  return body.split(/\r?\n/).flatMap((line) => {
    const h = /^ {0,3}(#{1,6}) +(.*?)\s*#*\s*$/.exec(line)
    if (h) return wrap(shown(h[2], 10_000), width - 2).map((text) => ({ text, heading: true }))
    return wrap(shown(line, 10_000), width).map((text) => ({ text, heading: false }))
  })
}

// The first line of a window of `height` lines that shows the line
// `index`, starting from the window `offset` that was shown before.
export function scrollTo(index: number, offset: number, height: number): number {
  const h = Math.max(1, height)
  if (index < offset) return Math.max(0, index)
  if (index >= offset + h) return index - h + 1
  return offset
}

// The items of a bar that fit into `width` and include the selected one;
// "…" marks the items that are cut off on the left or the right.
export function barWindow(labels: readonly string[], selected: number, width: number): { text: string; first: number; last: number } {
  const item = (i: number) => (i === selected ? `[${labels[i]}]` : ` ${labels[i]} `)
  if (labels.length === 0) return { text: "", first: 0, last: -1 }
  let first = Math.min(Math.max(0, selected), labels.length - 1)
  let last = first
  let length = item(first).length
  for (;;) {
    const right = last + 1 < labels.length ? item(last + 1).length + 1 : Infinity
    const left = first > 0 ? item(first - 1).length + 1 : Infinity
    if (Math.min(right, left) + length + 2 > width) break
    if (right <= left) {
      last++
      length += right
    } else {
      first--
      length += left
    }
  }
  const parts = labels.slice(first, last + 1).map((_, k) => item(first + k))
  return { text: `${first > 0 ? "…" : ""}${parts.join(" ")}${last < labels.length - 1 ? "…" : ""}`, first, last }
}

// The trail: the table, then each list of references and doc that the user
// opened. Esc goes back one step, up to the table (REQ
// dc61158b-38ce-4236-8be3-4a4e5613fe38); the table keeps its position,
// search and sort (REQ 0890636c-5b70-4ffa-ac48-ebeb312744a4).
export type Step = { readonly kind: "table" } | { readonly kind: "refs"; readonly id: string } | { readonly kind: "doc"; readonly id: string }

export function push(trail: readonly Step[], step: Step): Step[] {
  return [...trail, step]
}

export function back(trail: readonly Step[]): Step[] {
  return trail.length <= 1 ? [{ kind: "table" }] : trail.slice(0, -1)
}

// The trail as short entries, so that it fits on one line: the type and
// the first 8 characters of the UUID (first try by the project lead,
// 2026-12-26: "I find it very hard to orientate myself"). The last entry
// is the current step.
// Session with the client, 2026-12-27 (QA eee0d81d, 4.0040): she does not
// know the UUIDs by heart, so each entry shows the type and the start of
// the title; the UUID is used only when the doc is not in the index.
export function trailEntries(trail: readonly Step[], byId: ReadonlyMap<string, Row>, titleWidth = 24): string[] {
  return trail.map((s) => {
    if (s.kind === "table") return "Table"
    const r = byId.get(s.id)
    const name = r === undefined ? `? ${s.id.slice(0, 8)}` : `${shown(r.type.toUpperCase(), 8)} ${shown(r.title, titleWidth)}`
    return s.kind === "refs" ? `References of ${name}` : name
  })
}

export function trailText(trail: readonly Step[], byId: ReadonlyMap<string, Row>, width = 100): string {
  const names = trail.map((s) => {
    if (s.kind === "table") return "Table"
    const r = byId.get(s.id)
    const name = r === undefined ? s.id.slice(0, 8) : `${r.type.toUpperCase()} ${shown(r.title, 40)}`
    return s.kind === "refs" ? `References of ${name}` : name
  })
  const text = names.join(" › ")
  return text.length > width ? `…${text.slice(text.length - width + 1)}` : text
}
