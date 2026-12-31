// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Lists and reads the doc files of the docs folder (WP-26.1, feat-153).
// Each file is read on its own, so that one file that cannot be read does
// not stop the others (spike B, finding 12), and at most READ_LIMIT files
// are open at the same time, so that a large docs folder does not reach
// the limit of open files (1,024 on a usual Linux; spike B, finding 15).
// The proof of concept read all files at the same time with Promise.all.
// Nothing is written (REQ c2f70569-d631-49ed-8d81-060b5e4334f4).

import { readdir, readFile } from "node:fs/promises"
import { join, relative, sep } from "node:path"
import { fileUuid, readDoc, unreadableDoc, type ReadDoc } from "./reader.ts"

// Measured on 2026-12-28 with the large test set of feat-8 (3,350 docs,
// warm, Node 24.19.0, median of 7 runs; feat-153, Task 110.110): with 64,
// the read is within about 3 % of the fastest limit on Windows, in the
// Linux file system of WSL 2 and on /mnt/c; 16 is about 9 % slower in the
// Linux file system, 256 gains about 3 % there with four times the open
// files. Far below the limit of 1,024 open files.
export const READ_LIMIT = 64

export type ReadBytes = (path: string) => Promise<Uint8Array>

// The paths below dir, with "/" as separator and sorted, of the files that
// can be docs: .md or .svg, with a UUID at the start of the file name.
export async function listDocs(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((e) => e.isFile() && /\.(md|svg)$/.test(e.name) && fileUuid(e.name) !== undefined)
    .map((e) => relative(dir, join(e.parentPath, e.name)).split(sep).join("/"))
    .sort()
}

// Reads the files (paths from listDocs) in their order, with at most limit
// files at the same time. A file that cannot be read becomes a row with a
// warning.
export async function readDocs(dir: string, files: readonly string[], limit = READ_LIMIT, read: ReadBytes = readFile): Promise<ReadDoc[]> {
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError(`the read limit must be a positive integer: ${limit}`)
  const docs: ReadDoc[] = new Array(files.length)
  let next = 0
  async function worker(): Promise<void> {
    while (next < files.length) {
      const index = next++
      const rel = files[index]
      try {
        docs[index] = readDoc(rel, await read(join(dir, ...rel.split("/"))))
      } catch (error) {
        const code = (error as { code?: unknown }).code
        docs[index] = unreadableDoc(rel, typeof code === "string" ? code : String(error))
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, files.length) }, worker))
  return docs
}
