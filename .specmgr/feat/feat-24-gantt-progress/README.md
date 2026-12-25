---
classification: null
created: '2026-12-15T20:37:20.728+01:00'
id: feat-24-gantt-progress
status: done
type: feat
updated: '2026-12-23T21:20:12.924+01:00'
version: 1.0.0
---

# Feature: Progress in the Gantt chart of the project plan

## Plan

### Overview

The Gantt chart of the project plan in the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, section Time) shows almost no progress: only T1 and T2 are marked as completed, and the "today" line is still on 2026-12-07. The chart must show which tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) are done and which are late. GitHub issue #24. Requested by Irene on 2026-12-15.

### Requirements

- REQ-001: Each task that is ticked in the project plan is shown as completed (`is 100% completed`) and in green.
- REQ-002: Each task that is open after the first day for which the project plan planned it is shown in red; a task that was planned again stays red, so that the slip stays visible (decided by Irene on 2026-12-15).
- REQ-003: The "today" line shows the date of the last change of the chart.
- REQ-004: A legend below the chart explains the colours.

### Acceptance Criteria

- [x] ACC-001: The chart shows T1, T2, T3, T4, T6, T9, T10, T11, T15, T39 and T41 as completed and green (state of the project plan on 2026-12-15).
- [x] ACC-002: The chart shows T7, T8 and T23 in red (planned for 10 and 11 December, still open on 2026-12-15). Changed on 2026-12-17 after the review of the product owner (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0040): T7, T8 and T23 are ticked and shown as done late (yellow); T12 and T13 are late (red); `today` is 2026-12-17.
- [x] ACC-003: `scripts/render-diagrams.sh --check` passes; the SVG is in the same commit as the block.

### Scope

#### Included

- The PlantUML block of the Gantt chart and the text below it in the project charter.
- The rendered SVG `docs/img/d7a57676-d5e3-48f2-88ba-c8673ad181af-specvwr-project-charter-1.svg`.

#### Explicitly Out Of Scope

- Changes to the phases, the milestones or the tasks of the project plan.
- Partial progress (for example 50 %): there are no estimates before task 21.
- An automatic update of the chart (for example from `scripts/burndown.py`).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

PlantUML Gantt supports `is 100% completed`, `is colored in` and `today is`. A task is late when it is open and the first day for which it was planned has passed; the planned days come from the updates of the project plan (2026-12-14 21:30Z: tasks 7, 8 and 23 were planned for 10 and 11 December). A new date in a later update does not make a task green or grey again (decided by Irene on 2026-12-15: the report shows the slips; the alternative, late only against the newest plan, would show only T23 in red). Tasks without a planned day are late only when their phase has ended. The chart is changed by hand when a task is ticked or becomes late (update of the project plan of 2026-12-05: change the chart when a phase, a milestone or the phase of a task changes).

### Task List

#### Phase 100: Chart

- [x] Task 100.100: Change the PlantUML block: completed and green for the done tasks, red for the late tasks, `today is 2026-12-15`, legend below the chart. Done on 2026-12-15: the rendered SVG has 11 green task bars (`#90EE90`) and 3 red task bars (`#FF6347`); open tasks keep the default light grey (`#E2E2F0`). The legend is Markdown text below the image, not a PlantUML `legend`.
- [x] Task 100.110: Render the SVG with `scripts/render-diagrams.sh`, run `scripts/render-diagrams.sh --check`, `just validate` and `just commit-check`. Done on 2026-12-15 (37f53ac); `just reuse-lint` passes too.
- [x] Task 100.120: Open the pull request with the product owner as reviewer. Done on 2026-12-15: PR #25.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #25 was merged on 2026-12-17; issue #24 is closed.

**As of 2026-12-17**: All tasks are done. The product owner reviewed PR #25 and changed it himself (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0040, option B): `dev` merged in (tasks 7, 8 and 23 ticked), a new colour for done late, `today` 2026-12-17. Next: the merge of PR #25.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #25 was merged on 2026-12-17, and issue #24 is closed.

#### 2026-12-15 20:55:00.000Z - Committed, PR #25

Irene decided that late means late against the first planned day (REQ-002, Design Notes). Committed (37f53ac), `just commit-check` passes; PR #25 opened with the product owner as reviewer.

#### 2026-12-15 20:45:00.000Z - Chart changed and rendered

Task 100.100 done; the SVG is rendered with `scripts/render-diagrams.sh` and `--check` passes. Not committed yet.

#### 2026-12-15 20:30:00.000Z - Created

Created for GitHub issue #24, requested by Irene on 2026-12-15.

### Related PRs / Commits

- GitHub issue #24
- PR #25
- 37f53ac docs(feat-24): show the progress of the project plan in the Gantt chart
