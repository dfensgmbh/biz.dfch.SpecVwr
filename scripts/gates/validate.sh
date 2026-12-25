#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate validate: every tracked specmgr document is valid.
#
# Lints the tracked Markdown files under docs/, the specmgr svg
# documents (docs/svg/; not the rendered diagrams in docs/img/) and the
# feature plans (.specmgr/feat/<id>/README.md) with `specmgr lint`. Git-ignored files,
# for example the local AI usage log, are not checked. The specmgr
# version is the one pinned in .mcp.json, so the gate and the MCP server
# use the same rules.
#
# Usage: scripts/gates/validate.sh
# Needs git and uv (uvx) on the PATH.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

version=$(grep -oE 'biz-dfch-specmgr\[mcp\]==[0-9][0-9.]*' .mcp.json \
  | head -1 | cut -d= -f3)
[ -n "$version" ] || {
  echo "validate: no pinned specmgr version (==x.y.z) in .mcp.json" >&2
  exit 2
}

# specmgr prints symbols that the Windows console code page cannot show.
export PYTHONUTF8=1

# A gate that finds no document checks nothing, so it fails.
docs=(-- 'docs/*.md' 'docs/svg/*.svg' '.specmgr/feat/*/README.md')
[ -n "$(git ls-files "${docs[@]}")" ] || {
  echo "validate: no tracked specmgr document found" >&2
  exit 2
}

# Batches of 100 files keep the command line short on Windows; xargs
# exits with 123 when one batch fails.
git ls-files -z "${docs[@]}" |
  xargs -0 -r -n 100 uvx --quiet --from "biz-dfch-specmgr[cli,mcp]==$version" \
    specmgr lint
