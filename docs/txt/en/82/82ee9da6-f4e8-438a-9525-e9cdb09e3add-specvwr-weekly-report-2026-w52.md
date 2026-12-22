---
classification: null
created: '2026-12-21T13:23:24.739+01:00'
id: 82ee9da6-f4e8-438a-9525-e9cdb09e3add
status: draft
type: txt
updated: '2026-12-22T17:00:10.306+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W52

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. GitHub issue #75 links to this report. Made from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d. DRAFT: TODO marks what is still open. -->

Report for the week from 2026-12-21 to 2026-12-27, phase P1 (research and concept, until 2027-01-01; project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Time). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: TODO. TODO: two to four sentences with the most important results, each with a source.

## Done This Week

- 2026-12-21: Task 42 of the project plan, first step: the project lead showed the client the to-be process of the first version and the difference to the process of 2026-12-15 (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c, second diagram; UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934). The client is happy with it as it is. Recorded in TXT b2f03546 and in task 42 (GitHub issue #76, draft PR #77, feature feat-76-task-42-checkpoint-p1); task 42 stays open until the checkpoint on 2026-12-31.
- 2026-12-21: QA 04c20099-b200-46ad-a919-2e82f8b10f70 for the session with the product owner: the scoring of groups B and C (task 14) with the points proposed by the project lead (B1 4.61, B2 2.88; C1 4.05, C2 3.27, C3 2.98), the choice of B1 or B2 (task 16), the threat model (task 17), the effect of spike A on group A, and the branch protection of `dev` and `main` (issue #78, draft PR #79).
- 2026-12-21: The tester persona is checked with a tester and is no longer provisional (TXT 85c935ea-7d2f-422d-a057-5ed80e381a61; issue #81, PR #82).
- 2026-12-21: The example UUID 9f3a1c22 is replaced with a placeholder (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0080; issue #64, PR #80).
- 2026-12-21: OpenCode 2.6.6 is pinned in the install script and installed on Windows and in WSL 2 (TXT 5830083d-28ff-4b1e-a2de-262646870225; issue #69, PR #84).
- 2026-12-21: OpenCode 2.6.6 is tested by the project lead on Windows and in WSL 2: the TUI with the proof of concept and the four cases of the install script (PR #84).
- 2026-12-21: The path check of the RPC of the proof of concept, the first step of task 18 (issue #48, PR #85): a folder outside the docs folder is rejected, the method `measure` is removed; 9 unit tests; the project lead tested it in the TUI on Windows and in WSL 2. Her first test found three weaknesses (an unclear error, old rows on the screen, retries), which are fixed.
- 2026-12-21: Spike B (task 46), started a day early: the reader "A1 light" is built in the proof of concept with 44 unit tests, the YAML parser `yaml` in YAML 1.1 mode as specmgr reads the frontmatter (decided by the project lead), and the docs folder from `SPECMGR_DOCS_DIR`; in the TUI on Windows 109 docs of 122 files in 21.5 ms on the server, in WSL 2 in 115.4 ms (issue #83, feature feat-83-spike-b-reader-a1-light).
- 2026-12-21: Task 47 of the project plan: a representation for the results of the docs analysis in TXT d11e959d-9b19-4147-974f-eb2d8966d910; the project lead chose the matrix of type × type (issue #86, PR #87).
- 2026-12-21: The final burndown value of W51 is 29 (`dev` at f96e6be, the merge of PR #72; PR #18).
- 2026-12-22: Task 5 of the project plan is ticked (done on 2026-12-20 with the merge of PR #42), and the Gantt chart in the project charter shows the progress of 2026-12-22 (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af; issue #90, PR #91).
- 2026-12-22: QA 04c20099-b200-46ad-a919-2e82f8b10f70 has two new questions for the product owner: the branch protection of `dev` and `main` (0.0050) and typed references across a line break (1.0020) (PR #79).
- 2026-12-22: Spike B (task 46) is done: the reader "A1 light" reads the 3,345 files of the test set in OpenCode in 0.26 to 0.27 s warm and 2.4 s cold on Windows and in 3.2 to 3.5 s in WSL 2; the review of the code by the project lead gave findings 8 to 16 for tasks 16, 26, 27 and 28; the recommendation keeps A1 light for the first version (TXT 7b899d46-8d99-465b-bbd2-f060d635b532; issue #83, PR #88).
- TODO: the other results of the week.

## Decisions This Week

- 2026-12-22, the project lead: spike B changes no code after the review; the findings go to tasks 16, 26, 27 and 28 (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88).
- 2026-12-22, the project lead: task 5 is done on 2026-12-20, the merge of PR #42, not on the date of the review (PR #91).
- TODO: the other decisions of the week.

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Concept and proof of concept (end of P1), with the checkpoint (task 42) | 2027-01-01 | TODO |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | planned |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open tasks of P1 in the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): TODO.

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | TODO | TODO | about 263 h (project charter, Cost) |
| All roles | | | about 329 h (project charter, Cost) |

## Risks and Issues

- TODO.

## Requests to the Product Owner

- TODO.

## Plan for Next Week (2026-12-28 to 2027-01-03)

- TODO.

## Checklist Before Publishing

- [ ] Status: the overall status agrees with the milestones and the risks.
- [ ] Hours: the hours of this week and since the start are entered and added up correctly.
- [ ] Milestones: the dates and the status agree with the project plan; no open task is reported as done.
- [ ] Open questions: the open questions in the interview guides and in the pull requests are compared with the report.
- [ ] Sources: every statement has a source.
- [ ] References: a commit is cited by its pull request or by the squash commit on `dev`, not by a commit of a branch (decided by the product owner on 2026-12-20).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-22 16:00:00.000Z - Entry of 2026-12-22

Added task 5 and the Gantt chart (PR #91), the questions 0.0050 and 1.0020 for the product owner (PR #79), spike B (PR #88), and two decisions of the project lead.

### 2026-12-22 07:20:00.000Z - Entry of 2026-12-21 (afternoon)

Added the tests of OpenCode 2.6.6 (PR #84), the path check of the RPC (PR #85), the reader of spike B (issue #83) and task 47 (PR #87).

### 2026-12-21 13:20:00.000Z - Entry of 2026-12-21 (midday)

Added the QA for the session with the product owner (PR #79), the check of the tester persona (PR #82), the placeholder for the example UUID (PR #80), OpenCode 2.6.6 (PR #84), the plan of spike B (issue #83) and the final burndown value of W51.

### 2026-12-21 12:25:00.000Z - Created, entry of 2026-12-21

Created from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d, with the checklist item on references that applies from 2026-W52. Entry of 2026-12-21: the client accepts the to-be process of the first version (task 42, issue #76).
