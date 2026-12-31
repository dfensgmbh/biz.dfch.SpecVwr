---
classification: null
created: '2026-12-27T09:18:13.175+01:00'
id: 03ae633e-ebfa-4d7e-aced-25f9216ff9a3
status: draft
type: txt
updated: '2026-12-31T15:12:00.000+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W53

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. GitHub issue #138 links to this report. Made from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d. DRAFT: TODO marks what is still open. -->

Report for the week from 2026-12-28 to 2027-01-03, phase P1 (research and concept, until 2027-01-01; project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Time). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: TODO. TODO: two to four sentences with the most important results, each with a source.

## Done This Week

- 2026-12-28: The burndown value of W52 is final at 27: `dev` is unchanged since 2026-12-25 (PR #89).
- 2026-12-28: SECURITY.md and CONTRIBUTING.md stay as close to biz.dfch.SpecMgr as the REQs of SpecVwr allow; the notes on task 20 that biz.dfch.SpecMgr does not have are removed (issue #151, PR #152).
- 2026-12-28: The platform and deployment rules of task 20 (TXT b097e48c-517f-407e-acda-cd40b83a20b4) propose "Squash and merge" also for the release pull request from `dev` to `main`, as for every pull request (PR #137).
- 2026-12-28: The material for the checkpoint of task 42 is drafted (TXT b2892b74-234d-4c04-8bff-d9b0abb7f834, not committed yet): the effort estimate of task 21 against the three quality targets, the state of P1 and six decisions for the product owner (issue #76, draft PR #77).
- 2026-12-28: Task 24 of the project plan: the lint gate with oxlint 1.99.0 and the rule set after the oxlint config of biz.dfch.SpecMgrDemo (issue #144, draft PR #150).
- 2026-12-28: The Linux test machine (WSL 2) has the pinned Node 24.19.0 (official build, checked with `SHASUMS256.txt`); before, Node 22.22.1 of Ubuntu could not run the unit tests of the TypeScript code (TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77, PR #150).
- 2026-12-28: Task 26 of the project plan started in P1 with the product code in the new package `plugin/`, on the branch of task 24 (draft PR #150): WP-26.1, the reader "A1 light" with the line-break rule of REQ 87389da8-30de-42ef-929c-1fac77c9dea4 and the docs folder like specmgr (issue #153); WP-26.2, the docs index B1 after the data model of task 16 (issue #154); WP-26.3, the RPC methods `rows` and `doc` with the path check of issue #48 (issue #155). 75 unit tests, 100 % line coverage on Windows and in WSL 2; new gates `typecheck-plugin`, `test-plugin` (99 % line coverage from the start) and `lint-plugin`. The plugin is not loaded in OpenCode yet (issue #155, ACC-003).
- 2026-12-28: The limit of 64 files read at the same time is measured with the large test set of feat-8 (3,350 docs) on Windows, in the Linux file system of WSL 2 and on `/mnt/c`: within about 3 % of the fastest limit on all three (issue #153).
- 2026-12-28: The data model of task 16 (TXT 30490230-e764-49f3-acf1-45e597223d25) says, as the answer of the product owner 1.0070 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d) does, that a UUID followed by a `-` is still a reference, so that a link such as `.../<uuid>-slug.md` counts (PR #56).
- 2026-12-28: The product owner corrected the feature plans on 17 branches before his review, for example the data model (PR #56), the realisation concept (PR #115), the test concept (PR #147) and this report of 2026-W52 (PR #89).
- 2026-12-29: The review of task 20 with the product owner did not take place. The written answers of the product owner of 2026-12-28 on open points 1, 2 and 6 are in TXT b097e48c-517f-407e-acda-cd40b83a20b4 (PR #137). The open points of tasks 20, 21, 24 and 42 are prepared as questions for the session with the product owner, which moved to 2026-12-31 (QA 021010d2-5538-4011-89ff-bbdbb09540a4, issue #158).
- 2026-12-30: No work on the project; the session on task 21 moved to 2026-12-31.

## Decisions This Week

- 2026-12-27, the project lead: tasks 20, 21 and 22 share the branch `feat-133-task-21-work-breakdown` and one pull request, because the work breakdown estimates the platform and deployment work and the presentation shows both (draft PR #137, which closes #133, #134 and #135; AGENTS.md, "Work units").
- 2026-12-27, the project lead: issues #23, #49, #108 and #136 (gates and test set) keep a feature each and share the branch `feat-23-burndown-ci-jobs` and one pull request, because AGENTS.md asks for a feature for each work unit.
- 2026-12-28, the project lead: the release pull request from `dev` to `main` is merged with "Squash and merge" like every pull request; the product owner is not asked for an exception to the rule of `AGENTS.md` (PR #137).
- 2026-12-28, the project lead: SECURITY.md and CONTRIBUTING.md stay as close to biz.dfch.SpecMgr as the REQs of SpecVwr allow (PR #152).
- 2026-12-28, the project lead: the 12 h of the budget that are not planned (124 h − 112 h) are a buffer after the reserve, because her time is flexible (TXT b2892b74, draft PR #77).
- 2026-12-28, the project lead: task 26 starts in P1; the product code is in a new package `plugin/`, apart from the proof of concept, and the work packages WP-26.1 to WP-26.3 share the branch and the pull request of task 24, because each needs the one before (PR #150; AGENTS.md, "Work units").
- 2026-12-28, the project lead: the docs folder is found like specmgr: a set but empty `SPECMGR_DOCS_DIR` gives `docs`; the .env file is read in the plain form, with a setup warning for an escape, `${...}` or a value over several lines; the .env file is searched only upward from the location of OpenCode, as REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f says (spike B, findings 10 and 11; issue #153).
- 2026-12-28, the project lead: at most 64 doc files are read at the same time, after the measurement (issue #153).
- 2026-12-28, the project lead: the incoming references count only docs with rows, and the two rows of a duplicate id each show the type of their own file (issue #154).
- 2026-12-28, the project lead: the path check of issue #48 is a look-up in the index; no path of the RPC reaches the file system (issue #155).
- 2026-12-29, the project lead: all points that the product owner has not answered yet go into one QA for the next session (QA 021010d2, issue #158).
- TODO: the decisions of the rest of the week.

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Concept and proof of concept (end of P1), with the checkpoint (task 42) | 2027-01-01 | TODO |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | TODO |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open tasks of P1 in the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): TODO.

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | TODO (3 h on 2026-12-28, 3 h on 2026-12-29, 0 h on 2026-12-30) | TODO | about 263 h (project charter, Cost) |
| All roles | | | about 329 h (project charter, Cost) |

## Risks and Issues

- Supply chain (threat T11): the development install of `@opencode/plugin` 2.6.6 has 218 packages, and npm warns that two of them are deprecated, `glob` 13.0.5 and `node-domexception` 1.0.0; they come with the package of OpenCode, which OpenCode gives the plugin at run time (peer dependency; issue #155).
- The product code of task 26 builds on the data model (PR #56) and the realisation concept (PR #115), which wait for the review of the product owner; a change there changes the code (PR #150).
- TODO.

## Requests to the Product Owner

- Logs over the network (GitHub issue #145, feature feat-145-opentelemetry-library): the view of the project lead of 2026-12-27 is OTLP/HTTP with JSON over HTTPS only, no gRPC, so that the dependencies stay small (threat T11) and TLS works as standard (T15); a log server that accepts only gRPC gets an OpenTelemetry Collector in between. Do you agree (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b)?
- The test concept (TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b, PR #147), section "Open for the Product Owner": the raw Markdown of a doc of an unknown type in the doc view only (UC 88392659, extension 4c); the end-to-end tool `@microsoft/tui-test`; the type of the folder in the case `type-mismatch`. Each has the view of the project lead.
- REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f still names references to a FEAT, which REQ 87389da8-30de-42ef-929c-1fac77c9dea4 no longer allows (GitHub issue #148): narrow it to ADR and SYSRS (view of the project lead), or name where a reference to a FEAT can still appear?
- SECURITY.md and CONTRIBUTING.md (GitHub issue #151, PR #152): please inform the CISO that REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480 now names biz.dfch.SpecMgr instead of biz.dfch.SpecMgrDemo, which has neither file; switch on GitHub private vulnerability reporting for the repository and set a reaction time for reports; decide on private security advisories and the release branches for fixes of the previous version (task 20, task 31).
- TODO: the requests of the rest of the week.

## Plan for Next Week (2027-01-04 to 2027-01-10)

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

### 2026-12-31 14:12:00.000Z - Entries of 2026-12-29 and 2026-12-30

The entries of 2026-12-29 (the review of task 20 not held, the written answers, the QA for the session) and of 2026-12-30 (no work), and the hours of the project lead: 3 h on 2026-12-29 and 0 h on 2026-12-30 (Irene, 2026-12-31).

### 2026-12-28 20:27:08.000Z - Entries of 2026-12-28

The entries, decisions and risks of 2026-12-28, the 3 hours of the project lead on that day, and the corrections of the product owner on 17 branches.

### 2026-12-27 19:05:22.000Z - Requests for SECURITY.md and CONTRIBUTING.md

Added the requests of PR #152: inform the CISO about REQ 73056625, private vulnerability reporting and a reaction time, private security advisories and the release branches.

### 2026-12-27 16:23:13.000Z - First requests to the product owner

Added three requests: OTLP/HTTP only for the logs over the network (issue #145), the open questions of the test concept (PR #147), and the FEAT clause of REQ 8cc825b6 (issue #148).

### 2026-12-27 08:35:00.000Z - Created, decisions of 2026-12-27

Created from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d, with the checklist item on references. The two decisions of 2026-12-27 on the shared branches are recorded here, because the report 2026-W52 was already pushed (decided by Irene on 2026-12-27).
