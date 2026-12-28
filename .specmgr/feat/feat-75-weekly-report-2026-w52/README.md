---
classification: null
created: '2026-12-20T18:07:31.646+01:00'
id: feat-75-weekly-report-2026-w52
status: planning
type: feat
updated: '2026-12-28T12:47:31.612+01:00'
version: 1.0.0
---

# Feature: Weekly Report 2026-W52

## Plan

### Overview

The weekly report 2026-W52 (2026-12-21 to 2026-12-27, phase P1) for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). The branch holds the report and nothing else; the work of the week goes on the branches of its own work units, and the report links to their issues and pull requests (AGENTS.md, "Weekly report"; decided by the product owner on 2026-12-15). GitHub issue #75.

### Requirements

- REQ-001: The weekly report 2026-W52 is a specmgr TXT that follows the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d: a source for every statement, an entry each day, the checklist ticked before publishing.
- REQ-002: The report cites a commit by its pull request or by the squash commit on `dev`, not by a commit of a branch (decided by the product owner on 2026-12-20, review of PR #18).
- REQ-003: The burndown value of W52 is the count of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) on `dev` at Sun 2026-12-27 23:59, taken with `just burndown 2026-W52` after that time (decided by the product owner on 2026-12-20).
- REQ-004: The state of the project is in the project plan and in the feature plans of the open work units; the report does not repeat a handover log (issue #70, decided by the product owner on 2026-12-20).
- REQ-005: The issue and the feature for the weekly report 2026-W53 are opened as soon as the report 2026-W52 is committed.

### Acceptance Criteria

- [x] ACC-001: The report 2026-W52 is complete, its checklist is ticked, and it is committed on this branch. Done on 2026-12-27.
- [x] ACC-002: Issue #75 links to the report and is assigned to the product owner; the pull request of this feature is open with the product owner as reviewer. Done on 2026-12-27.
- [x] ACC-003: The issue and the feature for 2026-W53 exist. Done on 2026-12-27: issue #138, feat-138-weekly-report-2026-w53.
- [ ] ACC-004: The product owner approves the pull request of this feature.

### Scope

#### Included

- The weekly report 2026-W52 and its burndown chart.

#### Explicitly Out Of Scope

- The work of the week (spike B, the sessions of tasks 14 and 17, the data model, the prototype, the realisation concept and the new work units of the reviews of 2026-12-20): each one has its own issue, feature, branch and pull request.
- The end of the handover log in TSK 99136108-dccf-45ba-a974-ded247d4a2c9 and the change of AGENTS.md "Where to continue" (issue #70, own work unit).

### Dependencies

#### Depends On

- The weekly report 2026-W51 (feat-14-weekly-report-2026-w51, PR #18): the final burndown value of W51 and the plan for 2026-12-21 to 2026-12-27.

### Task List

#### Phase 100: Report

- [x] Task 100.100: Create the report TXT from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d. Done on 2026-12-21: TXT 82ee9da6-f4e8-438a-9525-e9cdb09e3add.
- [x] Task 100.110: Add an entry each day, with the pull requests and issues of the work units. Done on 2026-12-27.
- [x] Task 100.120: At the end of the week: the effort, the burndown value after Sun 2026-12-27 23:59, the risks, the requests, the plan for 2026-W53, the summary and the checklist. Done on 2026-12-27; the burndown value was taken at 19:09Z, before 23:59 (decided by Irene; `dev` unchanged since 2026-12-25).
- [x] Task 100.130: Run the gates, commit, open the pull request with the product owner as reviewer, and link the report in issue #75. Done on 2026-12-27.
- [x] Task 100.140: Open the issue and the feature for the weekly report 2026-W53. Done on 2026-12-27: issue #138, feat-138-weekly-report-2026-w53, draft PR #139.

## Progress

### Current Status

**As of 2026-12-28**: `dev` is unchanged since 2026-12-25 (7e36b7a), so W52 = 27 is final; no correction is necessary. Next: the review of the product owner (ACC-004).

**As of 2026-12-22**: the report TXT 82ee9da6-f4e8-438a-9525-e9cdb09e3add has the entries of 2026-12-21 (morning, midday and afternoon: the client accepts the to-be process, issue #76; the QA for the session, PR #79; the tester persona, PR #82; the placeholder UUID, PR #80; OpenCode 2.6.6, PR #84; the path check, PR #85; spike B, issue #83; task 47, PR #87; the final burndown value of W51). Not in the report yet: everything from 2026-12-22 on.

**As of 2026-12-27, 19:17Z**: Irene checked the report and the checklist is ticked; PR #89 is ready for the review of the product owner, and issue #75 links to the report. Next: his review (ACC-004).

**As of 2026-12-27, 19:14Z**: The report has all entries of 2026-12-27 and the burndown W52 = 27 with its chart. The value was taken at 19:09Z, before 23:59 (decided by Irene); `dev` is unchanged since 2026-12-25, and if a pull request is merged before midnight, the value is corrected on Mon 2026-12-28. The AI checked the hours, the cited commits and the gates. Open for Irene on Mon 2026-12-28:
- tick the checklist herself
- remove the draft note in the header comment
- then Task 100.130: PR #89 ready for the review of the product owner, and the link in issue #75

**As of 2026-12-27, 08:05Z**: the report has the entries and decisions of 2026-12-27, the summary and the overall status ("at risk", decided by Irene), the milestones and the open tasks of P1, the provisional burndown value (27 on `dev` at 7e36b7a), the effort (28 h given by Irene, corrected from 42 h; 126 h since the start; 137 h left), the risks, the requests and the plan for 2026-W53. The session with the client moves to Sun 2026-12-27 (decided by Irene), so it belongs to this report: its entry follows after the session. Open: Irene checks the report and the checklist; after Sun 2026-12-27 23:59, `just burndown 2026-W52`, the burndown markers and the chart in the report (the markers come with the value, because `burndown-check` fails on a week without a value); then Task 100.130 and Task 100.140.

**As of 2026-12-26, 22:25Z**: the report has the entries, decisions and requests up to 2026-12-26 (commit 2e85e2a). Open for Sun 2026-12-27 (Task 100.120): the entries of 2026-12-27; the summary and the overall status; the hours of the week and since the start (Irene); the burndown value after Sun 2026-12-27 23:59; the risks; the milestones and the open tasks of P1; the plan for 2026-W53 (the session with the client on 2026-12-28, task 21 with the product owner on 2026-12-30, the checkpoint on 2026-12-31); the checklist. Then Task 100.130 (PR #89 ready for the product owner, link in issue #75) and Task 100.140 (issue and feature for W53).

**As of 2026-12-25, 15:34Z**: the report has the entries of 2026-12-22 to 2026-12-25, also the afternoon of 2026-12-25 (the merges of the product owner, his answers to QA 04c20099, issue #119, PR #115 and PR #129), the decisions of the project lead and the product owner, and the requests to the product owner after the merges. Open: the entries of 2026-12-26 and 2026-12-27, then task 100.120 by Sun 2026-12-27.

**As of 2026-12-25, 09:30Z**: the report has the entries of 2026-12-22 to 2026-12-25 (point 1 below is done), three decisions of the project lead and the requests to the product owner so far. Open: the entries of 2026-12-26 and 2026-12-27, then task 100.120 by Sun 2026-12-27.

**As of 2026-12-25**, for the next session:

1. (Done at 09:30Z.) Add the entries of 2026-12-22 to 2026-12-25 (task 100.110), among them: spike B (PR #88); the gates and the CI (PRs #96, #97, #103, #106); the close-out of the feature plans (PR #101); the cut lines of spike A (PR #99); the test set with injection in cells, CRLF and BOM (PR #107); QA 04c20099 prepared for the meeting with the product owner, with question 1.0030 (format version: warning or error) and without the SVG question (decided by Irene on 2026-12-24; PR #79, commits 5cfe34f and 3e7fe36); the SVG rule of spike B not taken over (PR #88, commit 7c0f241); issue #108.
2. Issue #108 (expectations in `CASES.md`) has no feature and no branch yet; it is a work unit of its own (`create_feat`, branch from `dev`), not part of this report.
3. (Changed on 2026-12-25, 15:34Z.) No session is needed: the product owner answered all questions of QA 04c20099 in writing on 2026-12-25 (PR #79); the report of this week has them.

Next: an entry each day (task 100.110); at the end of the week the effort, the burndown value after Sun 2026-12-27 23:59, the risks, the requests, the plan for 2026-W53, the summary and the checklist (task 100.120).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 15:33:57.000Z - Entries of 2026-12-25 (afternoon)

The branch is rebased on `dev` (7e36b7a). The report has the entries of the afternoon of 2026-12-25 and the decisions of the product owner; point 3 of the current status is changed, because the product owner answered QA 04c20099 in writing.

#### 2026-12-25 09:40:00.000Z - Note for the next session

The report has no entries after 2026-12-21. The Current Status lists what the next session adds (the entries of 2026-12-22 to 2026-12-25), and the open points outside this report (issue #108, the date of the session on QA 04c20099).

#### 2026-12-21 12:25:00.000Z - Report created

The report TXT 82ee9da6-f4e8-438a-9525-e9cdb09e3add is created from the template, with the checklist item on references from 2026-W52 and the first entry: on 2026-12-21, the client accepts the to-be process of the first version (task 42 of the project plan, issue #76, feature feat-76-task-42-checkpoint-p1).

#### 2026-12-20 17:10:00.000Z - Created

Created for GitHub issue #75 after the report 2026-W51 was committed and PR #18 was marked as ready for review, as AGENTS.md ("Weekly report") asks; Irene agreed on 2026-12-20.

### Related PRs / Commits

- GitHub issue #75
- PR #89 (ready for the review of the product owner since 2026-12-27)
