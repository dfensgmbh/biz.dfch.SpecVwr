---
classification: null
created: '2026-12-27T08:53:05.500+01:00'
id: 5b758a4f-6470-4e12-af12-00922f9f73de
status: draft
type: txt
updated: '2026-12-31T11:45:36.187+01:00'
version: 1.0.0
---

# SpecVwr Work Breakdown (Task 21)

<!-- Task 21 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK a4.1 to a4.5, g1.6), not task 21 of TSK 99136108. Feature feat-133-task-21-work-breakdown, GitHub issue #133. Draft of the project lead of 2026-12-27; the estimates are made in a team with the product owner on Wed 2026-12-30 (GitHub issue #5). The checkpoint (task 42) on Thu 2026-12-31 uses the result. -->

Status: draft of 2026-12-27. **All hours in this document are proposals of the project lead, to be estimated with the product owner on 2026-12-30.** Nothing in it is decided yet, except that the scope and the quality targets stay (decided by the project lead on 2026-12-27).

## Purpose

This document breaks the open work of P2 (realisation) and P3 (delivery and acceptance) of the project plan into work packages with a type, an estimate, dependencies and an iteration; it sets the milestones and the goal of each iteration, and proposes how the priority of the requirements sets the order of the work. It compares the sum of the estimates with the budget of the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Cost), so that the checkpoint (task 42) can decide with the full effort (RSK 77136291-c264-4a44-9e09-e00e7d3a711f).

## Sources

