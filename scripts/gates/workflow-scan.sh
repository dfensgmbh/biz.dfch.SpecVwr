#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate workflow-scan: the workflows have no security findings of zizmor
# (for example template injection, too wide permissions, credentials
# kept after the checkout). zizmor runs offline, so it uses only the
# audits that need no GitHub API.
#
# Usage: scripts/gates/workflow-scan.sh [path ...]
#   Without paths: the workflows and the local actions in .github/.
# Needs uv (uvx) on the PATH.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
version=1.33.1

if [ "$#" -eq 0 ]; then
  set -- .github/workflows .github/actions
fi

# zizmor prints symbols that the Windows console code page cannot show.
export PYTHONUTF8=1
uvx --quiet "zizmor==$version" --offline "$@"
