---
classification: null
created: '2026-12-23T21:20:50.493+01:00'
id: feat-100-close-out-feature-plans
status: done
type: feat
updated: '2026-12-25T14:49:23.052+01:00'
version: 1.0.0
---

# Feature: Set the Merged Features to Done and Close Out Their Plans

## Plan

### Overview

The feature plans on `dev` do not show the state of their work units: only feat-19 had the status `done`, although the pull requests of 20 more features are merged (19 of them are closed out here; feat-8 belongs to task 24) and their issues closed, and many "Current Status" sections still named an open pull request as the next step. Answer 0.0140 of QA 850d1d09-40af-480b-b716-33295a157159 (no scope) was replaced on 2026-12-15 but not marked. Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #100.

### Requirements

- REQ-001: Each feature whose pull request is merged and whose issue is closed has the status `done`, a current status of 2026-12-23 and an update entry with the merged pull request.
- REQ-002: Answer 0.0140 of QA 850d1d09 says that it was replaced and by which rule.

### Acceptance Criteria

- [ ] ACC-001: feat-12, 24, 26, 28, 30, 31, 33, 34, 41, 50, 51, 57, 58, 59, 61, 63, 66, 68 and 70 have the status `done`.
- [ ] ACC-002: QA 850d1d09, 0.0140, has the note of 2026-12-23.
- [ ] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`); the pull request closes #100.

### Scope

#### Included

- The 19 feature plans of ACC-001: status, current status, update entry; feat-12 also ACC-003 and ACC-005.
- QA 850d1d09: a note below answer 0.0140.

#### Explicitly Out Of Scope

- feat-37 and feat-38: feat-92-tick-tasks-12-and-13 (PR #93) sets them to `done`.
- feat-14: its pull request #18 is open.
- feat-8: its status is item (5) of GitHub issue #49, which the product owner gave to task 24 of the project plan in P2 (decided on 2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0010).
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

- [x] Task 100.100: Set the 19 features to `done`, each with a current status and an update entry. Done on 2026-12-23 (with feat-8; feat-8 taken out again on 2026-12-24).
- [x] Task 100.110: Add the note below answer 0.0140 of QA 850d1d09. Done on 2026-12-23; on 2026-12-24 the note names the exception of 2026-12-17.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #100). Done on 2026-12-23: commit 69dee8b, PR #101.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #101 (merge commit 28cc50c, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #100 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-24**: All tasks done; PR #101 with the product owner as reviewer. feat-8 is taken out (issue #49, task 24), and the note in QA 850d1d09 names the exception of 2026-12-17. Next: the review of the product owner; then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #101 (merge commit 28cc50c, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #100 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-24 18:29:00.000Z - Earlier decisions of the product owner

A check of the units of the review against the earlier decisions found two points in this unit. The status of feat-8 is item (5) of GitHub issue #49, which the product owner gave to task 24 in P2 on 2026-12-17; feat-8 is taken out and stays `planning`. The note below answer 0.0140 of QA 850d1d09 said "there are no commits without a scope"; the product owner granted one exception on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0140; commit 003f9fd), and the note now names it.

#### 2026-12-23 20:27:00.000Z - PR #101

Committed (69dee8b) and pushed with Irene's permission; PR #101 opened with the product owner as reviewer.

#### 2026-12-23 20:21:00.000Z - Created and done

Work unit created: GitHub issue #100, this feature, the branch from `origin/dev`. The 20 features are `done`; QA 850d1d09, 0.0140, has the note.
