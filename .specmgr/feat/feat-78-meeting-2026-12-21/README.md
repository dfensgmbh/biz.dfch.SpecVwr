---
classification: null
created: '2026-12-21T13:43:55.313+01:00'
id: feat-78-meeting-2026-12-21
status: progress
type: feat
updated: '2026-12-25T12:50:28.151+01:00'
version: 1.0.0
---

# Feature: QA for the Meeting With the Product Owner on 2026-12-21

## Plan

### Overview

One QA document with the open points for the session of the project lead with the product owner on Mon 2026-12-21: the weighted scoring of groups B and C (task 14 of the project plan, PR #44), the choice of B1 or B2 for the docs index (task 16, PR #56) and the threat model (task 17, PR #46), with the effect of the decision on spike A (PR #72) on group A and on the threat model. GitHub issue #78, requested by Irene on 2026-12-21, so that she can go through one document with the product owner. Since 2026-12-25 the QA also holds the open points of the realisation concept (task 19, TXT f66c44fd-04ff-424d-8a9d-dd6726404988, feat-110-task-19-realisation-concept, issue #110), decided by Irene on 2026-12-25.

### Requirements

- REQ-001: The QA holds each open point as a question with its facts, a proposal and the sources, and room for the answer.
- REQ-002: The draft points of the scoring are checked by the project lead before the session.
- REQ-003: The answers of the product owner are recorded below each question.

### Acceptance Criteria

- [x] ACC-001: QA 04c20099-b200-46ad-a919-2e82f8b10f70 holds the open points of PR #44, PR #46 and PR #56 and the questions after spike A. Done on 2026-12-21.
- [x] ACC-002: The project lead checked the draft points of 0.0030 and 0.0040 and removed the TODO marks of the introduction and of the sheets. Done on 2026-12-21: accepted without changes.
- [ ] ACC-003: The answers of the session are recorded in the QA.
- [ ] ACC-004: `just validate`, `just reuse-lint` and `just commit-check` pass; the product owner approves the pull request.

### Scope

#### Included

- QA 04c20099-b200-46ad-a919-2e82f8b10f70 and its answers.

#### Explicitly Out Of Scope

- The changes that the answers lead to (the scoring TXT and the DECs, the data model, the threat model with its REQs and RSKs): they are made in the work units of tasks 14, 16 and 17 (feat-43, feat-55, feat-45).

### Dependencies

#### Depends On

- None.

#### Blocks

- Phase 200 of feat-43, Phase 200 of feat-55 and Phase 400 of feat-45 (the sessions of 2026-12-21).

### Task List

#### Phase 100: QA

- [x] Task 100.100: Write the QA from TXT b048e07f, TXT 30490230, TXT 1d93c08a and TXT 7abbcc52, with draft points for groups B and C and their sensitivity runs. Done on 2026-12-21.
- [x] Task 100.110: The project lead checks the draft points and the proposals before the session. Done on 2026-12-21: Irene accepted the points and the proposals without changes.
- [ ] Task 100.120: Record the answers of the session.
- [ ] Task 100.130: Run the gates and set the pull request ready for review.

## Progress

### Current Status

**As of 2026-12-25**: QA 04c20099-b200-46ad-a919-2e82f8b10f70 has fifteen questions: 0.0010 to 0.0050, 1.0010 to 1.0040 (1.0020 and 1.0030 from spike B, PR #88; 1.0040 from the realisation concept), 6.0010 to 6.0040 and 7.0010 to 7.0020 (from the realisation concept, task 19, issue #110). The project lead checked all points and proposals; 1.0030 asks only for warning or error, without a proposal. No answer of the product owner is recorded yet. Next: the answers of the session below each question (task 100.120), then the gates and the pull request #79 ready for review (task 100.130); the changes that the answers lead to go into the work units of tasks 14 (feat-43, PR #44), 16 (feat-55, PR #56), 17 (feat-45, PR #46) and 19 (feat-110, issue #110).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 11:50:01.000Z - Proposal of 1.0040: the proof of concept for the load and the paging only

Irene decided on 2026-12-25 that the proposal of 1.0040 names the proof of concept only for the load of all rows and the paging: the TUI part of the proof of concept loaded all rows through the RPC and paged them, but search, filter and sort ran in the index of the server part (TXT 57546c95-4db4-4221-abaf-336607ce7b5e). The same wording and the other facts that were corrected in this QA go into the realisation concept TXT f66c44fd-04ff-424d-8a9d-dd6726404988 in its own work unit (feat-110-task-19-realisation-concept).

#### 2026-12-25 11:26:50.000Z - Questions 1.0040, 7.0010 and 7.0020 of the realisation concept

Irene decided on 2026-12-25 to ask the open points of the realisation concept (task 19, TXT f66c44fd-04ff-424d-8a9d-dd6726404988, feat-110-task-19-realisation-concept, issue #110) in this QA, as the questions of spike B on 2026-12-24. They are 1.0040 (the server part sends all rows; the TUI part searches, filters, sorts and pages them), 7.0010 (the layer model as a PlantUML diagram beside the C4 views) and 7.0020 (the mapping of the seven viewpoints to the eleven C4 views). The text comes from the session of task 19. Before the insert, the facts were checked against their sources, and Irene decided on three changes on 2026-12-25: in 1.0040, the 8 to 16 ms are the search of B1 in the index of the server part (TXT 57546c95-4db4-4221-abaf-336607ce7b5e); in 7.0010, the answer to QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050 is quoted as "C4 only"; in 7.0020, VP03 and VP07 go beyond section 8.1 of the Architecture Model 30983f27. The introduction names the realisation concept, the order of the session has 1.0040, 7.0010 and 7.0020 after 1.0030 and before the threat model, and More Information names feat-110.

#### 2026-12-24 18:35:00.000Z - Checked by the project lead: finding 4 is not a question

Irene decided on 2026-12-24 not to ask finding 4 of spike B: more warnings do not matter, and the REQs are not changed, so an SVG without specmgr metadata stays an invalid doc with a warning (REQ e5afbfa8). The former question 1.0030 is removed. The question on finding 5 is now 1.0030 and asks the product owner only whether an unsupported format version is a warning or an error, without a proposal.

#### 2026-12-24 18:15:00.000Z - Questions 1.0030 and 1.0040 from spike B

The open points of spike B for the product owner (TXT 7b899d46, findings 4 and 5) are questions 1.0030 (an SVG without specmgr metadata) and 1.0040 (an unsupported format version: warning or error). Findings 2 and 3 are not questions: they follow from decisions of the product owner of 2026-12-20, and CASES.md of feat-8 is changed in a work unit of its own. The facts of 0.0050 now cite issue #68 for the second code owner ("consider"), and the order of the session names 1.0010 to 1.0040.

#### 2026-12-22 09:12:00.000Z - Question 0.0050 of the project lead

The project lead added question 0.0050 on the branch protection of `dev` and `main` (options A, B, C; proposal B); it is formatted like the other questions and the last point of the session order (30ddc66).

#### 2026-12-21 12:50:00.000Z - Checked by the project lead

Irene checked the points of groups B and C and the proposals of the QA and accepted them without changes (2026-12-21); the TODO marks are removed.

#### 2026-12-21 12:45:00.000Z - Created with the QA

Created from GitHub issue #78. The QA brings together the open points of PR #44, PR #56 and PR #46 and asks what the decision "A1 light" of spike A (PR #72) changes for group A and for the threat model. The points of groups B and C are a draft from the facts of TXT 57546c95 and TXT 6eeeb7ec, for the check of the project lead (decided by Irene on 2026-12-21): B1 4.61 and B2 2.88, C1 4.05, C2 3.27 and C3 2.98; no sensitivity run changes the result.

### Related PRs / Commits

- GitHub issue #78
- PR #79 (draft until the answers of the session)
