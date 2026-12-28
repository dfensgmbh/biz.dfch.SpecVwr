---
classification: null
created: '2026-11-30T19:47:24.854+01:00'
id: f7468942-1f7e-4f56-ae74-a143c498b8e3
status: draft
type: tsk
updated: '2026-12-28T22:43:57.403+01:00'
version: 1.0.0
---

# SpecVwr Project Plan

<!-- Project plan for SpecVwr from initiation to operation. Phases: P0
initiation and elicitation (until 2026-12-18), P1 research and concept
(2026-12-14 to 2027-01-01), P2 realisation in three two-week iterations
(2027-01-04 to 2027-02-12), P3 delivery and acceptance (2027-02-15 to
2027-02-20, fixed deadline with priority 1), P4 operation and support
(2027-02-22 to 2027-06-11). Each task names the competencies (HK) of the
Informatiker/-in EFZ 2021 validation, Applikationsentwicklung, for which it
gives evidence. Keep the dossier work small: it must be normal project
work, not extra scope. Since 2026-12-18 this project plan is the only task
list of the project: new tasks go only here; the setup task list TSK
99136108-dccf-45ba-a974-ded247d4a2c9 is closed, its open tasks moved here
(task 16 to task 14, task 21 to task 5, task 23 to task 44), and its
"Recent Updates" stay the handover log. Both lists use the numbers 1 to 23
for different tasks, so a reference to a task always names its list: "task
N of the project plan" or "task N of TSK 99136108" (decided by the product
owner in the meeting of 2026-12-18, QA
9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0010 to 0.0030; GitHub issue
#59). -->

