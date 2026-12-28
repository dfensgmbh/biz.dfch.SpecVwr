---
classification: null
created: '2026-12-23T21:33:11.399+01:00'
id: feat-102-codeowners-gate-config
status: done
type: feat
updated: '2026-12-25T14:49:23.341+01:00'
version: 1.0.0
---

# Feature: CODEOWNERS for the Configuration That the Gates Read, the Generator and the Test Set

## Plan

### Overview

Some files steer the gates but have no code owner in `.github/CODEOWNERS`: `REUSE.toml`, `.mcp.json`, `.gitattributes`, `.claude/settings.json`, the generator of the test set (`.specmgr/feat/*/bin/`) and the test set (`tests/fixtures/`). Each gate runs the copy of its scripts and configuration in the pull request, so a pull request can weaken a gate in the same change. Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #102.

This unit is a proposal: the rule which changes need the review of the code owner is in AGENTS.md (QA 850d1d09-40af-480b-b716-33295a157159, 7.0010), and the product owner decides on the extension in the review of the pull request.

### Requirements

- REQ-001: `.github/CODEOWNERS` names the code owner for the six paths of the overview.
- REQ-002: The list in AGENTS.md of the changes that need the review of the code owner names the same paths.

### Acceptance Criteria

- [x] ACC-001: GitHub reports no error for `.github/CODEOWNERS` on the branch (API `codeowners/errors`).
- [ ] ACC-002: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`).
- [ ] ACC-003: The product owner has decided on the proposal and approved the pull request; it closes #102.

### Scope

#### Included

- `.github/CODEOWNERS`, `AGENTS.md`.

#### Explicitly Out Of Scope

- Branch protection that requires the review of a code owner (product owner, 2026-12-20).
- The other findings of the review of 2026-12-23.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- PR #96 (feat-94) also changes AGENTS.md, in another paragraph; the second merge may need an update of the branch.

### Task List

#### Phase 100: CODEOWNERS and AGENTS.md

- [x] Task 100.100: Add the six paths to `.github/CODEOWNERS` and to the list in AGENTS.md. Done on 2026-12-23.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #102); check the CODEOWNERS file on GitHub. Done on 2026-12-23: commit c07c01d, PR #103; GitHub reports no error for CODEOWNERS on the branch (ACC-001).

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #103 (merge commit 5acb693, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #102 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-23**: All tasks done. Commit c07c01d, PR #103 with the product owner as reviewer. Next: the decision of the product owner on the proposal (ACC-003); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #103 (merge commit 5acb693, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #102 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-23 20:54:00.000Z - PR #103

Committed (c07c01d) and pushed with Irene's permission; PR #103 opened with the product owner as reviewer. GitHub reports no error for `.github/CODEOWNERS` on the branch.

#### 2026-12-23 20:33:00.000Z - Created and changed

Work unit created: GitHub issue #102, this feature, the branch from `origin/dev`. The six paths are in CODEOWNERS and AGENTS.md.
