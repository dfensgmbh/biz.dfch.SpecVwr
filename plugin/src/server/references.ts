// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The reference extractor of the server part (WP-26.1, feat-153): the
// typed references `<TYPE> <uuid>`, the untyped lower-case UUIDs and the
// entries of `## Related Artifacts` of one doc (REQ
// 87389da8-30de-42ef-929c-1fac77c9dea4; QA
// 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0060 to 1.0080). Taken over from
// spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532), with the rule for a
// line break inside a typed reference (QA
// 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020; spike B, finding 9).

import { ALL_TYPES } from "./types.ts"

export interface Reference {
  readonly target: string
  readonly type: string | null
  readonly place: "text" | "related"
  readonly line: number
  readonly column: number
}

const UUID_SOURCE = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"
const TYPE_NAMES = ALL_TYPES.map((t) => t.toUpperCase()).join("|")
// Not inside a word: no letter, digit or underscore directly before or after.
const UUID = new RegExp(`(?<![A-Za-z0-9_])${UUID_SOURCE}(?![A-Za-z0-9_])`, "g")
const TYPED = new RegExp(`(?<![A-Za-z0-9_])(${TYPE_NAMES}) (${UUID_SOURCE})(?![A-Za-z0-9_])`, "g")
// A type word at the end of a line, and a UUID at the start of the next one.
const TYPE_AT_END = new RegExp(`(?<![A-Za-z0-9_])(${TYPE_NAMES})[ \\t]*$`)
const UUID_AT_START = new RegExp(`^([ \\t]*)(${UUID_SOURCE})(?![A-Za-z0-9_])`)
export const FENCE = /^ {0,3}(`{3,}|~{3,})/
const HEADING = /^ {0,3}#{1,6}(?:[ \t]|$)/
const TABLE_ROW = /^[ \t]*\|/
const LIST_ITEM = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:[ \t]|$)/

// Tracks whether a line opens or closes a fenced code block. Returns true
// when the line is a fence line.
export class FenceState {
  private fence: string | undefined
  get inside(): boolean {
    return this.fence !== undefined
  }
  step(line: string): boolean {
    const f = FENCE.exec(line)
    if (!f) return false
    if (this.fence === undefined) this.fence = f[1]
    else if (f[1][0] === this.fence[0] && f[1].length >= this.fence.length && line.trim() === f[1]) this.fence = undefined
    return true
  }
}

// A line that can be continued by the next line of the same paragraph or
// list item: not blank, not a heading, not a table row, not in or at a
// fenced code block.
function opensBlock(line: string): boolean {
  return line.trim() !== "" && !HEADING.test(line) && !TABLE_ROW.test(line)
}

// A line that continues the block of the line before it.
function continuesBlock(line: string): boolean {
  return opensBlock(line) && !LIST_ITEM.test(line)
}

// The references of a body. A reference to the doc itself is left out
// (1.0060); a UUID in a fenced code block counts like any other (1.0080).
// firstLine is the line number of the first line of the body in the file.
export function references(body: string, ownId: string | undefined, firstLine = 1): Reference[] {
  const out: Reference[] = []
  const fences = new FenceState()
  let related = false
  // The type word at the end of the line before, when that line can be
  // continued; otherwise null.
  let pendingType: string | null = null
  body.split(/\r?\n/).forEach((line, index) => {
    const wasInside = fences.inside
    const isFence = fences.step(line)
    const inCode = wasInside || isFence
    if (!inCode && /^## /.test(line)) related = /^## Related Artifacts\s*$/.test(line)
    const place = related ? "related" : "text"
    const lineNo = firstLine + index
    const typedAt = new Set<number>()

    if (pendingType !== null && !inCode && continuesBlock(line)) {
      const m = UUID_AT_START.exec(line)
      if (m) {
        const column = m[1].length + 1
        typedAt.add(column)
        if (m[2] !== ownId) out.push({ target: m[2], type: pendingType.toLowerCase(), place, line: lineNo, column })
      }
    }
    for (const m of line.matchAll(TYPED)) {
      const column = (m.index ?? 0) + m[1].length + 2
      typedAt.add(column)
      if (m[2] !== ownId) out.push({ target: m[2], type: m[1].toLowerCase(), place, line: lineNo, column })
    }
    for (const m of line.matchAll(UUID)) {
      const column = (m.index ?? 0) + 1
      if (typedAt.has(column) || m[0] === ownId) continue
      out.push({ target: m[0], type: null, place, line: lineNo, column })
    }

    pendingType = !inCode && opensBlock(line) ? (TYPE_AT_END.exec(line)?.[1] ?? null) : null
  })
  return out
}
