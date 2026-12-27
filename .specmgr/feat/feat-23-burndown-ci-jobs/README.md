---
classification: null
created: '2026-12-27T08:49:49.225+01:00'
id: feat-23-burndown-ci-jobs
status: review
type: feat
updated: '2026-12-27T17:33:34.462+01:00'
version: 1.0.0
---

# Feature: CI Jobs for the Burndown Gates

## Plan

### Overview

The recipes `burndown-check` and `test-burndown` of the `justfile` (feat-14, PR #18) have no CI job yet. Each recipe gets one job in `.github/workflows/ci.yml` (AGENTS.md). GitHub issue #23. This work unit shares its branch and its pull request with feat-49, feat-108 and feat-136 (gates and test set; decided by Irene on 2026-12-27); the branch has the name of this feature, the one with the lowest issue number.

### Requirements

- REQ-001: The CI has a job `burndown-check` that runs `just burndown-check`.
- REQ-002: The CI has a job `test-burndown` that runs `just test-burndown`.
- REQ-003: The jobs follow the rules of the other jobs: pinned actions, least permissions, a `timeout-minutes`.

### Acceptance Criteria

- [x] ACC-001: Both jobs run and pass on the pull request. Done on 2026-12-27: `burndown-check` and `test-burndown` pass on PR #140, with the other 11 checks.
- [x] ACC-002: `just check-workflows`, `just workflow-scan` and `just check-pins` pass. Done on 2026-12-27, locally.
- [ ] ACC-003: The code owner reviews and merges the pull request, which closes #23.

### Scope

#### Included

- Two jobs in `.github/workflows/ci.yml`.

#### Explicitly Out Of Scope

- Changes to `scripts/burndown.py` or the recipes.

### Dependencies

#### Depends On

- PR #18 (feat-14), merged.

#### Blocks

- None.

### Design Notes

- Copy the structure of an existing job of `ci.yml`.

### Task List

#### Phase 100: Jobs

- [x] Task 100.100: Add the two jobs to `ci.yml`. Done on 2026-12-27: the jobs `burndown-check` and `test-burndown`, each with the pinned checkout, the setup action, `timeout-minutes: 5` and the workflow permission `contents: read`.
- [x] Task 100.110: Run the workflow gates locally. Done on 2026-12-27: `just check-workflows`, `just workflow-scan`, `just check-pins`, `just burndown-check` and `just test-burndown` pass.

#### Phase 200: Pull request

- [x] Task 200.100: Commit, push and open the pull request for feat-23, feat-49, feat-108 and feat-136 (closes #23, #49, #108, #136). Done on 2026-12-27: PR #140.

## Progress

### Current Status

**As of 2026-12-27, 10:57Z**: Committed (313b81d) and pushed; PR #140 for feat-23, feat-49, feat-108 and feat-136 is open, and all 13 checks pass, also the two new jobs (ACC-001). Next: the review of the code owner (ACC-003).

**As of 2026-12-27, 10:25Z**: Phase 100 done; the two jobs are in `ci.yml`, not committed yet. Next: Task 200.100 (the commit, Irene asks; the pull request for the four units), then ACC-001 (the jobs on the pull request) and the review of the code owner.

**As of 2026-12-27**: Work unit created; branch `feat-23-burndown-ci-jobs` shared with feat-49, feat-108 and feat-136. Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 16:33:02.000Z - All CI jobs with a timeout

Finding 11 of the review of PR #140: every one of the 13 jobs in `ci.yml` now has a `timeout-minutes` (0e9c706), so REQ-003 is true for all jobs. Status `review`.

#### 2026-12-27 10:57:08.000Z - PR #140, both jobs pass

Committed and pushed with Irene's approval; PR #140 is open for the code owner. The two new jobs and the other 11 checks pass.

#### 2026-12-27 10:25:24.000Z - Two CI jobs

The jobs `burndown-check` and `test-burndown` are in `.github/workflows/ci.yml`; the workflow gates pass locally.

#### 2026-12-27 07:50:00.000Z - Created

Work unit created for GitHub issue #23. Decided by Irene on 2026-12-27: one branch and one pull request for #23, #49, #108 and #136, each with its own feature.
