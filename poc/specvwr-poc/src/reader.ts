// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Spike B (task 46, feat-83-spike-b-reader-a1-light): the reader "A1 light"
// that the product owner decided after spike A (2026-12-20, TXT
// 7abbcc52-a11b-41d8-9a4f-296feaf528dc). It reads a fixed part of the
// format only, so that it does not repeat the parsing and the validation
// of specmgr:
// 1. the frontmatter with a safe YAML parser (YAML 1.1 like the SafeLoader
//    of PyYAML that specmgr 0.40.0 uses through python-frontmatter; threat
//    T05) and the static fields id, type, status, created, updated, version;
// 2. the title: the first H1 outside a fenced code block (SVG: <title>);
// 3. the references: `<TYPE> <uuid>` is typed, every other lower-case UUID
//    is untyped, the entries of `## Related Artifacts` are typed (REQ
//    87389da8-30de-42ef-929c-1fac77c9dea4; QA
//    1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0060 to 1.0080);
// 4. the types: a static list (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3).
// A doc is invalid only for the problems of REQ
// e5afbfa8-8c8b-4a58-a047-e17275703744 (changed on 2026-12-20); the
// schema is checked by specmgr.

import { parse as parseYaml } from "yaml"

export const SUPPORTED_TYPES: readonly string[] = ["gol", "req", "uc", "dec", "rsk", "tsk", "qa", "prb", "sop", "vcr", "txt", "set", "svg"]
// Known types that SpecVwr reads for the neutral marker (REQ
// 8cc825b6-57c1-4282-9f0b-fc2d6f46982f) but does not show.
export const HIDDEN_TYPES: readonly string[] = ["adr", "feat", "sysrs"]
// The format versions of the first version (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd).
export const SUPPORTED_VERSIONS: readonly string[] = ["1.0.0"]
export const FIELDS = ["id", "type", "status", "created", "updated", "version"] as const

