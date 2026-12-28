---
classification: null
created: '2026-12-22T11:31:40.777+01:00'
id: feat-90-gantt-chart-2026-12-22
status: done
type: feat
updated: '2026-12-25T14:49:20.871+01:00'
version: 1.0.0
---

# Feature: Gantt Chart - Progress of the Project Plan on 2026-12-22

## Plan

### Overview

The Gantt chart in the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, section "Time") shows the progress of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) on 2026-12-17. This work unit brings the chart up to date and ticks task 5 of the project plan. GitHub issue #90.

### Requirements

- REQ-001: Task 5 of the project plan is ticked with its done date (decided by Irene on 2026-12-22; the product owner asked for the tick in a follow-up unit after 2026-12-21, comment on PR #42, 2026-12-17).
- REQ-002: The Gantt chart shows the state of the project plan on the day of the update: the today line, the rows of the new tasks and the colours of the legend of the charter (done, done late, late, open).
- REQ-003: The rendered SVG in `docs/img/` matches the PlantUML block.

### Acceptance Criteria

- [x] ACC-001: Task 5 is ticked in the project plan.
- [x] ACC-002: Irene has checked the chart against the project plan.
- [x] ACC-003: `scripts/render-diagrams.sh --check` passes.
- [x] ACC-004: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`).

### Scope

#### Included

- TSK f7468942: the tick of task 5 and an update entry.
- TXT d7a57676: the PlantUML block of the Gantt chart, its SVG and an update entry.

#### Explicitly Out Of Scope

- The plan changes of the other work units (PR #77 task 42, PR #87 task 47, PR #88 task 46); the chart takes them over when they are on `dev`.
- Ticking tasks 12 and 13.

### Dependencies

#### Depends On

- feat-41-task-5-system-context (PR #42, merged 2026-12-20).
- PR #77, #87 and #88 for their rows in the chart.

#### Blocks

- None.

### Design Notes

State on `dev` on 2026-12-22 (GitHub issue #90): task 5 done late (yellow, P0 ended on 2026-12-18); task 14 late (red, planned for 2026-12-18); tasks 12 and 13 stay red; task 46 planned for 2026-12-22; task 47 new (PR #87); the milestone of task 42 is on 2027-01-01, PR #77 names 2026-12-31.

### Task List

#### Phase 100: Project plan

- [x] Task 100.100: Tick task 5 in the project plan and add an update entry. Done on 2026-12-22: done date 2026-12-20, the merge of PR #42.

#### Phase 200: Gantt chart

- [x] Task 200.100: Update the PlantUML block of the Gantt chart and add an update entry in the charter. Done on 2026-12-22 with the state on `dev` (decided by Irene): today line 2026-12-22, task 5 done late, task 14 late; tasks 46 and 47 follow with their pull requests.
- [x] Task 200.110: Render the SVG with `scripts/render-diagrams.sh`. Done on 2026-12-22: `--check` and `just validate` pass.
- [x] Task 200.120: Irene checks the chart. Done on 2026-12-22: review OK.

#### Phase 300: Pull request

- [x] Task 300.100: Run the gates, commit, push and open the pull request (closes #90). Done on 2026-12-22: the gates pass; PR #91 with the product owner as reviewer.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #91 (merge commit bcb728a, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #90 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-22**: Task 5 is ticked; the Gantt chart shows the state on `dev` on 2026-12-22 and its SVG is rendered. Irene checked the chart (Task 200.120). PR #91 is open, with the product owner as reviewer. Next: the review of the product owner. The rows of tasks 46 and 47 follow when PR #88 and PR #87 are on `dev`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #91 (merge commit bcb728a, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #90 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-22 11:00:00.000Z - Pull request

The gates pass (`scripts/render-diagrams.sh --check`, `just validate`, `just reuse-lint`, `just commit-check`; ACC-004). Committed, pushed and PR #91 opened against `dev` with the product owner as reviewer (Task 300.100).

#### 2026-12-22 10:55:00.000Z - Reviewed by Irene

Irene checked the chart: review OK (Task 200.120, ACC-002).

#### 2026-12-22 10:50:00.000Z - Gantt chart updated

Decided by Irene: update the chart now with the state on `dev`. Today line 2026-12-22; task 5 done late (yellow); task 14 late (red); update entry in the charter; SVG rendered; `scripts/render-diagrams.sh --check` and `just validate` pass (Tasks 200.100 and 200.110, ACC-003).

#### 2026-12-22 10:45:00.000Z - Task 5 ticked

Decided by Irene: task 5 is done. Ticked in the project plan with the done date 2026-12-20 (merge of PR #42 after the review of the product owner) and an update entry (Task 100.100, ACC-001).

#### 2026-12-22 10:40:00.000Z - Created

Work unit created: GitHub issue #90, this feature, the branch from `origin/dev`.
