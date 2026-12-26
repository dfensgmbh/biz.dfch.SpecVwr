---
classification: null
created: '2026-12-25T11:12:39.007+01:00'
id: f66c44fd-04ff-424d-8a9d-dd6726404988
status: draft
type: txt
updated: '2026-12-26T19:50:33.106+01:00'
version: 1.0.0
---

# Realisation Concept of SpecVwr

<!-- Task 19 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g4.4, h1.2, h1.3); feature feat-110-task-19-realisation-concept, GitHub issue #110. Draft for the session with the product owner on Tue 2026-12-29 (issue #5). The views are exported from architecture/workspace.dsl with scripts/export-architecture-view.sh, locally and without network; the layer model is a PlantUML block rendered with scripts/render-diagrams.sh. -->

This document describes how the first version of SpecVwr is built: the layer model (TUI part, RPC, server part, docs index, file system) and the architecture model with the seven viewpoints of Rozanski and Woods as a C4 model in the Structurizr DSL (REQ 37f868d0-a671-4a02-8316-0a46c52b3007; QA 850d1d09-40af-480b-b716-33295a157159, 0.0110). The architecture model is `architecture/workspace.dsl`; each view below is exported from it. The decisions of the project lead for this concept are in the feature plan feat-110-task-19-realisation-concept (Decisions Made, 2026-12-25); the points that are not decided are in the section Open Points.

Status: draft of 2026-12-25 for the session with the product owner on 2026-12-29; changed on 2026-12-26 after his written answers of 2026-12-25 to QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0010 to 7.0020) and his comment on PR #115. Spike B (PR #88) is merged; the data model (PR #56), the threat model (PR #46) and the weighted scoring (PR #44) are not merged yet.

## Sources