const UUID_SOURCE = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"
// Not inside a word: no letter, digit or underscore directly before or after.
const UUID = new RegExp(`(?<![A-Za-z0-9_])${UUID_SOURCE}(?![A-Za-z0-9_])`, "g")
const TYPE_NAMES = [...SUPPORTED_TYPES, ...HIDDEN_TYPES].map((t) => t.toUpperCase()).join("|")
const TYPED = new RegExp(`(?<![A-Za-z0-9_])(${TYPE_NAMES}) (${UUID_SOURCE})(?![A-Za-z0-9_])`, "g")
const FILE_UUID = new RegExp(`^(${UUID_SOURCE})(?:-|\\.)`)
const BOUNDARY = /^-{3,}\s*$/
const FENCE = /^ {0,3}(`{3,}|~{3,})/

export type Field = (typeof FIELDS)[number]
export type Cell = Field | "title" | "file"

export interface Finding {
  readonly kind:
    | "not-utf8"
    | "no-frontmatter"
    | "invalid-yaml"
    | "no-id"
    | "no-type"
    | "unsupported-type"
    | "id-not-file-name"
    | "unsupported-version"
    | "no-title"
    | "outside-layout"
  readonly cell: Cell
  readonly message: string
}

export interface Reference {
  readonly target: string
  readonly type: string | null
  readonly place: "text" | "related"
  readonly line: number
  readonly column: number
}

export interface ReadDoc {
  readonly path: string
  readonly fields: Readonly<Partial<Record<Field, string>>>
  readonly title: string
  readonly language: string
  // "row": a row in the table; "hidden": a known type without a row (ADR,
  // FEAT, SYSRS), read only for the neutral marker; "none": not a doc.
  readonly show: "row" | "hidden" | "none"
  readonly findings: readonly Finding[]
  readonly references: readonly Reference[]
}

// The UUID at the start of the file name, or undefined (not a doc).
export function fileUuid(name: string): string | undefined {
  return FILE_UUID.exec(name)?.[1]
}

function scalar(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined
  if (value instanceof Date) return value.toISOString()
  if (typeof value === "object") return JSON.stringify(value)
  return String(value)
}

// The frontmatter between the first two lines of three or more "-", as
// python-frontmatter finds it; "open" when the second line is missing.
export function splitFrontmatter(text: string): { yaml: string; body: string; bodyLine: number } | "none" | "open" {
  const lines = text.split(/\r?\n/)
  if (lines.length === 0 || !BOUNDARY.test(lines[0])) return "none"
  for (let i = 1; i < lines.length; i++) {
    if (BOUNDARY.test(lines[i])) return { yaml: lines.slice(1, i).join("\n"), body: lines.slice(i + 1).join("\n"), bodyLine: i + 2 }
  }
  return "open"
}

// The first H1 outside a fenced code block.
export function firstH1(body: string): string {
  let fence: string | undefined
  for (const line of body.split(/\r?\n/)) {
    const f = FENCE.exec(line)
    if (f) {
      if (fence === undefined) fence = f[1]
      else if (f[1][0] === fence[0] && f[1].length >= fence.length && line.trim() === f[1]) fence = undefined
      continue
    }
    if (fence !== undefined) continue
    const h = /^ {0,3}# +(.+?)(?: +#+)?\s*$/.exec(line)
    if (h) return h[1].trim()
  }
  return ""
}

// The references of a body: typed `<TYPE> <uuid>`, untyped lower-case
// UUIDs, and the entries of `## Related Artifacts` (place "related").
// A reference to the doc itself is left out (1.0060); a UUID in a fenced
// code block counts like any other (1.0080).
export function references(body: string, ownId: string | undefined, firstLine = 1): Reference[] {
  const out: Reference[] = []
  let related = false
  let fence: string | undefined
  body.split(/\r?\n/).forEach((line, index) => {
    const f = FENCE.exec(line)
    if (f) {
      if (fence === undefined) fence = f[1]
      else if (f[1][0] === fence[0] && f[1].length >= fence.length && line.trim() === f[1]) fence = undefined
    } else if (fence === undefined && /^## /.test(line)) {
      related = /^## Related Artifacts\s*$/.test(line)
    }
    const place = related ? "related" : "text"
    const typedAt = new Set<number>()
    for (const m of line.matchAll(TYPED)) {
      const column = (m.index ?? 0) + m[1].length + 2
      typedAt.add(column)
      if (m[2] !== ownId) out.push({ target: m[2], type: m[1].toLowerCase(), place, line: firstLine + index, column })
    }
    for (const m of line.matchAll(UUID)) {
      const column = (m.index ?? 0) + 1
      if (typedAt.has(column) || m[0] === ownId) continue
      out.push({ target: m[0], type: null, place, line: firstLine + index, column })
    }
  })
  return out
}

function decodeEntities(text: string): string {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
}

// Read one file. relPath is the path below the docs folder with "/" as
// separator, for example "req/en/12/12682c70-...-title.md".
export function readDoc(relPath: string, bytes: Uint8Array): ReadDoc {
  const parts = relPath.split("/")
  const name = parts[parts.length - 1]
  const nameUuid = fileUuid(name)
  const findings: Finding[] = []
  const none: ReadDoc = { path: relPath, fields: {}, title: "", language: "", show: "none", findings, references: [] }
  if (nameUuid === undefined) return none

  const inLayout = parts.length === 4 && parts[2] === nameUuid.slice(0, 2)
  const language = inLayout ? parts[1] : "en"
  if (!inLayout) findings.push({ kind: "outside-layout", cell: "file", message: `⚠ not in the folder layout {type}/{language}/{id[:2]}/: ${relPath}` })

  let text: string
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    findings.push({ kind: "not-utf8", cell: "file", message: "⚠ the file is not UTF-8" })
    return { ...none, language, show: "row", findings }
  }

  const isSvg = name.endsWith(".svg")
  let yamlText: string | undefined
  let body = ""
  let bodyLine = 1
  if (isSvg) {
    // An SVG without the metadata block of specmgr is not a doc (for
    // example a rendered diagram in docs/img/); proposal of spike B, an
    // open point for the product owner.
    if (!/<metadata\s+id="specmgr"/.test(text)) return { ...none, findings: [] }
    const meta = /<metadata\s+id="specmgr"\s*>\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*<\/metadata>/.exec(text)
    const fm = meta ? splitFrontmatter(meta[1].trim()) : "none"
    if (typeof fm === "object") yamlText = fm.yaml
    else findings.push({ kind: "no-frontmatter", cell: "file", message: fm === "open" ? "⚠ the frontmatter is not closed" : "⚠ the file has no frontmatter" })
  } else {
    const fm = splitFrontmatter(text.replace(/^\uFEFF/, ""))
    if (typeof fm === "object") {
      yamlText = fm.yaml
      body = fm.body
      bodyLine = fm.bodyLine
    } else {
      findings.push({ kind: "no-frontmatter", cell: "file", message: fm === "open" ? "⚠ the frontmatter is not closed" : "⚠ the file has no frontmatter" })
      body = text
    }
  }

  const fields: Partial<Record<Field, string>> = {}
  if (yamlText !== undefined) {
    let data: unknown
    try {
      // YAML 1.1 (yaml-1.1 schema): no custom tags, no code; at most 100
      // aliases against a "billion laughs" document; duplicate keys fail.
      data = parseYaml(yamlText, { version: "1.1", uniqueKeys: true, maxAliasCount: 100, prettyErrors: false })
    } catch (error) {
      findings.push({ kind: "invalid-yaml", cell: "file", message: `⚠ the frontmatter is not valid YAML: ${(error instanceof Error ? error.message : String(error)).split("\n")[0]}` })
    }
    if (data !== undefined && (typeof data !== "object" || data === null || Array.isArray(data))) {
      if (data !== null) findings.push({ kind: "invalid-yaml", cell: "file", message: "⚠ the frontmatter is not a mapping" })
    } else if (data !== undefined) {
      for (const key of FIELDS) {
        const v = scalar((data as Record<string, unknown>)[key])
        if (v !== undefined) fields[key] = v
      }
    }
    const yamlFailed = findings.some((f) => f.kind === "invalid-yaml")
    if (!yamlFailed) {
      if (!fields.id) findings.push({ kind: "no-id", cell: "id", message: "⚠ the frontmatter has no id" })
      if (!fields.type) findings.push({ kind: "no-type", cell: "type", message: "⚠ the frontmatter has no type" })
    }
  }

  const type = fields.type?.toLowerCase()
  let show: ReadDoc["show"] = "row"
  if (type !== undefined && HIDDEN_TYPES.includes(type)) show = "hidden"
  else if (type !== undefined && !SUPPORTED_TYPES.includes(type))
    findings.push({ kind: "unsupported-type", cell: "type", message: `⚠ unsupported type: ${fields.type}` })
  else if (type === undefined && inLayout && HIDDEN_TYPES.includes(parts[0])) show = "hidden"

  if (fields.id !== undefined && fields.id !== nameUuid)
    findings.push({ kind: "id-not-file-name", cell: "id", message: `⚠ the id ${fields.id} differs from the UUID in the file name ${nameUuid}` })
  if (fields.version !== undefined && !SUPPORTED_VERSIONS.includes(fields.version))
    findings.push({ kind: "unsupported-version", cell: "version", message: `⚠ unsupported format version: ${fields.version}` })

  const title = isSvg ? decodeEntities(/<title>([\s\S]*?)<\/title>/.exec(text)?.[1].trim() ?? "") : firstH1(body)
  if (title === "") findings.push({ kind: "no-title", cell: "title", message: isSvg ? "⚠ the SVG has no <title>" : "⚠ the doc has no H1 title outside a fenced code block" })

  const refs = isSvg ? [] : references(body, fields.id ?? nameUuid, bodyLine)
  return { path: relPath, fields, title, language, show, findings, references: refs }
}
