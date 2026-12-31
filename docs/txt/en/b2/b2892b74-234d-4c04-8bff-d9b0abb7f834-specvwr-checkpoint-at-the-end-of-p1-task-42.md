---
classification: null
created: '2026-12-28T13:49:16.221+01:00'
id: b2892b74-234d-4c04-8bff-d9b0abb7f834
status: draft
type: txt
updated: '2026-12-31T15:26:52.434+01:00'
version: 1.0.0
---

# SpecVwr Checkpoint at the End of P1 (Task 42)

<!-- Task 42 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK a4, a6). Feature feat-76-task-42-checkpoint-p1, GitHub issue #76, draft PR #77. Material for the session with the product owner on Thu 2026-12-31 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0090). Draft of 2026-12-28; the project lead checks it first. -->

Status: draft of 2026-12-28. **All hours in this document come from the draft of task 21 (TXT 5b758a4f, PR #137), before the estimate with the product owner on Wed 2026-12-30.** Update the numbers after that session. Nothing in this document is decided by the product owner yet.

## Purpose

The checkpoint compares the effort estimate of task 21 with the three quality targets of the project charter (TXT d7a57676, Quality). The product owner decides before P2 whether a target changes (RSK 77136291-c264-4a44-9e09-e00e7d3a711f, Mitigation). This document gives him, for each target, the effort in the estimate, the risk if the target stays, and the options with their effect on hours and dates. It also gives the state of P1 and the list of his decisions.

## Sources

- Project plan: TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, task 42 and the open tasks of P1 (state on `dev` at 7e36b7a).
- Work breakdown (task 21): TXT 5b758a4f, draft of the project lead of 2026-12-27 (PR #137, not on `dev`).
- Project charter: TXT d7a57676 (Time, Cost, Quality, Communication).
- Quality targets: REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c (99 % line coverage), REQ 37f868d0-a671-4a02-8316-0a46c52b3007 (seven viewpoints), REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024 and QA 850d1d09-40af-480b-b716-33295a157159, 7.0010 (all gates from the start of P2).
- Risk: RSK 77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer).
- Weekly reports: 2026-W52 (TXT 82ee9da6, PR #89) and the draft of 2026-W53 (TXT 03ae633e, PR #139).
- The code gates of task 24: feat-144-task-24-ci-code-gates (draft PR #150).
- Platform and deployment (task 20): TXT b097e48c (PR #137), section on the gates.

## Budget and Estimate

Numbers of the draft of task 21 (TXT 5b758a4f, Sum and Budget), before the estimate of 2026-12-30:

| Item | Hours | Source |
|---|---|---|
| Budget of the project lead until the release | about 263 | TXT d7a57676, Cost |
| Used until the end of 2026-W52 | 126 | TXT 82ee9da6, Effort |
| Left | about 137 | TXT 5b758a4f |
| Rest of P1 (2026-12-28 to 2027-01-01) | about 13 | TXT 5b758a4f |
| Left for P2 and P3 | about 124 | TXT 5b758a4f |
| Time at two days a week in P2 and P3 | about 112 | TXT 5b758a4f |
| Planned work packages and project management | 106 | TXT 5b758a4f |
| Reserve | about 6 (about 5 %) | TXT 5b758a4f |

The 106 h are 91 h of work packages and 15 h of project management (WP-PM.1 7 h, WP-PM.2 8 h). The time box WP-26.0 (1 h, OpenTelemetry) is in I1 and comes from the reserve (TXT 5b758a4f). The project lead decided on 2026-12-27 that the scope and the quality targets stay, and planned the hours so that the work fits (TXT 5b758a4f). The work started early in P1 for tasks 24, 25, 26 and 43 counts against the 106 h (TXT 82ee9da6, decision of the project lead of 2026-12-27).

The other 12 h of the budget (124 h − 112 h) are not planned. The time of the project lead is flexible, so she can use them when the reserve is used up (project lead, 2026-12-28).

Rule for the reserve (TXT 5b758a4f): extra hours come first from the reserve; when it is used up, the project lead tells the product owner at once. The release date 2027-02-20 is fixed and has priority over the scope (TXT d7a57676, Time; DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9). So no option below moves the release. An option changes the hours that are left in the reserve, or the date when a gate is active. A change of the effort itself is decided by the superior of the project lead (TXT d7a57676, Communication).

## Quality Target 1: 99 % Line Coverage

Target: the unit tests reach at least 99 % line coverage, and the CI gate fails below it (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c).

Effort in the estimate: each work package of the type code includes its unit tests for 99 % line coverage (TXT 5b758a4f, Work Packages). These are WP-26.1 to WP-26.6 and WP-27.1 to WP-27.5, together 46 h, about 43 % of the 106 h. The estimate does not split the hours of the unit tests from the hours of the code. The coverage gate itself is part of WP-24.1 (4 h, I1). WP-PM.2 (8 h, changes after the reviews) is also of the type code.

State: the prototype code has 98.83 % line coverage with the test runner of Node, report-only (feat-144, Task 100.140, state of 2026-12-27; PR #150). `tui.tsx` is excluded from the coverage, because it only draws inside OpenCode and is tested end-to-end (feat-144). Six lines are open: four run on Linux only, two are edge branches (feat-144). REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c, Notes: the test concept proposes the exclusions, and the product owner confirms them.

Risk if the target stays: the last per cent is often error branches and branches of one platform, as the six open lines show. Each code work package can take more hours than planned; WP-26.5 and WP-26.6 are already named as tight (TXT 5b758a4f). The extra hours come from the reserve of about 6 h.

Options for the product owner:

| Option | Effect on hours | Effect on dates |
|---|---|---|
| Keep 99 % from I1 | none in the plan; the risk stays on the reserve | none |
| Keep 99 %, with confirmed exclusions (for example `tui.tsx`) and the coverage of the Windows and Linux runs together | none in the plan; lower risk for the lines of one platform | none |
| Reduce the target (a lower value, or 99 % only from a later iteration) | saves a part of the 46 h; the part is not estimated in TXT 5b758a4f | the gate fails below 99 % only from the iteration that he names |
| Move to Vnext (the gate reports only in 1.0.0) | saves a part of the 46 h; not estimated | 99 % after the release, in P4 (2027-02-22 to 2027-06-11, TXT d7a57676, Time) |

## Quality Target 2: Seven Viewpoints

Target: the architecture is a C4 model in the Structurizr DSL with all seven viewpoints of Rozanski and Woods, exported locally to SVG (REQ 37f868d0-a671-4a02-8316-0a46c52b3007).

Effort in the estimate: WP-30.1, 2 h in I3, about 2 % of the 106 h; it keeps the realisation concept and the architecture model up to date (TXT 5b758a4f). Most of the work is done in P1: task 19 made the model with the views VP01 to VP07 (eleven views), which waits for the review of the product owner (PR #115; TXT 82ee9da6).

Risk if the target stays: low. The views must follow the changes of the code in P2. The export needs Docker (AGENTS.md). AGENTS.md says that a gate that checks the exported views against the model comes with task 24; WP-24.1 does not name this gate (TXT 5b758a4f).

Options for the product owner:

| Option | Effect on hours | Effect on dates |
|---|---|---|
| Keep all seven viewpoints | 2 h in I3, as planned | none |
| Reduce (update only the views that the code changes) | saves a part of the 2 h; not estimated | none |
| Move to Vnext (the model of P1 stays, the update follows after the release) | saves up to 2 h | the update in P4 |

## Quality Target 3: All Gates From Iteration 1

Target: all gates of biz.dfch.SpecMgrDemo except Java, plus the diagram check, are active from the start of P2 on 2027-01-04 (QA 850d1d09-40af-480b-b716-33295a157159, 7.0010; REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024; task 24). The maintainer chose this full set, not the proposal to introduce the gates step by step over the three iterations (QA 850d1d09, 7.0010).

Effort in the estimate: WP-24.1, 4 h in I1, about 4 % of the 106 h (TXT 5b758a4f). WP-24.1 joins the gates that exist since P0 with the gates for the code; it assumes that issues #23 and #49 and task 20 are done before P2 (TXT 5b758a4f).

State: on `dev`, the gates are `validate`, `commit-check`, `diagrams`, `check-pins`, `check-sudo`, `check-workflows`, `workflow-scan`, `secret-scan`, `reuse-lint`, `check-reference-docs` and `test-gates` (TXT b097e48c). PR #140 (burndown jobs and gates, review of the code owner) and PR #150 (type check and unit tests with coverage, draft) are open. The lint is not in PR #150: Biome reports 16 findings, and the rule set is a decision (feat-144). REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024 also lists the licences (SBOM), the end-to-end tests with the keyboard only, mutation tests, architecture tests, traceability, the scan for vulnerabilities and the check of the supported types. TXT 5b758a4f has no work package that names these gates one by one. The end-to-end tests on Windows and Linux are WP-28.2 in I3 (3 h).

Risk if the target stays: WP-24.1 has 4 h for the gates that do not exist yet. If they take longer, I1 (planned with 32 h of about 32 h, TXT 5b758a4f) is full, and the extra hours come from the reserve. A gate without its tests (for example the end-to-end gate before WP-28.2 in I3) can only run on little code in I1.

Options for the product owner:

| Option | Effect on hours | Effect on dates |
|---|---|---|
| Keep all gates from I1 | 4 h in I1, as planned; each gate is estimated on 2026-12-30; extra hours from the reserve | all gates active on 2027-01-04 (M2) |
| Reduce: step by step, for example the gates for the code in I1 and the end-to-end and mutation gates with their tests in I2 or I3 | the same total, spread over the iterations; less risk for I1 | some gates active only on 2027-01-18 (I2) or 2027-02-01 (I3) |
| Move single gates to Vnext (for example the mutation tests or the architecture tests) | saves the hours of these gates; not estimated in TXT 5b758a4f | these gates in P4 |

## State of P1

Open tasks of P1 in the project plan on `dev` (7e36b7a): 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 40 and 42 (TXT 82ee9da6, Milestones). P1 ends on 2027-01-01 (TXT d7a57676, Time).

| Task | State | Pull request |
|---|---|---|
| 12 and 13 | done; the tick waits for the review | PR #93 |
| 14 | done in content; waits for the review | PR #44 |
| 16 | done in content; waits for the review | PR #56 |
| 17 | done in content; waits for the review | PR #46 |
| 18 | prototype changed after the session with the client of 2026-12-27; ready for review | PR #132 |
| 19 | done in content; waits for the review | PR #115 |
| 20 | session with the product owner on Tue 2026-12-29 | PR #137 (draft) |
| 21 | estimate with the product owner on Wed 2026-12-30 | PR #137 (draft) |
| 22 | presentation on Thu 2026-12-31 | PR #137 (draft) |
| 40 | the part of the client is done (2026-12-27); the part of the maintainer is in the presentation of 2026-12-31 | PR #129 |
| 42 | this checkpoint, Thu 2026-12-31 | PR #77 (draft) |

Other pull requests that wait for the product owner: PR #89 (weekly report 2026-W52), PR #140 (gates and test set, code owner) and PR #129 (the answers of the client, QA eee0d81d). Drafts of work that started early in P1: PR #147 (test concept, task 25), PR #149 (OpenTelemetry library, DEC 33c0b2c6), PR #150 (code gates, task 24) and PR #152 (SECURITY.md and CONTRIBUTING.md, part of task 43). Source: `gh pr list` of 2026-12-28 and TXT 82ee9da6.

RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer) applies: tasks 14, 16, 17 and 19 stay late until their merge (TXT 82ee9da6, Risks and Issues).

## Decisions for the Product Owner

1. 99 % line coverage: keep, reduce or move to Vnext; and confirm the exclusions (for example `tui.tsx`) and how the lines of one platform count (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c, Notes; feat-144).
2. Seven viewpoints: keep, reduce or move to Vnext (REQ 37f868d0-a671-4a02-8316-0a46c52b3007).
3. All gates from iteration 1: keep, step by step, or single gates to Vnext; and which gates WP-24.1 must have on 2027-01-04 (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024; QA 850d1d09, 7.0010).
4. The effort: does the estimate of 2026-12-30 still fit the 112 h with a reserve, and with the rule for the reserve (TXT 5b758a4f, open question 4)?
5. The two wishes of the client (search on every screen, an optional graphical view; QA eee0d81d, 0.0010 and 4.0040): first version, Vnext or not at all. They have no hours in the 106 h (TXT 5b758a4f, Order of the Work, rule 5).
6. RSK 77136291-c264-4a44-9e09-e00e7d3a711f: does the residual assessment (probability 2, impact 4) stay after the checkpoint?

## Proposal of the Project Lead

**Confirmed by the project lead on 2026-12-31, as her view for the session (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 7.0020 to 7.0040); not a decision of the product owner.**

- Keep the three quality targets, as the project lead decided on 2026-12-27 (TXT 5b758a4f).
- Coverage: ask the product owner to confirm the exclusion of `tui.tsx` and to count the coverage of the Windows and Linux runs together.
- Gates: estimate each missing gate of REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024 in the session of 2026-12-31. If they do not fit into WP-24.1 and the reserve, propose to introduce the end-to-end and mutation gates with their tests in I2 and I3.
- Viewpoints: keep WP-30.1 as planned, and add the check of the exported views against the model (AGENTS.md) to WP-24.1 or to WP-30.1.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-31 14:26:46.000Z - Proposal confirmed by the project lead

The project lead confirmed the proposal on 2026-12-31 as her view for the session with the product owner (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 7.0020 to 7.0040). The gates are estimated in the session of 2026-12-31, not on 2026-12-30.

### 2026-12-28 12:49:16.221Z - Draft

Draft of the checkpoint material for Task 110.100 of feat-76: the budget and the estimate of the draft of task 21, the three quality targets with their effort, risk and options, the state of P1, six decisions for the product owner and a proposal of the project lead for Irene to confirm. All hours are from TXT 5b758a4f, before the estimate of 2026-12-30.