- System context: TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d (interfaces I1 to I9) and the C4 view VP01.
- How SpecVwr reads the docs: spike A (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc; "A1 light", decided by the product owner in the review of PR #72), spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88), DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (accepted, PR #44).
- Proof of concept and comparison of the variants: TXT 57546c95-4db4-4221-abaf-336607ce7b5e, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1.
- Data model of the docs index: TXT 30490230-e764-49f3-acf1-45e597223d25 (PR #56).
- Threat model: TXT 1d93c08a-effd-4bda-9277-385b80143147 (PR #46).
- Weighted scoring: TXT b048e07f-429c-4cbb-81f0-70080b62c52c, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B1) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C1) (PR #44).
- Answers of the product owner of 2026-12-25: QA 04c20099-b200-46ad-a919-2e82f8b10f70.
- Mapping of the viewpoints to C4 views: the Architecture Model of SpecMgr (document 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr, section 8.1, a draft of the product owner), as for VP01 (feature feat-41-task-5-system-context), and goes beyond it for VP03 and VP07 (section 8.1: VP03 has no native construct, ownership and flow need another model; the installation and the configuration management of VP07 go into the text). Each viewpoint has its own view (decided by the project lead on 2026-12-25).

## Layer Model

SpecVwr has five layers. A layer calls only the layer directly below it; the answers go back up. The components of each layer are in the views of the Development viewpoint (VP05); this diagram shows only the layers (decided by the project lead on 2026-12-25, because a component view of Structurizr shows the components of one container only).

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false
skinparam defaultTextAlignment center
skinparam rectangle {
  RoundCorner 0
}
rectangle "**TUI part**\nkeys, table, search, filter, sort, paging,\ndoc view, clipboard; shows only what it gets" as tui
rectangle "**RPC**\nRPC specvwr between the TUI part and the server part,\nper location, over 127.0.0.1" as rpc
rectangle "**Server part**\ndocs folder, cleaning of each value, logs" as srv
rectangle "**Docs index**\nin memory only, built each time the view is opened;\nreferences and findings" as idx
rectangle "**File system**\nreads the docs read-only (A1 light)" as fs
tui -down-> rpc : calls
rpc -down-> srv : calls
srv -down-> idx : calls
idx -down-> fs : calls
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![Layer model of SpecVwr](../../../img/f66c44fd-04ff-424d-8a9d-dd6726404988-realisation-concept-of-specvwr.svg)

| Layer | Container | Responsibility | Source |
|---|---|---|---|
| TUI part | TUI part | Keyboard-only use; the table with search, filter, sort and paging over all rows of the selected language; the doc view; the copy of the UUID. It shows only what it gets through the RPC. | REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7, REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 0e5b76b5-a109-4b53-8339-e25586372c77; QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 7.0010; project lead, 2026-12-25 (search, filter, sort and paging in the TUI part) |
| RPC | both | The RPC `specvwr` of OpenCode, registered per location; the TUI part passes its location and retries on `rpc.unavailable`; the server part checks that a requested path stays in the docs folder. | TXT 096aa39b, I2; GitHub issue #48, PR #85 |
| Server part | Server part | Finds the docs folder, has the index built, cleans each value before it goes into an answer or into a log, and writes the logs. A3 (`specmgr lint` in the background) is in Vnext. | REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f; QA 9b4d0dec, 7.0010; threat model T01, T14, T22; REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 3d8e233b-3b28-4210-be16-974a0ca703e8; QA 04c20099, 0.0010 |
| Docs index | Server part | The docs, their language variants, the references and the findings, in memory only; built each time the user opens the view. | TXT 30490230; UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1 |
| File system | Server part | Lists and reads the files read-only; reads the frontmatter, the title and the references of the fixed part of the format ("A1 light"). | TXT 7abbcc52, TXT 7b899d46; REQ c2f70569-d631-49ed-8d81-060b5e4334f4 |

Confirmed by the product owner on 2026-12-25 (QA 04c20099, 7.0010): the layer model is a PlantUML diagram beside the C4 views. For the system context, the product owner chose to keep only the C4 view and to drop the PlantUML context diagram ("C4 only", QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050); the layer diagram shows the layers, not the components, so it does not repeat a C4 view.

## Architecture Model and Views

The model is `architecture/workspace.dsl`. Each view has the property `viewpoint` (convention of the Architecture Model 30983f27, section 8.4). The views are exported with `scripts/export-architecture-view.sh <view-key> <output.svg>` (Structurizr CLI 2026.10.26, format `plantuml/structurizr`, then PlantUML 1.2026.10, both in containers without network; accepted by the code owner, QA 1e1a7781, 7.0030) and stored as svg documents with the specmgr tool `adopt_svg`. This answers the note "Open: the export path" of REQ 37f868d0. Dashed lines are optional relationships.

| Viewpoint | View key | SVG |
|---|---|---|
| VP01 Context | `VP01-SystemContext` | SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 |
| VP02 Functional | `VP02-Containers` | SVG 8ac1e2c3-f642-476e-b4e2-5cf796cdffb3 |
| VP02 Functional | `VP02-Components-TuiPart` | SVG d7cbf6e7-2267-4d75-bcf5-6d6383da39ee |
| VP02 Functional | `VP02-Components-ServerPart` | SVG 459cdb35-53d6-4a8b-90b8-e7d759d9bbec |
| VP03 Information | `VP03-InformationFlow` | SVG 112ccbba-9f34-4146-a1aa-e0c2c6c80df9 |
| VP04 Concurrency | `VP04-OpenView` | SVG df159a2d-396b-4bbb-a977-aeae4ba6939c |
| VP05 Development | `VP05-Modules-TuiPart` | SVG 4744a8a9-7805-41fe-8ed8-4054647c81cc |
| VP05 Development | `VP05-Modules-ServerPart` | SVG 5f7d1fa5-eb22-4ee6-aa99-79113c71b2c7 |
| VP06 Deployment | `VP06-Deployment-Local` | SVG 8fcf1845-d6bc-411a-ba12-d87c64fb607e |
| VP06 Deployment | `VP06-Deployment-Containers` | SVG 1105270f-adc3-48e4-ae5f-1688eed8c5f2 |
| VP07 Operational | `VP07-Operational` | SVG 50ba7cb1-3d5d-49a9-85e7-a952ec525c54 |

Two rules of the model keep the views consistent:

- The relationships of the software systems are defined before those of the containers and components, so that Structurizr adds no implied relationships with other descriptions (feat-41).
- The relationships of the information flow (VP03) and of the libraries (VP05) are defined after `!impliedRelationships false`, so that they do not change VP01 and VP02. After the change of 2026-12-25, the export of VP01 was byte-identical to SVG fb7905c6 (without the title and the metadata block of `adopt_svg`); on 2026-12-26 all eleven views were exported again (see VP01).

## VP01 Context

The system context is TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d with its C4 view; this concept does not repeat it. Since 2026-12-25 the model also has the relationships of the server part to the `.env` file, the log files and the log server on the container level (TXT 096aa39b, I4, I8, I9; QA 9b4d0dec, 7.0010); VP01 does not change for them, because it shows SpecVwr as one software system. On 2026-12-26, VP01 changed: the specmgr CLI and its relationships left the model, because SpecVwr calls it only with A3, which is in Vnext (QA 04c20099, 0.0010; comment of the product owner on PR #115), and the relationship to the docs folder says "A1 light". VP01 also shows OpenCode "Tested with 2.6.6" (PR #116). Interface I5 of TXT 096aa39b is therefore not in the first version.

![C4 system context view of SpecVwr](../../../svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-system-context-of-specvwr-c4-context-viewpoint-vp01.svg)

## VP02 Functional

SpecVwr is an OpenCode 2 plugin with two containers (REQ c61eb452-905b-4133-87f2-ce2aca714e52; TXT 57546c95):

- The TUI part runs in the terminal user interface of OpenCode. It has the keys and commands, the table view (C1, the OpenTUI TextTable, with the own cleaning of each cell; C2 the fallback; DEC 1a22ba00-985c-4094-a65f-aa224ba28876), the row query (search, filter, sort and paging of all rows of the selected language), the doc view and the copy of the UUID, and the RPC client.
- The server part runs in the server of OpenCode, which loads it lazily. It has the RPC handler, the docs service, the docs folder resolver, the text cleaning, the logger, the index builder (B1, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f), the reference extractor, the findings, the reader "A1 light" and the file access.

The server part reads everything (the docs, the `.env` file and the configuration) and writes the logs; the TUI part only shows what it gets through the RPC (product owner, QA 9b4d0dec, 7.0010). The server part sends all rows of the selected language; the TUI part searches, filters, sorts and pages them, as task 27 of the project plan words it and, for the load of all rows and the paging, as in the proof of concept (decided by the project lead on 2026-12-25; confirmed by the product owner on 2026-12-25, QA 04c20099, 1.0040). The server part cleans each value before it goes into an answer, so that the cleaning against Markdown injection is in one place (QA 9b4d0dec, 7.0010, proposal; threat model T01, T22).

Functional design: the docs service is the only entry of the RPC handler, so that each layer calls only the layer below it (decided by the project lead on 2026-12-25). No component writes to the docs folder (REQ c2f70569; DEC 55a9631b-a606-4bcb-9c98-964b47fb3053). There is no interface to the AI model (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).

![Containers of SpecVwr](../../../svg/en/8a/8ac1e2c3-f642-476e-b4e2-5cf796cdffb3-containers-of-specvwr-c4-functional-viewpoint-vp02.svg)

![Components of the TUI part](../../../svg/en/d7/d7cbf6e7-2267-4d75-bcf5-6d6383da39ee-components-of-the-tui-part-c4-functional-viewpoint-vp02.svg)

![Components of the server part](../../../svg/en/45/459cdb35-53d6-4a8b-90b8-e7d759d9bbec-components-of-the-server-part-c4-functional-viewpoint-vp02.svg)

The component views of VP02 also show the layers as groups: the PlantUML export of Structurizr 2026.10.26 does not hide groups for one view. VP02 shows the components with the external systems; VP05 shows them with the libraries.

## VP03 Information

The structure of the data is the data model of the docs index, TXT 30490230-e764-49f3-acf1-45e597223d25 (Doc, Variant, Reference, Finding; B1, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f); this concept refers to it and does not describe it again (decided by the project lead on 2026-12-16, issue #5). C4 has no native construct for the concerns of the information viewpoint, also not for the flow (Architecture Model 30983f27, section 8.1; the concerns in section 4.1); the view `VP03-InformationFlow` shows the flow of the data, with the data on the arrows, and goes beyond section 8.1 (decided by the project lead on 2026-12-25; confirmed by the product owner on 2026-12-25, QA 04c20099, 7.0020).

- Ownership: the docs belong to the project; only the SpecMgr MCP server creates and changes them (DEC 55a9631b). SpecVwr has no data of its own and writes only logs (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060, 6.0110).
- Retention: the docs index is in memory only, is never written to the disk, and is built again each time the user opens the view (TXT 30490230; UC 72ed8ae2, step 1). So there is no stored data to migrate or to back up.
- Identifiers: the key of a variant is its path, because two files can have the same UUID and language (TXT 30490230).
- Logs: ids, counts and errors, no doc content (threat model T13, T14; REQ 3d8e233b-3b28-4210-be16-974a0ca703e8, PR #46; QA 04c20099, 6.0030).

![Information flow of SpecVwr](../../../svg/en/11/112ccbba-9f34-4146-a1aa-e0c2c6c80df9-information-flow-of-specvwr-c4-information-viewpoint-vp03.svg)

## VP04 Concurrency

The view `VP04-OpenView` shows what happens when the user opens the SpecVwr view.

1. The user opens the view in the TUI part.
2. The TUI part calls the RPC with its location. OpenCode loads the server part lazily, so the first call after a start can fail with `rpc.unavailable`; the TUI part retries (TXT 096aa39b, I2).
3. The server part finds the docs folder (REQ e445fab2).
4. The server part lists and reads the files: each file on its own, so that one file that cannot be read does not stop the others, and a limited number at the same time, so that a large docs folder does not reach the limit of open files (spike B, TXT 7b899d46, findings 12 and 15; review of the project lead, 2026-12-22). It builds the index.
5. The server part logs counts, times and errors.
6. The server part sends all rows of the selected language, cleaned, to the TUI part.

- The index is built again each time the view is opened, also when OpenCode keeps the server part loaded (UC 72ed8ae2, step 1; product owner, 2026-12-20, PR #67). There is no refresh and no watch of the docs folder in the first version (QA 9b4d0dec, 1.0020).
- Times: spike B read the 3,345 files of the test set in 0.26 to 0.27 s warm and 2.4 s cold on Windows and in 3.2 to 3.5 s in WSL 2 through `/mnt/c`; the first page must be shown within 20 s (REQ 316a93c5-4a82-4ebf-8937-36d731c36924). Search, filter and sort over all rows must show their first page within 7 s (REQ 10e41b79-c642-4adf-8fec-9f2060315680, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e); the proof of concept searched the index of the server part in 8 to 16 ms (B1; B2 2.5 to 5.9 ms), and the TUI part loaded all rows through the RPC in 0.3 to 1.2 s and built one page in 0.2 ms (TXT 57546c95).
- A3 is in Vnext (QA 04c20099, 0.0010), so the first version starts no other process; the rules for the `specmgr lint` calls (threat model T21) are kept in the threat model for Vnext.

![Opening the SpecVwr view](../../../svg/en/df/df159a2d-396b-4bbb-a977-aeae4ba6939c-opening-the-specvwr-view-c4-concurrency-viewpoint-vp04.svg)

## VP05 Development

- Module organisation: one npm package with the TUI part and the server part (REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82; the proof of concept has both in `poc/specvwr-poc`). The components are grouped by the layers of the layer model.
- Common processing: the text cleaning (threat model T01, T02, T14, T22), the logging with OpenTelemetry (REQ aac19c4e), and the difference between an error of the setup (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd) and a warning of one doc (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937).
- Libraries: `@opencode/plugin` (a peer dependency, given by OpenCode), OpenTUI (given by OpenCode) and `yaml` 2.9.1 (pinned exactly, no dependencies), after spike B (TXT 7b899d46, finding 1). How the package ships `yaml` is task 31 of the project plan (threat T11). A library for OpenTelemetry is not chosen; `bun:sqlite` is not needed, because the index uses B1 (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f).
- Standards: TypeScript; an SPDX header in each source file (REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319); 99 % line coverage (QA 850d1d09, 0.0110); the test concept is task 25 of the project plan.
- Codeline: topic branches from `dev`, pull requests with the approval of a second person, Conventional Commits, and the CI gates of the `justfile` (AGENTS.md; REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024).

![Modules of the TUI part by layer](../../../svg/en/47/4744a8a9-7805-41fe-8ed8-4054647c81cc-modules-of-the-tui-part-by-layer-c4-development-viewpoint-vp.svg)

![Modules of the server part by layer](../../../svg/en/5f/5f7d1fa5-eb22-4ee6-aa99-79113c71b2c7-modules-of-the-server-part-by-layer-c4-development-viewpoint.svg)

## VP06 Deployment

- Runtime platform: OpenCode 2 on Windows 11 or Linux, the version that is current at the release (QA 9b4d0dec, 3.0010; REQ c61eb452); OpenCode runs the plugin in Bun (TXT 57546c95). The Linux test machine is WSL 2 (TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77).
- Environment "Local": both parts in OpenCode on the computer of the user.
- Environment "Containers": the TUI part and the server part in two containers on the same computer; the RPC between them goes over 127.0.0.1 (product owner, QA 9b4d0dec, 7.0010).
- Network: none, except the optional log server (REQ 3667bb3a). Hardware: nothing special; spike B measured on Windows 11 (ARM64) and in WSL 2 (aarch64).
- The platform and the deployment practices are task 20 of the project plan (session on 2026-12-29).

![Deployment on the computer of the user](../../../svg/en/8f/8fcf1845-d6bc-411a-ba12-d87c64fb607e-deployment-on-the-computer-of-the-user-c4-deployment-viewpoi.svg)

![Deployment in two containers](../../../svg/en/11/1105270f-adc3-48e4-ae5f-1688eed8c5f2-deployment-in-two-containers-c4-deployment-viewpoint-vp06.svg)

## VP07 Operational

- Installation and upgrade: OpenCode installs the public SpecVwr package from the npm registry with a pinned version (TXT 096aa39b, I7; QA f1070db2, 6.0100; REQ 4234b4d7). After a change of the plugin code, OpenCode kept the old code until its service was stopped and started (spike B, finding 7); the user guide must say this. No specmgr is installed for SpecVwr, because A3 is in Vnext (QA 04c20099, 0.0010 and 6.0020).
- Configuration: `SPECMGR_DOCS_DIR` from the environment, else from the first `.env` file upward from the location, else `docs` (REQ e445fab2); `SPECVWR_LOG_DIR` and the switch and the address of the log server only from the environment of the process or the configuration of the user, never from a `.env` file in the repository (product owner, 2026-12-20, threat model T17, T18; PR #46). An unusable setup gives an error (REQ 31d2ae86).
- Monitoring: the log file is on by default, the log server only when the user switches it on (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b); one `.gitignore` entry keeps the log files out of a repository (REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d).
- Backup, restore and data migration: not needed, because SpecVwr stores no data (VP03).
- Support and publishing rights: tasks 20 and 43 of the project plan (fixes for the current and the previous version, REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480).

![Operation of SpecVwr](../../../svg/en/50/50ba7cb1-3d5d-49a9-85e7-a952ec525c54-operation-of-specvwr-c4-operational-viewpoint-vp07.svg)

## Open Points

Answered by the product owner on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70), and taken over in this concept and in the model on 2026-12-26:

- 0.0010: A3 is in Vnext. The lint runner, the specmgr CLI and their relationships left the model; T09 and T21 are in the section "Not in the First Version" of the threat model.
- 0.0030 and 1.0010: B1 for the docs index (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f).
- 0.0040: C1 with the cleaning of each cell; C2 is the fallback (DEC 1a22ba00-985c-4094-a65f-aa224ba28876).
- 1.0020: a line break between the type and the UUID counts as a space within one paragraph or list item; the reference extractor follows it (REQ 87389da8-30de-42ef-929c-1fac77c9dea4).
- 1.0030: an unsupported format version is a warning of the doc (findings), not an error of the setup (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd).
- 1.0040: the server part sends all rows; the TUI part searches, filters, sorts and pages them (as decided by the project lead).
- 6.0010 to 6.0040: the threat model with its REQs and RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5 (PR #46).
- 7.0010 and 7.0020: the layer model as a PlantUML diagram, and the mapping of the seven viewpoints to the eleven C4 views, as proposed.

Other open points:

- PRs #44, #46 and #56 are not merged.
- TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d (system context) still lists interface I5, the specmgr CLI call (A3), which is in Vnext; its own work unit changes it.
- Questions for the server part (task 26) from spike B: the `.env` format and the differences to specmgr when the docs folder is found (findings 10 and 11), the id of a doc whose frontmatter cannot be read (finding 13).
- A gate that checks the exported views against the model comes with task 24 of the project plan (AGENTS.md).
- The Architecture Model 30983f27 of SpecMgr, whose mapping this concept follows, is a draft (QA 04c20099, 7.0020).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-26 18:50:24.000Z - After the answers of the product owner

After the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70) and his comment on PR #115: A3 is in Vnext, so the lint runner, the specmgr CLI and their relationships left the model and the layer diagram; the index builder uses B1 and the table view C1 with C2 as the fallback; 1.0040, 7.0010 and 7.0020 are confirmed. All eleven views are exported again and stored with `adopt_svg` under their ids; this also brings the text "Tested with 2.6.6" of PR #116 into VP02, VP06 and VP07. VP01 changed, because the specmgr CLI left it. The section Open Points lists the answers.

### 2026-12-25 11:58:49.000Z - Five facts corrected (QA 04c20099, 1.0040, 7.0010, 7.0020)

Decided by the project lead on 2026-12-25, after the check of the facts of questions 1.0040, 7.0010 and 7.0020 of QA 04c20099-b200-46ad-a919-2e82f8b10f70: the times of the proof of concept in VP04 (the search ran in the index of the server part; the TUI part loaded all rows and paged them; TXT 57546c95-4db4-4221-abaf-336607ce7b5e), the answer "C4 only" of the product owner in the layer model (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050), the views of VP03 and VP07 that go beyond section 8.1 of the Architecture Model 30983f27 (Sources and VP03), and the part of the proof of concept in VP02.

### 2026-12-25 11:07:31.000Z - Reviewed by the project lead; questions for the product owner

The project lead reviewed the concept and the views on 2026-12-25 and accepted them without changes. The decisions that the product owner confirms are questions 1.0040, 7.0010 and 7.0020 of QA 04c20099-b200-46ad-a919-2e82f8b10f70 (decided by the project lead on 2026-12-25); the section Open Points cites them.

### 2026-12-25 10:12:39.000Z - Created

Draft for the session with the product owner on 2026-12-29, written after the decisions of the project lead of 2026-12-25 (feature feat-110-task-19-realisation-concept). Not yet reviewed by the project lead.
