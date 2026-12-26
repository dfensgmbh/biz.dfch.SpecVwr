---
classification: null
created: '2026-12-23T20:35:31.474+01:00'
id: feat-95-ci-no-cancel-on-push
status: done
type: feat
updated: '2026-12-25T15:08:34.795+01:00'
version: 1.0.0
---

# Feature: CI Does Not Cancel the Runs of Pushes to dev and main

## Plan

### Overview

`.github/workflows/ci.yml` puts all runs of a branch in one concurrency group with `cancel-in-progress: true`. On a push to `dev` or `main`, a new push cancels the run of the previous one, and the new run checks only `BEFORE..AFTER` of its own push. When two pull requests are merged quickly, `commit-check` never checks the first squash commit; its title is written at the merge, so the run of the pull request does not see it either. Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #95.

### Requirements

- REQ-001: A new push to a pull request still cancels the run of the previous push.
- REQ-002: The run of a push to `dev` or `main` is never cancelled or replaced by the run of a later push.

### Acceptance Criteria

- [x] ACC-001: The concurrency group of a push run is unique per commit; `cancel-in-progress` is true only for pull requests. Done on 2026-12-25: `ci.yml` on `dev` (8508e01); since the merge, no push run on `dev` was cancelled or replaced (six merges within one minute on 2026-12-25 each had their own successful run).
- [x] ACC-002: The gates pass (`just check-workflows`, `just workflow-scan`, `just check-pins`, `just validate`, `just commit-check`). Done on 2026-12-25: all CI checks of PR #97 and of the push run of 8508e01 passed.
- [x] ACC-003: The code owner has approved the pull request; it closes #95. Done on 2026-12-25: the product owner (`dfch`, code owner) approved and merged PR #97; issue #95 is closed.

### Scope

#### Included

- `.github/workflows/ci.yml`: the block `concurrency` and its comment.

#### Explicitly Out Of Scope

- The commit-msg hooks (issue #94, PR #96).
- The other findings of the review of 2026-12-23.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- `cancel-in-progress: false` alone is not enough: GitHub keeps at most one running and one waiting run per concurrency group and replaces a waiting run with the newer one, also without `cancel-in-progress`. Three quick merges would still lose a run. Therefore a push run has its own group (`github.sha`); a pull request run keeps the group of its ref.
- A change to the CI configuration needs the review of the code owner (`.github/CODEOWNERS`).

### Task List

#### Phase 100: CI

- [x] Task 100.100: Change the block `concurrency` in `ci.yml` and its comment. Done on 2026-12-23.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #95). Done on 2026-12-23: commit f083968, PR #97.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #97 (merge commit 8508e01, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #95 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-23**: All tasks done. Commit f083968, PR #97 with the product owner as reviewer (code owner). Next: the review of the product owner (ACC-003); after the merge, check on GitHub that the push runs of `dev` are not cancelled; then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 14:20:00.000Z - Acceptance criteria ticked

ACC-001 to ACC-003 were met but not ticked when the feature was set to `done` in feat-123; ticked now, as the product owner asked.

#### 2026-12-25 13:49:00.000Z - Done

Pull request #97 (merge commit 8508e01, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #95 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-23 19:43:00.000Z - PR #97

Committed (f083968) and pushed with Irene's permission; PR #97 opened with the product owner as reviewer.

#### 2026-12-23 19:36:00.000Z - Created and changed

Work unit created: GitHub issue #95, this feature, the branch from `origin/dev`. The fix of the issue (`cancel-in-progress` only for pull requests) is extended: a push run also gets its own concurrency group, because GitHub replaces a waiting run of the same group (see Design Notes).
