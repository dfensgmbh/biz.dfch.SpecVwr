---
classification: null
created: '2026-12-27T08:49:48.700+01:00'
id: feat-133-task-21-work-breakdown
status: planning
type: feat
updated: '2026-12-31T20:03:36.995+01:00'
version: 1.0.0
---

# Feature: Task 21 - Work Breakdown with Estimates, Dependencies, Milestones and Iteration Goals

## Plan

### Overview

Task 21 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): the work breakdown of P2 and P3 with estimates, types, dependencies, milestones and iteration goals, and the rule how the priority of the requirements sets the order of the work (QA 850d1d09-40af-480b-b716-33295a157159, 0.0063). The estimate includes the work from the CISO meeting of 2026-12-08. The project lead prepares a draft; she makes the estimate in a team with the product owner (team member, HK g1.6) in the session on Wed 2026-12-30 (GitHub issue #5). The checkpoint on Thu 2026-12-31 (task 42, GitHub issue #76) needs the result. GitHub issue #133.

### Requirements

- REQ-001: A specmgr TXT document holds the work breakdown: work packages for the open tasks of P2 and P3 of the project plan, each with a type, an estimate in hours, its dependencies and its iteration.
- REQ-002: The work breakdown has the milestones and a goal for each of the three iterations of P2 (2027-01-04 to 2027-02-12) and for P3 (2027-02-15 to 2027-02-20).
- REQ-003: The work breakdown states how the priority of the requirements sets the order of the work, with its source (QA 850d1d09, 0.0063; DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9).
- REQ-004: The estimate includes the work from the CISO meeting of 2026-12-08 (logging with OpenTelemetry to a file and over the network, protection against Markdown injection, SECURITY.md and CONTRIBUTING.md, fixes for two versions) and compares the sum with the budget of the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Cost).

### Acceptance Criteria

- [x] ACC-001: The draft TXT has REQ-001 to REQ-004; Irene checked it. Done on 2026-12-27 (Task 100.110).
- [ ] ACC-002: The estimates are made in the session with the product owner on 2026-12-31 (moved from 2026-12-30) and recorded in the TXT.
- [ ] ACC-003: The gates pass; the product owner reviews and merges the pull request, which closes #133; task 21 of the project plan is ticked after the merge.

### Scope

#### Included

- The work breakdown TXT, its draft estimates and the result of the session of 2026-12-30.

#### Explicitly Out Of Scope

- The checkpoint itself (task 42, feat-76).
- The burndown in hours: it follows from this breakdown in the weekly report after the merge.

### Dependencies

#### Depends On

