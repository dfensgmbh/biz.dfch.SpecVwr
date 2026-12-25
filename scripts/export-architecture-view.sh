#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
# SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch

# Exports one view of the architecture model (architecture/workspace.dsl,
# C4 in the Structurizr DSL; REQ 37f868d0-a671-4a02-8316-0a46c52b3007) to
# SVG, locally and without network:
#   1. Structurizr CLI: validate, then export to PlantUML (Structurizr
#      styles, format plantuml/structurizr; accepted by the code owner on
#      2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0030).
#   2. PlantUML: render the PlantUML file of the view to SVG.
# Both run in pinned containers with --network none (AGENTS.md: never a
# Structurizr cloud service or a public PlantUML server). On Windows,
# Docker Engine runs in WSL 2 and is called through wsl.exe.
#
# Usage: scripts/export-architecture-view.sh <view-key> <output.svg>
#   for example: scripts/export-architecture-view.sh VP01-SystemContext /tmp/vp01.svg
# Then store the SVG as a specmgr svg document with the MCP tool
# adopt_svg (with the id of the existing document for a new version).

set -euo pipefail

# Pinned by tag and digest, as in scripts/render-diagrams.sh.
STRUCTURIZR_IMAGE=structurizr/structurizr:2026.10.26-noble@sha256:1081d615e7a539aee8b8360e36a58f42ff6412dd8f0e1b053134cb2c76ab2303
PLANTUML_IMAGE=plantuml/plantuml:1.2026.10@sha256:2cf2f097652701319e29b9e6a809e68d4ddb06fbeeb696705c097da8fa6d0507
[ $# -eq 2 ] || { echo "usage: $0 <view-key> <output.svg>" >&2; exit 2; }
VIEW_KEY=$1
out=$2

root=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# Finds Docker (also Docker Engine in WSL 2) and checks that the daemon
# runs; there is no fallback without Docker (AGENTS.md).
. "$root/scripts/lib/docker.sh"
[ "${#docker[@]}" -gt 0 ] || {
  echo "$0: no running Docker found (on Windows: Docker Engine in WSL 2)" >&2
  exit 2
}
mount=$(host_path "$root/architecture")
workmount=$(host_path "$work")

"${docker[@]}" run --rm --network none -v "$mount:/w:ro" \
  "$STRUCTURIZR_IMAGE" validate -w /w/workspace.dsl
"${docker[@]}" run --rm --network none -v "$mount:/w:ro" -v "$workmount:/o" \
  "$STRUCTURIZR_IMAGE" export -w /w/workspace.dsl -f plantuml/structurizr -o /o \
  >/dev/null
# The PlantUML file is read from standard input; SANDBOX blocks includes
# of files and URLs, -failfast2 stops at the first error.
"${docker[@]}" run --rm -i --network none \
  -e PLANTUML_SECURITY_PROFILE=SANDBOX \
  "$PLANTUML_IMAGE" -tsvg -failfast2 -pipe \
  < "$work/structurizr-$VIEW_KEY.puml" > "$out"
echo "written: $out"
