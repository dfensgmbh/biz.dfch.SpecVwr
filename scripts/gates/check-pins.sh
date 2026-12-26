#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate check-pins: each action in the workflows is pinned to a full
# commit SHA with a version comment (QA 850d1d09-40af-480b-b716-33295a157159,
# 7.0010), for example:
#
#   uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
#
# Allowed without a SHA: a local action (uses: ./path). A container
# action (uses: docker://image) needs a digest (@sha256:...).
#
# Usage: scripts/gates/check-pins.sh [file ...]
#   Without files: all workflow files in .github/workflows/ and the
#   local actions in .github/actions/*/action.yml.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

default=false
if [ "$#" -eq 0 ]; then
  default=true
  set -- .github/workflows/*.yml .github/workflows/*.yaml \
    .github/actions/*/action.yml .github/actions/*/action.yaml
fi

checked=0
failed=0
for f in "$@"; do
  [ -f "$f" ] || continue
  n=0
  while IFS= read -r line || [ -n "$line" ]; do
    n=$((n + 1))
    line=${line%$'\r'}
    [[ "$line" =~ ^[[:space:]]*# ]] && continue
    # A "uses" key in flow style ({uses: ...}, "uses": ...) is not
    # checked by the rules below, so it fails: write it in block style.
    if [[ "$line" =~ [\{,][[:space:]]*[\"\']?uses[\"\']?[[:space:]]*: ]] ||
        [[ "$line" =~ ^[[:space:]]*(-[[:space:]]+)?[\"\']uses[\"\'][[:space:]]*: ]]; then
      checked=$((checked + 1))
      echo "flow style, write it as a block (uses: ...): $f:$n: $line"
      failed=$((failed + 1))
      continue
    fi
    # Only "uses:" keys (also as "- uses:"), not comments.
    [[ "$line" =~ ^[[:space:]]*(-[[:space:]]+)?uses:[[:space:]]*(.*)$ ]] || continue
    value=${BASH_REMATCH[2]}
    checked=$((checked + 1))
    if [[ "$value" =~ ^[\"\']?\./ ]]; then
      continue
    elif [[ "$value" =~ ^[\"\']?docker://[^[:space:]]+@sha256:[0-9a-f]{64}[\"\']?([[:space:]]|$) ]]; then
      continue
    elif [[ "$value" =~ ^[\"\']?[A-Za-z0-9._-]+/[A-Za-z0-9._/-]+@[0-9a-f]{40}[\"\']?[[:space:]]+#[[:space:]]*[^[:space:]]+ ]]; then
      continue
    fi
    echo "not pinned: $f:$n: $value"
    failed=$((failed + 1))
  done < "$f"
done

echo "checked: $checked, failed: $failed"
# The workflows use actions; a gate that finds none checks nothing.
if [ "$default" = true ] && [ "$checked" -eq 0 ]; then
  echo "check-pins: no uses: found in the workflows" >&2
  exit 1
fi
[ "$failed" -eq 0 ]
