// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The docs folder resolver of the server part (WP-26.1, feat-153): the
// docs folder as SpecMgr finds it when OpenCode starts it (REQ
// e445fab2-3e58-43f6-84dd-165b3c17cf3f, note of 2026-12-20), taken over
// from spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532):
// 1. SPECMGR_DOCS_DIR from the environment, when it is set; a set but
//    empty variable gives "docs" and the .env file is not read, as in
//    specmgr 0.40.0 (python-dotenv does not override a set variable, and
//    specmgr treats an empty value as not set; spike B, finding 11, case 1;
//    decided by the project lead on 2026-12-28);
// 2. else SPECMGR_DOCS_DIR from the first .env file upward from the
//    location directory of OpenCode. specmgr first looks upward from its
//    own installation folder; SpecVwr does not know that folder and keeps
//    the rule of REQ e445fab2 (finding 11, case 2; decided by the project
//    lead on 2026-12-28);
// 3. else "docs". A relative folder is resolved against the location.
// The .env file is read in the plain form only; a value that uses an escape
// in double quotes, ${...} or several lines gives a setup warning, because
// SpecVwr may then find another folder than specmgr (finding 10; decided
// by the project lead on 2026-12-28). Errors of the setup (REQ
// 31d2ae86-09f0-48bb-ab80-76c08a279afd) are thrown as SetupError. Nothing
// is written (REQ c2f70569-d631-49ed-8d81-060b5e4334f4).

import { readFile, stat } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"

export const VARIABLE = "SPECMGR_DOCS_DIR"

export class SetupError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "SetupError"
  }
}

export interface DocsFolder {
  readonly dir: string
  readonly source: "environment" | ".env" | "default"
  readonly envFile?: string
  // Setup warnings that start with ⚠; the folder is still used.
  readonly warnings: readonly string[]
}

export interface EnvValue {
  readonly value: string
  // The python-dotenv features that the value uses and SpecVwr does not
  // read, for example "${...}".
  readonly unread: readonly string[]
}

// The value of one variable in the text of a .env file: [export ]KEY=VALUE,
// a value in single or double quotes, or a plain value with an optional
// " #" comment. Lines that do not match are ignored, as python-dotenv does;
// the last value wins.
export function readVariable(text: string, name: string): EnvValue | undefined {
  let found: EnvValue | undefined
  for (const line of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const m = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_.]*)\s*=\s*(.*)$/.exec(line)
    if (!m || m[1] !== name) continue
    const raw = m[2]
    const quoted = /^(['"])(.*)\1\s*(?:#.*)?$/.exec(raw)
    const unread: string[] = []
    let value: string
    if (quoted) {
      value = quoted[2]
      if (quoted[1] === '"' && value.includes("\\")) unread.push("an escape with \\ in double quotes")
    } else {
      value = raw.replace(/\s+#.*$/, "").trim()
      if (/^['"]/.test(value)) unread.push("a value over several lines")
    }
    if ((!quoted || quoted[1] === '"') && value.includes("${")) unread.push("${...}")
    found = { value, unread }
  }
  return found
}

export type ReadText = (path: string) => Promise<string>
export type IsKind = (path: string) => Promise<boolean>

const isFile: IsKind = async (path) => (await stat(path).catch(() => undefined))?.isFile() ?? false
const isDirectory: IsKind = async (path) => (await stat(path).catch(() => undefined))?.isDirectory() ?? false
const readText: ReadText = (path) => readFile(path, "utf8")

// The first .env file in start or a folder above it.
export async function findEnvFile(start: string, fileExists: IsKind = isFile): Promise<string | undefined> {
  let dir = resolve(start)
  for (;;) {
    const candidate = join(dir, ".env")
    if (await fileExists(candidate)) return candidate
    const parent = dirname(dir)
    if (parent === dir) return undefined
    dir = parent
  }
}

export async function findDocsFolder(
  location: string,
  env: Readonly<Record<string, string | undefined>> = process.env,
  io: { readText?: ReadText; isFile?: IsKind; isDirectory?: IsKind } = {},
): Promise<DocsFolder> {
  const warnings: string[] = []
  let value = env[VARIABLE]
  let source: DocsFolder["source"] = "environment"
  let envFile: string | undefined
  if (value === undefined) {
    envFile = await findEnvFile(location, io.isFile ?? isFile)
    if (envFile !== undefined) {
      let text: string
      try {
        text = await (io.readText ?? readText)(envFile)
      } catch (error) {
        throw new SetupError(`✖ the .env file cannot be read: ${envFile} (${error instanceof Error ? error.message : String(error)})`)
      }
      const found = readVariable(text, VARIABLE)
      value = found?.value
      source = ".env"
      for (const feature of found?.unread ?? []) warnings.push(`⚠ ${VARIABLE} in ${envFile} uses ${feature}, which SpecVwr does not read; specmgr may use another folder`)
    }
  }
  if (value === undefined || value === "") {
    value = "docs"
    source = "default"
  }
  const dir = resolve(location, value)
  if (!(await (io.isDirectory ?? isDirectory)(dir))) throw new SetupError(`✖ the docs folder is not found: ${dir} (${source === "default" ? "default docs" : `${VARIABLE} from the ${source}`})`)
  return { dir, source, ...(envFile === undefined ? {} : { envFile }), warnings }
}
