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
  // No space before the "…" (review of PR #132, finding N1).
  const cut = removed.length > max ? `${removed.slice(0, max - 1).trimEnd()}…` : removed
  return { text: cut, changed }
}

// A cleaned value with the mark "! " when the cleaning changed it.
export function shown(text: string, max = 120): string {
  const c = clean(text, max)
  return c.changed ? `! ${c.text}` : c.text
}

// The search of the prototype: a part of a word in the values of all
// columns, upper and lower case ignored, also for umlauts (REQ
// 80be3836-6781-4659-b3c1-d66bb3f51cad). Not in the body of a doc. The
// references cell is not searched: it holds only counts and the labels
// "in" and "out", so a search for "in", "out" or a digit would match every
// row (review of PR #132, finding E1).
export function matches(row: Row, query: string): boolean {
  const q = query.trim().toLocaleLowerCase()
  if (q === "") return true
  const values = [row.type, row.status, row.updated, row.languages.join(" "), row.title, row.id, ...row.warnings]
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

// The screen width of a text: the ⚠ of a warning takes two columns in the
// terminal (try of the project lead, 2026-12-27), the other characters one.
export function screenWidth(text: string): number {
  return [...text].length + (text.match(/⚠/g)?.length ?? 0)
}

// The text of the warning cell: the whole warning when it fits into the
// column, else shortened so that " +n" still fits.
export function warningCell(row: Row, width: number): string {
  const full = warningText(row)
  if (screenWidth(full) <= width) return full
  return warningText(row, Math.max(1, width - 4))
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

// An index within a list of length items: 0 for an empty list, never
// negative (review of PR #132, finding E2: ↓ on a search without hits gave
// -1, and the search line could no longer be reached).
export function clampIndex(index: number, length: number): number {
  return Math.max(0, Math.min(length - 1, index))
}

// The docs of one page of the table. The screen lines without the docs:
// the header 1, the search 1, the table header 2, the footer 1, the
// message 1 and 2 for OpenCode = 8. Each doc has 2 lines and an empty line
// between the docs (session with the client, 2026-12-27, QA eee0d81d,
// 4.0010), so n docs take 3n - 1 lines: n = floor((height - 7) / 3). At the
// minimum size 113 × 19 this gives 4 (review of PR #132, finding G1).
export function pageSize(height: number): number {
  return Math.max(2, Math.floor((height - 7) / 3))
}

// The widths of the title column and the warning column (review of PR
// #132, finding G2: width - 70 was too wide, and the UUID was cut off).
// The table has 6 columns; the title (line 1) and the date (line 2) share
// column 2. The fixed columns at their widest: type and status 14,
// languages 12, references 17 ("← 99 in  → 99 out"), UUID 10; the padding
// of 1 on both sides of 6 columns, and the padding of the view (2). The
// rest is for the title and the warning: the warning gets at most 47 (44
// and " +n") and leaves at least 20 for the title; at 113 columns both fit
// (title 20, warning 26).
export const FIXED_COLUMNS = 14 + 12 + 17 + 10
// needed: the length of the longest warning on the page; the warning
// column gets only that much (at least 10, at most 47), and the title gets
// the rest (try of the project lead, 2026-12-27: the title was cut while
// the right side of a wide terminal stayed empty).
export function columnWidths(width: number, needed = 47): { title: number; warning: number } {
  const rest = Math.max(40, width - FIXED_COLUMNS - 6 * 2 - 2)
  const warning = Math.max(10, Math.min(47, needed, rest - 20))
  return { title: Math.max(20, rest - warning), warning }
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
  return body.split(/\r?\n/).flatMap((line): BodyLine[] => {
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

// The trail as short entries, so that it fits on one line (first try by
// the project lead, 2026-12-26: "I find it very hard to orientate
// myself"); the last entry is the current step. Session with the client,
// 2026-12-27 (QA eee0d81d, 4.0040): she does not know the UUIDs by heart,
// so each entry shows the type and the start of the title; the start of
// the UUID is used only when the doc is not in the index. Every value is
// cleaned (REQ 6d2bb968).
export function trailEntries(trail: readonly Step[], byId: ReadonlyMap<string, Row>, titleWidth = 24): string[] {
  return trail.map((s) => {
    if (s.kind === "table") return "Table"
    const r = byId.get(s.id)
    const name = r === undefined ? `? ${shown(s.id.slice(0, 8), 8)}` : `${shown(r.type.toUpperCase(), 8)} ${shown(r.title, titleWidth)}`
    return s.kind === "refs" ? `References of ${name}` : name
  })
}

// What the view says after a setup error (review of PR #132, finding
// G3): the three steps of mockup 5b only when the docs folder is not
// found; a short hint for the other errors. "rpc" is the failure of the
// RPC in the TUI part.
export type SetupKind = "not-found" | "env-unreadable" | "rpc"

export function setupHelp(kind: SetupKind | undefined): string[] {
  if (kind === "env-unreadable")
    return ["SpecVwr cannot show the docs. What to do:", "1. Check that the .env file above exists and can be read.", "2. Close this view with Esc and type /specvwr again."]
  if (kind === "rpc") return ["SpecVwr cannot show the docs. What to do:", "Close this view with Esc and type /specvwr again."]
  return [
    "SpecVwr cannot show the docs. What to do:",
    "1. Check in the Explorer that the folder above exists and holds the specmgr docs.",
    "2. If the folder is wrong: set SPECMGR_DOCS_DIR in the .env file of your project to the docs folder.",
    "3. Close this view with Esc and type /specvwr again.",
  ]
}

// The end of the line "You are here" (review of PR #132, finding N1: "of N"
// said nothing, because the current step is always the last one).
export function hereTail(steps: number): string {
  return `   (step ${steps}, Esc back, Home table)`
}
