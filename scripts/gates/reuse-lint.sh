#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate reuse-lint: the repository complies with the REUSE Specification
# 3.3 (REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319). Each file has its
# copyright and licence, in a header comment or in an annotation of
# REUSE.toml, and each licence has its text in LICENSES/.
#
# Usage: scripts/gates/reuse-lint.sh
# Needs git and uv (uvx) on the PATH.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

# The pinned version of the reuse tool (https://reuse.software).
version=6.3.0

# reuse prints symbols that the Windows console code page cannot show.
export PYTHONUTF8=1

# reuse needs a module to detect the encoding of a file. libmagic
# (python-magic) is on the Linux runners but not on Windows, so install
# the pure-Python charset-normalizer with the extra (issue #19).
uvx --quiet --from "reuse[charset-normalizer]==$version" reuse lint
