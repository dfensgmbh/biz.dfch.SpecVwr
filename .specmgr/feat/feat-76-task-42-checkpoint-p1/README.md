---
classification: null
created: '2026-12-21T13:20:05.455+01:00'
id: feat-76-task-42-checkpoint-p1
status: progress
type: feat
updated: '2026-12-21T13:22:46.526+01:00'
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

- [ ] Task 110.100: Prepare the checkpoint with the effort estimate of task 21 and the quality targets.
- [ ] Task 110.110: Hold the checkpoint with the product owner on 2026-12-31 and record his decision.
- [ ] Task 110.120: Tick task 42 in the project plan, run the gates and set the pull request ready for review.

## Progress

### Current Status

**As of 2026-12-21**: phase 100 is done: the client saw the to-be process of the first version and the difference on 2026-12-21 and is happy with it as it is. Next: the checkpoint with the product owner on 2026-12-31, after task 21.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-21 12:20:00.000Z - Created; the client accepts the to-be process

Created from GitHub issue #76. Irene showed the client the to-be process of the first version (TXT b2f03546, second diagram) and the difference to the process of 2026-12-15 on 2026-12-21; the client is happy with it as it is (told by Irene, 2026-12-21). Recorded in TXT b2f03546 and in task 42 of the project plan; task 42 stays open until the checkpoint.

### Related PRs / Commits

- GitHub issue #76
- PR #77 (draft until the checkpoint)
- PR #67 (feat-66, the to-be process of the first version)
