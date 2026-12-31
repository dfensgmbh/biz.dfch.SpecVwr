// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The docs service of the server part (WP-26.3, feat-155): the only entry
// of the RPC handler, so that each layer calls only the layer below it
// (realisation concept TXT f66c44fd-04ff-424d-8a9d-dd6726404988, decided by
// the project lead on 2026-12-25). `rows` reads the docs and builds the
// index again each time the view is opened (UC
// 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1) and returns all rows of
// the selected language (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0040).
// `doc` answers from the index of the last read: no path of the RPC
// reaches the file system, so a path cannot lead out of the docs folder
// (GitHub issue #48). Nothing is written (REQ
// c2f70569-d631-49ed-8d81-060b5e4334f4).

import { findDocsFolder, SetupError, type DocsFolder, type IsKind, type ReadText } from "./docs-folder.ts"
import { listDocs, readDocs } from "./files.ts"
import { buildIndex, DEFAULT_LANGUAGE, type DocsIndex } from "./index-builder.ts"
import { rows, type Row } from "./rows.ts"
import type { Field } from "./reader.ts"

export type RowsResult =
  | {
      readonly status: "ok"
      readonly docsDir: string
      readonly source: DocsFolder["source"]
      readonly warnings: readonly string[]
      readonly languages: readonly string[]
      readonly files: number
      readonly ms: number
      readonly rows: readonly Row[]
    }
  | { readonly status: "setup-error"; readonly message: string }

export type DocResult =
  | {
      readonly status: "ok"
      readonly path: string
      readonly uuid: string
      readonly language: string
      readonly title: string
      readonly fields: Readonly<Partial<Record<Field, string>>>
      readonly body: string
    }
  | { readonly status: "unknown-path"; readonly message: string }

export interface ServiceOptions {
  readonly env?: Readonly<Record<string, string | undefined>>
  readonly io?: { readText?: ReadText; isFile?: IsKind; isDirectory?: IsKind }
  readonly now?: () => number
}

export class DocsService {
  private index: DocsIndex | undefined
  private readonly location: string
  private readonly options: ServiceOptions

  constructor(location: string, options: ServiceOptions = {}) {
    this.location = location
    this.options = options
  }

  async rows(language: string = DEFAULT_LANGUAGE): Promise<RowsResult> {
    const now = this.options.now ?? (() => performance.now())
    const start = now()
    let folder: DocsFolder
    try {
      folder = await findDocsFolder(this.location, this.options.env ?? process.env, this.options.io)
    } catch (error) {
      // The last index is dropped, so that `doc` does not answer from a
      // docs folder that is no longer found.
      this.index = undefined
      if (error instanceof SetupError) return { status: "setup-error", message: error.message }
      throw error
    }
    const files = await listDocs(folder.dir)
    const index = buildIndex(await readDocs(folder.dir, files))
    this.index = index
    const languages = [...new Set([...index.variants.values()].map((v) => v.language))].sort()
    return {
      status: "ok",
      docsDir: folder.dir,
      source: folder.source,
      warnings: folder.warnings,
      languages,
      files: files.length,
      rows: rows(index, language),
      ms: Math.round((now() - start) * 10) / 10,
    }
  }

  // One variant of the index of the last read, by its path below the docs
  // folder (the path of a row).
  doc(path: string): DocResult {
    const v = this.index?.variants.get(path)
    if (v === undefined) return { status: "unknown-path", message: `✖ not a doc of the last read: ${path}` }
    return { status: "ok", path: v.path, uuid: v.uuid, language: v.language, title: v.title, fields: v.fields, body: v.body }
  }
}
