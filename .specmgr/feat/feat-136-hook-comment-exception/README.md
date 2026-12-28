---
classification: null
created: '2026-12-27T08:49:49.671+01:00'
id: feat-136-hook-comment-exception
status: review
type: feat
updated: '2026-12-28T10:00:00.000+01:00'
version: 1.0.0
---

# Feature: Hook Comment on the Exception of 2026-12-17

## Plan

### Overview

In his review of PR #96, the product owner found that the comment at the hook `conventional-commit` in `.pre-commit-config.yaml` reads like a contradiction ("The hook allows no exception; the product owner granted one on 2026-12-17"), and suggested a new text. GitHub issue #136. Shares the branch `feat-23-burndown-ci-jobs` and its pull request with feat-23, feat-49 and feat-108 (decided by Irene on 2026-12-27).

### Requirements

- REQ-001: The comment says that the hook allows no exception and that the one exception of 2026-12-17 (commit 003f9fd, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0140) is older than the hook.

### Acceptance Criteria

- [x] ACC-001: The comment has the text that the product owner suggested; the hooks still pass (`pre-commit run --all-files`, `just commit-check`). Done on 2026-12-27: the comment says "The hook allows no exception; the one exception of 2026-12-17 (commit 003f9fd, QA 1e1a7781, 0.0140) is older than the hook"; `just test-gates` (40 tests, with the commit-msg hooks) passes; `pre-commit run --all-files` has no hooks of the stage pre-commit to run.
- [ ] ACC-002: The code owner reviews and merges the pull request, which closes #136.

### Scope

#### Included

- The comment in `.pre-commit-config.yaml`.

#### Explicitly Out Of Scope

- Any change of the hooks themselves.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- Suggested text: "The hook allows no exception; the one exception of 2026-12-17 (commit 003f9fd) is older than the hook."

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change the comment and run the hooks. Done on 2026-12-27.

## Progress

### Current Status

**As of 2026-12-27, 16:33Z**: Task 100.100 and ACC-001 done and committed (6ccf65a). Next: the review of the code owner (ACC-002).

**As of 2026-12-27, 10:25Z**: Task 100.100 and ACC-001 done in `.pre-commit-config.yaml`; not committed yet. Next: the commit with the other units of the branch (Irene asks), then the review of the code owner (ACC-002).

**As of 2026-12-27**: Work unit created on the branch `feat-23-burndown-ci-jobs`. Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 10:25:24.000Z - Comment changed

The comment at the hook `conventional-commit` has the text of the product owner; the hooks pass in `just test-gates`.

#### 2026-12-27 07:50:00.000Z - Created

Work unit created for GitHub issue #136 from the nit of the product owner on PR #96 (decided by Irene on 2026-12-27: follow-up work).