- [x] Task 1 (P0; HK a1.2, g1.1): Interview the specmgr maintainer and the client (key user) (QA 850d1d09-40af-480b-b716-33295a157159; done 2026-11-29: the maintainer by 2026-11-22, task 1 of TSK 99136108, the client on 2026-11-29; ticked when this plan was created, 15a32d0)
- [x] Task 2 (P1; HK a3.1, a3.2): Research the OpenCode v2 plugin API: MCP calls and RPC between the server part and the TUI part (notes in QA 1.0040 and 3.0060; done 2026-11-29, the date of the research note in QA 3.0060; same work as task 12 of TSK 99136108; ticked when this plan was created, 15a32d0; QA 1.0040 checked again on 2026-12-18 for spike A, task 45)
- [x] Task 3 (P0; HK a1.2, b3.1, c3.1, g3.1): Interview the CISO about the classified docs, the local-only rule and the security requirements (meeting held on 2026-12-08, answers in QA f1070db2-2f12-4885-99ae-ad067904eb48 and QA 850d1d09-40af-480b-b716-33295a157159, done 2026-12-08)
- [x] Task 4 (P0; HK a1.1): Write the project charter as GOL artifacts: goals, cost, time, quality, scope, roles and method (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, done 2026-12-07)
- [x] Task 5 (P0; HK a1.3, h1.1): Draw the system context diagram with the interfaces to OpenCode, the SpecMgr docs and the file system; P0 version in TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d (2026-12-07), updated after the proof of concept and then reviewed with the maintainer (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9, which moved here on 2026-12-18; review held on 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6; done 2026-12-20: PR #42 merged after the review of the product owner, feature feat-41-task-5-system-context; ticked on 2026-12-22, GitHub issue #90)
- [x] Task 6 (P0; HK a1.4): Record the goal conflicts and their resolution (scope against deadline, diagram against table, languages) as DEC artifacts (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9, DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b, DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd, done 2026-12-07)
- [x] Task 7 (P1; HK g1.2): Develop personas for the business analyst, the architect and the tester in a team with the product owner (team member, see the Roles of the project charter; TXT 85c935ea-7d2f-422d-a057-5ed80e381a61, done 2026-12-16)
- [x] Task 8 (P1; HK b4.1 to b4.4): Model the elicitation process of the business analysts (users) as-is and to-be with SpecVwr as UML activity diagrams in PlantUML (SVG), with triggers, results, roles as swimlanes, tools and outputs; give the diagrams to the client when she checks the as-is process (TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3 and TXT b2f03546-0ead-40e9-8dea-b175e5791c7c, done 2026-12-15)
- [x] Task 39 (P1; HK a1.2, b4.1, b4.2): Observe the client in a real SpecMgr session after an interview (shadowing) and record the observations (TXT 848751d0-747b-499b-be16-07df1f32af06, done 2026-12-09)
- [ ] Task 40 (P1; HK a1.2, g2.5): Walk the client and the maintainer through a screen mockup with a time jump ("imagine it is June 2027 …") and record the answers
- [x] Task 41 (P0; HK a1.7): Define the requirements management rules on the basis of the specmgr templates, record them as a DEC or SOP (the RFC 2119 keyword in the statement, for example MUST or SHOULD, decides whether a requirement is in the first version, the priority does not; QA 850d1d09-40af-480b-b716-33295a157159, 0.0063; since specmgr 0.39.0 the section Level holds the ISO 29148 kind SRS or StRS, not the keyword) and update the GOL, REQ and UC artifacts to match (done 2026-12-10: DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9 accepted, 19b7d0c)
- [x] Task 9 (P0; HK a1.5, a1.7, g1.1, g1.4, g1.5): Turn the answered QA questions into REQ and UC artifacts with id, source, priority and criticality (the last five answers in PR #13, done 2026-12-13; criticality through the risks, DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9)
- [x] Task 10 (P0; HK a1.6, g1.3, g1.7, g1.8): Review the REQ and UC artifacts in a walkthrough with the maintainer and the client, and record the findings (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7; open points decided by the product owner; done 2026-12-11)
- [x] Task 11 (P0; HK a2.1 to a2.3): Compare HERMES, Scrum and Kanban for this project, select a process model, tailor it and record it as a DEC (DEC d1e56d63-ef11-4b24-b226-8b2be1047175, accepted 2026-12-06)
- [x] Task 12 (P1; HK a3.3, a3.4, g4.1; done on 2026-12-25, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, PR #40; GitHub issue #37 closed with PR #88): Compare the variants for reading the docs (parse the Markdown files or call the specmgr CLI; a second SpecMgr instance is not permitted, QA 3.0060), for the docs index (own data structures in memory, or SQLite in memory with full-text search; the index is in memory only and is never written to the disk, decided by the product owner on 2026-12-07; the proof of concept of task 13 measures both) and for the TUI table, with potentials and risks
- [x] Task 13 (P1; HK a3.5, g4.5; done on 2026-12-17, TXT 57546c95-4db4-4221-abaf-336607ce7b5e, PR #39): Build a proof of concept (spike): a minimal OpenCode v2 plugin that reads the docs in its server part and gives them to its TUI part through RPC, on Windows and Linux; measure both variants of task 12 and the search for UUIDs in the free text with some thousand docs (QA 1.0010, 3.0060), and check how SpecVwr reads the frontmatter of SVG docs (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3); in the first version, SpecVwr reads the docs only when it is opened: reading the docs again after a change (refresh key, changed files) is in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020; changed by the product owner on 2026-12-20, PR #62)
- [x] Task 45 (P1; HK open): Spike A, time box one day on Mon 2026-12-21 (planned for Sat 2026-12-19; done on Sun 2026-12-20, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, PR #72: SpecVwr does not use the MCP server; it reads the files directly in the form "A1 light"): find out whether SpecVwr can call the SpecMgr MCP server that OpenCode runs, without the AI model (the experimental `experimental.mcp.app.call` of OpenCode 2.5.1), and take the docs folder and maybe the docs from it; report with a recommendation (product owner, 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0040 and 1.0010; GitHub issue #58, feature feat-58-spike-a-mcp-server). The event `filesystem.changed` is not checked in this spike, but in Vnext (product owner, 2026-12-20, review of PR #60)
- [x] Task 46 (P1; HK open): Spike B, time box one day on Tue 2026-12-22 (code written on Mon 2026-12-21; done on Tue 2026-12-22, TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88): build and measure the reader "A1 light" in the proof of concept, after the decision of the product owner on spike A (2026-12-20, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc): the frontmatter with a safe YAML parser and a static set of fields, the first H1 as the title, the typed and untyped references (REQ 87389da8-30de-42ef-929c-1fac77c9dea4), the static list of types (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3), the checks of an invalid doc (REQ e5afbfa8-8c8b-4a58-a047-e17275703744) and the docs folder (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f); test it with the test set of feat-8 and measure the read on Windows again without other SpecMgr servers; assigned to the project lead. The JSON output of specmgr (dfch/biz.dfch.SpecMgr#310) is not needed for the first version; GitHub issue #37 (task 12) closes with task 46 (product owner, 2026-12-18 and 2026-12-20, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0040; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 3.0010)
- [x] Task 47 (P1; HK c4.3, c4.4): Compare 3 to 4 established representations of the results of the docs analysis of task 15 (TXT d11e959d-9b19-4147-974f-eb2d8966d910), for example a table, a graph of the doc types, a matrix or a bar chart; the project lead evaluates them, chooses one with her reasons and uses it (decided by the project lead on 2026-12-21; GitHub issue #86, feature feat-86-task-47-analysis-representation; done 2026-12-21: the matrix of type × type in TXT d11e959d-9b19-4147-974f-eb2d8966d910)
- [x] Task 14 (P1; HK g4.2, g4.3): Make a weighted scoring (Nutzwertanalyse) of the variants with the maintainer and record the decision as a DEC (task 16 of TSK 99136108, which moved here on 2026-12-18; DEC d2b567df-ca4d-499b-b1c5-b9420659df25; done on 2026-12-28, PR #44, feature feat-43-task-14-weighted-scoring: TXT b048e07f-429c-4cbb-81f0-70080b62c52c; the product owner (maintainer) answered in writing on 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 to 0.0040; group A is not scored; DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (A1 light), DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B1) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C1) accepted)
- [x] Task 15 (P1; HK c1.1 to c1.4, c4.1 to c4.5): Analyse a real SpecMgr docs folder: types, references, languages, invalid artifacts and missing references (TXT d11e959d-9b19-4147-974f-eb2d8966d910, done 2026-12-14)
- [ ] Task 16 (P1; HK c1.5 to c1.7, c2.1): Define the data model of the docs index (artifacts, references, language variants) and select how the index is kept in memory; for SQLite in memory, a normalised schema with referential integrity and a plan for the import of the docs at each start (no schema changes between versions are necessary, because the index is built again at each start)
- [x] Task 17 (P1; HK g3.1 to g3.5, c3.2 to c3.4): Make a threat model with the sources that the CISO named (Grundschutz and Cyber Security Weisung of the Kanton Bern, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0040) and further community sources (the CISO finds OWASP not a good fit, 6.0080); the main threat is Markdown injection in the renderer (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65); record the risks as RSK artifacts, update the REQ artifacts, explain the security measures to the product owner as team member (g3.4) and review them with him (done on 2026-12-28, PR #46, feature feat-45-task-17-threat-model: TXT 1d93c08a-effd-4bda-9277-385b80143147, STRIDE with ISO/IEC 27001:2022 Annex A; RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5; REQ 6d2bb968, 47ab37a7 and 83ba66d1 changed, REQ 3d8e233b and 4147c66b new; the measures were explained to the product owner in writing and reviewed by him on 2026-12-20 and 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0010 to 6.0040)
- [x] Task 18 (P1; HK g2.1 to g2.5): Make UI mockups and a clickable prototype of the table and the artifact view, review them with the client and record the changes; the prototype checks that SpecVwr reads the docs again each time its view is opened, also when OpenCode keeps the server part loaded (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1; product owner, 2026-12-20, PR #67; done on 2026-12-28: mockups in PR #112, feature feat-111-task-18-ui-mockups; clickable prototype in PR #132, feature feat-131-task-18-clickable-prototype; reviewed with the client on 2026-12-27, QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, PR #129, feature feat-113-client-session-2026-12-28; her changes in Phase 127 of feat-131; the wishes outside the prototype go to Vnext, GitHub issue #157)
- [x] Task 19 (P1; HK g4.4, h1.2, h1.3): Write the realisation concept with the layer model (TUI part, RPC, server part, docs index, file system) and the architecture model with the seven viewpoints of Rozanski and Woods in the Structurizr DSL (REQ 37f868d0-a671-4a02-8316-0a46c52b3007; done on 2026-12-28, PR #115, feature feat-110-task-19-realisation-concept: TXT f66c44fd-04ff-424d-8a9d-dd6726404988 with the layer model; the C4 model in architecture/workspace.dsl with the seven viewpoints of Rozanski and Woods, exported as svg docs; the system context TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d updated in feat-130, GitHub issue #130)
- [ ] Task 20 (P1; HK h1.4 to h1.6, h2.1 to h2.4): Define the platform, the integration and deployment practices and the artifact management (version 1 from the public npm registry only, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100), and review them in the team with the product owner (team member)
- [ ] Task 21 (P1; HK a4.1 to a4.5, g1.6): Make the work breakdown with estimates, types, dependencies, milestones and iteration goals, and define how the priority of the requirements sets the order of the work (QA 0.0063); estimate the work packages in a team with the product owner (team member, g1.6); the estimate includes the work from the CISO meeting of 2026-12-08 (logging with OpenTelemetry to a file and over the network, protection against Markdown injection, SECURITY.md and CONTRIBUTING.md, fixes for two versions), so that the checkpoint (task 42) decides with the full effort
- [ ] Task 22 (P1; HK a5.1 to a5.4): Present the variants and the concept to the maintainer and the client
- [x] Task 23 (P1; HK b1.1 to b1.6, g5.1): Set up the development workstation (including an ergonomic desk and chair) and a Linux test machine, and record the setup (WSL 2 as the Linux test machine; TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77, done 2026-12-15)
- [ ] Task 42 (P1; HK a4, a6): Checkpoint at the end of P1, after the proof of concept and the work breakdown (task 21): review the effort estimate against the quality targets with the product owner (99 % line coverage, seven viewpoints, all gates from iteration 1); the product owner decides before P2 whether a target changes (RSK 77136291-c264-4a44-9e09-e00e7d3a711f); before the checkpoint, the project lead shows the client the to-be process of the first version and the difference to the process she saw on 2026-12-15 (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c, UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934; product owner, 2026-12-20, PR #67); done on 2026-12-21: the client is happy with the to-be process of the first version as it is (GitHub issue #76, feature feat-76-task-42-checkpoint-p1)
- [ ] Task 24 (P2; HK h3.1, h3.2, g5.5): Set up the CI pipeline with just recipes and the selected gates (QA 7.0010: all gates of biz.dfch.SpecMgrDemo except Java, plus the diagram check, 99 % line coverage); the gates are active from the start of P2, so prepare them at the end of P1
- [ ] Task 44 (P2; HK open): Before the specmgr pin goes above 0.40.0 (SpecMgr PR #308; UC and QA need `version: 2.0.0`, the other types `1.0.0`; a wrong version no longer parses, no migration tool): set `version: 2.0.0` in the QA and UC docs; make the generator of feat-8 write the version of each type and run `just reference-docs`; ask the product owner whether REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd ("supports the format version 1.0.0") becomes "supports the format version of each type" (task 23 of TSK 99136108, decided by Irene on 2026-12-14; moved here on 2026-12-18); answered by the product owner on 2026-12-25: yes, per type, and an unsupported version is a warning of the doc (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030; REQ 31d2ae86 changed with GitHub issue #120)
- [ ] Task 25 (P2; HK g6.1 to g6.4): Write the test concept: test environment, test types, test cases from the UC artifacts with expected results
- [ ] Task 26 (P2; HK g5.2, g5.4, g5.6; c2.2, c2.6, c2.7 if the index uses SQLite): Implement the server part: read the docs, build the index in memory, provide the RPC methods, show warnings for invalid artifacts; for SQLite in memory, implement the schema, import the docs into it and check the imported data for completeness and integrity against the files
- [ ] Task 27 (P2; HK g2.6, g5.3, g5.4): Implement the TUI part: table with filter, search, sort, paging, references that the user can select, in both directions (incoming references: REQ d3310bd9-8c77-48d1-9073-6b05127dfb62), languages, artifact view and copy of the UUID, keyboard-only
- [ ] Task 28 (P2; HK g6.5 to g6.8, c2.3 to c2.5, c4.6): Implement the automated tests, run performance tests with a generated and anonymised corpus of some thousand docs (first page within 20 s, next page within 7 s) and record the results
- [ ] Task 29 (P2; HK a6.1 to a6.5): Hold an iteration review after each iteration and report the progress with a burndown and corrective actions
- [ ] Task 30 (P2; HK g5.7): Record changes to the realisation concept with their reasons
- [ ] Task 31 (P2; HK h3.3 to h3.5): Package SpecVwr and version the release artifacts
- [ ] Task 43 (P2; HK c3.4 to c3.7): Write and apply the data security and roles concept: who may merge and publish (CODEOWNERS, branch protection, 2FA for npm), protection of the CI secrets and signed packages (npm provenance), a backup of the project results (repository, issues, release artifacts) with a restore test, the protection of the logs (the only data that SpecVwr writes; the docs index is in memory only): the `.gitignore` entry for the log files (REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d) and the protection of the logs sent to a log server, for example encrypted transport, as the concept decides (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b; QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060); the SECURITY.md and CONTRIBUTING.md adapted from biz.dfch.SpecMgrDemo, with security fixes for the current and the previous version (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5); task 32 checks it (c3.8)
- [ ] Task 32 (P3; HK g6.9, c3.8): Review the implementation against the security concept and fix the findings; the security checks follow biz.dfch.SpecMgrDemo, and the product owner approves the release from a security point of view (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0120)
- [ ] Task 33 (P3; HK a7.1 to a7.3, h3.6, h3.7): Agree on the acceptance criteria and procedure with the maintainer, deliver release 1.0.0 and the documentation
- [ ] Task 34 (P3; HK a7.4, a7.5): Plan and give a short training for the client with a user guide
- [ ] Task 38 (P3; HK b3.2 to b3.4): Advise the users on the handling of classified docs in OpenCode (chat content goes to the AI model provider; SpecVwr runs with their rights and does not show the classification) and on the log files and the log server, on the basis of the Grundschutz and the Cyber Security Weisung of the Kanton Bern that d-fens follows (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0040, 6.0070), together with the training of task 34
- [ ] Task 35 (P3; HK a7.6, a7.7): Run the acceptance test, record the protocol and archive the project results; the product owner also accepts the security requirements (delegated by the CISO, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0140)
- [ ] Task 36 (P4; HK h4.1, h4.2, h4.4): Monitor the dependencies and OpenCode releases regularly (npm audit, Dependabot, changelogs) and record the checks
- [ ] Task 37 (P3 to P4; HK b2.1 to b2.4, h4.3, h4.5, h4.6): Take support requests from the users (business analysts, architects, testers) from the acceptance in P3 on, analyse problems in a structured way and record the solutions in a support log

## Recent Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-28 21:43:44.000Z - Tasks 14, 17, 18 and 19 done

The product owner merged PR #44 (task 14), PR #46 (task 17), PR #115 (task 19), and PR #112 and PR #132 with the session of PR #129 (task 18) on 2026-12-28; the done date is the date of the merge. Task 17: the security measures were explained to the product owner in writing and reviewed by him (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0010 to 6.0040), not in a session. Task 18: the wishes of the client outside the prototype go to Vnext (GitHub issue #157). Still open in P1: tasks 16 (PR #56, ready to merge), 20, 21 and 22 (PR #137), 40 (the part of the maintainer) and 42 (the checkpoint, PR #77). Task 26 started in P1 (PR #150).

### 2026-12-26 19:48:42.000Z - Tasks 12 and 13 done

Task 13 (proof of concept) is done on 2026-12-17, the merge of PR #39 (TXT 57546c95-4db4-4221-abaf-336607ce7b5e). Task 12 (assessment of the variants) is done on 2026-12-25: PR #40 (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1) was merged on 2026-12-17, and GitHub issue #37 stayed open until spike B; it closed with the merge of PR #88 on 2026-12-25. The done date is the merge, as for task 5 (decided by Irene on 2026-12-22). Feature feat-92-tick-tasks-12-and-13, GitHub issue #92; the Gantt chart of the project charter shows both as done late.

### 2026-12-22 15:50:00.000Z - Spike B done

Task 46 (spike B) is done on Tue 2026-12-22 (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88). The reader "A1 light" reads the 3,345 files of the test set of feat-8 in OpenCode in 0.26 to 0.27 s warm and 2.4 s cold on Windows and in 3.2 to 3.5 s in WSL 2, well within the 20 seconds of REQ 316a93c5-4a82-4ebf-8937-36d731c36924. The review of the code by the project lead gave findings for tasks 16, 26, 27 and 28 and question 1.0020 for the product owner (QA 04c20099-b200-46ad-a919-2e82f8b10f70); the recommendation of the report keeps A1 light for the first version (task 14, group A).

### 2026-12-22 10:45:00.000Z - Task 5 done

Task 5 (system context) is done on 2026-12-20: the review with the maintainer was held on 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6), and the product owner merged PR #42 after his review on 2026-12-20. The tick follows in a separate work unit after 2026-12-21, as the product owner asked (comment on PR #42, 2026-12-17); decided by Irene on 2026-12-22 (GitHub issue #90, feature feat-90-gantt-chart-2026-12-22). P0 ended on 2026-12-18, so the Gantt chart shows task 5 as done late.

### 2026-12-21 14:00:00.000Z - New task 47: a representation for the docs analysis

New task 47: the project lead compares established representations of the results of task 15 (TXT d11e959d-9b19-4147-974f-eb2d8966d910), chooses one and uses it (HK c4.3, c4.4; GitHub issue #86).

### 2026-12-21 12:20:00.000Z - The client accepts the to-be process of the first version

On 2026-12-21, the project lead showed the client the to-be process of the first version and the difference to the process of 2026-12-15 (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c, second diagram); the client is happy with it as it is. This is the first step of task 42; task 42 stays open until the checkpoint with the product owner on 2026-12-31 (GitHub issue #76, feature feat-76-task-42-checkpoint-p1).

### 2026-12-20 20:50:00.000Z - Spike A done; spike B builds the reader

Task 45 (spike A) is done on Sun 2026-12-20 (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, PR #72). Decided by the product owner in its review: SpecVwr does not use the SpecMgr MCP server; it reads the files directly, but only a fixed part of the format ("A1 light"); the invalid docs of the first version are listed in REQ e5afbfa8-8c8b-4a58-a047-e17275703744; the docs folder follows SpecMgr (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f). Task 46 (spike B) now builds and measures this reader; the JSON output of specmgr is not needed for the first version.

### 2026-12-20 13:50:00.000Z - Review of the product owner: spikes A and B

Decided by the product owner in the review of PR #60 on 2026-12-20: spike A (task 45) was not done on Sat 2026-12-19 and moves to Mon 2026-12-21; it does not check the event `filesystem.changed`, which is checked in Vnext. New task 46: spike B, the rest of dfch/biz.dfch.SpecMgr#310, on Tue 2026-12-22 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0040). The burndown counts task 46 from the week in which it reaches `dev`.

### 2026-12-18 19:15:00.000Z - The only task list

Decided by the product owner in the meeting of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0010 to 0.0030; GitHub issue #59): this project plan is the only task list of the project. TSK 99136108-dccf-45ba-a974-ded247d4a2c9 is closed; its open tasks moved here: task 16 to task 14, task 21 to task 5, task 23 to the new task 44. New task 45: spike A on Sat 2026-12-19 (QA 9b4d0dec, 0.0040; issue #58). Tasks 1, 2 and 41 have their done date. A reference to a task names its list. The burndown counts the new tasks 44 and 45 from the week in which they reach `dev`.

### 2026-12-16 12:00:00.000Z - Task 7 done: personas

The project lead developed the personas of the business analyst, the
architect and the tester in a session with the product owner on
2026-12-16 (TXT 85c935ea-7d2f-422d-a057-5ed80e381a61, feature
feat-30-task-7-personas, GitHub issue #30). The business analyst is the
primary persona. The product owner confirms the personas in the review
of the pull request. The check against the requirements found one gap
(complete references, note when the docs on disk changed): GitHub issue
#33.

### 2026-12-16 11:00:00.000Z - Task 8 done

On 2026-12-15, the project lead showed the client the as-is process (TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3; the client agreed with the assumptions A1 to A5) and the to-be process with SpecVwr (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c), and showed the as-is process again to point out the differences. The client was satisfied and had no further remarks (feature feat-26-task-8-as-is-and-to-be-process, GitHub issue #26). The to-be process was planned for 2026-12-28 and is done earlier.

### 2026-12-15 21:15:00.000Z - Task 23 done

The setup of the development workstation and of the Linux test machine (WSL 2) is recorded in TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77 (feature feat-28-workstation-and-linux-test-machine, GitHub issue #28): hardware, tools on Windows and in WSL 2, the ergonomic workplace (two external monitors, keyboard, mouse, a desk to stand at work, an adjustable office chair, adapted screen contrast). For task 13: OpenCode is installed in WSL 2 (1.19.4), not on Windows.

### 2026-12-14 21:30:00.000Z - Rest of P0 planned again; nothing moves to P2

Decided by Irene on 2026-12-14. Task 9 is done (PR #13, 2026-12-13);
task 15 is done (TXT d11e959d-9b19-4147-974f-eb2d8966d910). The rest of
the week in GitHub issue #5: Tue 15.12. task 12 and the start of task
13; Wed 16.12. task 13; Thu 17.12. the measurements of task 13 with the
test set of feat-8 and the update of the system context; Fri 18.12. end
of P0 with the review of the system context by the product owner (task
5, issue #2), the weighted scoring (task 14) and the W51 report. All
tasks of P1 stay in P1; nothing moves to P2 (this replaces the earlier
rule that the realisation concept, task 19, is the first candidate for
P2). Still open from 10 and 11 December: tasks 7, 8 and 23. For task
23, WSL 2 on the development computer counts as the Linux test machine
(decided by Irene, 2026-12-14). For task 8, a draft of the as-is
process is in TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3 (UML activity
diagram, assumptions A1 to A5 for the client), checked by Irene; the
client checks it, and the to-be process follows on 2026-12-28. Task 7
(personas, in a team with the product owner) is planned for Thu
17.12. (decided by Irene, 2026-12-14).

### 2026-12-12 21:52:00.000Z - Task 8: UML activity diagrams instead of BPMN

The project lead decided that task 8 models the as-is and to-be process
as UML activity diagrams in PlantUML instead of BPMN, like all other
diagrams of the project (PlantUML and SVG, decided on 2026-12-05).
PlantUML has no BPMN notation. Roles are swimlanes; tools and outputs are
notes. The diagrams go to the client when she checks the as-is process.
Agreed with the product owner on 2026-12-12. The project charter (TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af) is updated too: the text in Time
and the label of T8 in the Gantt chart, with the SVG rendered again.

### 2026-12-11 16:20:00.000Z - Task 10 done: walkthrough with the client

The walkthrough with the client is recorded in QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (2026-12-10 and 2026-12-11). The
product owner decided the open points, also 1.0060 (languages), so the
planned question to the maintainer is no longer necessary. The decisions
are in the REQs (new REQ a01a22dc-2a00-4301-b8ce-287302ffc76a), in UC
88392659-e2a7-4aff-9071-ebc40d7dbafb, UC
a16bd780-5710-4082-b4c7-68b71c4075d0 and GOL
b81c9c0c-8f80-4265-b117-971533c5abb0. Task 10 is done.

### 2026-12-10 08:30:00.000Z - Task 41 done

The product owner accepted DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9 (the
properties of the goals and requirements) in the review of PR #6. Task 41
is done.

### 2026-12-10 07:00:00.000Z - specmgr 0.39.0

specmgr 0.39.0 has breaking changes. All docs moved to the sharded layout
`docs/{type}/en/{id[:2]}/{id}-{slug}.md`. The section Level of a REQ now
holds the ISO 29148 kind: SRS for the 34 product requirements, StRS for
the 8 project and process requirements (decided by the product owner).
The obligation (MUST, MUST NOT) stays in the statement of each REQ; task
41 now says this. The new type SET is supported in the first version (REQ
12682c70-07ab-4469-ad29-2d5c115e2ed3).

### 2026-12-09 14:26:00.000Z - Task 39 done: shadowing of the client

Irene observed the client in her daily work with SpecMgr docs on
2026-12-09, 08:00 to 10:00, online; the observations are in TXT
848751d0-747b-499b-be16-07df1f32af06 (commit 883bfe6). The client finds
docs in the file tree of VS Code, and the UUID at the start of the file
names hides the readable name. This confirms the table (DEC
6aebed76-8d20-4fe1-be22-f5f36eec0e0b) and is input for the as-is process
(task 8). Task 39 was planned for P1 and is done early, in P0.

### 2026-12-09 07:45:00.000Z - Roles made clear

Decided by Irene Hofstetter: the client is the key user (her job is
business analyst); the project lead is the business analyst and
requirements engineer of the project; the superior of the project lead is
not the client (project charter, Roles). Tasks 1, 8, 10, 18, 22, 34, 37,
39 and 40 now say "client" or "users" instead of "BA". Task 7 (personas)
and task 8 still mean the business analysts as a user group.

### 2026-12-09 07:30:00.000Z - Estimate includes the CISO work

From the review of PR #1 by the product owner: task 21 estimates also the
work that the CISO meeting of 2026-12-08 added, so that the checkpoint
(task 42) decides with the full effort.

### 2026-12-08 10:50:00.000Z - Task 3 done: CISO meeting carried over

Irene held the meeting with the CISO on 2026-12-08 in the morning and
clarified the open points afterwards with the CISO and the product owner
(QA f1070db2-2f12-4885-99ae-ad067904eb48). Task 3 is done. Task 17: the
sources of the CISO and the main threat (Markdown injection). Task 20:
the public npm registry only. Task 43: protection of the logs (the only
data that SpecVwr writes), SECURITY.md and CONTRIBUTING.md, fixes for two
versions. Task 32: checks like biz.dfch.SpecMgrDemo, release approval by
the product owner. Task 35: security acceptance by the product owner.
Task 38: advice on the basis of the Grundschutz and the Cyber Security
Weisung of the Kanton Bern. Open P0 tasks: 5, 41, 9 and 10.

### 2026-12-07 16:30:00.000Z - Docs index in memory only

Decided by the product owner (review of PR #1): the docs index is in
memory only and is never written to the disk. The proof of concept (task
13) compares own data structures in memory with SQLite in memory (with
full-text search); task 14 records the decision. Tasks 12, 16, 26 and 43
no longer name a persistent index, schema changes between versions or the
encryption of an index on the disk. The product owner confirmed his role
as team member (tasks 7, 17, 20 and 21) and accepted task 43 as planned.

### 2026-12-07 15:45:00.000Z - Product owner is the team member for team tasks

Irene asked the product owner about a second team mate. The product owner
decided that he does the tasks that need a team together with Irene,
instead of a second developer. Tasks 7 (personas, g1.2), 17 (security
measures, g3.4), 20 (platform check, h1.6) and 21 (estimates, g1.6) now
name him as team member; the project charter has the new role. This adds
work for the only reviewer (RSK 4d714447-4ab2-484f-9d81-995a01ad2046):
plan these sessions early in P1.

### 2026-12-07 15:00:00.000Z - Persistent index as a variant, data security task

Decided by Irene. Task 12 compares a persistent index in SQLite with an
index in memory; the proof of concept (task 13) measures both, and the
decision is made in task 14 with the maintainer. It is a real design
option for some thousand docs (start time, search within 7 seconds,
incoming references), not an extra feature: the deadline still has
priority, and the product owner decides about more scope at the
checkpoint (task 42). Tasks 16 and 26 name the work for a persistent
index (c2.2, c2.6, c2.7). New task 43 (P2): data security and roles
concept with rights for the repository and npm, CI secrets, backup and
restore test of the project results, and encryption of the index if the
CISO requires it (c3.4 to c3.7); task 32 checks it (c3.8).

### 2026-12-07 14:40:00.000Z - Advice and support earlier, two HK gaps closed

Decided by Irene after a check of the plan against all Präzisierungen of
the competencies. Task 38 (advice on classified docs) moves from P4 to P3,
together with the training of task 34, on the basis of the CISO rules.
Task 37 (support) starts at the acceptance in P3, with a support log, so
that there are enough support cases before the end of P4. Task 23 now
includes the ergonomic workplace (b1.6); task 10 now includes the update
of the requirements after the findings (g1.8). The Gantt chart in the
project charter shows the new dates.

### 2026-12-07 14:10:00.000Z - Tasks 4 and 6 done

Checked by Irene after the question of the product owner in the second
review of PR #1. Task 4: the project charter has all parts (goals, cost,
time, quality, scope, roles, method); Irene reviewed it in three blocks,
the client approved the budget, the maintainer meeting of 2026-12-06
confirmed roles, method and cost, and the product owner corrected the
last points in PR #1 (c6d0682). Task 6: the three goal conflicts are DECs
accepted on 2026-12-06 and reviewed twice in PR #1. Open P0 tasks: 3, 5,
41, 9 and 10 (as in the weekly report 2026-W49). The charter and the GOLs
keep the status `draft` until PR #1 is approved.

### 2026-12-07 12:58:00.000Z - System context, P0 version

Task 5: the system context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d) is
updated to the P0 version with the results of the maintainer meeting of
2026-12-06 (no second SpecMgr instance, specmgr CLI as variant B, SVG
docs, public npm package). The task stays open: the document is updated
after the proof of concept (tasks 12 and 13) and then reviewed with the
maintainer (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9).

### 2026-12-07 10:30:00.000Z - Checkpoint at the end of P1

The product owner asked in the review of PR #1 for a fixed checkpoint at
the end of P1. New task 42: after the proof of concept and the work
breakdown, the effort estimate is reviewed against the quality targets,
and the product owner decides before P2 whether a target changes. The
Gantt chart in the project charter shows it as a milestone. Task 13 also
checks the SVG docs.

### 2026-12-06 12:00:00.000Z - Maintainer meeting carried over

Task 11 is done (DEC d1e56d63-ef11-4b24-b226-8b2be1047175, accepted).
Tasks 12 and 13 compare parsing the Markdown files with calling the
specmgr CLI and measure the search for UUIDs in the free text. Task 19
includes the architecture model (Rozanski and Woods, Structurizr). Task 21
defines how the priority orders the work. Task 24: all gates are active
from the start of P2. New quality requirements: REQ
5d94e14a-5632-4d7b-ad14-eb27b06bf24c (99 % line coverage), REQ
37f868d0-a671-4a02-8316-0a46c52b3007 (architecture model). Risks: RSK
4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer, accepted), RSK
77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer).

### 2026-12-05 17:50:00.000Z - Gantt chart

The Gantt chart of this plan is in the section Time of the project charter
(TXT d7a57676-d5e3-48f2-88ba-c8673ad181af). Change the chart when a phase,
a milestone or the phase of a task changes.

Decided by Irene: P2 starts on 2027-01-04 (one week earlier), so that the
three iterations of two weeks fit until 2027-02-12. P1 ends on 2027-01-01.

### 2026-12-05 17:30:00.000Z - Task 41 changed: rules instead of an interview

Irene cancelled QA a3356be2-3423-4433-9ba8-435d2f9f1b7c (requirements
management rules): the specmgr templates and schemas already define most
attributes. Task 41 is now to define the rules and record them as a DEC
or SOP; only the meaning of the priority ranges goes to the maintainer (QA
850d1d09-40af-480b-b716-33295a157159, 0.0063).

### 2026-11-30 21:15:00.000Z - Charter review: incoming references and end of P4

Decided by Irene in the review of the project charter (TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af):

- The incoming references (the docs that refer to a doc) are in the scope
  of the first version: new REQ d3310bd9-8c77-48d1-9073-6b05127dfb62
  (MUST). Task 27 now names them. The maintainer confirms the scope change
  in QA 850d1d09-40af-480b-b716-33295a157159, 1.0080; the acceptance
  criteria (task 33, QA 1.0070) must then include them.
- P4 ends on 2027-06-11.

### 2026-11-30 21:00:24.000Z - Tasks 7, 8, 39 and 40 moved to P1

Decided by Irene in the review of the project charter (TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af): P0 ends on 2026-12-18 only with
the tasks that the concept needs (3, 4, 5, 6, 41, 9, 10 and 11). The
personas, the BPMN model, the shadowing and the time jump run in P1
together with the concept. Reason: twelve P0 tasks were open, several need appointments with
other people, and the deadline has priority over the scope (DEC
59fa2ac3-762a-45df-844f-a211fde6a2c9). The end of P0 stays realistic
because the project lead and the stakeholders have much time for the
project in December 2026.

### 2026-11-30 19:30:00.000Z - P0 drafts for a1

Drafts made from the interview answers, all with status draft and to be
reviewed with the maintainer:

- Task 4: project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af with
  suggested roles, and four goals (GOL 7ce2584e, b81c9c0c, d637f63d,
  fcb3a8e1). Cost, method, reviewer and code owner are asked in QA
  850d1d09-40af-480b-b716-33295a157159, 0.0070 to 0.0120.
- Task 3: CISO questions 6.0040 to 6.0140 in the same QA.
- Task 5: system context TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d
  (PlantUML, not rendered).
- Task 9: 27 REQ and 5 UC artifacts. Their open points are in the Notes of
  each REQ and in the Open Issues of each UC.
- Tasks 39 and 40 added (shadowing and time jump, decided by Irene); task 41
  added with the new QA a3356be2-3423-4433-9ba8-435d2f9f1b7c on the
  requirements management rules.

No task is ticked: each one is done only after the review.

### 2026-11-30 19:15:00.000Z - Task 6 drafted

The goal conflicts and the other decisions from the interviews are DEC
artifacts with status `proposed` (see TSK
99136108-dccf-45ba-a974-ded247d4a2c9). Task 6 stays open until the
maintainer has reviewed them. The draft DEC
d2b567df-ca4d-499b-b1c5-b9420659df25 prepares tasks 12 to 14.

### 2026-11-30 12:00:00.000Z - Created

Created from the competencies of the Informatiker/-in EFZ 2021 validation
(Applikationsentwicklung) and the state of TSK
99136108-dccf-45ba-a974-ded247d4a2c9. Tasks 1 and 2 are already done.

Coverage: strong evidence for a1 to a7, b4, c1, g1 to g6, h2 and h3; medium
for b1, b2, b3, c4, h1 and h4. Weak: c2 (SpecVwr has no database; claim it
only if the performance tests justify an index) and c3 (SpecVwr owns no data;
backup, access rights and encryption do not fit). Precisions that ask for
team work (g1.2, g1.6, g3.4, h1.6) need reviews with the maintainer or
colleagues. The German coverage matrix is in the efz-validation-2027
repository.

Where to continue: P0 tasks 3 to 11, in parallel with TSK 99136108 tasks
4, 8 and 11.
