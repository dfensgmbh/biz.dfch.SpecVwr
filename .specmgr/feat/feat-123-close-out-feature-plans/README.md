---
classification: null
created: '2026-12-25T14:50:31.718+01:00'
id: feat-123-close-out-feature-plans
status: review
type: feat
updated: '2026-12-25T14:51:38.469+01:00'
version: 1.0.0
---

# Feature: Set the Merged Features of 2026-12-21 to 2026-12-25 to Done

## Plan

### Overview

On 2026-12-25, 19 feature plans on `dev` still had the status `planning`, `progress` or `review`, although their pull requests were merged and their issues closed. As in feat-100 (GitHub issue #100), each gets the status `done`, a current status and an update entry with the merged pull request. Asked by the product owner on 2026-12-25. GitHub issue #123.

### Requirements

- REQ-001: Each feature whose pull request is merged and whose issue is closed has the status `done`, a current status of 2026-12-25 and an update entry with the merged pull request and its merge commit.
- REQ-002: For feat-114, feat-117 and feat-119, the acceptance criterion on the approval is checked under the exception of the product owner of 2026-12-25 (GitHub issue #119).

### Acceptance Criteria

- [x] ACC-001: feat-14, 48, 64, 69, 81, 83, 86, 90, 94, 95, 98, 100, 102, 104, 105, 111, 114, 117 and 119 have the status `done`.
- [x] ACC-002: ACC-004 of feat-114 and ACC-003 of feat-117 and feat-119 are checked, with the exception of GitHub issue #119.
- [ ] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`); the pull request closes #123.

### Scope

#### Included

- The 19 feature plans of ACC-001: status, current status, update entry.

#### Explicitly Out Of Scope

- feat-8: its status is item (5) of GitHub issue #49, which the product owner gave to task 24 of the project plan.
- feat-37 and feat-38: feat-92 (PR #93) sets them to `done`.
- The other open acceptance criteria and tasks of the 19 plans (for example a gate result or the content of a change): their pull requests were reviewed and merged; this unit does not check them again and leaves their boxes as they are, as feat-100 did.

### Dependencies

#### Depends On

- feat-119-agents-work-unit-rules: the exception for the approval.

#### Blocks

- None.

### Design Notes

- The data comes from GitHub: each feature id is the head branch of its merged pull request; the issue with the number of the feature is closed. All pull requests except #116, #118 and #121 have an approval of the product owner (`dfch`); these three were merged by the product owner under the exception of GitHub issue #119, and their CI checks passed.
- specmgr allows only the steps `planning`, `progress`, `review`, `done` for a feature; the plans went through the steps to `done`.

### Task List

#### Phase 100: Plans

- [x] Task 100.100: Set the 19 features to `done`, each with a current status and an update entry. Done on 2026-12-25.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #123). Done on 2026-12-25: PR #124.

## Progress

### Current Status

**As of 2026-12-25**: All tasks done; PR #124. Next: the product owner merges it under the exception of GitHub issue #119 (ACC-003); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:55:00.000Z - PR #124

The gates pass locally (`validate`, `reuse-lint`, `commit-check`); committed, pushed and PR #124 opened.

#### 2026-12-25 13:49:00.000Z - Created and done

Work unit created: GitHub issue #123, this feature, the branch from `origin/dev`. The 19 features are `done`.
