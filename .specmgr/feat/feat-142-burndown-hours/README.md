---
classification: null
created: '2026-12-27T12:02:11.862+01:00'
id: feat-142-burndown-hours
status: planning
type: feat
updated: '2026-12-31T14:58:30.189+01:00'
version: 1.0.0
---

# Feature: Burndown in Remaining Hours From 2027-W01

## Plan

### Overview

From 2027-W01, the first week of P2, the burndown chart of the weekly reports shows the remaining hours of the work packages of task 21 (TXT 5b758a4f-6470-4e12-af12-00922f9f73de) as a second metric; the line of the open tasks stays until the end of P2 (view of the project lead, 2026-12-27, open question 5 of TXT 5b758a4f; weekly report 2026-W51, TXT f33003f1-3db4-4511-9ff6-5620922810a1). GitHub issue #142. Shares the branch `feat-133-task-21-work-breakdown` and PR #137, because the script reads the work packages of TXT 5b758a4f on that branch (decided by the project lead on 2026-12-27).

### Requirements

- REQ-001: `scripts/burndown.py` reads the work packages of TXT 5b758a4f (hours and done state) and writes the metric `remaining_hours` for a week into `docs/data/burndown.csv`, next to `open_tasks`.
- REQ-002: The chart of a weekly report shows both metrics from 2027-W01; `just burndown-check` checks both.
- REQ-003: How a work package is marked as done is defined in TXT 5b758a4f, so that the script can read it.

### Acceptance Criteria

- [x] ACC-001: Unit tests for the new metric pass (`just test-burndown`); `just burndown-check` passes. Done on 2026-12-31: 33 tests pass, and `burndown-check` passes with the table after D6.
- [x] ACC-002: The product owner accepts the switch on 2026-12-30 (open question 5 of TXT 5b758a4f). Done on 2026-12-28 in writing (comment on PR #137): yes.
- [ ] ACC-003: The code owner reviews the change; PR #137 closes #142.

### Scope

#### Included

- `scripts/burndown.py`, its tests, the format of the done state in TXT 5b758a4f.

#### Explicitly Out Of Scope

- The values of 2027-W01 and later; they come with each weekly report.

### Dependencies

#### Depends On

- The answer of the product owner on 2026-12-30 (feat-133).

#### Blocks

- The weekly report 2027-W01.

### Design Notes

- The CSV already has the column `metric` (now `open_tasks`), so a second metric fits without a format change.

### Task List

#### Phase 100: Script

- [x] Task 100.100: Define the done state of a work package in TXT 5b758a4f. Done on 2026-12-27: a struck-through id (`~~WP-26.1~~`), proposal of the project lead for the product owner.
- [x] Task 100.110: Read the work packages and write `remaining_hours` in `scripts/burndown.py`, with unit tests. Done on 2026-12-27 (32a9c8d): `add --metric remaining_hours`, the default stays `open_tasks`; the table gives 106 h; errors on a wrong table stop the script; 33 tests, 11 new.
- [x] Task 100.120: Draw both metrics in the chart and check them in `burndown-check`. Done on 2026-12-27 (32a9c8d): a second chart only for a week with a value of remaining hours, so the existing reports stay unchanged; `check` checks both.

## Progress

### Current Status

**As of 2026-12-31, 13:58Z**: The product owner accepted the struck-through id as the done marker and the second chart in remaining hours from 2027-W01 (2026-12-28, comment on PR #137). After D6, the table of TXT 5b758a4f gives 102 h. Open: whether a work package is done when it is done in content or when it is merged (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 0.0035), and ACC-003, the review of the code owner.

**As of 2026-12-27, 18:27Z**: Phase 100 prepared before the answer of the product owner (decided by Irene on 2026-12-27): the script, the tests and the done marker (TXT 5b758a4f). `just burndown-check`, `just test-burndown`, `just test-gates`, `just reuse-lint` and `just check-sudo` pass. It is used from 2027-W01 only if the product owner agrees on 2026-12-30 (ACC-002); the code owner reviews the script (ACC-003).

**As of 2026-12-27**: Work unit created (GitHub issue #142) on the branch `feat-133-task-21-work-breakdown`. Next: the answer of the product owner on 2026-12-30, then Phase 100 in 2026-W53.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 13:58:18.000Z - Accepted by the product owner

The product owner answered "yes" on 2026-12-28 (comment on PR #137): the struck-through id is the done marker, and the second chart shows the remaining hours from 2027-W01.

#### 2026-12-27 18:27:28.000Z - Prepared

A subagent wrote the second metric in its own worktree. Irene decided to commit it before the answer of the product owner, and to use the struck-through id as the done marker.

#### 2026-12-27 11:01:58.000Z - Created

Work unit created: GitHub issue #142 and this feature, on the branch of feat-133 (decided by Irene on 2026-12-27).
