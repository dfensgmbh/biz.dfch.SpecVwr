// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Clickable prototype (task 18, feat-131-task-18-clickable-prototype): the
// rows of the table from the docs that the reader "A1 light" read. One row
// for each doc in EN; a doc without an EN variant is shown in its first
// variant, with a warning (DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd). The
// references count for the variant that the row shows, each referring doc
// once (TXT 30490230-e764-49f3-acf1-45e597223d25, open questions 1 and 2).
// Plain TypeScript without OpenTUI, so that `node --test` tests it.

import { fileUuid, type ReadDoc } from "./reader.ts"

export const LANGUAGE = "en"

// One outgoing reference of a row: the target and what SpecVwr knows of it.
// "missing": no doc with this UUID (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937);
// "hidden": a doc of a type that SpecVwr does not show, with a neutral
// marker (ADR, FEAT, SYSRS; REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f).
export interface OutRef {
  readonly target: string
  readonly type: string
  readonly title: string
  readonly state: "ok" | "missing" | "hidden"
}

export interface Row {
  readonly id: string
  readonly type: string
  readonly lang: string
  readonly languages: readonly string[]
  readonly status: string
  readonly updated: string
  readonly version: string
  readonly title: string
  readonly file: string
  readonly out: readonly OutRef[]
  readonly in: readonly string[]
  readonly warnings: readonly string[]
}

// The id of a doc: the id of its frontmatter, else the UUID of its file
// name, so that only the doc itself gets the warning (spike B, finding 13).
export function docId(doc: ReadDoc): string {
  return doc.fields.id ?? fileUuid(doc.path.split("/").pop() ?? "") ?? doc.path
}

// The date of the last change as specmgr shows it: the date only (TXT
// 30490230, a date without quotes in the frontmatter; decided by the
// project lead on 2026-12-26).
export function day(value: string | undefined): string {
  return value === undefined ? "" : value.slice(0, 10)
}

export function buildRows(docs: readonly ReadDoc[]): Row[] {
  const byId = new Map<string, ReadDoc[]>()
  for (const d of docs) {
    if (d.show === "none") continue
    const id = docId(d)
    byId.set(id, [...(byId.get(id) ?? []), d])
  }
  // The variant that each row shows.
  const shown = new Map<string, ReadDoc>()
  for (const [id, variants] of byId) {
    const rowVariants = variants.filter((v) => v.show === "row")
    if (rowVariants.length === 0) continue
    shown.set(id, rowVariants.find((v) => v.language === LANGUAGE) ?? rowVariants[0])
  }
  const incoming = new Map<string, string[]>()
  for (const [id, d] of shown) {
    for (const target of new Set(d.references.map((r) => r.target))) incoming.set(target, [...(incoming.get(target) ?? []), id])
  }
  const rows: Row[] = []
  for (const [id, d] of shown) {
    const variants = byId.get(id) ?? []
    const out: OutRef[] = []
    const seen = new Set<string>()
    for (const r of d.references) {
      if (seen.has(r.target)) continue
      seen.add(r.target)
      const target = byId.get(r.target)
      const first = target?.find((v) => v.language === LANGUAGE) ?? target?.[0]
      const type = first?.fields.type?.toLowerCase() ?? r.type ?? ""
      const state = first === undefined ? "missing" : first.show === "hidden" ? "hidden" : "ok"
      out.push({ target: r.target, type, title: first?.title ?? "", state })
    }
    const missing = out.filter((o) => o.state === "missing").length
    const warnings = [
      ...d.findings.map((f) => f.message),
      ...(d.language !== LANGUAGE ? [`⚠ no ${LANGUAGE.toUpperCase()} variant, shown in ${d.language.toUpperCase()}`] : []),
      ...(missing > 0 ? [`⚠ missing doc in → (${missing} of ${out.length})`] : []),
    ]
    rows.push({
      id,
      type: d.fields.type ?? "",
      lang: d.language,
      languages: [...new Set(variants.filter((v) => v.show === "row").map((v) => v.language))].sort(),
      status: d.fields.status ?? "",
      updated: day(d.fields.updated),
      version: d.fields.version ?? "",
      title: d.title,
      file: d.path,
      out,
      in: [...new Set(incoming.get(id) ?? [])],
      warnings,
    })
  }
  // Sorted by Updated, newest first (mockup 1), then by title.
  return rows.sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title))
}
