---
classification: null
created: '2026-12-22T17:02:14.914+01:00'
id: feat-92-tick-tasks-12-and-13
status: progress
type: feat
updated: '2026-12-28T21:30:00.000+01:00'
version: 1.0.0
---

# Feature: Tick Tasks 12 and 13 and Show Spike B in the Gantt Chart

## Plan

### Overview

Tasks 12 and 13 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) are done but not ticked. PR #39 (task 13) and PR #40 (task 12) were merged on 2026-12-17; the feature plans of feat-37 and feat-38 say that both tasks are ticked in a follow-up unit after the merges, which was not made. Issue #37 (task 12) stays open until spike B (task 46) and closes with PR #88 (product owner, 2026-12-18 and 2026-12-20). This work unit ticks both tasks, sets feat-37 and feat-38 to done, and shows tasks 12, 13 and 46 as done in the Gantt chart. GitHub issue #92.

### Requirements

- REQ-001: Task 13 is ticked with its done date 2026-12-17, the merge of PR #39 (the done date is the merge, as for task 5, decided by Irene on 2026-12-22).
- REQ-002: Task 12 is ticked with the date of the merge of PR #88, which closes issue #37.
- REQ-003: feat-37-task-12-assessment-of-the-variants and feat-38-task-13-proof-of-concept have the status `done`.
- REQ-004: The Gantt chart in the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af) shows tasks 12, 13 and 46 as done, on top of the chart of PR #91; the rendered SVG matches the PlantUML block.

### Acceptance Criteria

- [x] ACC-001: Tasks 12 and 13 are ticked in the project plan. Done on 2026-12-26.
- [x] ACC-002: feat-37 and feat-38 have the status `done`. Done on 2026-12-26.
- [ ] ACC-003: Irene has checked the chart against the project plan; `scripts/render-diagrams.sh --check` passes.
- [x] ACC-004: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`); the pull request closes #92. Done on 2026-12-28 (also `just diagrams` and `just check-reference-docs`).

### Scope

#### Included

- TSK f7468942: the ticks of tasks 12 and 13 and an update entry.
- The status of feat-37 and feat-38.
- TXT d7a57676: the PlantUML block of the Gantt chart, its SVG and an update entry.

#### Explicitly Out Of Scope

- The ticks and the plan changes of the other work units (PR #77 task 42, PR #87 task 47).

### Dependencies

#### Depends On

- PR #88 (feat-83, spike B): closes issue #37; task 12 is ticked after its merge.
- PR #91 (feat-90, Gantt chart of 2026-12-22): the chart of this unit builds on it.

#### Blocks

- None.

### Design Notes

- Feature plans of feat-37 and feat-38 (status of 2026-12-16 and 2026-12-17): "task 13 is ticked with task 12 in the follow-up unit after the merges".
- PR #88 and PR #91 also add an entry at the top of "Recent Updates" of the project plan; the pull request merged second must resolve the conflict.

### Task List

#### Phase 100: Project plan and feature status

- [x] Task 100.100: Set feat-38 to `done`. Done on 2026-12-22.
- [x] Task 100.110: After the merge of PR #88 and PR #91, on `dev`: tick task 13 (done on 2026-12-17, the merge of PR #39) and task 12 (the date of the merge of PR #88), set feat-37 to `done`, and add an update entry in the project plan. Not before the merges: each change of the project plan also changes its field `updated`, so a change on this branch would conflict with PR #88 and PR #91 (decided by Irene on 2026-12-22). Done on 2026-12-26: task 13 done on 2026-12-17, task 12 done on 2026-12-25 (PR #88 merged, issue #37 closed); feat-37 `done`; update entry in the project plan.

#### Phase 200: Gantt chart

- [x] Task 200.100: After the merge of PR #88 and PR #91: rebase on `dev`, show tasks 12, 13 and 46 as done in the Gantt chart, add an update entry in the charter, and render the SVG with `scripts/render-diagrams.sh`. Done on 2026-12-26: today line 2026-12-26; T12 and T13 done late (gold), T46 done on its planned day (green); T14 stays red.
- [ ] Task 200.110: Irene checks the chart.

#### Phase 300: Pull request

- [x] Task 300.100: Run the gates, commit, push and open the pull request (closes #92). Done: PR #93, ready for the review of the product owner since 2026-12-26.

## Progress

### Current Status

**As of 2026-12-26**: Tasks 100.110 and 200.100 done; `dev` (7e36b7a) is merged into the branch (a merge, not a rebase, so that the push needs no force; decided by Irene on 2026-12-26). The chart also shows task 47 (green) and the late tasks 16, 17, 18 and 19 (red) by the schedule of GitHub issue #5. Next: Irene checks the chart (Task 200.110, ACC-003); PR #93 is ready for the review of the product owner.

**As of 2026-12-22**: Work unit created (issue #92, branch from `origin/dev`). feat-38 is `done` (Task 100.100); draft PR #93. Next: Tasks 100.110 and 200.100 after the merge of PR #88 and PR #91: rebase this branch on `dev`, then tick tasks 12 and 13 and update the Gantt chart.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-28 20:30:00.000Z - Pull request open, gates pass

Task 300.100 and ACC-004 ticked: PR #93 is open and closes #92, and the gates pass on the branch. Open: ACC-003 (Irene checks the chart).

#### 2026-12-26 19:48:42.000Z - Tasks 12 and 13 ticked, chart updated

`dev` merged into the branch; the project plan got the ticks of tasks 12 and 13 and an update entry; feat-37 is `done`; the Gantt chart shows the progress of 2026-12-26, with task 47 and with tasks 14, 16, 17, 18 and 19 late by the schedule of issue #5.

#### 2026-12-22 16:20:00.000Z - Project plan only after the merges

A test merge showed that every pair of branches that changes the project plan conflicts (PR #88, #91 and #93), because each change sets its field `updated`. Decided by Irene: this branch changes the project plan only after the merge of PR #88 and PR #91, so that only the conflict between #88 and #91 is left; the product owner resolves it on GitHub ("Resolve conflicts") when merging the second of them (comment on PR #88). The tick of task 13 is taken back out (commit 52da779 had it); feat-38 stays `done`. Draft PR #93.

#### 2026-12-22 16:05:00.000Z - Created

Work unit created: GitHub issue #92, this feature, the branch from `origin/dev`. Found in the housekeeping of 2026-12-22 by Irene.
