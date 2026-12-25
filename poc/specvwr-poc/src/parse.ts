// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Parser of the SpecVwr proof of concept (task 13, feat-38): the
// frontmatter fields id, type and status, the H1 title and the UUIDs in
// the free text. Moved from measure.ts when the measurements were removed
// (GitHub issue #48, feat-48-rpc-path-check).

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g

export interface Doc {
  readonly path: string
  readonly id: string
  readonly type: string
  readonly status: string
  readonly title: string
  readonly body: string
  readonly refs: readonly string[]
}

export function parse(path: string, text: string): Doc {
  let id = ""
  let type = ""
  let status = ""
  let body = text
  const fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)
  if (fm) {
    body = text.slice(fm[0].length)
    for (const line of fm[1].split(/\r?\n/)) {
      const kv = /^(id|type|status):\s*['"]?([^'"]*)['"]?\s*$/.exec(line)
      if (kv?.[1] === "id") id = kv[2]
      if (kv?.[1] === "type") type = kv[2]
      if (kv?.[1] === "status") status = kv[2]
    }
  }
  const title = /^# (.+)$/m.exec(body)?.[1].trim() ?? ""
  const refs = [...new Set(body.match(UUID) ?? [])].filter((u) => u !== id)
  return { path, id, type, status, title, body, refs }
}
