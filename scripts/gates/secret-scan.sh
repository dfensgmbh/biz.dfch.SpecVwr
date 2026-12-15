#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Gate secret-scan: no secret (token, key, password) in any commit of
# the git history (gitleaks, in a pinned container without network).
# Findings are printed redacted. Git-ignored files, for example the
# local AI usage log, are never in the history and are not scanned.
#
# Usage: scripts/gates/secret-scan.sh [repository]
#   Without an argument: this repository.
# Needs Docker (see scripts/lib/docker.sh).
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
image="zricethezav/gitleaks:v8.30.1@sha256:c00b6bd0aeb3071cbcb79009cb16a60dd9e0a7c60e2be9ab65d25e6bc8abbb7f"
repo="${1:-.}"

. scripts/lib/docker.sh
[ "${#docker[@]}" -gt 0 ] || { echo "secret-scan: Docker not found" >&2; exit 2; }

# The repository is mounted read-only. Git in the container belongs to
# another user than the files, so /repo is marked as a safe directory.
"${docker[@]}" run --rm --network none \
  -v "$(host_path "$repo"):/repo:ro" \
  -e GIT_CONFIG_COUNT=1 \
  -e GIT_CONFIG_KEY_0=safe.directory \
  -e GIT_CONFIG_VALUE_0=/repo \
  "$image" git /repo --no-banner --redact --exit-code 1
