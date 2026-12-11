#!/usr/bin/env bash
# Check the messages of a range of commits with the commit-msg hooks of
# .pre-commit-config.yaml: the same check as the local commit-msg hook,
# for the server side (CI) and for commits made without the hook.
#
# Usage:
#   scripts/check-commit-messages.sh [--allow-known] <revision range>
#
# Examples:
#   scripts/check-commit-messages.sh origin/dev..HEAD
#   scripts/check-commit-messages.sh --allow-known "$BASE..$HEAD"
#
# --allow-known skips the commits in KNOWN below. Use it only for pull
# requests: these commits are removed by the squash merge of PR #1 and
# must never reach dev or main. Pushes to dev and main are checked
# without it.
#
# Needs git and pre-commit (4.7.0, see AGENTS.md) on the PATH.
set -euo pipefail

# Commits on setup/specmgr (PR #1) from before the hook existed; they
# have the trailer that the hook blocks. Full SHAs only.
KNOWN=(
  6ea50b2713063f3b71da68056b736f77c8f690fa
  db6b6a4ec091eeeb6d484f41e53f36c209489af0
)

allow_known=0
if [[ "${1:-}" == "--allow-known" ]]; then
  allow_known=1
  shift
fi
range="${1:?usage: $0 [--allow-known] <revision range>}"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# Resolve the range first, so that an invalid range (for example an
# unknown commit after a force push) fails the script. A process
# substitution (`done < <(git rev-list ...)`) hides the exit code of git
# from `set -e`, and the script then checked nothing and passed.
git rev-list "$range" > "$tmp/commits"

checked=0
skipped=0
failed=0
while read -r sha; do
  [[ -z "$sha" ]] && continue
  if (( allow_known )) && printf '%s\n' "${KNOWN[@]}" | grep -qx "$sha"; then
    echo "skipped (known, removed by the squash merge): $sha"
    skipped=$((skipped + 1))
    continue
  fi
  git log -1 --format=%B "$sha" > "$tmp/message"
  checked=$((checked + 1))
  if ! pre-commit run --hook-stage commit-msg \
      --commit-msg-filename "$tmp/message" > "$tmp/output" 2>&1; then
    echo "::error::commit $sha: the commit message failed a commit-msg hook"
    git log -1 --format='  %h %s' "$sha"
    sed 's/^/  /' "$tmp/output"
    failed=$((failed + 1))
  fi
done < "$tmp/commits"

echo "checked: $checked, skipped: $skipped, failed: $failed"
(( failed == 0 ))
