---
classification: null
created: '2026-12-15T19:54:12.038+01:00'
id: feat-19-reuse-lint-windows
status: done
type: feat
updated: '2026-12-15T20:20:55.242+01:00'
version: 1.0.0
---

# Feature: Gate reuse-lint on Windows

## Plan

### Overview

The gate `just reuse-lint` (`scripts/gates/reuse-lint.sh`, PR #16) fails on Windows before it checks a file: reuse 6.3.0 finds no module to detect the encoding of a file (`NoEncodingModuleError`). On the Linux runner of CI, libmagic is installed, so the gate passes there. GitHub issue #19.

### Requirements

- REQ-001: `just reuse-lint` runs on Windows (Git Bash with uvx) and on Linux, with the same pinned version of reuse (REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319).

### Acceptance Criteria

- [x] ACC-001: `just reuse-lint` passes on Windows on the current `dev`.
- [x] ACC-002: The CI job `reuse-lint` passes in the pull request.

### Scope

#### Included

- `scripts/gates/reuse-lint.sh`: install reuse 6.3.0 with its extra `charset-normalizer`.

#### Explicitly Out Of Scope

- Other gates and other changes to the REUSE annotations.

### Dependencies

#### Depends On

- PR #16 (merged): the gate reuse-lint.

#### Blocks

- A local run of `just reuse-lint` on Windows for the other work units (feat-14, feat-8).

### Design Notes

reuse can detect the encoding with `python-magic` (needs libmagic, not available on Windows by default) or with `charset-normalizer` (pure Python, extra `reuse[charset-normalizer]`). The extra keeps the version pin `reuse==6.3.0`. A review finding of the code owner.

### Task List

#### Phase 100: Fix

- [x] Task 100.100: Install reuse with the extra `charset-normalizer` in `scripts/gates/reuse-lint.sh`; run `just reuse-lint` on Windows. Done on 2026-12-15: compliant (143/143 files) on Windows; `validate`, `check-sudo` and `test-gates` pass. Note: the version of `charset-normalizer` is not pinned (uv takes the newest that reuse 6.3.0 allows).
- [x] Task 100.110: Open the pull request with the product owner as reviewer (code owner of `scripts/`). Done: PR #20, approved and merged by the product owner on 2026-12-15 (400c45d); all ten CI jobs pass.

## Progress

### Current Status

**As of 2026-12-15**: Done. PR #20 is merged into `dev` (400c45d) and issue #19 is closed; `just reuse-lint` passes on Windows and in CI. The fix was made in a small feature reviewed by the product owner (decided by the project lead on 2026-12-15).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-15 19:10:00.000Z - Created

Created for GitHub issue #19.

### Related PRs / Commits

- GitHub issue #19
- PR #20 (squash 400c45d)
