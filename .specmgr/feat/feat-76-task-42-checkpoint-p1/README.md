---
classification: null
created: '2026-12-21T13:20:05.455+01:00'
id: feat-76-task-42-checkpoint-p1
status: progress
type: feat
updated: '2026-12-28T22:48:07.856+01:00'
version: 1.0.0
---

# Feature: Task 42, Checkpoint at the End of P1

## Plan

### Overview

Task 42 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): the checkpoint at the end of P1, after the proof of concept and the work breakdown (task 21). The project lead reviews the effort estimate against the quality targets with the product owner (99 % line coverage, seven viewpoints, all gates from iteration 1); the product owner decides before P2 whether a target changes (RSK 77136291-c264-4a44-9e09-e00e7d3a711f). Before the checkpoint, the project lead shows the client the to-be process of the first version and the difference to the process she saw on 2026-12-15 (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c, UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934; product owner, 2026-12-20, PR #67). The session with the product owner is on 2026-12-31 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0090). GitHub issue #76.

### Requirements

- REQ-001: The client has seen the to-be process of the first version and the difference to the process of 2026-12-15, and her answer is recorded in TXT b2f03546 and in the project plan.
- REQ-002: The effort estimate of task 21 is reviewed against the quality targets with the product owner, and his decision whether a target changes is recorded.

### Acceptance Criteria

- [x] ACC-001: REQ-001 is met. Done on 2026-12-21: the client is happy with the to-be process of the first version as it is (told by Irene, 2026-12-21).
- [ ] ACC-002: REQ-002 is met in the session of 2026-12-31.
- [ ] ACC-003: Task 42 is ticked in the project plan; `just validate` and `just commit-check` pass; the product owner approves the pull request.

### Scope

#### Included

- The showing of the to-be process of the first version to the client, and its record in TXT b2f03546 and in the project plan.
- The checkpoint session with the product owner and the record of his decision.

#### Explicitly Out Of Scope

- The work breakdown and the estimates themselves (task 21, its own work unit).
- Changes to the quality targets or to the RSKs that the checkpoint decides; they get their own work units.

### Dependencies

#### Depends On

- Task 21 of the project plan (work breakdown and estimates, planned for 2026-12-30): the checkpoint reviews its effort estimate.
- feat-66-uc-check-new-artifacts-first-version (PR #67, merged): the to-be process of the first version.

#### Blocks

- P2 of the project plan (the three iterations from 2027-01-04).

### Task List

#### Phase 100: To-Be Process of the First Version

- [x] Task 100.100: Show the client the to-be process of the first version and the difference to the process of 2026-12-15. Done on 2026-12-21 by Irene: the client is happy with it as it is.
- [x] Task 100.110: Record the answer of the client in TXT b2f03546 and in task 42 of the project plan. Done on 2026-12-21.

#### Phase 110: Checkpoint

- [ ] Task 110.100: Prepare the checkpoint with the effort estimate of task 21 and the quality targets. Draft in TXT b2892b74-234d-4c04-8bff-d9b0abb7f834 (2026-12-28), for Irene to check; the numbers are from the draft of task 21, before the estimate of 2026-12-30.
- [ ] Task 110.110: Hold the checkpoint with the product owner on 2026-12-31 and record his decision.
- [ ] Task 110.120: Tick task 42 in the project plan, run the gates and set the pull request ready for review.

## Progress

### Current Status

**As of 2026-12-28, 21:47Z**: `dev` is merged into the branch (dd0f27e). After the merges of the product owner of 2026-12-28, tasks 14, 17, 18 and 19 are ticked in the project plan, with an entry in its Recent Updates, and the Gantt chart of the project charter shows them as done late (gold; decided by Irene on 2026-12-28, on this branch because the checkpoint looks at the state of P1). Still open in P1: tasks 16 (PR #56), 20, 21, 22 (PR #137), 40 (the part of the maintainer) and 42. Next: Irene checks sections 2 to 6 of TXT b2892b74; the numbers after the estimate of 2026-12-30.

**As of 2026-12-28, 12:49Z**: Task 110.100 is drafted: TXT b2892b74-234d-4c04-8bff-d9b0abb7f834 has the checkpoint material. It uses the numbers of the draft of task 21 (TXT 5b758a4f, PR #137), before the estimate of 2026-12-30: 13 h for the rest of P1, 124 h left, 106 h planned for P2 and P3, a reserve of about 6 h. For each quality target it gives the effort, the risk and the options: the coverage is in the 46 h of the code work packages, the viewpoints have 2 h (WP-30.1), the gates have 4 h (WP-24.1). It also has the state of P1 and six decisions for the product owner. The proposal of the project lead is marked for Irene to confirm. Open: Irene checks the draft; the numbers are updated after the session of 2026-12-30. The branch is 25 commits behind `dev`, and `dev` does not merge cleanly (conflict in the project plan).

**As of 2026-12-21**: phase 100 is done: the client saw the to-be process of the first version and the difference on 2026-12-21 and is happy with it as it is. Next: the checkpoint with the product owner on 2026-12-31, after task 21.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-28 12:49:16.221Z - Draft of the checkpoint material

TXT b2892b74-234d-4c04-8bff-d9b0abb7f834 is created for Task 110.100. It has the budget and the estimate of the draft of task 21. For 99 % line coverage, the seven viewpoints and all gates from iteration 1, it gives the effort in the estimate, the risk if the target stays, and the options keep, reduce or move to Vnext with the effect on hours and dates. It also has the open tasks of P1, the pending reviews, six decisions for the product owner, and a proposal of the project lead for Irene to confirm. Findings: TXT 5b758a4f does not split the hours of the unit tests from the code. WP-24.1 has 4 h for several gates of REQ 0eeae506 that do not exist yet (lint, SBOM, end-to-end, mutation, architecture, traceability, vulnerabilities, supported types), and the check of the exported views (AGENTS.md) is not named. Task 110.100 stays open until Irene checks.

#### 2026-12-21 12:20:00.000Z - Created; the client accepts the to-be process

Created from GitHub issue #76. Irene showed the client the to-be process of the first version (TXT b2f03546, second diagram) and the difference to the process of 2026-12-15 on 2026-12-21; the client is happy with it as it is (told by Irene, 2026-12-21). Recorded in TXT b2f03546 and in task 42 of the project plan; task 42 stays open until the checkpoint.

### Related PRs / Commits

- GitHub issue #76
- PR #77 (draft until the checkpoint)
- PR #67 (feat-66, the to-be process of the first version)