- The decisions of tasks 14, 16, 17 and 19 (PR #44, #56, #46, #115), which set the work packages of the server part, the TUI part and the security work.

#### Blocks

- Task 42 (checkpoint, feat-76).

### Design Notes

- The draft gives a proposal for each estimate; the numbers are the proposal of the project lead until the session of 2026-12-30.

### Task List

#### Phase 100: Draft

- [x] Task 100.100: Write the draft of the work breakdown as a specmgr TXT. Done on 2026-12-27: TXT 5b758a4f-6470-4e12-af12-00922f9f73de.
- [x] Task 100.110: Irene checks the draft. Done on 2026-12-27: point by point (the rest of P1, the order of the work, the tight work packages, the other roles, the burndown); see the Updates of TXT 5b758a4f.

#### Phase 200: Estimate with the product owner

- [ ] Task 200.100: Make the estimates with the product owner on 2026-12-31 (moved from 2026-12-30) and record them.

#### Phase 300: Pull request

- [ ] Task 300.100: Run the gates, commit, push, and make the pull request ready for the review of the product owner (closes #133, #134, #135, #141, #142 and #158: this branch also holds feat-134, task 20, feat-135, task 22, feat-141, REQ 4234b4d7, and feat-142, the burndown in hours; decided by Irene on 2026-12-27).

## Progress

### Current Status

**As of 2026-12-31, 19:00Z**: The session with the product owner is today, Thu 2026-12-31, with QA 021010d2-5538-4011-89ff-bbdbb09540a4 (feat-158, issue #158, on this branch). Done before it: D6 in TXT 5b758a4f (WP-26.0 struck through; WP-25.1, WP-24.1 and WP-43.1 lowered by 1 h each; rule 3 in the text of the product owner; 102 h with a reserve of about 10 h); the decisions on #141 and #142 in their plans; D4 and D7 in TXT b097e48c; the numbers of the presentation TXT 37bba807. Next: the session (Task 200.100), then its answers in the documents.

**As of 2026-12-29, 22:45Z**: The review of task 20 of Tue 2026-12-29 did not take place. QA 021010d2-5538-4011-89ff-bbdbb09540a4 ("Meeting With the Product Owner 2026-12-30", draft, not committed) holds all points that are still unanswered after the written decisions D1 to D10 of the product owner of 2026-12-28: the rest of task 20, task 21 (rules 1, 2, 4 and 5, the estimates, the other roles, the budget), the Node version and the package manager for the CI (feat-144) and the checkpoint decisions (task 42). Open before the session: Irene checks the QA, especially the points marked "View of the project lead: open"; D6 is done in TXT 5b758a4f (strike WP-26.0, lower the estimates by the hours of 2026-W52, rule 3); Irene decides whether the QA gets its own issue and feature on this branch (recommended) or is material of Task 200.100. The decisions on #141 and #142 (yes) are not yet recorded in their plans. Next: the session with the product owner on Wed 2026-12-30 (Task 200.100).

**As of 2026-12-27, 10:52Z**: Task 100.110 done: Irene checked TXT 5b758a4f. The rest of P1 is 13 h, so 124 h are left. P2 and P3 have 106 h planned, with the time box WP-26.0 for OpenTelemetry and a reserve of about 6 h, used by its own rule. Five rules set the order of the work. The other roles have about 25 h, and the burndown counts hours from 2027-W01. Next: the session with the product owner on Wed 2026-12-30 (Task 200.100).

**As of 2026-12-27, 08:45Z**: draft TXT 5b758a4f-6470-4e12-af12-00922f9f73de fitted to the budget after the decisions of Irene of 2026-12-27 (28 h in 2026-W52, so 126 h used and 137 h left; fewer hours for the rest of P1; scope and quality targets stay): about 16 h for the rest of P1, 121 h left for P2 and P3; 31 work packages with 105 h of proposals (I1 31 h, I2 31 h, I3 28 h, P3 15 h, project management included), within 112 h at two days a week, reserve about 7 h; five tight estimates named; a proposed rule for the order of the work and five open questions for 2026-12-30. Next: Irene checks it (Task 100.110).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-29 22:45:00.000Z - QA for the session of 2026-12-30

The review of task 20 of 2026-12-29 did not take place (Irene, 2026-12-29). At Irene's request, QA 021010d2-5538-4011-89ff-bbdbb09540a4 holds the unanswered points of tasks 20, 21, 24 and 42 for the session with the product owner on 2026-12-30. Only D1 of the decisions D1 to D10 of 2026-12-28 is done; D2 to D10 are open on their branches (see the AI usage log of 2026-12-29).

#### 2026-12-27 08:45:00.000Z - Draft fitted to the budget

Decided by Irene on 2026-12-27: 28 h in 2026-W52, not 42 h; fewer hours for the rest of P1; the scope and the quality targets do not change, so the hours are planned to fit. TXT 5b758a4f: the rest of P1 about 16 h (the session with the client moved to 2026-12-27); lower estimates with their reasons (reuse of the code of spike B and of the prototype, the existing gates, shorter reviews and reports); WP-43.1 moved to I3; WP-34.1 split into the user guide (I3) and the training (WP-34.2, P3); 105 h of proposals and a reserve of about 7 h within 112 h; the options of the first draft (more days, lower quality, less scope) removed; open question 4 rephrased.

#### 2026-12-27 07:54:00.000Z - Draft written

Draft TXT 5b758a4f-6470-4e12-af12-00922f9f73de: work packages for tasks 24 to 38, 43 and 44 with type, proposed hours, dependencies and iteration; milestones M1 to M6; a goal for I1, I2, I3 and P3; a proposed rule for the order of the work (QA 850d1d09, 0.0063, leaves it to task 21); the comparison with the budget. All hours are proposals for the session with the product owner on 2026-12-30. No Gantt chart in this draft.

#### 2026-12-27 07:50:00.000Z - Created

Work unit created: GitHub issue #133 and this feature. Decided by Irene on 2026-12-27: prepare a draft before the session with the product owner on 2026-12-30.
