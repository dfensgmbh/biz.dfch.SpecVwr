#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Test the own gates with the examples in scripts/gates/fixtures/: each
# gate passes on the good examples and fails on each bad one. A gate
# that never fails protects nothing.
#
#   check-pins    pins-good.yml, pins-bad-*.yml
#   check-sudo    sudo-good.*, sudo-bad*
#   check-reference-docs  refdocs-cases.md, refdocs-cases-bad-*.md,
#                 refdocs-files.txt, refdocs-failed-good.txt,
#                 refdocs-failed-bad-*.txt
#   commit-check  commit-messages.txt (subjects) and commit-trailers.txt
#                 (body lines) for the commit-msg hooks, and
#                 check-commit-messages.sh on a temporary repository
#                 with one good and one bad commit, and a merge
#                 commit that it skips
#
# Usage: scripts/gates/test-gates.sh
# Needs git, pre-commit (4.7.0) and uv on the PATH.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
root=$(pwd)
fx=scripts/gates/fixtures
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

tests=0
failed=0

# expect pass|fail NAME COMMAND...
expect() {
  local want=$1 name=$2 got
  shift 2
  tests=$((tests + 1))
  if "$@" > "$tmp/out" 2>&1; then got=pass; else got=fail; fi
  if [ "$got" = "$want" ]; then
    echo "ok:     $name ($want)"
  else
    echo "FAILED: $name (expected $want, got $got)"
    sed 's/^/        /' "$tmp/out"
    failed=$((failed + 1))
  fi
}

# check-pins
expect pass "check-pins: pins-good.yml" scripts/gates/check-pins.sh "$fx/pins-good.yml"
for f in "$fx"/pins-bad-*.yml; do
  expect fail "check-pins: $(basename "$f")" scripts/gates/check-pins.sh "$f"
done

# check-sudo
for f in "$fx"/sudo-good.*; do
  expect pass "check-sudo: $(basename "$f")" scripts/gates/check-sudo.sh "$f"
done
for f in "$fx"/sudo-bad*; do
  expect fail "check-sudo: $(basename "$f")" scripts/gates/check-sudo.sh "$f"
done

# commit-check: the rules of the commit-msg hooks, one message per line.
hook() {
  pre-commit run --hook-stage commit-msg --commit-msg-filename "$1"
}
while IFS=$'\t' read -r want subject; do
  case "$want" in pass|fail) ;; *) continue ;; esac
  printf '%s\n\nBody.\n' "$subject" > "$tmp/msg"
  expect "$want" "commit-msg hooks: $subject" hook "$tmp/msg"
done < <(tr -d '\r' < "$fx/commit-messages.txt")
# The body lines: Co-authored-by trailers and "Generated with" lines,
# each below a subject that passes.
while IFS=$'\t' read -r want line; do
  case "$want" in pass|fail) ;; *) continue ;; esac
  printf 'docs(feat-1): add the gate\n\n%s\n' "$line" > "$tmp/msg"
  expect "$want" "commit-msg hooks: body line: $line" hook "$tmp/msg"
done < <(tr -d '\r' < "$fx/commit-trailers.txt")

# commit-check: the script on a range of a temporary repository.
repo="$tmp/repo"
git init -q "$repo"
cp .pre-commit-config.yaml "$repo/"
g() { git -C "$repo" -c user.name=test -c user.email=test@example.invalid -c core.hooksPath=/dev/null \
  -c commit.gpgsign=false -c tag.gpgsign=false "$@"; }
g add .pre-commit-config.yaml
g commit -q -m "chore: add the hook configuration"
g commit -q --allow-empty -m "docs(feat-1): a good message"
g commit -q --allow-empty -m "A bad message"
check_range() { (cd "$repo" && "$root/scripts/gates/check-commit-messages.sh" "$1"); }
expect pass "check-commit-messages.sh: good range" check_range HEAD~2..HEAD~1
expect fail "check-commit-messages.sh: range with a bad commit" check_range HEAD~2..HEAD
# A merge commit (message written by GitHub) is skipped.
g switch -q -c topic HEAD~1
g commit -q --allow-empty -m "fix(feat-1): a change on a topic branch"
g switch -q -
g merge -q --no-ff --no-edit -m "Merge pull request #1 from user/topic" topic
expect pass "check-commit-messages.sh: merge commit skipped" check_range HEAD~1..HEAD

# expect_code CODE NAME COMMAND...: the command exits with exactly CODE.
expect_code() {
  local want=$1 name=$2 got=0
  shift 2
  tests=$((tests + 1))
  "$@" > "$tmp/out" 2>&1 || got=$?
  if [ "$got" -eq "$want" ]; then
    echo "ok:     $name (exit code $want)"
  else
    echo "FAILED: $name (expected exit code $want, got $got)"
    sed 's/^/        /' "$tmp/out"
    failed=$((failed + 1))
  fi
}

# check-reference-docs: the lint result is compared per file, also in a
# case with an EN and a DE file (feat-49); no generator, no specmgr. A
# difference exits with 1; a broken CASES.md is a setup error and exits
# with 2, so that no case is skipped without notice (review of PR #140,
# findings 1 and 2).
refdocs() { uv run --quiet --script scripts/gates/check-reference-docs.py --compare-lint "$1" "$fx/refdocs-files.txt" "$2"; }
expect_code 0 "check-reference-docs: refdocs-failed-good.txt" refdocs "$fx/refdocs-cases.md" "$fx/refdocs-failed-good.txt"
for f in "$fx"/refdocs-failed-bad-*.txt; do
  expect_code 1 "check-reference-docs: $(basename "$f")" refdocs "$fx/refdocs-cases.md" "$f"
done
for f in "$fx"/refdocs-cases-bad-*.md; do
  expect_code 2 "check-reference-docs: $(basename "$f")" refdocs "$f" "$fx/refdocs-failed-good.txt"
done

echo "tests: $tests, failed: $failed"
[ "$failed" -eq 0 ]
