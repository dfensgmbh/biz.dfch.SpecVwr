#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate check-sudo: no script of the project runs a command with sudo.
# A gate or a recipe must work with the rights of the user, locally and
# in CI.
#
# Checks the tracked files in scripts/, .github/, the feature scripts in
# .specmgr/feat/*/bin/ and the justfile, but not the examples in
# scripts/gates/fixtures/. Comment lines are skipped; this file is
# skipped, because it names the command.
#
# Usage: scripts/gates/check-sudo.sh [file ...]
#   Without files: the tracked files named above.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

self=scripts/gates/check-sudo.sh
if [ "$#" -eq 0 ]; then
  # The examples of test-gates (scripts/gates/fixtures/) are not checked;
  # one of them uses sudo on purpose.
  mapfile -t files < <(git ls-files -- scripts .github '.specmgr/feat/*/bin/*' justfile \
    ':!:scripts/gates/fixtures/*')
else
  files=("$@")
fi

checked=0
failed=0
for f in "${files[@]}"; do
  [ "$f" = "$self" ] && continue
  [ -f "$f" ] || continue
  checked=$((checked + 1))
  # A word "sudo" at the start of a command, on a line that is not a
  # comment.
  if hits=$(grep -nE '(^|[;&|(`[:space:]])sudo([[:space:]]|$)' "$f" |
      grep -vE '^[0-9]+:[[:space:]]*#'); then
    while IFS= read -r h; do
      echo "sudo: $f:${h%%:*}"
    done <<< "$hits"
    failed=$((failed + 1))
  fi
done

echo "checked: $checked files, failed: $failed"
[ "$failed" -eq 0 ]
