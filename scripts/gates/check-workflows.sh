#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate check-workflows: the workflow files have no syntax errors, no
# wrong expressions and no shell errors in `run:` steps (actionlint with
# shellcheck, in a pinned container without network).
#
# The repository is mounted read-only, so actionlint also reads the
# local actions (.github/actions/*/action.yml) and checks the `with:`
# inputs of each `uses: ./...` step against them. actionlint does not
# lint the `run:` scripts inside a composite action; that is a limit of
# the tool.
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

files=()
for f in "$@"; do
  [ -f "$f" ] && files+=("$f")
done
[ "${#files[@]}" -gt 0 ] || { echo "check-workflows: no workflow file found" >&2; exit 2; }

# The paths are relative to the root of the repository, which is the
# working directory in the container.
"${docker[@]}" run --rm --network none \
  -v "$(host_path .):/repo:ro" -w /repo \
  "$image" "${files[@]}"
echo "checked: ${#files[@]}"