- Project plan: TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, tasks 24 to 38, 43 and 44.
- Project charter: TXT d7a57676-d5e3-48f2-88ba-c8673ad181af (Time, Cost, Quality).
- Requirements: the REQ artifacts in `docs/req/` with their priority; the use cases UC 88392659-e2a7-4aff-9071-ebc40d7dbafb, UC 54fc7288-f870-4b0d-93dc-a4c200f35429, UC a788d4f7-6040-496b-a85d-9b9b0df076b6, UC a16bd780-5710-4082-b4c7-68b71c4075d0 and UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934.
- Decisions of P1: DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (A1 light), DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B1, index in own data structures), DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C1, cleaning of each cell); the data model TXT 30490230-e764-49f3-acf1-45e597223d25; the threat model TXT 1d93c08a-effd-4bda-9277-385b80143147; the realisation concept TXT f66c44fd-04ff-424d-8a9d-dd6726404988. DEC 8237ddad, DEC 1a22ba00, TXT 30490230, TXT 1d93c08a and TXT f66c44fd resolve after PR #44, #56, #46 and #115 are merged.
- The work from the CISO meeting of 2026-12-08: logging with OpenTelemetry to a file and over the network, protection against Markdown injection, SECURITY.md and CONTRIBUTING.md, fixes for two versions (task 21 of the project plan).
- Existing code: the reader "A1 light" of spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532) and the clickable prototype of task 18 (feat-131, PR #132). The estimates assume that this code is the start of the server part and the TUI part, not thrown away.

## Order of the Work

The product owner answered that a MUST requirement is a MUST regardless of its priority, that the priority does not decide whether a requirement is in the first version, and that the project plan decides how the priority is used, for example for the order of the work in the iterations (QA 850d1d09-40af-480b-b716-33295a157159, 0.0063; DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9). When the deadline is at risk, the product owner decides at that time what is dropped or whether the deadline moves (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9).

Proposal of the project lead for the rule, **open for the product owner on 2026-12-30**:

1. A work package starts only when the work packages it depends on are done; the layers are built from the bottom up (file system, docs index, server part, RPC, TUI part; TXT f66c44fd-04ff-424d-8a9d-dd6726404988, Layer Model).
2. Among the work packages that can start, the one whose requirement has the highest priority goes first. In specmgr a lower number is a higher priority (0 to 99; the REQs of SpecVwr use 5 to 40; DEC 31b07d53, More Information); for a use case, its priority in words applies (for example Top before High).
3. The gates and the test concept go into iteration 1, because the gates are active from the start of P2 (task 24). The security code of priority 10 goes into the first iteration where its layer exists, so WP-26.5 stays in I2 (decided by the product owner on 2026-12-28, D6, comment on PR #137).
4. The requirements with the tag `vnext` (REQ 21b5b56d-04bb-4a39-b468-e4cb5933cd02, REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61, REQ c8844346-90d4-4dd7-a1bb-ee6b0c509b73, REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d) and A3 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010) are not planned.
5. The feedback of the client goes into the iteration of its work package, not into a new one: the sort by a column (REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c) and the search (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad) stay in I2 (WP-27.2). The two wishes of the client outside the REQs (search on every screen, an optional graphical view; QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, 0.0010 and 4.0040) are planned only after the product owner decides them.

Rules 1, 2, 4 and 5 are the view of the project lead of 2026-12-27; the product owner accepts or changes them in the session of 2026-12-31. Rule 3 is the text of the product owner (D6).

## Iterations and Milestones

| Milestone | Date | Source |
|---|---|---|
| M1 Checkpoint at the end of P1 (task 42) | Thu 2026-12-31 | project plan, issue #5 |
| M2 Gates active, start of P2 | Mon 2027-01-04 | task 24 |
| M3 Review of iteration 1 | Fri 2027-01-15 | charter, Time |
| M4 Review of iteration 2 | Fri 2027-01-29 | charter, Time |
| M5 Review of iteration 3, release candidate | Fri 2027-02-12 | charter, Time |
| M6 Release 1.0.0 accepted (fixed, priority 1) | Sat 2027-02-20 | charter, Time |

Iteration goals (proposal):

- **I1 (2027-01-04 to 2027-01-15): walking skeleton.** The server part reads the docs folder with A1 light, builds the index B1 and sends all rows through the RPC; the TUI part shows them in the table with paging and the number of docs; all gates of task 24 run in the CI; the test concept is written.
- **I2 (2027-01-18 to 2027-01-29): all functions of the table and the references, secured.** Search, filter and sort; the references in both directions and the navigation; the doc view and the languages; the warnings; the cleaning of each value against Markdown injection; the logs with OpenTelemetry.
- **I3 (2027-02-01 to 2027-02-12): release candidate.** The clipboard and the rest of the keyboard; the performance tests with some thousand docs; the tests on Windows and Linux; the package and its versioning; the data security and roles concept with SECURITY.md and CONTRIBUTING.md; the user guide; the architecture model and the concept up to date.
- **P3 (2027-02-15 to 2027-02-20): delivery and acceptance.** Security review, acceptance criteria and procedure, release 1.0.0, the short training with the user guide, advice on classified docs and logs, acceptance test and its protocol.

## Work Packages

Type: code (with its unit tests for 99 % line coverage, REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c), test, doc, ci, review or meeting. Hours: effort of the project lead; proposal, to be estimated with the product owner. The scope and the quality targets do not change (decided by the project lead on 2026-12-27); the estimates are planned so that the work fits the hours that are left (section Sum and Budget). Done: when a work package is done, its id in the first cell is struck through, for example `~~WP-26.1~~`, and nothing else in the row changes; `scripts/burndown.py` counts the hours of the work packages that are not struck through as the remaining hours (feat-142; proposal of the project lead of 2026-12-27, for the product owner on 2026-12-30, open question 5).

| WP | Task | Content | Type | Hours | Depends on | Iteration |
|---|---|---|---|---|---|---|
| ~~WP-26.0~~ | 26 | Time box: choose the OpenTelemetry library for the logs to a file and over the network (for WP-26.6), with a short note of the choice and its reason | doc | 1 | — | I1 |
| WP-24.1 | 24 | CI pipeline: build, type check, unit tests with the 99 % coverage gate, the gates of biz.dfch.SpecMgrDemo except Java, the diagram check (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024); prepared at the end of P1 | ci | 3 | task 20 | I1 |
| WP-25.1 | 25 | Test concept: environment, test types, test cases from the five UCs of the first version with expected results | doc | 2 | — | I1 |
| WP-26.1 | 26 | Reader A1 light from spike B: docs folder (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f), safe frontmatter (REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7), title, types (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3), typed and untyped references with the line-break rule (REQ 87389da8-30de-42ef-929c-1fac77c9dea4), read-only (REQ c2f70569-d631-49ed-8d81-060b5e4334f4) | code | 6 | WP-24.1 | I1 |
| WP-26.2 | 26 | Docs index B1 in memory: variants, references in both directions, findings, built each time the view opens (TXT 30490230-e764-49f3-acf1-45e597223d25) | code | 5 | WP-26.1 | I1 |
| WP-26.3 | 26 | RPC methods and the path check (GitHub issue #48); the server part sends all rows (QA 04c20099, 1.0040) | code | 3 | WP-26.2 | I1 |
| WP-27.1 | 27 | TUI table from the prototype: command (REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90), rows and columns (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd), paging (REQ f37bc57a-0585-42ef-aab2-69d1e418fb58), number of docs (REQ 303c5812-5deb-487f-8a98-6f8bbbab7694), 113 × 19 (REQ a01a22dc-2a00-4301-b8ce-287302ffc76a), keyboard only (REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7, REQ 8533534e-649e-4d14-864d-81fd9dd403db), empty folder (REQ f01dad12-61b1-4ffd-a50f-c6f511188409) | code | 5 | WP-26.3 | I1 |
| WP-29.1 | 29 | Iteration review I1 with burndown and corrective actions | meeting | 1 | I1 | I1 |
| WP-27.2 | 27 | Search, filter and sort (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ 10e41b79-c642-4adf-8fec-9f2060315680) | code | 5 | WP-27.1 | I2 |
| WP-27.3 | 27 | References and navigation: follow (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994), incoming (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62), trail (REQ dc61158b-38ce-4236-8be3-4a4e5613fe38), back to the table (REQ 068f7348-209a-469c-a024-8f6a97aa33df, REQ 0890636c-5b70-4ffa-ac48-ebeb312744a4), neutral marker (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f) | code | 5 | WP-27.1 | I2 |
| WP-27.4 | 27 | Doc view and languages (REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0, REQ 884270b0-5c16-4827-acd5-2e72f3835012) | code | 3 | WP-27.1 | I2 |
| WP-26.4 | 26 | Warnings and errors: invalid doc and format version (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd), missing doc (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937), unknown type (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9), filter and number (REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8) | code | 3 | WP-26.2 | I2 |
| WP-26.5 | 26 | Protection against Markdown injection: cleaning of each value and cell (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65, DEC 1a22ba00-985c-4094-a65f-aa224ba28876), with the cases of the test set | code | 4 | WP-27.1 | I2 |
| WP-26.6 | 26 | Logs with OpenTelemetry to a file and over the network (REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d, REQ 3d8e233b-3b28-4210-be16-974a0ca703e8) | code | 5 | WP-26.3 | I2 |
| WP-29.2 | 29 | Iteration review I2 | meeting | 1 | I2 | I2 |
| WP-27.5 | 27 | Copy of the UUID and its confirmation (REQ 0e5b76b5-a109-4b53-8339-e25586372c77, REQ 7a9e0259-9eb4-4ede-87fe-64396fa6a393) | code | 2 | WP-27.4 | I3 |
| WP-28.1 | 28 | Performance tests with a generated and anonymised corpus of some thousand docs (REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e) and the record of the results | test | 4 | I2 | I3 |
| WP-28.2 | 28 | Tests from the test concept on Windows and Linux (REQ 055b79d7-6787-4607-a178-c9b59f8c527d) | test | 3 | WP-25.1, I2 | I3 |
| WP-43.1 | 43 | Data security and roles concept; SECURITY.md and CONTRIBUTING.md from biz.dfch.SpecMgrDemo, fixes for two versions (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5); backup with restore test | doc | 3 | task 20 | I3 |
| WP-31.1 | 31 | Package and versioning: OpenCode plugin package on npm with provenance (REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82, REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f, REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319) | ci | 4 | WP-24.1, task 20 | I3 |
| WP-30.1 | 30 | Changes to the realisation concept with their reasons; architecture model with the seven viewpoints up to date (REQ 37f868d0-a671-4a02-8316-0a46c52b3007) | doc | 2 | — | I3 |
| WP-34.1 | 34 | User guide for the client | doc | 2 | I2 | I3 |
| WP-44.1 | 44 | Format version 2.0.0 for QA and UC, only if the specmgr pin goes above 0.40.0 | doc | 2 | — | I3 (if needed) |
| WP-29.3 | 29 | Iteration review I3 | meeting | 1 | I3 | I3 |
| WP-32.1 | 32 | Security review against the concept and fixes | review | 4 | WP-43.1, I3 | P3 |
| WP-33.1 | 33 | Acceptance criteria and procedure with the maintainer; release 1.0.0 and documentation | doc | 3 | WP-31.1 | P3 |
| WP-34.2 | 34 | Short training for the client with the user guide | meeting | 1 | WP-34.1, WP-33.1 | P3 |
| WP-38.1 | 38 | Advice on classified docs in OpenCode and on the logs, with the training | meeting | 1 | WP-34.2 | P3 |
| WP-35.1 | 35 | Acceptance test, protocol, archive of the results | test | 3 | WP-33.1 | P3 |
| WP-37.1 | 37 | Support log set up for the requests from the acceptance on | doc | 1 | WP-35.1 | P3 |
| WP-PM.1 | — | Weekly reports and burndown, 2027-W01 to 2027-W07 (about 1 h a week) | doc | 7 | — | all |
| WP-PM.2 | — | Changes after the reviews of the pull requests | code | 8 | — | all |

Task 36 (dependency monitoring) is in P4 and not in this breakdown.

Change after D6 of the product owner (2026-12-28, comment on PR #137: strike the work packages that are done and lower the remaining estimates by the hours already spent): WP-26.0 is done (DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6, draft PR #149) and struck through. The estimates are lowered by the hours that the project lead spent on them before P2, estimated from her recorded hours and the record of the work (decided by the project lead on 2026-12-31): WP-25.1 by 1 h, WP-24.1 by 1 h (0.5 h in 2026-W52, 0.5 h in 2026-W53) and WP-43.1 by 1 h, together 3 h in 2026-W52 (of 28 h) and 0.5 h in 2026-W53. D6 names only 2026-W52; the hours of 2026-W53 are included because the rest of P1 (13 h, section Sum and Budget) does not plan them, so that they are not counted twice. WP-26.1 (about 1 h in 2026-W53), WP-26.2 (about 0.5 h) and WP-26.3 (about 0.5 h) are done in content, except Task 100.120 of WP-26.3, and wait for the review (PR #150); they are not struck through and their estimates are not lowered until the product owner decides whether a work package is done when it is done in content or when its pull request is merged (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 0.0035).

How the estimates are lower than in the first draft of 2026-12-27 (129 h), without a change of scope or quality targets:

- The server part starts from the reader of spike B (44 unit tests) and the RPC with the path check of the prototype (PR #85, PR #132), the TUI part from the table, the references list and the doc view of the prototype (WP-26.1, WP-26.3, WP-27.1, WP-27.3): less new code, but the code must still reach 99 % line coverage.
- The gates exist since P0 and get their last CI jobs before P2 (issues #23 and #49), so WP-24.1 only joins them for the code (WP-24.1).
- Smaller documents that reuse what exists: the test concept from the UCs and the test set of feat-8 (WP-25.1), the security concept from the threat model TXT 1d93c08a-effd-4bda-9277-385b80143147 and from biz.dfch.SpecMgrDemo (WP-43.1, moved to I3 so that I2 fits).
- Shorter iteration reviews (1 h each, with the burndown of the weekly report), weekly reports of about 1 h, and the user guide written in I3 so that P3 has only the short training (WP-29.x, WP-PM.1, WP-34.1, WP-34.2).

Tight estimates; the iteration reviews check them first:

- WP-26.5 (4 h): the protection against Markdown injection is the main threat (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65); the cases of the test set exist, but each cell must be cleaned and tested.
- WP-26.6 (5 h): OpenTelemetry to a file and over the network had no spike; WP-26.0 (1 h, time box in I1, from the reserve; decided by the project lead on 2026-12-27) chooses the library first, so that the 5 h in I2 rest on a known library.
- WP-24.1 (4 h) and WP-25.1 (3 h): only if issues #23 and #49 and task 20 are done before P2. State of 2026-12-27: #23 and #49 are implemented in PR #140, which is not merged yet (review of the code owner open); the view of the project lead on the open points of task 20 is written (TXT b097e48c-517f-407e-acda-cd40b83a20b4), the session with the product owner is on 2026-12-29.
- WP-PM.2 (8 h): the reviews of P1 often had several rounds.
- I1 is planned with 32 h of about 32 h and I2 with 31 h; the reserve is mainly in I3.

## Sum and Budget

Budget of the project lead (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Cost): about 263 h until the release. Used until the end of 2026-W52: 126 h (98 h until 2026-W51, weekly report TXT f33003f1-3db4-4511-9ff6-5620922810a1, plus 28 h in 2026-W52, weekly report TXT 82ee9da6-f4e8-438a-9525-e9cdb09e3add). Left: about **137 h**.

The rest of P1 (2026-12-28 to 2027-01-01), proposal of the project lead: about **13 h** (decided by the project lead on 2026-12-27). The session with the client and the changes of the prototype after it were done on 2026-12-27, in 2026-W52 (QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, PR #129; Phase 127 of feat-131, PR #132), and so were the last CI jobs of the gates (issues #23 and #49, PR #140); the 28 h of 2026-W52 include them.

| Rest of P1 | Hours |
|---|---|
| Tue 2026-12-29: session on task 20; task 19 after the review | 4 |
| Wed 2026-12-30: session on task 21; preparation of task 22 | 4 |
| Thu 2026-12-31 (half day): presentation (task 22) and checkpoint (task 42) | 3 |
| Weekly report 2026-W53; the last preparation of the gates (task 24) | 2 |
| **Sum** | **13** |

So about **124 h** are left for P2 and P3 (137 h − 13 h). At two days a week (project charter, Cost), each iteration has about 32 h and P3 about 16 h, together about 112 h.

| Iteration | Work packages | Project management (WP-PM.1, WP-PM.2) | Sum | Time at two days a week |
|---|---|---|---|---|
| I1 | 25 | 4 | 29 | 32 |
| I2 | 26 | 5 | 31 | 32 |
| I3 (with WP-44.1) | 23 | 4 | 27 | 32 |
| P3 | 13 | 2 | 15 | 16 |
| **Sum of the proposals for P2 and P3** | **87** | **15** | **102** | **112** |

The plan fits the budget: 102 h of proposals and a reserve of about 10 h (about 9 %) fit into the 112 h at two days a week; the other 12 h of the budget (124 h − 112 h) are not planned. Before D6 (state of 2026-12-27), the proposals were 106 h (91 h of work packages) with a reserve of about 6 h, and I1 had 32 h with WP-26.0. If WP-26.1 to WP-26.3 count as done (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 0.0035), their 14 h leave the plan and the reserve grows to about 24 h. The hours of the project lead in 2026-W53 are not recorded yet, except 3 h on 2026-12-28; the 13 h for the rest of P1 stay a proposal until then.

Rule for the reserve (decided by the project lead on 2026-12-27): when an iteration review (task 29) shows that a work package takes more hours, the extra hours come first from the reserve of about 6 h; when the reserve is used up, the project lead tells the product owner at once (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Escalation). The project lead decided on 2026-12-27 that the scope and the quality targets (99 % line coverage, seven viewpoints, all gates from iteration 1) stay. The checkpoint (task 42, RSK 77136291-c264-4a44-9e09-e00e7d3a711f) checks this plan; if an iteration review shows that the plan does not hold, the product owner decides at that time (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9).

## Effort of the Other Roles

The project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Cost) has about 329 h for all roles, 263 h of them for the project lead, so about 66 h for the other roles. Proposal of the project lead (2026-12-27) for P2 and P3, open for 2026-12-30:

| Role | Work in P2 and P3 | Proposal |
|---|---|---|
| Product owner | about 25 reviews of pull requests of 0.5 h, three iteration reviews of 1 h (task 29), the security approval (task 32) 1 h, the acceptance (tasks 33 and 35) 2 h | about 19 h |
| Client | three iteration reviews of 0.5 h, the training (task 34) 1 h, the acceptance test (task 35) 2 h | about 4.5 h |
| CISO | the security review before the release 1 h (project charter, Communication) | about 1 h |
| **Sum** | | **about 25 h** |

The hours of the other roles in P0 and P1 are not recorded; only those of the project lead are.

## Open Questions for 2026-12-30

1. The rule for the order of the work (section Order of the Work): accepted, changed or replaced?
2. The estimate of each work package, especially the tight ones (section Work Packages).
3. The hours of the product owner, the client and the CISO in P2 and P3 (section Effort of the Other Roles, about 25 h); and should the hours of the other roles in P0 and P1 be recorded, so that the 329 h of the charter can be compared?
4. Does the product owner agree that the plan fits the budget with these estimates, the time box WP-26.0 and a reserve of about 6 h, and with the rule for the reserve? The checkpoint on 2026-12-31 checks it.
5. The burndown (weekly report 2026-W51, TXT f33003f1-3db4-4511-9ff6-5620922810a1). View of the project lead (2026-12-27): the reports 2026-W52 and 2026-W53 still count the open tasks; from 2027-W01, the first week of P2, the chart shows the remaining hours of the work packages of this document (the sum of the estimates of the work packages that are not done) as a second metric in `docs/data/burndown.csv`, and both lines stay until the end of P2; the change of `scripts/burndown.py` is an own work unit in 2026-W53, after the merge of PR #137 (review of the code owner).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-31 10:45:00.000Z - D6 of the product owner

Done D6 of the product owner of 2026-12-28 (comment on PR #137): WP-26.0 struck through; WP-25.1, WP-24.1 and WP-43.1 lowered by 1 h each, by the hours of the project lead in 2026-W52 and 2026-W53, estimated from her recorded hours and the record of the work (decided by the project lead on 2026-12-31); rule 3 in the text of the product owner. The proposals are 102 h with a reserve of about 10 h. WP-26.1 to WP-26.3 are done in content and wait for the decision on the done marker (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 0.0035).

### 2026-12-27 18:27:28.000Z - Done marker of a work package

The project lead proposes the marker of a done work package: a struck-through id. `scripts/burndown.py` reads it for the remaining hours (feat-142); the table gives 106 h today.

### 2026-12-27 10:52:13.000Z - Checked by the project lead

Irene checked the draft point by point and decided:
- The rest of P1 is 13 h, so 124 h are left.
- Rules 1 to 5 for the order of the work: rule 2 says that a lower number is a higher priority, and rule 5 covers the feedback of the client.
- The time box WP-26.0 (1 h, OpenTelemetry) comes from the reserve, which is now about 6 h; a rule says how the reserve is used.
- The proposal for the other roles is about 25 h.
- The burndown counts the remaining hours from 2027-W01.

The plan has 106 h for P2 and P3.

### 2026-12-27 08:42:00.000Z - Fit to the budget

After the decisions of the project lead of 2026-12-27: 28 h in 2026-W52, not 42 h (126 h used, 137 h left); fewer hours for the rest of P1 (about 16 h, the session with the client moved to 2026-12-27); scope and quality targets stay, so the work packages are planned with lower estimates (105 h, reserve about 7 h, within 112 h at two days a week). WP-43.1 moved to I3; WP-34.1 split into the user guide (I3) and the training (P3, WP-34.2). The options of the first draft (more days, lower quality, less scope) are removed.

### 2026-12-27 07:53:05.000Z - Draft

Draft of the work breakdown, the milestones, the iteration goals, the proposed rule for the order of the work and the comparison with the budget. All hours are proposals for the session with the product owner on 2026-12-30.
