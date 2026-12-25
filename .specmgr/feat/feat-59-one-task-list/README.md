---
classification: null
created: '2026-12-18T20:18:50.083+01:00'
id: feat-59-one-task-list
status: done
type: feat
updated: '2026-12-23T21:20:13.298+01:00'
version: 1.0.0
---

# Feature: One Task List and the Tick Corrections

## Plan

### Overview

Make the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) the only task list of the project and correct the ticks, as decided by the product owner in the meeting of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0010 to 0.0030). GitHub issue #59.

### Requirements

- REQ-001: TSK 99136108 is closed: tasks 4, 8, 17 and 19 are ticked; each done task has its date and source, and the task of the project plan where there is one; tasks 16, 21 and 23 name the task of the project plan they moved to; the handover log stays (0.0010, 0.0020).
- REQ-002: The project plan says that it is the only task list; tasks 1, 2 and 41 have their done date; tasks 5 and 14 name the setup task they replace; new task 44 (task 23 of TSK 99136108) and new task 45 (spike A, issue #58).
- REQ-003: AGENTS.md, "Where to continue": first the project plan, then the newest handover entry; a reference to a task names its list (0.0020, point 3; review of the code owner).
- REQ-004: The Gantt chart of the project charter shows tasks 44 and 45.

### Acceptance Criteria

- [x] ACC-001: TSK 99136108 has 23 tasks, each once: 20 done with date, 3 moved.
- [x] ACC-002: The project plan has tasks 1 to 45, each once.
- [x] ACC-003: `just validate`, `just diagrams`, `just reuse-lint` and `just commit-check` pass.
- [x] ACC-004: The code owner reviewed the change of AGENTS.md. Done on 2026-12-20.

### Scope

#### Included

- TSK 99136108, the project plan, AGENTS.md and the Gantt chart of the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af).

#### Explicitly Out Of Scope

- Ticking tasks 5, 12 and 13 of the project plan (task 21 of TSK 99136108 is task 5 of the project plan): the follow-up unit after 2026-12-21 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0010).
- The text of task 13 of the project plan about reading the docs again after a change (Vnext, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020): changed in PR #62 (feat-61).
- The HK of tasks 44 and 45: open.

### Dependencies

#### Depends On

- QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6 on `dev` (feat-57, PR #65).

#### Blocks

- The handover entries and the weekly reports, which refer to tasks by their list.

### Design Notes

- The dates come from the evidence: the commits that ticked the tasks (`git log -G` over the whole history, also before the squash of PR #1), the handover entries and the QA documents. "Done by" means that the task was ticked when the list was created.
- The TSK format allows no paragraph before the task list, so the note that TSK 99136108 is closed is in its intro comment.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change TSK 99136108. Done on 2026-12-18.
- [x] Task 100.110: Change the project plan and the Gantt chart. Done on 2026-12-18.
- [x] Task 100.120: Change AGENTS.md. Done on 2026-12-18.
- [x] Task 100.130: Run the gates, commit, open the pull request with the product owner and code owner as reviewer. Done on 2026-12-18.
- [x] Task 100.140: Review of the product owner and code owner. Done on 2026-12-20: the changes of the review are made by the product owner on the branch.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #60 was merged on 2026-12-20; issue #59 is closed.

**As of 2026-12-20**: the product owner and code owner reviewed the pull request and made the changes of his review himself; it is approved and merged after PR #65 (QA 9b4d0dec).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #60 was merged on 2026-12-20, and issue #59 is closed.

#### 2026-12-20 13:50:00.000Z - Review of the product owner

Decisions of the product owner in the review of PR #60:

- Spike A (task 45 of the project plan) was not done on Sat 2026-12-19; it moves to Mon 2026-12-21. It does not check the event `filesystem.changed`; that is checked in Vnext.
- New task 46 of the project plan: spike B, the rest of dfch/biz.dfch.SpecMgr#310, on Tue 2026-12-22; the Gantt chart shows T45 and T46 with the new dates.
- The tick of task 8 of TSK 99136108 is confirmed; only the client was interviewed.
- The AGENTS.md change is reviewed by the code owner (ACC-004).
- The out-of-scope list names the list of each task; the change of task 13 of the project plan for Vnext goes to PR #62.

#### 2026-12-18 19:20:00.000Z - Created and done

Created for GitHub issue #59, requested by Irene on 2026-12-18 after the meeting with the product owner.

### Related PRs / Commits

- GitHub issue #59
