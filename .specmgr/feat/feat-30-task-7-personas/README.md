---
classification: null
created: '2026-12-16T12:19:55.480+01:00'
id: feat-30-task-7-personas
status: done
type: feat
updated: '2026-12-23T21:20:13.039+01:00'
version: 1.0.0
---

# Feature: Task 7 - Personas of the SpecVwr Users

## Plan

### Overview

Task 7 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P1, HK g1.2): develop personas for the business analyst, the architect and the tester, in a team with the product owner (team member, see the Roles of the project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af). GitHub issue #30. Started by Irene with the product owner on 2026-12-16.

### Requirements

- REQ-001: There is one persona each for the business analyst, the architect and the tester.
- REQ-002: Each persona has the same ten fields: role, priority, short profile, typical situation (with how often and how long), goals, pain points, environment, priorities, quote, related REQ and UC. Personas have no fictional name and no photo (decided by Irene and the product owner on 2026-12-16).
- REQ-004: The business analyst is the primary persona; the architect and the tester are secondary personas (decided by the product owner on 2026-12-16).
- REQ-003: Each statement in a persona comes from a source (an interview answer, the shadowing or the session with the product owner on 2026-12-16).

### Acceptance Criteria

- [x] ACC-001: The specmgr TXT document "Personas of the SpecVwr Users" holds the three personas and passes `just validate`.
- [x] ACC-002: The product owner confirmed the three personas (in the review of the pull request, decided by Irene on 2026-12-16). Done on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0080 and 0.0081).

### Scope

#### Included

- A new specmgr TXT document "Personas of the SpecVwr Users".
- The tick of task 7 in the project plan, with an update entry.

#### Explicitly Out Of Scope

- Changes to requirements or use cases; findings get a new issue.
- Changes to the Gantt chart (feat-24).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

The "confirmed by" line (who confirmed the personas, and when) is written once at the top of the document, not in each persona. The tester persona has one sentence that says that it is not based on an interview with a tester.

Sources: the stakeholder interview guide (QA 850d1d09-40af-480b-b716-33295a157159) and the shadowing of the client (TXT 848751d0-747b-499b-be16-07df1f32af06).

### Task List

#### Phase 100: Personas

- [x] Task 100.100: Agree on the fields of a persona with the product owner. Done on 2026-12-16 (REQ-002, REQ-004, Decisions Made).
- [x] Task 100.110: Write the persona of the business analyst. Done on 2026-12-16 in TXT 85c935ea-7d2f-422d-a057-5ed80e381a61; the duration of a use and the technical skills are unknown.
- [x] Task 100.120: Write the persona of the architect. Done on 2026-12-16; the duration of a use and the technical skills are unknown.
- [x] Task 100.130: Write the persona of the tester. Done on 2026-12-16; profile, frequency, duration, technical skills and quote are unknown.
- [x] Task 100.140: Check the personas against the requirements and use cases; open an issue for each finding. Done on 2026-12-16: one finding, GitHub issue #33 (feat-33-complete-references-and-drift).

#### Phase 200: Completion

- [x] Task 200.100: Tick task 7 in the project plan, run `just validate`, `just commit-check` and `scripts/render-diagrams.sh --check`. Done on 2026-12-16 (a7bfe74); `just reuse-lint` passes too.
- [x] Task 200.110: Open the pull request with the product owner as reviewer. Done on 2026-12-16: PR #36.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #36 was merged on 2026-12-17; issue #30 is closed.

**As of 2026-12-17**: The three personas are written and task 7 is ticked in the project plan. The product owner confirmed the personas in the review of PR #36 (ACC-002): the architect persona is now general, the tester persona is provisional and is checked with a tester before task 25, and A5 is recorded as confirmed by the client. Next: the merge of PR #36.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #36 was merged on 2026-12-17, and issue #30 is closed.

#### 2026-12-16 12:15:00.000Z - Committed, PR #36

Committed (a7bfe74), `just commit-check` passes; PR #36 opened with the product owner as reviewer.

#### 2026-12-16 12:00:00.000Z - Personas written, task 7 ticked

The personas of the business analyst, the architect and the tester are in TXT 85c935ea-7d2f-422d-a057-5ed80e381a61 (Tasks 100.110 to 100.130). The check against the requirements found one gap, GitHub issue #33 (Task 100.140). Task 7 is ticked in the project plan. Irene decided that the product owner confirms the personas in the review of the pull request.

#### 2026-12-16 11:45:00.000Z - Fields of a persona agreed

Irene and the product owner agreed on the fields of a persona (Task 100.100) after a short research on the state of the art (NN/g, IREB CPRE Advanced Level Elicitation and Consolidation, EU 2.1.4).

#### 2026-12-16 11:19:55.480Z - Created

Created for GitHub issue #30, requested by Irene on 2026-12-16.

### Decisions Made

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-16 11:45:00.000Z - Fields, priority and no fictional names

Irene and the product owner decided: the nine proposed fields plus "priority" (IREB: one primary, several secondary personas); how often and how long a persona uses SpecVwr goes into "typical situation"; no separate "evidence level" field, because each statement has a source (REQ-003); the role only, no fictional name. The product owner decided that the business analyst is the primary persona.

### Related PRs / Commits

- GitHub issue #30
- PR #36
- a7bfe74 docs(feat-30): personas of the business analyst, the architect and the tester
