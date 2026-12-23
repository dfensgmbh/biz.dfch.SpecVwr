---
classification: null
created: '2026-12-23T21:20:50.493+01:00'
id: feat-100-close-out-feature-plans
status: progress
type: feat
updated: '2026-12-23T21:26:49.171+01:00'
version: 1.0.0
---

# Feature: Set the Merged Features to Done and Close Out Their Plans

## Plan

### Overview

The feature plans on `dev` do not show the state of their work units: only feat-19 had the status `done`, although the pull requests of 20 more features are merged and their issues closed, and many "Current Status" sections still named an open pull request as the next step. Answer 0.0140 of QA 850d1d09-40af-480b-b716-33295a157159 (no scope) was replaced on 2026-12-15 but not marked. Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #100.

### Requirements

- REQ-001: Each feature whose pull request is merged and whose issue is closed has the status `done`, a current status of 2026-12-23 and an update entry with the merged pull request.
- REQ-002: Answer 0.0140 of QA 850d1d09 says that it was replaced and by which rule.

### Acceptance Criteria

- [ ] ACC-001: feat-8, 12, 24, 26, 28, 30, 31, 33, 34, 41, 50, 51, 57, 58, 59, 61, 63, 66, 68 and 70 have the status `done`.
- [ ] ACC-002: QA 850d1d09, 0.0140, has the note of 2026-12-23.
- [ ] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`); the pull request closes #100.

### Scope

#### Included

- The 20 feature plans of ACC-001: status, current status, update entry; feat-12 also ACC-003 and ACC-005.
- QA 850d1d09: a note below answer 0.0140.

#### Explicitly Out Of Scope

- feat-37 and feat-38: feat-92-tick-tasks-12-and-13 (PR #93) sets them to `done`.
- feat-14: its pull request #18 is open.
- The project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3), for example the sentence on the handover log in its header: four open pull requests change it, and it changes only after their merge (decided by Irene on 2026-12-22).
- DEC d2b567df-ca4d-499b-b1c5-b9420659df25: the decision is recorded with task 14 of the project plan (feat-43, PR #44).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- specmgr allows only the steps `planning`, `progress`, `review`, `done` for a feature; the plans that were still `planning` or `progress` went through the steps to `done`. The work of each unit went through them: it was done, reviewed and merged.
- The older "As of" paragraphs stay; the new one is on top.

### Task List

#### Phase 100: Plans and QA

- [x] Task 100.100: Set the 20 features to `done`, each with a current status and an update entry. Done on 2026-12-23.
- [x] Task 100.110: Add the note below answer 0.0140 of QA 850d1d09. Done on 2026-12-23.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #100). Done on 2026-12-23: commit 69dee8b, PR #101.

## Progress

### Current Status

**As of 2026-12-23**: All tasks done. Commit 69dee8b, PR #101 with the product owner as reviewer. Next: the review of the product owner; then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:27:00.000Z - PR #101

Committed (69dee8b) and pushed with Irene's permission; PR #101 opened with the product owner as reviewer.

#### 2026-12-23 20:21:00.000Z - Created and done

Work unit created: GitHub issue #100, this feature, the branch from `origin/dev`. The 20 features are `done`; QA 850d1d09, 0.0140, has the note.
