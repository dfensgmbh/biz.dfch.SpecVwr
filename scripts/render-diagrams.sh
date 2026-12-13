#!/usr/bin/env bash
# Render every ```plantuml block in the Markdown files under docs/ to an SVG
# in docs/img/, so that GitHub can show the diagrams.
#
#   docs/<type>/<doc>.md with one block   -> docs/img/<doc>.svg
#   docs/<type>/<doc>.md with n blocks    -> docs/img/<doc>-1.svg ... -<n>.svg
#
# Usage:
#   scripts/render-diagrams.sh          render all diagrams, remove SVGs
#                                       whose source block no longer exists
#   scripts/render-diagrams.sh --check  change nothing; exit 1 when an SVG
#                                       is missing, out of date or orphaned
#
# A block starts at a line that is exactly ```plantuml (spaces at the end
# are allowed) and ends at the next line that is exactly ```. Other forms,
# for example ```puml or an indented block, are not found.
#
# Renderer: the pinned container image in SPECMGR_PLANTUML_IMAGE (default
# below), with `docker` or, from Git Bash on Windows, with `wsl.exe --
# docker` (Docker Engine in WSL 2). The container has no network. The
# image fixes PlantUML, Java and the fonts, so every computer and CI make
# the same SVG; only then can --check compare the bytes.
# Fallback without Docker: Java and SPECMGR_PLANTUML_JAR (path to
# plantuml.jar); the SVGs can then differ from the committed ones.
#
# Rendering is local only; no diagram is sent to a PlantUML server. The
# SANDBOX security profile blocks !include and !includeurl from the
# network. The script stops when PlantUML reports an error.
# Git-ignored files (for example the local AI usage log) are skipped.

set -euo pipefail

mode=render
case "${1:-}" in
  "") ;;
  --check) mode=check ;;
  *) echo "usage: $0 [--check]" >&2; exit 2 ;;
esac

cd "$(git rev-parse --show-toplevel)"
image="${SPECMGR_PLANTUML_IMAGE:-plantuml/plantuml:1.2026.10@sha256:2cf2f097652701319e29b9e6a809e68d4ddb06fbeeb696705c097da8fa6d0507}"
# Git Bash must not change the arguments for wsl.exe into Windows paths.
export MSYS_NO_PATHCONV=1
docker=()
if command -v docker >/dev/null && docker info >/dev/null 2>&1; then
  docker=(docker)
elif command -v wsl.exe >/dev/null && wsl.exe -- docker info >/dev/null 2>&1; then
  docker=(wsl.exe -- docker)
elif [ -n "${SPECMGR_PLANTUML_JAR:-}" ] && command -v java >/dev/null; then
  echo "warning: Docker not found; rendering with $SPECMGR_PLANTUML_JAR." >&2
  echo "warning: the SVGs can differ from the ones made in the container." >&2
else
  echo "Docker not found, and no fallback (Java and SPECMGR_PLANTUML_JAR)" >&2
  exit 2
fi

# Render one PlantUML text from stdin to an SVG on stdout.
render() {
  if [ "${#docker[@]}" -gt 0 ]; then
    "${docker[@]}" run --rm -i --network none \
      -e PLANTUML_SECURITY_PROFILE=SANDBOX \
      "$image" -tsvg -failfast2 -pipe
  else
    java -DPLANTUML_SECURITY_PROFILE=SANDBOX -jar "$SPECMGR_PLANTUML_JAR" \
      -tsvg -failfast2 -pipe
  fi
}

out=docs/img
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

status=0
expected="$tmp/expected.txt"
: > "$expected"

# Tracked and untracked (but not ignored) Markdown files under docs/.
git ls-files -z --cached --others --exclude-standard -- 'docs/*.md' | sort -z |
while IFS= read -r -d '' md; do
  [ -f "$md" ] || continue
  stem=$(basename "$md" .md)
  # The SVG name comes from the file name only; two files with the same
  # name in different folders would write the same SVG.
  if [ -e "$tmp/names/$stem" ]; then
    echo "same file name twice: $md and $(cat "$tmp/names/$stem")" >&2
    exit 1
  fi
  mkdir -p "$tmp/names"
  echo "$md" > "$tmp/names/$stem"
  work=$(mktemp -d "$tmp/work.XXXXXX")
  # Extract the blocks as 1.puml, 2.puml, ... (line endings normalised to LF).
  awk -v dir="$work" '
    { sub(/\r$/, "") }
    /^```plantuml[[:space:]]*$/ { n++; f = dir "/" n ".puml"; inb = 1; next }
    inb && /^```[[:space:]]*$/  { inb = 0; close(f); next }
    inb                         { print > f }
  ' "$md"
  count=$(find "$work" -name '*.puml' | wc -l)
  for ((i = 1; i <= count; i++)); do
    name="$stem"
    [ "$count" -gt 1 ] && name="$stem-$i"
    svg="$out/$name.svg"
    echo "$svg" >> "$expected"
    if ! render < "$work/$i.puml" > "$work/$i.raw"; then
      echo "render failed: $md (block $i)" >&2
      exit 1
    fi
    tr -d '\r' < "$work/$i.raw" > "$work/$i.svg"
    if [ ! -s "$work/$i.svg" ]; then
      echo "render failed: $md (block $i)" >&2
      exit 1
    fi
    if [ "$mode" = check ]; then
      if [ ! -f "$svg" ]; then
        echo "missing: $svg (from $md)"
        echo fail >> "$tmp/status"
      elif ! tr -d '\r' < "$svg" | cmp -s - "$work/$i.svg"; then
        echo "out of date: $svg (from $md)"
        echo fail >> "$tmp/status"
      fi
    else
      mkdir -p "$out"
      if [ -f "$svg" ] && tr -d '\r' < "$svg" | cmp -s - "$work/$i.svg"; then
        echo "unchanged: $svg"
      else
        cp "$work/$i.svg" "$svg"
        echo "rendered: $svg"
      fi
    fi
  done
done

# SVGs in docs/img/ without a source block.
if [ -d "$out" ]; then
  for svg in "$out"/*.svg; do
    [ -e "$svg" ] || continue
    if ! grep -qxF "$svg" "$expected"; then
      if [ "$mode" = check ]; then
        echo "no source block: $svg"
        echo fail >> "$tmp/status"
      else
        rm "$svg"
        echo "removed: $svg"
      fi
    fi
  done
fi

if [ -s "$tmp/status" ]; then
  echo "Diagrams are out of date. Run scripts/render-diagrams.sh and commit docs/img/." >&2
  status=1
fi
exit $status
