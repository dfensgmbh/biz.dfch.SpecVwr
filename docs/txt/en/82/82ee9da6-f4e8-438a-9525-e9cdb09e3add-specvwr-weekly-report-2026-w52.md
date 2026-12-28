---
classification: null
created: '2026-12-21T13:23:24.739+01:00'
id: 82ee9da6-f4e8-438a-9525-e9cdb09e3add
status: draft
type: txt
updated: '2026-12-28T14:00:00.000+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W52

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. GitHub issue #75 links to this report. Made from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d. -->

Report for the week from 2026-12-21 to 2026-12-27, phase P1 (research and concept, until 2027-01-01; project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Time). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: at risk. The end of P1 on 2027-01-01 is still reachable, but four tasks of P1 wait for the review of the product owner, and the work of P2 and P3 must fit into the hours that are left (draft of task 21, TXT 5b758a4f-6470-4e12-af12-00922f9f73de, PR #137).

The answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70) decided the variants: "A1 light", B1 and C1 (DEC d2b567df-ca4d-499b-b1c5-b9420659df25, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f, DEC 1a22ba00-985c-4094-a65f-aa224ba28876). Tasks 14, 16, 17 and 19 are done in content and wait for his review (PR #44, #56, #46, #115); until their merge they are late by the schedule of issue #5. Spike B (task 46, PR #88) shows that the reader reads 3,345 files in 0.3 to 3.5 s, far below the 20 s of REQ 316a93c5-4a82-4ebf-8937-36d731c36924, and the client tried the clickable prototype of task 18 in the session of Sun 2026-12-27, moved from 2026-12-28 (QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, PR #129; PR #132). The burndown on `dev` is 27 (29 in W51; the ideal line is 25.5); with the tick of tasks 12 and 13 (PR #93) it falls to 25.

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
- 2026-12-22: Tasks 12 and 13 are done but not ticked; a work unit ticks them after the merge of PR #88 and PR #91 and shows spike B in the Gantt chart (issue #92, draft PR #93).
- 2026-12-23: Review of the whole repository on `dev`: all 14 gates pass; the faults that the gates do not catch became work units of their own:
  - The commit-msg hooks require the feature id as scope and block a Co-authored-by trailer and a "Generated with" line that name Claude or Anthropic; 32 examples in `test-gates` (issue #94, PR #96).
  - The CI does not cancel or replace the runs of pushes to `dev` and `main`, so that every squash commit gets its commit check (issue #95, PR #97).
  - Spike A: the measurements and the decision do not rest on the lines that the proof of concept cut to 120 characters (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc; issue #98, PR #99).
  - 19 merged features are set to `done`, and QA 850d1d09-40af-480b-b716-33295a157159, 0.0140, says that it was replaced on 2026-12-15, with the exception of 2026-12-17 (issue #100, PR #101).
  - A proposal: the code owner also for `REUSE.toml`, `.mcp.json`, `.gitattributes`, `.claude/settings.json`, the generator of the test set and the test set (issue #102, PR #103).
- 2026-12-24: `check-sudo`, `check-pins` and `validate` find more, and the export of the architecture views is pinned by digest and runs PlantUML in the sandbox (issue #104, PR #106).
- 2026-12-24: The test set has three new cases: escape sequences and controls in a table cell, CRLF line endings, and a byte order mark; `specmgr lint` 0.40.0 does not find the frontmatter after a byte order mark (issue #105, PR #107).
- 2026-12-24: The work units of the review were checked against the earlier decisions of the product owner; PR #96, #101 and #107 were corrected (feat-8 stays with task 24, issue #49; the exception of 2026-12-17 is named; the case `crlf` follows from REQ e5afbfa8-8c8b-4a58-a047-e17275703744).
- 2026-12-24: QA 04c20099-b200-46ad-a919-2e82f8b10f70 is cut to the points that the product owner must decide; question 1.0030 asks whether an unsupported format version is a warning of one doc or an error of the setup (PR #79). The outdated expectations in `CASES.md` are issue #108.
- 2026-12-25: Task 18, first part: six UI mockups of the table, the search and the filter, the references, the doc view and the special states, at 113 × 19, each element with its REQ, checked by the project lead, for the session with the client on 2026-12-28 (TXT 9d185645-99f7-482f-b0c7-66e1b116da60; issue #111, PR #112).
- 2026-12-25: Task 19: the realisation concept with the layer model (TXT f66c44fd-04ff-424d-8a9d-dd6726404988) and the architecture model with the views VP02 to VP07, exported locally and stored as ten svg documents; reviewed by the project lead (issue #110, draft PR #115).
- 2026-12-25: The product owner reviewed and merged 16 pull requests: #18 (report 2026-W51), #80, #82, #84, #85, #87, #88 (spike B), #91, #96, #97, #99, #101, #103, #106, #107 and #112 (UI mockups). With his approval of PR #96, a nit to fix later: the comment at the conventional-commit hook reads like a contradiction.
- 2026-12-25: The product owner answered all questions of QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0010 to 7.0020) in writing (PR #79). His follow-ups: the REQs after the answers (issue #120, PR #122), a line break inside a typed reference (issue #125, PR #126), a BOM before the frontmatter (issue #117, PR #118) and OpenCode 2.6.6 where 2.5.1 was the current version (issue #114, PR #116).
- 2026-12-25: The project lead checked the merges of the day and reported three findings to the product owner (issue #119): commit `c7578d5` reached `dev` without a pull request and with the scope `feat-0`; the new rule for work units in `AGENTS.md` did not agree with the other rules; PR #116 and #118 were merged without an approval. The product owner answered with PR #121 (feature feat-119-agents-work-unit-rules) and set the merged features to `done` (issue #123, PR #124; PR #127).
- 2026-12-25: The guide for the session with the client on 2026-12-28 (tasks 18 and 40): QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31 (issue #113, draft PR #129).
- 2026-12-25: A status review of the repository; a feature with the open points (issue #128) was closed again, because it would repeat the project plan, which is the only task list.
- 2026-12-26: The answers of the product owner to QA 04c20099-b200-46ad-a919-2e82f8b10f70 are taken over in four work units, each ready for his review:
  - Task 14 (PR #44): the scoring sheet of TXT b048e07f-429c-4cbb-81f0-70080b62c52c; DEC d2b567df-ca4d-499b-b1c5-b9420659df25 ("A1 light") accepted; DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B1) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C1, C2 the fallback) new.
  - Task 16 (PR #56): TXT 30490230-e764-49f3-acf1-45e597223d25 with B1, typed references, the format version as a finding, and the server part that sends all rows to the TUI part.
  - Task 17 (PR #46): RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5 for T11; REQ 6d2bb968, 47ab37a7 and 83ba66d1 changed; REQ 3d8e233b-3b28-4210-be16-974a0ca703e8 (logs) and REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7 (frontmatter) new; E5, T09 and T21 in "Not in the First Version".
  - Task 19 (PR #115): the model without A3, with B1 and C1; all eleven views exported again (VP01 changed); TXT f66c44fd-04ff-424d-8a9d-dd6726404988 updated. On the same branch, the system context TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d after A1 light (issue #130).
- 2026-12-26: Tasks 12 and 13 are ticked (done on 2026-12-25 and 2026-12-17), and the Gantt chart shows the progress of 2026-12-26: task 47 done, tasks 14, 16, 17, 18 and 19 late by the schedule of issue #5 (issue #92, PR #93, ready for review). The checklist of issue #5 is updated.
- 2026-12-26: Task 18, second part: the clickable prototype of the table, the references and the doc view on the code of the proof of concept, with 21 new unit tests (65 pass); tried twice by the project lead in OpenCode 2.6.6 on Windows; after the first try, the orientation in the doc view ("You are here", a title bar), the list of references and the wrap of long lines are changed. SpecVwr reads the docs again each time its view is opened (read at 21:08:08, then 21:45:41 UTC, without a restart). Issue #131, draft PR #132 until the review with the client on 2026-12-28.
- 2026-12-27: New work units, each with a GitHub issue and a feature: task 21, the work breakdown, with a draft for the session with the product owner on 2026-12-30 (issue #133, feature feat-133-task-21-work-breakdown); task 20, platform and deployment (issue #134); task 22, the presentation (issue #135); and on one branch the gates and the test set: the CI jobs for the burndown (issue #23), the gate check-reference-docs per file (issue #49), the expectations in `CASES.md` (issue #108) and the comment at the hook of PR #96 (issue #136).
- 2026-12-27: Session with the client, 10:04 to 10:30, moved from 2026-12-28 (tasks 18 and 40): she used the clickable prototype in the time jump ("June 2027"); she looked for the latest changes first and followed the references out and in (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, steps 3, 5 and 6). Her main points: a calmer, pastel colour palette (the hard colours would put her off), space between the docs, the trail with the type and the title instead of the UUID, a key back to the table, labels for ← and →, more text on what to do when the folder is not found, sort by the columns, search on every screen, and an optional graphical view of where she is. Answers in QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31 (PR #129); the changes are Phase 127 of feat-131 (PR #132); the search on every screen and the graphical view go to the product owner, because the graph touches DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b. The part of the maintainer in task 40 is still open.
- 2026-12-27: Task 21: the project lead checked the draft of the work breakdown point by point: the rest of P1 13 h; 106 h for P2 and P3 with a reserve of about 6 h; five rules for the order of the work; about 25 h for the other roles; the burndown in hours from 2027-W01, with the script prepared (issue #142) (TXT 5b758a4f-6470-4e12-af12-00922f9f73de; PR #137).
- 2026-12-27: Task 20: the project lead gave her view on the eight open points of the platform and deployment draft, among them SemVer, a merge commit from `dev` to `main` with a tag, publishing by the CI with npm trusted publishing and provenance, and a CHANGELOG as in biz.dfch.SpecMgr (TXT b097e48c-517f-407e-acda-cd40b83a20b4; PR #137; REQ 4234b4d7, issue #141).
- 2026-12-27: Task 22: the presentation for 2026-12-31 is checked, with a slide on the changes after the session with the client and Part 2, the time jump with the maintainer (task 40); the date is confirmed by both (TXT 37bba807-6ad3-42d5-b953-85e0774109a8; PR #137).
- 2026-12-27: Task 25, started early: the test concept with 56 test cases from the five use cases, `@microsoft/tui-test` for the end-to-end tests after a try with OpenCode, all tests on Windows and Linux, and a short list for the acceptance test; UC 88392659 follows the decision of the product owner on the format version (TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b; issues #143, #146, #148; draft PR #147).
- 2026-12-27: Reviews of the prototype (PR #132) and of the gates (PR #140): 3 bugs and 8 smaller findings in the prototype, 11 findings in the gates. The bugs and most findings are fixed, with regression tests; the project lead tried the prototype after each round in OpenCode and found two display errors with screenshots. PR #132 and PR #140 are ready for review again.
- 2026-12-27: The OpenTelemetry library for the logs (time box WP-26.0): the official OpenTelemetry JS logs SDK, line 3.x, with OTLP/HTTP only; a smoke test in OpenCode 2.6.6 (Bun 1.4.4) passed (DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6; issue #145; draft PR #149).
- 2026-12-27: Task 24, prepared: CI jobs for the type check and the unit tests with coverage (report-only; 98.83 % today) (issue #144; draft PR #150).
- 2026-12-27: Part of task 43: SECURITY.md and CONTRIBUTING.md, checked by the project lead; biz.dfch.SpecMgrDemo has neither file, so they follow biz.dfch.SpecMgr, and REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480 says so (issue #151; draft PR #152).

## Decisions This Week

- 2026-12-22, the project lead: spike B changes no code after the review; the findings go to tasks 16, 26, 27 and 28 (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88).
- 2026-12-22, the project lead: task 5 is done on 2026-12-20, the merge of PR #42, not on the date of the review (PR #91).
- 2026-12-22, the project lead: the project plan changes only after the merge of the open pull requests that change it, because each change of the plan conflicts in its field `updated` (feature feat-92-tick-tasks-12-and-13, PR #93).
- 2026-12-24, the project lead: QA 04c20099 asks only what the product owner must decide; the rule of spike B that an SVG without specmgr metadata is not a doc is not taken over, the REQs stay (PR #79, PR #88).
- 2026-12-25, the project lead: the count "→ n" in the table counts all references of a doc, also those to ADR, FEAT and SYSRS with a neutral marker, so that the number and the list match (TXT 9d185645-99f7-482f-b0c7-66e1b116da60, PR #112).
- 2026-12-25, the product owner, in QA 04c20099-b200-46ad-a919-2e82f8b10f70 (PR #79): group A is not scored, DEC d2b567df-ca4d-499b-b1c5-b9420659df25 records "A1 light", and A3 moves to Vnext (0.0010); M1 to M6 and K1 to K5 stay as they are (0.0020); the docs index uses B1 (0.0030, 1.0010); the TUI table uses C1 with the own cleaning of each cell, C2 stays the fallback (0.0040); a pull request and the CI checks are required on `dev` and `main` (0.0050); a line break inside a paragraph counts as a space in a typed reference (1.0020, PR #126); an unsupported format version is a warning of the doc (1.0030, PR #122); the server part sends all rows (1.0040); the answers to the threat model (6.0010 to 6.0040) and to the realisation concept (7.0010, 7.0020).
- 2026-12-25, the product owner: a doc that starts with a BOM is read, and its row gets a warning (option C; issue #117, PR #118).
- 2026-12-25, the product owner: several related work units can share a branch and a pull request, and the product owner may merge his own pull request without a second approval when the pull request says so (issue #119, PR #121).
- 2026-12-26, the project lead: group A is not scored, so A2 stays excluded; the three DECs of task 14 are accepted, as the other DECs that an answer of the maintainer confirmed (PR #44).
- 2026-12-26, the project lead: in the data model, the later list of problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 applies, so a variant with another type than the EN variant gets no finding; a date without quotes is shown as specmgr shows it (PR #56).
- 2026-12-26, the project lead: the choices of 6.0030 that the product owner left to her: a new REQ for the logs; T20 and T22 in REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; the priorities of the two new REQs; RSK 5699d19b with probability 3 and impact 4, residual 2 and 4, owner the project lead (PR #46).
- 2026-12-26, the project lead: the scope of the prototype (no filter panel), the body as cleaned plain text, only the arrows, Enter and Esc; the layout for the orientation after the first try (PR #132).
- 2026-12-26, the project lead: `dev` is merged into a branch, not rebased, so that a push needs no force (PR #93).
- 2026-12-27, the project lead: issues #23, #49, #108 and #136 share one branch and one pull request, each with its own feature, because they change the same gates, the generator of the test set and the CI (AGENTS.md, "Work units"; issue #119).
- 2026-12-27, the project lead: the work breakdown (task 21) starts as a draft of the project lead, and the estimates are made with the product owner on 2026-12-30 (issue #133).
- 2026-12-27, the project lead: tasks 24 and 25 and parts of tasks 26 and 43 start in P1, so that P2 begins with tests and gates; the hours count against the 106 h of P2 and P3 (issues #143, #144, #145, #151).
- 2026-12-27, the project lead: the findings of a review are fixed before the review of the product owner, each bug with a regression test (PR #132, PR #140).
- 2026-12-27, the project lead: the logs use the OpenTelemetry library and format, the line 3.x and OTLP/HTTP only; the last point is a question to the product owner (DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6).
- 2026-12-27, the project lead: a UC or a REQ that only follows an earlier decision of the product owner is changed without a new question to him (UC 88392659, issue #146; REQ 73056625, issue #151).

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Concept and proof of concept (end of P1), with the checkpoint (task 42) | 2027-01-01 | at risk: tasks 12, 13, 14, 16, 17 and 19 are done in content and wait for the review of the product owner (PR #93, #44, #56, #46, #115); the session with the client for tasks 18 and 40 was held on 2026-12-27 (moved from 2026-12-28), the part of the maintainer in task 40 is open; tasks 20, 21, 22 and 42 are planned for 2026-12-29 to 2026-12-31 (issue #5) |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | planned; iteration goals from task 21 (issue #133) |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open tasks of P1 in the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) on `dev` (7e36b7a): 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 40 and 42. Tasks 45, 46 and 47 were done this week or last week and are ticked.

Burndown of the project plan: open tasks of P0 to P3 on `dev`. W52 = 27, taken with `just burndown 2026-W52` on Sun 2026-12-27 at 19:09Z, before 23:59, because the project lead finished the report in the evening (decided by the project lead on 2026-12-27); `dev` is at 7e36b7a (the last merge on 2026-12-25), so the value is the count of the end of the week unless a pull request is merged before midnight; then it is corrected on Mon 2026-12-28 (W51 = 29). The ideal line is at 25.5: four tasks of P1 are done in content and wait for the review of the product owner (PR #44, #46, #56, #115), and the tick of tasks 12 and 13 (PR #93) would bring the value to 25.

<!-- burndown:start 2026-W52 -->
```plantuml
@startchart
title Burndown of the project plan to release 1.0.0 (2027-02-20)
h-axis "Week (2026-W49 to 2027-W07)" [W49, W50, W51, W52, W53, W01, W02, W03, W04, W05, W06, W07]
v-axis "Open tasks of P0 to P3" 0 --> 40
line "Ideal" [35, 31.8, 28.6, 25.5, 22.3, 19.1, 15.9, 12.7, 9.5, 6.4, 3.2, 0] #999999
line "Actual" [35, 32, 29, 27] #1f77b4
legend right
@endchart
```

![Burndown chart of the project plan, 2026-W52](../../../img/82ee9da6-f4e8-438a-9525-e9cdb09e3add-specvwr-weekly-report-2026-w52.svg)
<!-- burndown:end -->

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | 28 h | 126 h (98 h until 2026-W51 plus 28 h) | about 263 h (project charter, Cost); 137 h left |
| All roles | | | about 329 h (project charter, Cost) |

The week had 28 h, fewer than W51 (48 h): 24 December was a half day and 25 December was free (issue #5).

## Risks and Issues

- RSK 77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer before the fixed deadline): unchanged (probability 2, impact 4). The load times of spike B are far below the limit (TXT 7b899d46-8d99-465b-bbd2-f060d635b532), and A3 moved to Vnext (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010). But 137 h of the project lead are left for P1 to P3, and the scope and the quality targets do not change (the project lead, 2026-12-27), so the work of P2 and P3 must be planned within these hours (task 21, issue #133); the checkpoint on 2026-12-31 (task 42) checks it.
- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer): unchanged (probability 3, impact 3, accepted). The sessions of 2026-12-21 did not take place; the product owner answered the questions in writing on 2026-12-25 and merged 16 pull requests that day. Five pull requests, ready since 2026-12-26, wait for his review (PR #44, #46, #56, #93, #115); four tasks of P1 stay late until then.
- New, proposed in PR #46 (not merged yet): RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5 (T11), probability 3 and impact 4, residual 2 and 4, owner the project lead.
- Tasks 14, 16, 17, 18 and 19 are late by the schedule of issue #5 (Gantt chart, PR #93).

## Requests to the Product Owner

- Done on 2026-12-25: the answers to QA 04c20099-b200-46ad-a919-2e82f8b10f70 (PR #79); the reviews of PR #18, #80, #82, #84, #85, #87, #88, #91, #96, #97, #99, #101, #103, #106, #107 and #112; the three questions in the pull requests (PR #96 approved, PR #103 approved with the six paths, the BOM in PR #118).
- Reviews, ready since 2026-12-26: PR #44 (task 14), PR #56 (task 16; please note the type of a variant, section "For the product owner"), PR #46 (task 17), PR #115 (task 19, with issue #130) and PR #93 (tasks 12 and 13). Tasks 14, 16, 17 and 19 are late until their merge.
- Reviews, ready since 2026-12-27 (after the session with the client): PR #129 (the guide and the answers of the client, QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31) and PR #132 (the clickable prototype).
- Decide two wishes of the client from the session of 2026-12-27 (QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, 0.0010 and 4.0040; Task 127.170 of feat-131): (1) search on every screen, also inside a doc; REQ 80be3836-6781-4659-b3c1-d66bb3f51cad covers the columns of the table only. (2) An optional graphical view next to the table that shows where she is, which she shows and hides; it touches DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b (table instead of a diagram). For each: first version, Vnext, or not at all.
- Still open from 2026-W51: agree to the new risk "OpenCode updates change the plugin API" (report 2026-W51, TXT f33003f1-3db4-4511-9ff6-5620922810a1).
- Sessions in 2026-W53 (issue #5): Tue 2026-12-29, platform, integration and deployment (task 20, issue #134); Wed 2026-12-30, the estimates of the work breakdown (task 21, issue #133); Thu 2026-12-31, the presentation (task 22, issue #135) and the checkpoint (task 42, PR #77).
- Review, when the work is done: the pull request for issues #23, #49, #108 and #136 (gates and test set, code owner).

## Plan for Next Week (2026-12-28 to 2027-01-03)

Tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3), after the schedule of issue #5:

- Mon 2026-12-28: the changes after the session with the client, which moved to Sun 2026-12-27 (decided by the project lead): her answers in QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31 (PR #129) and her changes to the prototype (task 18, PR #132); the part of the maintainer in the time jump (task 40) is still open.
- Tue 2026-12-29: finish the realisation concept after the review (task 19, PR #115); session with the product owner on platform, integration and deployment (task 20, issue #134).
- Wed 2026-12-30: session with the product owner on the work breakdown and the estimates (task 21, issue #133); prepare the presentation (task 22, issue #135).
- Thu 2026-12-31 (half day): presentation of the variants and the concept (task 22); checkpoint with the product owner (task 42, PR #77); weekly report W53.
- Fri 2027-01-01: free.
- When time allows: the gates and the test set (issues #23, #49, #108, #136); after each merge of the product owner, the tick of the task in the project plan.

## Checklist Before Publishing

- [x] Status: the overall status agrees with the milestones and the risks. Checked by the project lead on 2026-12-27.
- [x] Hours: the hours of this week and since the start are entered and added up correctly. Checked by the project lead on 2026-12-27.
- [x] Milestones: the dates and the status agree with the project plan; no open task is reported as done. Checked by the project lead on 2026-12-27.
- [x] Open questions: the open questions in the interview guides and in the pull requests are compared with the report. Checked by the project lead on 2026-12-27.
- [x] Sources: every statement has a source. Checked by the project lead on 2026-12-27.
- [x] References: a commit is cited by its pull request or by the squash commit on `dev`, not by a commit of a branch (decided by the product owner on 2026-12-20). Checked by the project lead on 2026-12-27.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-28 13:00:00.000Z - Review corrections

The summary, the milestone and the requests no longer describe the session with the client of 2026-12-27 as ahead and PR #129 and PR #132 as drafts (both are ready for review since 2026-12-27). The status review with issue #128 is on 2026-12-25 (the issue was opened and closed that day), not 2026-12-26.

### 2026-12-27 19:17:33.000Z - Checked and published

The project lead checked the report and ticked the checklist; the draft note is removed. PR #89 is ready for the review of the product owner.

### 2026-12-27 19:03:42.000Z - Afternoon and evening of 2026-12-27

Added the checks of tasks 20, 21 and 22, the test concept (task 25), the reviews of PR #132 and PR #140 and their fixes, the OpenTelemetry decision, task 24, SECURITY.md and CONTRIBUTING.md, and four decisions of the project lead.

### 2026-12-27 09:52:13.000Z - Requests after the session with the client

Added two requests to the product owner: the two wishes of the client outside the prototype, and the review of PR #129.

### 2026-12-27 09:40:07.000Z - Session with the client

Added the session with the client of 2026-12-27 (QA eee0d81d, PR #129; Phase 127 of feat-131, PR #132).

### 2026-12-27 08:55:32.000Z - Session with the client moved to today

The session with the client moves from Mon 2026-12-28 to Sun 2026-12-27 (decided by the project lead): the summary, the milestone, the requests and the plan for 2026-W53 are changed; its entry under "Done This Week" follows after the session. The entries of 2026-12-25 and 2026-12-26 keep the date that was planned then.

### 2026-12-27 08:05:00.000Z - Entries of 2026-12-27, summary, effort, risks, plan

Added the work units of 2026-12-27 (issues #133 to #136, #23, #49, #108) and two decisions of the project lead; the summary and the overall status; the milestones, the open tasks of P1 and the provisional burndown value (27); the effort (28 h, 126 h since the start; corrected from 42 h by the project lead on 2026-12-27); the overall status "at risk" (decided by the project lead); the risks; the requests; the plan for 2026-W53. Open: the final burndown value and the chart after Sun 2026-12-27 23:59, and the checklist.

### 2026-12-26 22:15:39.000Z - Entries of 2026-12-26

Added the four work units with the answers of QA 04c20099 (PR #44, #56, #46, #115 and issue #130), tasks 12 and 13 and the Gantt chart (PR #93), the clickable prototype (issue #131, draft PR #132), the status review (issue #128), five decisions of the project lead, and the requests to the product owner.

### 2026-12-25 15:33:57.000Z - Entries of 2026-12-25 (afternoon)

Added task 19 (PR #115), the merges of the product owner on 2026-12-25, his answers to QA 04c20099 and their follow-ups (PR #116, #118, #122, #126), issue #119 and its answer (PR #121, #124, #127), the guide for the session with the client (PR #129), the decisions of the product owner, and the requests to the product owner after the merges.

### 2026-12-25 09:30:00.000Z - Entries of 2026-12-22 to 2026-12-25

Added the work unit for tasks 12 and 13 (PR #93), the review of the repository and its work units (PR #96, #97, #99, #101, #103, #106, #107), the check against the earlier decisions, QA 04c20099 and issue #108, the UI mockups of task 18 (PR #112), the start of task 19 (issue #110), three decisions of the project lead and the requests to the product owner so far.

### 2026-12-22 16:00:00.000Z - Entry of 2026-12-22

Added task 5 and the Gantt chart (PR #91), the questions 0.0050 and 1.0020 for the product owner (PR #79), spike B (PR #88), and two decisions of the project lead.

### 2026-12-22 07:20:00.000Z - Entry of 2026-12-21 (afternoon)

Added the tests of OpenCode 2.6.6 (PR #84), the path check of the RPC (PR #85), the reader of spike B (issue #83) and task 47 (PR #87).

### 2026-12-21 13:20:00.000Z - Entry of 2026-12-21 (midday)

Added the QA for the session with the product owner (PR #79), the check of the tester persona (PR #82), the placeholder for the example UUID (PR #80), OpenCode 2.6.6 (PR #84), the plan of spike B (issue #83) and the final burndown value of W51.

### 2026-12-21 12:25:00.000Z - Created, entry of 2026-12-21

Created from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d, with the checklist item on references that applies from 2026-W52. Entry of 2026-12-21: the client accepts the to-be process of the first version (task 42, issue #76).
