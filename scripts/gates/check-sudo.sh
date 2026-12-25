#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate check-sudo: no script of the project runs a command with sudo.
# A gate or a recipe must work with the rights of the user, locally and
# in CI.
#
# Checks the tracked files in scripts/, .github/, the feature scripts in
# .specmgr/feat/*/bin/, the code of the proof of concept in poc/, the
# justfile and .pre-commit-config.yaml, but not the examples in
# scripts/gates/fixtures/. A "sudo" counts also in quotes, as in
# ["sudo", "apt"] (Python) or run: "sudo apt-get" (YAML). Comment lines
# (# or //) are skipped; this file is skipped, because it names the
# command.
#
# Usage: scripts/gates/check-sudo.sh [file ...]
#   Without files: the tracked files named above.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

self=scripts/gates/check-sudo.sh
if [ "$#" -eq 0 ]; then
  # The examples of test-gates (scripts/gates/fixtures/) are not checked;
  # one of them uses sudo on purpose.
  mapfile -t files < <(git ls-files -- scripts .github '.specmgr/feat/*/bin/*' poc \
    justfile .pre-commit-config.yaml ':!:scripts/gates/fixtures/*')
else
  files=("$@")
fi

# A word "sudo" at the start of a command or in quotes.
pattern="(^|[;&|(\`\"'[:space:]])sudo([\"'[:space:]]|\$)"

checked=0
failed=0
for f in "${files[@]}"; do
  [ "$f" = "$self" ] && continue
  [ -f "$f" ] || continue
  checked=$((checked + 1))
  # On a line that is not a comment.
  if hits=$(grep -nE "$pattern" "$f" |
      grep -vE '^[0-9]+:[[:space:]]*(#|//)'); then
    while IFS= read -r h; do
      echo "sudo: $f:${h%%:*}"
    done <<< "$hits"
    failed=$((failed + 1))
  fi
done

echo "checked: $checked files, failed: $failed"
[ "$failed" -eq 0 ]
