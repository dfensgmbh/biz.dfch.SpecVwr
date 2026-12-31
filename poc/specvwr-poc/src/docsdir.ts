// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Spike B (task 46, feat-83-spike-b-reader-a1-light): the docs folder as
// SpecMgr finds it when OpenCode starts it (REQ
// e445fab2-3e58-43f6-84dd-165b3c17cf3f, note of 2026-12-20):
// 1. SPECMGR_DOCS_DIR from the environment, when it is set;
// 2. else SPECMGR_DOCS_DIR from the first .env file upward from the
//    location directory of OpenCode;
// 3. else "docs". A relative folder is resolved against the location.
// No plugin option. Errors of the setup (REQ
// 31d2ae86-09f0-48bb-ab80-76c08a279afd) are thrown as SetupError.

import { readFile, stat } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"

export const VARIABLE = "SPECMGR_DOCS_DIR"

// The kind of a setup error, so that the TUI part can say what to do
// (review of PR #132, finding G3).
export type SetupKind = "not-found" | "env-unreadable"

export class SetupError extends Error {
  readonly kind: SetupKind
  constructor(message: string, kind: SetupKind = "not-found") {
    super(message)
    this.name = "SetupError"
    this.kind = kind
  }
}

export interface DocsDir {
  readonly dir: string
  readonly source: "environment" | ".env" | "default"
  readonly envFile?: string
}

// The subset of the .env format that SpecMgr's python-dotenv reads for one
// variable: [export ]KEY=VALUE, a value in single or double quotes, or a
// plain value with an optional " #" comment. Lines that do not match are
// ignored, as python-dotenv does.
export function readVariable(text: string, name: string): string | undefined {
  let found: string | undefined
  for (const line of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const m = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_.]*)\s*=\s*(.*)$/.exec(line)
    if (!m || m[1] !== name) continue
    const raw = m[2]
    const quoted = /^(['"])(.*)\1\s*(?:#.*)?$/.exec(raw)
    found = quoted ? quoted[2] : raw.replace(/\s+#.*$/, "").trim()
  }
  return found
}

async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

// The first .env file in start or a folder above it.
export async function findEnvFile(start: string): Promise<string | undefined> {
  let dir = resolve(start)
  for (;;) {
    const candidate = join(dir, ".env")
    if (await isFile(candidate)) return candidate
    const parent = dirname(dir)
    if (parent === dir) return undefined
    dir = parent
  }
}

export async function findDocsDir(location: string, env: Readonly<Record<string, string | undefined>> = process.env): Promise<DocsDir> {
  let value = env[VARIABLE]
  let source: DocsDir["source"] = "environment"
  let envFile: string | undefined
  if (value === undefined || value === "") {
    envFile = await findEnvFile(location)
    if (envFile !== undefined) {
      let text: string
      try {
        text = await readFile(envFile, "utf8")
      } catch (error) {
        throw new SetupError(`✖ the .env file cannot be read: ${envFile} (${error instanceof Error ? error.message : String(error)})`, "env-unreadable")
      }
      value = readVariable(text, VARIABLE)
      source = ".env"
    }
    if (value === undefined || value === "") {
      value = "docs"
      source = "default"
    }
  }
  const dir = resolve(location, value)
  let ok = false
  try {
    ok = (await stat(dir)).isDirectory()
  } catch {
    ok = false
  }
  if (!ok) throw new SetupError(`✖ the docs folder is not found: ${dir} (${source === "default" ? "default docs" : `${VARIABLE} from the ${source}`})`, "not-found")
  return envFile === undefined ? { dir, source } : { dir, source, envFile }
}
