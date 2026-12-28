---
classification: null
created: '2026-12-25T09:52:28.612+01:00'
id: feat-110-task-19-realisation-concept
status: review
type: feat
updated: '2026-12-28T12:00:00.000+01:00'
version: 1.0.0
---

# Feature: Task 19 - Realisation Concept and Architecture Model With the Seven Viewpoints

## Plan

### Overview

Task 19 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g4.4, h1.2, h1.3): write the realisation concept as a specmgr TXT with the layer model (TUI part, RPC, server part, docs index, file system), and extend the architecture model `architecture/workspace.dsl` from the Context viewpoint (VP01) to all seven viewpoints of Rozanski and Woods in the Structurizr DSL (REQ 37f868d0-a671-4a02-8316-0a46c52b3007; QA 850d1d09-40af-480b-b716-33295a157159, 0.0110). It must be ready for the session with the product owner on Tue 2026-12-29 (issue #5). GitHub issue #110.

### Requirements

- REQ-001: A specmgr TXT "realisation concept" describes the layer model (TUI part, RPC, server part, docs index, file system) and, for each of the seven viewpoints (Context, Functional, Information, Concurrency, Development, Deployment, Operational), what the first version does, with the source of each statement.
- REQ-002: `architecture/workspace.dsl` has views for the viewpoints VP02 to VP07 (VP01 exists); each view has the property `viewpoint` (convention of feat-41-task-5-system-context, Design Notes).
- REQ-003: The model has the container relationships of the server part to the `.env` file, the log files and the log server (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d, I4, I8, I9; QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 7.0010; finding of the review of 2026-12-23).
- REQ-004: Each new view is exported locally with `scripts/export-architecture-view.sh` and stored as a specmgr svg document in `docs/svg/` with `adopt_svg` (AGENTS.md); other diagrams are PlantUML blocks with their SVG from `scripts/render-diagrams.sh`.
- REQ-005: Inputs that are not decided are open points of the concept, not decisions: B1 or B2 for the docs index (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0010), A3 in the first version (0.0010), C1 to C3 for the table (0.0040), and the other open answers of QA 04c20099.
- REQ-006: The Information viewpoint refers to the data model (TXT 30490230-e764-49f3-acf1-45e597223d25) and does not describe it again (decided by the project lead on 2026-12-16, issue #5, measure 4).

### Acceptance Criteria

- [x] ACC-001: The realisation concept TXT exists, passes `just validate`, and every rule or decision in it names its source. Done on 2026-12-26.
- [x] ACC-002: The Structurizr CLI validates `architecture/workspace.dsl`; the views of VP02 to VP07 are exported and stored as svg documents and linked in the TXT. Done on 2026-12-26 (all eleven views exported again).
- [x] ACC-003: The container view shows the relationships of REQ-003. Done on 2026-12-25 (Task 110.100).
- [x] ACC-004: `just validate`, `just reuse-lint`, `just diagrams` and `just commit-check` pass. Done on 2026-12-26, also `just check-reference-docs`.
- [x] ACC-005: Irene reviewed the TXT and the views before the pull request. Done on 2026-12-25.

### Scope

#### Included

- The realisation concept TXT (`create_txt`).
- The views VP02 to VP07 in `architecture/workspace.dsl`, their export and the svg documents.
- The fix of the container relationships (REQ-003).

#### Explicitly Out Of Scope

- Changes of the project plan (TSK f7468942): it changes only after the merge of the four open pull requests that change it (decided by the project lead on 2026-12-22).
- The UI mockups and the prototype (task 18, its own work unit).
- Decisions that are open in QA 04c20099 (REQ-005), the platform and deployment practices (task 20), the work breakdown (task 21) and the gate that checks the exported views against the model (task 24, AGENTS.md).
- A change of the system context TXT 096aa39b or of the VP01 view, unless Irene decides it in this work unit.

### Dependencies

#### Depends On

- Spike A (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, on `dev`), the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e), the comparison of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1), REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f.
- Merged on 2026-12-25: spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88) and QA 04c20099 (PR #79, with the answers of the product owner).
- Not on `dev` yet, read only: data model (TXT 30490230, PR #56), threat model (TXT 1d93c08a-effd-4bda-9277-385b80143147, PR #46), weighted scoring with DEC 8237ddad and DEC 1a22ba00 (TXT b048e07f-429c-4cbb-81f0-70080b62c52c, PR #44).

#### Blocks

- Task 21 (work breakdown) and task 22 (presentation) of the project plan; the session with the product owner on 2026-12-29.

### Design Notes

- Mapping of the viewpoints to C4 views: the "Architecture Model" of specmgr (document 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr, section 8.1, branch feat-267-arch-rvw), as for VP01 in feat-41-task-5-system-context. Its draft maps VP02 to the container and component views, VP03 to no C4 construct (the data model), VP04 to a dynamic view, VP05 to a component view and text, VP06 and VP07 to a deployment view and text; the view property `viewpoint` can list several viewpoints (section 8.4). To be confirmed by Irene (open point 1).
- Export: `plantuml/structurizr` through the local PlantUML container, accepted by the code owner (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0030); this answers the note "Open: the export path" of REQ 37f868d0. PR #106 changes the pins of `scripts/export-architecture-view.sh`; this work unit uses the script of `dev`.

### Related Decisions

- DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (how SpecVwr reads the docs, draft; "A1 light" decided by the product owner in the review of PR #72).
- DEC 55a9631b-a606-4bcb-9c98-964b47fb3053 (only the SpecMgr MCP server changes the docs).

### Task List

#### Phase 100: Open points with Irene

- [x] Task 100.100: Walk Irene through the open points of the concept one by one (mapping of the views, layer model, components, deployment, open answers of QA 04c20099) and record her answers in Decisions Made. Done on 2026-12-25: six open points, Decisions Made from 08:57:13 to 09:26:54.

#### Phase 110: Architecture model

- [x] Task 110.100: Add the container relationships of REQ-003. Done on 2026-12-25: VP01 exported again is byte-identical to the export before the change and, without the title and the metadata of `adopt_svg`, to SVG fb7905c6.
- [x] Task 110.110: Add the views of VP02 to VP07 as decided in Phase 100; validate the workspace. Done on 2026-12-25: 10 new views, the Structurizr CLI validates and exports them; the two additions (Docs service, libraries) decided by Irene.
- [x] Task 110.120: Export the views and store them with `adopt_svg`. Done on 2026-12-25: SVG 8ac1e2c3-f642-476e-b4e2-5cf796cdffb3 (VP02-Containers), d7cbf6e7-2267-4d75-bcf5-6d6383da39ee (VP02-Components-TuiPart), 459cdb35-53d6-4a8b-90b8-e7d759d9bbec (VP02-Components-ServerPart), 112ccbba-9f34-4146-a1aa-e0c2c6c80df9 (VP03-InformationFlow), df159a2d-396b-4bbb-a977-aeae4ba6939c (VP04-OpenView), 4744a8a9-7805-41fe-8ed8-4054647c81cc (VP05-Modules-TuiPart), 5f7d1fa5-eb22-4ee6-aa99-79113c71b2c7 (VP05-Modules-ServerPart), 8fcf1845-d6bc-411a-ba12-d87c64fb607e (VP06-Deployment-Local), 1105270f-adc3-48e4-ae5f-1688eed8c5f2 (VP06-Deployment-Containers), 50ba7cb1-3d5d-49a9-85e7-a952ec525c54 (VP07-Operational).

#### Phase 120: Realisation concept

- [x] Task 120.100: Write the realisation concept TXT with the layer model and the seven viewpoints; link the views. Done on 2026-12-25: TXT f66c44fd-04ff-424d-8a9d-dd6726404988 with the layer model (PlantUML, rendered to `docs/img/`); `just validate`, `just reuse-lint` and `just diagrams` pass.
- [x] Task 120.110: Irene reviews the TXT and the views. Done on 2026-12-25 (10:44:49Z): OK without changes; the open points must be in the QA for the product owner.

- [x] Task 120.120: Take over the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70) and his comment on PR #115. Done on 2026-12-26: A3 in Vnext, so the lint runner, the specmgr CLI and their relationships left the model and the layer diagram; B1 in the index builder (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f); C1 with C2 as the fallback in the table view (DEC 1a22ba00-985c-4094-a65f-aa224ba28876); "A1 light" on the relationships to the docs folder; 1.0040, 7.0010 and 7.0020 confirmed in the TXT; all eleven views exported again with `scripts/export-architecture-view.sh` and stored with `adopt_svg` under their ids, also VP01 (SVG fb7905c6), which changed, and the text "Tested with 2.6.6" of PR #116.

#### Phase 130: Gates and pull request

- [x] Task 130.100: Run `just validate`, `just reuse-lint`, `just diagrams` and `just commit-check`; commit and push after Irene's OK; open the pull request after Irene's OK. Done on 2026-12-26: PR #115 is ready for the review of the product owner (3f317e7, 7e4ab93).

## Progress

### Current Status

**As of 2026-12-26**: The answers of the product owner of 2026-12-25 are taken over (Task 120.120); the gates pass. The branch is rebased on `dev` (7e36b7a); the worktree `biz.dfch.SpecVwr-task19` is removed (decided by Irene on 2026-12-26), the work is in the main folder. Next: Task 130.100 (commit, push, PR #115 ready for the review of the product owner). Open: TXT 096aa39b (system context) still lists interface I5 (A3); its own work unit changes it (done in feat-130 on this branch, 7e4ab93).

**As of 2026-12-25**: The open points are decided (Phase 100); the model has the views of VP02 to VP07, stored as ten svg documents (Phase 110); the realisation concept is TXT f66c44fd-04ff-424d-8a9d-dd6726404988 (Task 120.100). Irene reviewed them (Task 120.110, OK). The concept cites the new questions 1.0040, 7.0010 and 7.0020 of QA 04c20099; a session in the worktree `biz.dfch.SpecVwr-feat78` adds them on feat-78. Committed (c86f202, be3d50b) and pushed; draft PR #115. The questions are in QA 04c20099 (feat-78, PR #79). Next: the answers of the product owner in the session; then the concept and the model follow the answers, and PR #115 becomes ready for review.

### Blockers

- None. The open answers of QA 04c20099 are open points of the concept, not blockers.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-26 18:50:24.000Z - Answers of the product owner taken over

Rebased on `dev`. The model, the layer diagram and TXT f66c44fd follow the answers of QA 04c20099 and the comment of the product owner on PR #115 (Task 120.120); all eleven views are exported again and stored under their ids. VP01 changed, because the specmgr CLI left the model. Gates pass.

#### 2026-12-25 11:54:49.000Z - Five facts of the realisation concept corrected

Five corrections of TXT f66c44fd-04ff-424d-8a9d-dd6726404988, decided by Irene on 2026-12-25 after the check of the facts of questions 1.0040, 7.0010 and 7.0020 of QA 04c20099-b200-46ad-a919-2e82f8b10f70 (session of feat-78, commits 1e4cbfa and 786e3f9, PR #79; handover file of that session, outside the repository); the sources were checked again before the change:

1. VP04, times: the proof of concept searched in the index of the server part (B1 8 to 16 ms, B2 2.5 to 5.9 ms); the TUI part loaded all rows in 0.3 to 1.2 s and built one page in 0.2 ms (TXT 57546c95-4db4-4221-abaf-336607ce7b5e, measurements of 2026-12-16 and finding 5).
2. Layer model: the product owner chose "C4 only" for the system context, not "one diagram per subject" (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050).
3. Sources: the model goes beyond the mapping of section 8.1 of the Architecture Model 30983f27-f5aa-4d42-972e-5593f0c3ba09 for VP03 and VP07.
4. VP03: C4 has no native construct for the concerns of the information viewpoint, also not for the flow (sections 8.1 and 4.1); the view goes beyond section 8.1 (QA 04c20099, 7.0020).
5. VP02: the TUI part of the proof of concept loaded all rows and paged them, but did not search, filter or sort (TXT 57546c95, finding 5).

The decision entry of 09:19:47 says "as in the proof of concept" for the search, filter, sort and paging; correction 5 applies to it as well. The TXT has an Updates entry for the five corrections (11:58:49, decided by Irene).

#### 2026-12-25 11:07:31.000Z - Review OK; questions prepared for QA 04c20099

Irene reviewed the TXT and the views and accepted them without changes (Task 120.110). The three questions 1.0040, 7.0010 and 7.0020 for QA 04c20099-b200-46ad-a919-2e82f8b10f70 are written as a handover text outside the repository; a session in the new worktree `biz.dfch.SpecVwr-feat78` (branch feat-78-meeting-2026-12-21, created on 2026-12-25 with the OK of Irene, option a) inserts them with the specmgr tool `edit` and updates the feature plan of feat-78. The realisation concept cites the three questions in its section Open Points. Depends on: the commit of the questions on feat-78 (PR #79).

#### 2026-12-25 10:21:36.000Z - Views stored, realisation concept written

The ten new views are stored with `adopt_svg` (Task 110.120). The realisation concept TXT f66c44fd-04ff-424d-8a9d-dd6726404988 has the layer model (PlantUML block, SVG in `docs/img/`), the table of the views, one section for each viewpoint and the section Open Points. `just validate`, `just reuse-lint` and `just diagrams` pass; `just commit-check` runs before the commit.

#### 2026-12-25 09:36:27.000Z - Model with the views of VP02 to VP07

`architecture/workspace.dsl`: the components by layer, the container relationships of REQ-003, the information flow (tag `Information`), three libraries (tag `Library`), the deployment environments "Local" and "Containers", and the views VP02-Containers, VP02-Components-TuiPart, VP02-Components-ServerPart, VP03-InformationFlow, VP04-OpenView, VP05-Modules-TuiPart, VP05-Modules-ServerPart, VP06-Deployment-Local, VP06-Deployment-Containers and VP07-Operational. The relationships of VP03 and VP05 are defined after `!impliedRelationships false`, so that they add no relationships to VP01 and VP02. Findings: the view property `structurizr.groups` does not hide the groups in the PlantUML export, so the VP02 component views show the layers too; they differ from VP05 by the external systems (VP02) and the libraries (VP05). Not exported to `docs/svg/` yet.

#### 2026-12-25 08:51:30.000Z - Created

Feature plan created after the inputs were read (project plan, REQ 37f868d0, TXT 096aa39b, the model, the inputs on the open branches, the comments of the product owner, issue #5).

### Decisions Made

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 11:01:37.000Z - Open points in QA 04c20099

Decided by the project lead after her review: the open points of the concept for the product owner go into QA 04c20099-b200-46ad-a919-2e82f8b10f70 (session planned for Mon 2026-12-21, not yet held; branch feat-78-meeting-2026-12-21, PR #79), as the questions of spike B on 2026-12-24 (feat-78, update of 2026-12-24 18:15). New questions: 1.0040 (the server part sends all rows; the TUI part searches, filters, sorts and pages), 7.0010 (the layer model as a PlantUML diagram beside the C4 views; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050) and 7.0020 (the mapping of the Architecture Model 30983f27-f5aa-4d42-972e-5593f0c3ba09, one view for each viewpoint). The other open points of the concept are already questions of QA 04c20099. The realisation concept cites these numbers.

#### 2026-12-25 10:08:54.000Z - Libraries in VP05

Decided by the project lead (option a): the VP05 views show three libraries with the tag `Library`: `@opencode/plugin` (peer dependency, given by OpenCode), OpenTUI (given by OpenCode) and `yaml 2.9.1` (pinned exactly, no dependencies), after spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 1; PR #88 not merged). The concept marks what is open: how the package ships `yaml` (task 31 of the project plan, threat T11), a library for OpenTelemetry (not chosen) and `bun:sqlite` (only with B2, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0010).

#### 2026-12-25 09:53:41.000Z - Component Docs service

Decided by the project lead: the component "Docs service" in the layer "server part" stays. It opens the docs for a location (docs folder, index, cleaning of each value of the answer, logging); the RPC handler calls only it, so that each layer calls only the layer below it.

#### 2026-12-25 09:26:54.000Z - Open inputs stay open

Decided by the project lead (open point 6): the open answers of QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0010 A3, 1.0010 B1 or B2, 0.0040 C1 to C3, 1.0020 line breaks, 1.0030 format version, 6.0010 to 6.0040 threat model), the draft DEC d2b567df-ca4d-499b-b1c5-b9420659df25 and the unmerged PRs #44, #46, #56 and #88 are not decided in this work unit. The model keeps the open elements with a mark (lint runner and specmgr CLI with the tag `Optional`; technology of the index builder "B1 or B2 (open)"; table view "C1 proposed (open)"). The concept has a section "Open Points" with the question, the source, what it changes and the proposal, labelled as a proposal; the layer model in PlantUML (entry of 09:14:22) and "the server part sends all rows" (entry of 09:19:47) are in it as points to confirm with the product owner on 2026-12-29. Answers before the merge of the pull request are worked in on this branch; answers after the merge get a new issue (AGENTS.md, "Work units").

#### 2026-12-25 09:23:35.000Z - Container relationships of the server part

Decided by the project lead (open point 5, REQ-003): the model gets the container relationships `server -> envFile` ("Reads SPECMGR_DOCS_DIR", File system), `server -> logFiles` ("Writes the log file (on by default)", OTel, file) and `server -> logServer` ("Sends logs, if switched on", OTel, network, tag `Optional`), with the descriptions of the relationships of the software system; both log relationships get the tag `Telemetry` (entry of 09:22:28). VP01 and TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d do not change: VP01 is exported again and compared byte for byte with SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1; if it differs, the AI stops and asks the project lead.

#### 2026-12-25 09:22:28.000Z - Deployment views VP06 and VP07

Decided by the project lead (open point 4): VP06 has two deployment environments with one view each, `VP06-Deployment-Local` (the computer of the user, Windows 11 or Linux, the OpenCode 2 process in Bun with both parts) and `VP06-Deployment-Containers` (the TUI part and the server part in two containers on the same computer, the RPC over 127.0.0.1; QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 7.0010). VP07 is one deployment view of "Local" with the npm registry (I7), the log files and the optional log server (relationships with the tag `Telemetry`, as the Architecture Model 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr proposes in section 8.1) and the sources of the configuration (`.env` only for `SPECMGR_DOCS_DIR`, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f; the log settings only from the environment of the process or the configuration of the user, threat model TXT 1d93c08a-effd-4bda-9277-385b80143147, T17, T18). The text covers installation, upgrade, configuration and monitoring, says that no backup and no data migration are needed (index in memory only, TXT 30490230-e764-49f3-acf1-45e597223d25), and refers to tasks 20 and 43 of the project plan for the practices, the support and the publishing rights.

#### 2026-12-25 09:19:47.000Z - Components of the TUI part and the server part

Decided by the project lead (open point 3):

- Components, grouped by layer: TUI part (layer "TUI part": table view, doc view, keys and commands, clipboard copy, and the search, filter, sort and paging of the rows; layer "RPC": RPC client with the location and the retry on `rpc.unavailable`); server part (layer "RPC": RPC handler `specvwr` with the path check; layer "server part": docs folder resolver, logger, text cleaning, lint runner (A3, optional, open in QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010); layer "docs index": index builder, reference extractor, findings; layer "file system": reader A1 light, file access).
- 3a: the server part sends all rows of the selected language through the RPC; the TUI part searches, filters, sorts and pages them, as in the proof of concept and as task 27 of the project plan words it ("Implement the TUI part: table with filter, search, sort, paging"). The product owner has not decided this; no source found in the QAs, DECs, REQs, feature plans or his comments.
- 3b: only the server part cleans the text, before a value goes into an RPC response and before it is logged (threat model TXT 1d93c08a-effd-4bda-9277-385b80143147, T01, T14, T22); the TUI part shows only what it gets. Source: QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 7.0010 (proposal "the cleaning against Markdown injection also stays in one place", answer of the product owner "everything must be read by the server").

#### 2026-12-25 09:14:22.000Z - Layer model in PlantUML and in the VP05 views

Decided by the project lead (option c of open point 2): the VP05 component views group the components by layer (Structurizr groups in each container); a small PlantUML block in the realisation concept shows only the five layers (TUI part, RPC, server part, docs index, file system) and the allowed direction of the calls, without components, and says that the components are in VP05. Reason: a component view of Structurizr 2026.10.26 shows the components of one container only (local test of 2026-12-25: the components of the server part in a component view of the TUI part were shown as the container), so one C4 view cannot show the layers of both parts. The concept names this as a point to confirm with the product owner on 2026-12-29, because he chose one diagram per subject for the system context (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050).

#### 2026-12-25 09:01:04.000Z - One view for each viewpoint

Decided by the project lead (rest of open point 1): each viewpoint has its own view. VP02: the container view of SpecVwr and one component view each for the TUI part and the server part. VP04: one dynamic view "the user opens the SpecVwr view". VP05: its own component view, not the component views of VP02. VP06 and VP07: two deployment views, not one view with `VP06,VP07`. VP01 exists; VP03 see the entry of 08:57:13. This follows the mapping of the Architecture Model 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr (section 8.1), with one view for each viewpoint. What the views of VP05 and VP07 show beyond VP02 and VP06 follows from open points 2 and 3.

#### 2026-12-25 08:57:13.000Z - VP03 gets a C4 view for the information flow

Decided by the project lead (option b of open point 1): the Information viewpoint links the entity diagram of the data model (TXT 30490230-e764-49f3-acf1-45e597223d25, as decided on 2026-12-16, issue #5, measure 4) and describes the flow and the retention in text, and in addition the model gets one C4 view `VP03-InformationFlow` with the property `viewpoint` = `VP03`, whose relationship descriptions name the data (docs folder, server part, docs index, RPC, TUI part, `.env`, logs). C4 has no construct for the information structure (Architecture Model 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr, section 8.1); the TXT says that the view shows the flow only.

#### 2026-12-25 08:46:28.000Z - Work unit of task 19

Issue #110 was opened with the OK of the project lead; the feature id is feat-110-task-19-realisation-concept, the branch of the same name is made from `origin/dev` in the worktree `biz.dfch.SpecVwr-task19` (AGENTS.md, "Work units").

### Related PRs / Commits

- GitHub issue #110.
- c86f202 (bbaaac8 after the rebase on `dev`): realisation concept TXT f66c44fd, the model with the views VP02 to VP07, the ten svg documents and the layer model (committed on 2026-12-25 with the OK of Irene; `just commit-check`, `just validate`, `just diagrams` and `just reuse-lint` pass).
- be3d50b (1210b2a after the rebase): five facts of the realisation concept corrected as in QA 04c20099 (committed and pushed on 2026-12-25 with the OK of Irene).
- PR #115 (opened as a draft on 2026-12-25 with the OK of Irene; ready for review since 2026-12-26).
- 3f317e7: A1 light, B1 and C1 in the model and the concept (Task 120.120).
- 7e4ab93: feat-130 (TXT 096aa39b) on this branch.

### More Information

None.
