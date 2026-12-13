---
classification: null
created: '2026-12-13T00:44:37.515+01:00'
id: feat-14-weekly-report-2026-w51
status: planning
type: feat
updated: '2026-12-13T11:41:22.284+01:00'
version: 1.0.0
---

# Feature: Weekly Report 2026-W51 and the Work of the Week

## Plan

### Overview

The weekly report 2026-W51 (2026-12-14 to 2026-12-20, phases P0 and P1) and all changes of that week. The product owner reviews one pull request together with the report at the end of the week (weekly workflow decided by Irene on 2026-12-12 and 2026-12-13, feat-12-product-owner-answers; weekly report from QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). GitHub issue #14.

### Requirements

- REQ-001: The weekly report 2026-W51 (TXT f33003f1-3db4-4511-9ff6-5620922810a1) follows the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d: a source for every statement, an entry each day, the checklist ticked before publishing.
- REQ-002: All changes of the week are on the branch `feat-14-weekly-report-2026-w51` and reach `dev` through one pull request.
- REQ-003: The issue and the feature for the weekly report 2026-W52 are opened as soon as the report 2026-W51 is committed.

### Acceptance Criteria

- [ ] ACC-001: The report 2026-W51 is complete, its checklist is ticked, and it is committed on this branch.
- [ ] ACC-002: Issue #14 links to the report, is assigned to the product owner, and the pull request of this feature is open with the product owner as reviewer.
- [ ] ACC-003: The issue and the feature for 2026-W52 exist.
- [ ] ACC-004: The product owner approves the pull request of this feature.

### Scope

#### Included

- The weekly report 2026-W51.
- The work of the week from the handover in TSK 99136108-dccf-45ba-a974-ded247d4a2c9 (entry of 2026-12-12 23:50): the review of PR #13, issue #4 and the links in issue #2; more work is added to the task list when it starts.

#### Explicitly Out Of Scope

- The answers of the product owner to the five questions of PR #1 (feat-12-product-owner-answers, PR #13).

### Dependencies

#### Depends On

- feat-12-product-owner-answers (PR #13): this branch is based on the feat-12 branch (decided by Irene, 2026-12-13), so that it has the weekly workflow in AGENTS.md and the handover in TSK 99136108 without a merge conflict. After the merge of PR #13, rebase this branch onto `dev`.

### Task List

#### Phase 100: Weekly Report

- [ ] Task 100.100: Add an entry to the report each day from 2026-12-14. The work of 2026-12-13 counts as work of 2026-12-14 (decided by Irene, 2026-12-13).
- [ ] Task 100.110: Tick the checklist of the report and complete it.
- [ ] Task 100.120: Commit the report and update issue #14 (summary, requests to the product owner).

#### Phase 110: Work of the Week

- [ ] Task 110.100: Work in the review of the product owner of PR #13.
- [ ] Task 110.110: Issue #4 (follow-up to PR #1).
- [ ] Task 110.120: Issue #2: change its links to the folder layout of specmgr 0.39.0, when Irene agrees.

#### Phase 120: Review and Next Week

- [ ] Task 120.100: Open the pull request of this feature with the product owner as reviewer.
- [ ] Task 120.110: Open the issue and the feature for the weekly report 2026-W52.

## Progress

### Current Status

**As of 2026-12-13**: Issue #14, this feature and the branch `feat-14-weekly-report-2026-w51` exist. The branch is based on `feat-12-product-owner-answers`; the handover of 2026-12-13 is in TSK 99136108. The daily entries in the report draft (TXT f33003f1) start on 2026-12-14; the work of 2026-12-13 (issues #3 and #10 closed, report header linked to issue #14) goes into that entry.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-12 23:58:00.000Z - Created

Created from GitHub issue #14 after the weekly report 2026-W50 was committed, as the first weekly feature of the new workflow.

### Related PRs / Commits

- GitHub issue #14
- GitHub issue #10 (weekly report 2026-W50)
