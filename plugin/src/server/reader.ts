// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The doc reader of the server part (WP-26.1, feat-153): the reader "A1
// light" that the product owner decided after spike A (2026-12-20, TXT
// 7abbcc52-a11b-41d8-9a4f-296feaf528dc), taken over from spike B (TXT
// 7b899d46-8d99-465b-bbd2-f060d635b532). It reads a fixed part of the
// format only, so that it does not repeat the parsing and the validation
// of specmgr:
// 1. the frontmatter with a safe YAML parser (YAML 1.1 like the SafeLoader
//    of PyYAML that specmgr 0.40.0 uses through python-frontmatter; threat
//    T05) and the static fields id, type, status, created, updated, version
//    (REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7);
// 2. the title: the first H1 outside a fenced code block (SVG: <title>);
// 3. the references (references.ts);
// 4. the types: a static list (types.ts).
// A doc is invalid only for the problems of REQ
// e5afbfa8-8c8b-4a58-a047-e17275703744; the schema is checked by specmgr.
// The reader never writes (REQ c2f70569-d631-49ed-8d81-060b5e4334f4): it
// gets the bytes of a file and returns what it found.

import { parse as parseYaml } from "yaml"
import { FenceState, references, type Reference } from "./references.ts"
import { HIDDEN_TYPES, SUPPORTED_TYPES } from "./types.ts"

// The format versions of the first version (REQ
// 31d2ae86-09f0-48bb-ab80-76c08a279afd). The version per type is WP-26.4.
export const SUPPORTED_VERSIONS: readonly string[] = ["1.0.0"]
export const FIELDS = ["id", "type", "status", "created", "updated", "version"] as const

const UUID_SOURCE = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}"
const FILE_UUID = new RegExp(`^(${UUID_SOURCE})(?:-|\\.)`)
const BOUNDARY = /^-{3,}\s*$/

export type Field = (typeof FIELDS)[number]
export type Cell = Field | "title" | "file" | "references" | "language"
export type { Reference }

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
    | "no-svg-metadata"
    | "not-readable"
    | "bom"
  readonly cell: Cell
  readonly message: string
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
  // The text after the frontmatter, kept for the doc view (data model TXT
  // 30490230, Variant); "" for an SVG and a file that is not read.
  readonly body: string
}

// The UUID at the start of the file name, or undefined (not a doc).
export function fileUuid(name: string): string | undefined {
  return FILE_UUID.exec(name)?.[1]
}

function scalar(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined
  // A date without quotes (YAML 1.1, for example `created: 2026-12-07`)
  // is shown as specmgr shows it, as the date only (data model TXT
  // 30490230, decided by the project lead on 2026-12-26; spike B, finding
  // 8). YAML gives such a date as midnight UTC; a time without quotes stays
  // a time in UTC (midnight UTC exactly also shows as the date only).
  if (value instanceof Date) {
    const iso = value.toISOString()
    return iso.endsWith("T00:00:00.000Z") ? iso.slice(0, 10) : iso
  }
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
  const fences = new FenceState()
  for (const line of body.split(/\r?\n/)) {
    if (fences.step(line) || fences.inside) continue
    const h = /^ {0,3}# +(.+?)(?: +#+)?\s*$/.exec(line)
    if (h) return h[1].trim()
  }
  return ""
}

function decodeEntities(text: string): string {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
}

// The place of a file in the folder layout {type}/{language}/{id[:2]}/.
function layout(relPath: string): { parts: string[]; name: string; nameUuid: string | undefined; inLayout: boolean; language: string } {
  const parts = relPath.split("/")
  const name = parts[parts.length - 1]
  const nameUuid = fileUuid(name)
  const inLayout = nameUuid !== undefined && parts.length === 4 && parts[2] === nameUuid.slice(0, 2)
  return { parts, name, nameUuid, inLayout, language: inLayout ? parts[1] : "en" }
}

function layoutFinding(relPath: string): Finding {
  return { kind: "outside-layout", cell: "file", message: `⚠ not in the folder layout {type}/{language}/{id[:2]}/: ${relPath}` }
}

// A file that cannot be read (no read permission, a lock of another
// program) is a row with a warning, as the other problems of REQ
// e5afbfa8-8c8b-4a58-a047-e17275703744 (spike B, finding 12).
export function unreadableDoc(relPath: string, reason: string): ReadDoc {
  const { inLayout, language } = layout(relPath)
  const findings: Finding[] = inLayout ? [] : [layoutFinding(relPath)]
  findings.push({ kind: "not-readable", cell: "file", message: `⚠ the file cannot be read: ${reason}` })
  return { path: relPath, fields: {}, title: "", language, show: "row", findings, references: [], body: "" }
}

// Read one file. relPath is the path below the docs folder with "/" as
// separator, for example "req/en/12/12682c70-...-title.md".
export function readDoc(relPath: string, bytes: Uint8Array): ReadDoc {
  const { parts, name, nameUuid, inLayout, language } = layout(relPath)
  const findings: Finding[] = []
  const none: ReadDoc = { path: relPath, fields: {}, title: "", language: "", show: "none", findings, references: [], body: "" }
  if (nameUuid === undefined) return none

  if (!inLayout) findings.push(layoutFinding(relPath))

  let text: string
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  } catch {
    findings.push({ kind: "not-utf8", cell: "file", message: "⚠ the file is not UTF-8" })
    return { ...none, language, show: "row", findings }
  }
  // A UTF-8 byte order mark: the doc is read as if it were not there (the
  // TextDecoder drops it), and a warning says that specmgr lint does not
  // accept the file (REQ e5afbfa8-8c8b-4a58-a047-e17275703744; product
  // owner, 2026-12-25, GitHub issue #117; edge case bom). The bytes are
  // checked, because the decoded text no longer has the BOM.
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf)
    findings.push({ kind: "bom", cell: "file", message: "⚠ the file starts with a byte order mark (BOM); specmgr lint does not accept it" })

  const isSvg = name.endsWith(".svg")
  let yamlText: string | undefined
  let body = ""
  let bodyLine = 1
  if (isSvg) {
    // An SVG without the metadata block of specmgr is an invalid doc with a
    // warning (for example a rendered diagram in docs/img/): the REQs stay,
    // the rule of spike B is not taken over (finding 4; decided by the
    // project lead on 2026-12-24).
    if (!/<metadata\s+id="specmgr"/.test(text)) {
      findings.push({ kind: "no-svg-metadata", cell: "file", message: "⚠ the SVG has no specmgr metadata" })
      const svgTitle = decodeEntities(/<title>([\s\S]*?)<\/title>/.exec(text)?.[1].trim() ?? "")
      return { ...none, title: svgTitle, language, show: "row", findings }
    }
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
  return { path: relPath, fields, title, language, show, findings, references: refs, body: isSvg ? "" : body }
}
