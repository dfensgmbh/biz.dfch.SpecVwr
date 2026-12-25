// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Path check of the RPC (GitHub issue #48, feat-48-rpc-path-check): a
// folder that a caller of the RPC names must stay in the docs folder of the
// configuration. Both paths are compared after realpath, so that a link
// (symbolic link, junction) cannot lead out of the docs folder.

import { realpath } from "node:fs/promises"
import { isAbsolute, relative, resolve } from "node:path"

export class PathOutsideDocsDir extends Error {
  constructor(requested: string, docsDir: string) {
    super(`not in the docs folder ${docsDir}: ${requested}`)
    this.name = "PathOutsideDocsDir"
  }
}

// True when child is root or a folder inside root (both absolute and real).
export function isInside(root: string, child: string): boolean {
  const rel = relative(root, child)
  return rel === "" || (!isAbsolute(rel) && rel !== ".." && !rel.startsWith("../") && !rel.startsWith("..\\"))
}

export class FolderNotFound extends Error {
  constructor(requested: string, path: string) {
    super(`folder not found in the docs folder: ${requested} (${path})`)
    this.name = "FolderNotFound"
  }
}

// The real path of requested, resolved against base, when it is the docs
// folder or a folder inside it. Two checks: first the path as text, so that
// a path outside gives PathOutsideDocsDir even when it does not exist; then
// the real path, so that a link cannot lead out. A folder inside that does
// not exist gives FolderNotFound.
export async function inDocsDir(docsDir: string, base: string, requested: string | undefined): Promise<string> {
  const root = await realpath(docsDir)
  if (requested === undefined || requested === "") return root
  const path = resolve(base, requested)
  if (!isInside(resolve(docsDir), path) && !isInside(root, path)) throw new PathOutsideDocsDir(requested, root)
  let target: string
  try {
    target = await realpath(path)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") throw new FolderNotFound(requested, path)
    throw error
  }
  if (!isInside(root, target)) throw new PathOutsideDocsDir(requested, root)
  return target
}
