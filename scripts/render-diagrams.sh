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
# Needs Java and the variable SPECMGR_PLANTUML_JAR (path to plantuml.jar).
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
jar="${SPECMGR_PLANTUML_JAR:?SPECMGR_PLANTUML_JAR is not set (path to plantuml.jar)}"
command -v java >/dev/null || { echo "java not found" >&2; exit 2; }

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
    if ! java -DPLANTUML_SECURITY_PROFILE=SANDBOX -jar "$jar" \
        -tsvg -failfast2 -pipe < "$work/$i.puml" > "$work/$i.raw"; then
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
