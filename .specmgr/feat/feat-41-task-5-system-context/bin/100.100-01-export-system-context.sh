#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Exports the system context view (VP01) of the Structurizr workspace of
# this feature to SVG, locally and without network:
#   1. Structurizr CLI: validate, then export to PlantUML (Structurizr
#      styles, format plantuml/structurizr).
#   2. PlantUML: render the PlantUML file to SVG.
# Both run in pinned containers with --network none (AGENTS.md: never a
# Structurizr cloud service or a public PlantUML server). On Windows,
# Docker Engine runs in WSL 2 and is called through wsl.exe.
#
# Usage: bin/100.100-01-export-system-context.sh <output.svg>
# Then store the SVG as a specmgr svg document with the MCP tool
# adopt_svg (with the id of the existing document for a new version).

set -euo pipefail

STRUCTURIZR_IMAGE=structurizr/structurizr:2026.10.26-noble
PLANTUML_IMAGE=plantuml/plantuml:1.2026.10
VIEW_KEY=VP01-SystemContext

[ $# -eq 1 ] || { echo "usage: $0 <output.svg>" >&2; exit 2; }
out=$1

here=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

if command -v docker >/dev/null 2>&1; then
  docker=(docker)
  mount=$here
  workmount=$work
else
  docker=(wsl.exe -- docker)
  export MSYS_NO_PATHCONV=1
  mount=$(wsl.exe wslpath -a "$(cygpath -m "$here")" | tr -d '\r')
  workmount=$(wsl.exe wslpath -a "$(cygpath -m "$work")" | tr -d '\r')
fi

"${docker[@]}" run --rm --network none -v "$mount:/w:ro" \
  "$STRUCTURIZR_IMAGE" validate -w /w/workspace.dsl
"${docker[@]}" run --rm --network none -v "$mount:/w:ro" -v "$workmount:/o" \
  "$STRUCTURIZR_IMAGE" export -w /w/workspace.dsl -f plantuml/structurizr -o /o \
  >/dev/null
"${docker[@]}" run --rm -i --network none "$PLANTUML_IMAGE" -tsvg -pipe \
  < "$work/structurizr-$VIEW_KEY.puml" > "$out"
echo "written: $out"
