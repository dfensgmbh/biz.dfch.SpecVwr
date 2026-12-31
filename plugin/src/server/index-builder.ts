// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The index builder of the server part (WP-26.2, feat-154): the docs index
// B1, own data structures in memory (DEC
// 8237ddad-d24e-4bb6-a785-ed5d7bce736f; QA
// 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010), after the data
// model of task 16 (TXT 30490230-e764-49f3-acf1-45e597223d25). One builder
// fills all maps from one read, so that no reference or finding points to
// a variant that is not in the index. The index is built again each time
// the view is opened and is never written (REQ
// c2f70569-d631-49ed-8d81-060b5e4334f4).

import { fileUuid, type Cell, type Finding, type ReadDoc, type Reference } from "./reader.ts"
import { HIDDEN_TYPES } from "./types.ts"

export const DEFAULT_LANGUAGE = "en"

// One file of a doc in one language, with the UUID of the doc.
export interface Variant extends ReadDoc {
  readonly uuid: string
}

export interface Doc {
  readonly uuid: string
  // The type of the EN variant, else of the first variant (by path), in
  // lower case; "" when that variant has no type.
  readonly type: string
  // "hidden": a known type without rows (ADR, FEAT, SYSRS), kept only for
  // the neutral marker of a reference (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f).
  readonly show: "row" | "hidden"
  readonly variants: readonly Variant[]
}

export interface IndexFinding {
  readonly kind: Finding["kind"] | "missing-reference" | "duplicate-id" | "missing-language" | "type-differs-from-en"
  readonly cell: Cell
  // Tells two findings of the same kind in one cell apart, for example the
  // UUID of each missing referenced doc (TXT 30490230, Finding).
  readonly detail: string
  readonly message: string
}

export interface Incoming {
  readonly sourcePath: string
  readonly reference: Reference
}

export interface DocsIndex {
  readonly docs: ReadonlyMap<string, Doc>
  readonly variants: ReadonlyMap<string, Variant>
  // Key "uuid|language"; more than one variant is a duplicate id.
  readonly byId: ReadonlyMap<string, readonly Variant[]>
  readonly outgoing: ReadonlyMap<string, readonly Reference[]>
  readonly incoming: ReadonlyMap<string, readonly Incoming[]>
  readonly findings: ReadonlyMap<string, readonly IndexFinding[]>
}

const key = (uuid: string, language: string) => `${uuid}|${language}`
const name = (path: string) => path.slice(path.lastIndexOf("/") + 1)

function fromReader(f: Finding): IndexFinding {
  return { kind: f.kind, cell: f.cell, detail: "", message: f.message }
}

// Builds the index from the read docs (readDocs of files.ts). Files that
// are not docs (show "none") are left out.
export function buildIndex(read: readonly ReadDoc[]): DocsIndex {
  const variants = new Map<string, Variant>()
  const grouped = new Map<string, Variant[]>()
  const byId = new Map<string, Variant[]>()
  for (const d of read) {
    if (d.show === "none") continue
    // A doc whose frontmatter has no id gets the UUID of its file name, so
    // that only the doc itself gets the warning (spike B, finding 13).
    const uuid = d.fields.id ?? (fileUuid(name(d.path)) as string)
    const v: Variant = { ...d, uuid }
    variants.set(v.path, v)
    grouped.set(uuid, [...(grouped.get(uuid) ?? []), v])
    byId.set(key(uuid, v.language), [...(byId.get(key(uuid, v.language)) ?? []), v])
  }

  const docs = new Map<string, Doc>()
  for (const [uuid, list] of grouped) {
    list.sort((a, b) => (a.path < b.path ? -1 : 1))
    // The type of the EN variant, else of the first variant (data model,
    // Doc; DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd: EN is the fallback).
    const lead = list.find((v) => v.language === DEFAULT_LANGUAGE) ?? list[0]
    const type = (lead.fields.type ?? "").toLowerCase()
    const show = lead.show === "hidden" || HIDDEN_TYPES.includes(type) ? "hidden" : "row"
    docs.set(uuid, { uuid, type, show, variants: list })
  }

  const outgoing = new Map<string, Reference[]>()
  const incoming = new Map<string, Incoming[]>()
  const findings = new Map<string, IndexFinding[]>()
  for (const v of variants.values()) {
    const own = v.findings.map(fromReader)
    if ((byId.get(key(v.uuid, v.language)) ?? []).length > 1)
      own.push({ kind: "duplicate-id", cell: "id", detail: v.uuid, message: `⚠ another file has the same id and language: ${v.uuid}` })
    // A variant whose type differs from the type of the EN variant of the
    // same doc is an invalid doc (data model TXT 30490230, Doc; product
    // owner, 2026-12-20, open question 4, confirmed on 2026-12-28, D1 of
    // the review of PR #56; GitHub issue #156). Without an EN variant there
    // is no such finding; a variant without a type has the finding no-type.
    const doc = docs.get(v.uuid) as Doc
    const ownType = v.fields.type?.toLowerCase()
    if (v.language !== DEFAULT_LANGUAGE && ownType !== undefined && doc.variants.some((x) => x.language === DEFAULT_LANGUAGE) && ownType !== doc.type)
      own.push({ kind: "type-differs-from-en", cell: "type", detail: doc.type, message: `⚠ invalid doc: the type ${v.fields.type} differs from the type ${doc.type} of the EN variant` })
    outgoing.set(v.path, [...v.references])
    for (const r of v.references) incoming.set(r.target, [...(incoming.get(r.target) ?? []), { sourcePath: v.path, reference: r }])
    // A typed reference to an ADR, a FEAT or a SYSRS gets the neutral
    // marker and no warning, also when the doc is not in the docs folder
    // (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f; edge case unsupported-refs).
    const neutral = new Set(v.references.filter((r) => r.type !== null && HIDDEN_TYPES.includes(r.type)).map((r) => r.target))
    for (const target of new Set(v.references.map((r) => r.target)))
      if (!docs.has(target) && !neutral.has(target)) own.push({ kind: "missing-reference", cell: "references", detail: target, message: `⚠ missing referenced doc: ${target}` })
    findings.set(v.path, own)
  }
  return { docs, variants, byId, outgoing, incoming, findings }
}
