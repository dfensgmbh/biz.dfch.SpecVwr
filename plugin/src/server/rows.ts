// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The rows of the table in one language (WP-26.2, feat-154), from the docs
// index: one row per doc in the selected language, English by default; a
// doc without the selected language is shown in EN, else in its first
// variant, with a warning, not hidden (DEC
// 47ea1248-18ba-4dc2-8bea-3ff50ca2addd; REQ
// 7dceb03d-f390-46a9-afa5-a1fcf76236c0). The server part sends all rows to
// the TUI part once (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0040).

import { DEFAULT_LANGUAGE, type DocsIndex, type IndexFinding, type Variant } from "./index-builder.ts"

export interface Row {
  readonly uuid: string
  readonly type: string
  // The language of the variant that the row shows, and all languages of
  // the doc, sorted.
  readonly language: string
  readonly languages: readonly string[]
  readonly status: string
  readonly version: string
  readonly created: string
  // The `updated` field is the date of the last change (TXT 30490230,
  // open question 3).
  readonly updated: string
  readonly title: string
  readonly path: string
  // The number of docs that refer to this doc (←) and of docs that this
  // variant refers to (→), each doc once (TXT 30490230, open questions 1
  // and 2).
  readonly incoming: number
  readonly outgoing: number
  readonly findings: readonly IndexFinding[]
}

// The variants that the rows of a doc show in a language, and whether the
// doc has no variant in that language.
function shown(variants: readonly Variant[], language: string): { list: readonly Variant[]; missing: boolean } {
  const inLanguage = variants.filter((v) => v.language === language)
  if (inLanguage.length > 0) return { list: inLanguage, missing: false }
  const en = variants.filter((v) => v.language === DEFAULT_LANGUAGE)
  return { list: en.length > 0 ? en : [variants[0]], missing: true }
}

// The rows of all docs with rows, sorted by path. Incoming references count
// the docs with rows whose shown variant refers to the doc; a hidden doc
// (ADR, FEAT, SYSRS) has no row the user can open, so it does not count.
export function rows(index: DocsIndex, language = DEFAULT_LANGUAGE): Row[] {
  const byDoc = new Map<string, { list: readonly Variant[]; missing: boolean }>()
  for (const d of index.docs.values()) if (d.show === "row") byDoc.set(d.uuid, shown(d.variants, language))

  const referrers = new Map<string, Set<string>>()
  for (const [uuid, s] of byDoc)
    for (const v of s.list)
      for (const r of v.references) {
        if (r.target === uuid) continue
        const set = referrers.get(r.target) ?? new Set<string>()
        set.add(uuid)
        referrers.set(r.target, set)
      }

  const out: Row[] = []
  for (const [uuid, s] of byDoc) {
    const doc = index.docs.get(uuid)!
    const languages = [...new Set(doc.variants.map((v) => v.language))].sort()
    for (const v of s.list) {
      const findings = [...(index.findings.get(v.path) ?? [])]
      if (s.missing) findings.push({ kind: "missing-language", cell: "language", detail: language, message: `⚠ the doc has no variant in the language ${language}` })
      // Two files with the same id and language are two docs in fact
      // (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040), so each row
      // shows the type of its own file.
      const duplicate = s.list.length > 1
      out.push({
        uuid,
        type: duplicate ? (v.fields.type ?? "").toLowerCase() : doc.type,
        language: v.language,
        languages,
        status: v.fields.status ?? "",
        version: v.fields.version ?? "",
        created: v.fields.created ?? "",
        updated: v.fields.updated ?? "",
        title: v.title,
        path: v.path,
        incoming: referrers.get(uuid)?.size ?? 0,
        outgoing: new Set(v.references.map((r) => r.target).filter((t) => t !== uuid)).size,
        findings,
      })
    }
  }
  return out.sort((a, b) => (a.path < b.path ? -1 : 1))
}
