#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate check-workflows: the workflow files have no syntax errors, no
# wrong expressions and no shell errors in `run:` steps (actionlint with
# shellcheck, in a pinned container without network).
#
# Usage: scripts/gates/check-workflows.sh [file ...]
#   Without files: all workflow files in .github/workflows/.
# Needs Docker (see scripts/lib/docker.sh).
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
image="rhysd/actionlint:1.7.12@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667"

. scripts/lib/docker.sh
[ "${#docker[@]}" -gt 0 ] || { echo "check-workflows: Docker not found" >&2; exit 2; }

if [ "$#" -eq 0 ]; then
  set -- .github/workflows/*.yml .github/workflows/*.yaml
fi

checked=0
failed=0
for f in "$@"; do
  [ -f "$f" ] || continue
  checked=$((checked + 1))
  # The file goes in through stdin, so the container needs no mount.
  if ! "${docker[@]}" run --rm -i --network none "$image" \
      -stdin-filename "$f" - < "$f"; then
    failed=$((failed + 1))
  fi
done

echo "checked: $checked, failed: $failed"
[ "$failed" -eq 0 ]
