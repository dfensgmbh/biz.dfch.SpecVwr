---
classification: null
created: '2026-11-30T20:11:13.954+01:00'
id: 096aa39b-899c-4bbc-905a-3f3ed160b56d
status: draft
type: txt
updated: '2026-12-16T17:52:00.000+01:00'
version: 1.0.0
---

# System Context of SpecVwr

<!-- Context and boundary of the first version of SpecVwr (competency a1.3; task 5 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). P0 version, made from the interview answers and the maintainer meeting of 2026-12-06; updated after the proof of concept (feature feat-41-task-5-system-context, GitHub issue #41) and then reviewed with the maintainer (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9). The PlantUML diagram is rendered locally (never on a public PlantUML server) to docs/img/ with scripts/render-diagrams.sh. -->

This document shows the system context of the first version of SpecVwr: the users, the neighbour systems, the interfaces between them, and what is inside and outside the system boundary. It is made from the interviews (QA 850d1d09-40af-480b-b716-33295a157159), the maintainer meeting of 2026-12-06, the decisions in docs/dec/, and the results of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and of the assessment of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). How SpecVwr reads the docs is recommended, not decided: DEC d2b567df-ca4d-499b-b1c5-b9420659df25 is still a draft. This version is reviewed with the maintainer.

## Context Diagram

```plantuml
@startuml
title System Context of SpecVwr (first version, after the proof of concept)
left to right direction

actor "Business analyst" as BA
actor "Architect" as AR
actor "Tester" as TE
actor "specmgr maintainer" as MA

rectangle "Local computer (Linux or Windows)" {
  rectangle "OpenCode 2 (TUI; tested with 2.5.1)" as OC
  rectangle "SpecVwr (OpenCode 2 plugin)" as SV {
    component "TUI part" as TUI
    component "Server part" as SRV
  }
  folder "SpecMgr docs folder (Markdown and SVG docs)" as DOCS
  file ".env (SPECMGR_DOCS_DIR)" as ENV
  component "specmgr CLI (Python)" as CLI
  component "SpecMgr MCP server" as SM
  component "Clipboard" as CB
  file "Log files (folder from an environment variable, else the current folder)" as LOG
}

cloud "AI model provider" as AI
cloud "npm registry (public package)" as REG
cloud "Log server (OTel, optional)" as LS

BA --> TUI : uses with the keyboard
AR --> TUI : uses with the keyboard
TE --> TUI : uses with the keyboard
OC --> TUI : hosts (TUI API)
OC --> SRV : hosts (plugin API), loads it lazily
OC ..> SRV : event filesystem.changed (candidate)
TUI --> SRV : RPC specvwr, per location
SRV --> DOCS : reads the docs (read-only), A1 (recommended)
SRV ..> CLI : specmgr lint for one doc, in the background, optional (A3)
CLI --> DOCS : reads and validates the docs
SV --> ENV : reads SPECMGR_DOCS_DIR
SM --> DOCS : creates and changes docs (only system)
TUI --> CB : copies the UUID of a doc
SV --> LOG : writes logs (OTel), if switched on
SV ..> LS : sends logs (OTel), if switched on
OC --> AI : chat content (no doc content from SpecVwr)
REG --> OC : installs SpecVwr
MA ..> DOCS : defines the doc format
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![System context of SpecVwr](../../../img/096aa39b-899c-4bbc-905a-3f3ed160b56d-system-context-of-specvwr.svg)

The arrows to `.env`, the log files and the log server start at SpecVwr, not at one of its parts: the proof of concept did not show which part does this (see Open Points).

### C4 System Context View (Context Viewpoint VP01)

The same context as a C4 system context view in the Structurizr DSL, the first view of the architecture model (REQ 37f868d0-a671-4a02-8316-0a46c52b3007, Context viewpoint VP01 of Rozanski and Woods). The workspace is `.specmgr/feat/feat-41-task-5-system-context/workspace.dsl`; it is exported locally with `.specmgr/feat/feat-41-task-5-system-context/bin/100.100-01-export-system-context.sh` (Structurizr CLI and PlantUML in containers without network) and stored as SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 with the specmgr tool `adopt_svg`. A C4 system context view shows SpecVwr as one software system; its TUI part and server part are containers in the model and appear in the container view of the Functional viewpoint (VP02, task 19 of the project plan). Dashed lines are optional relationships. Both diagrams show the same context; a change goes into both.

![C4 system context view of SpecVwr](../../../svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-system-context-of-specvwr-c4-context-viewpoint-vp01.svg)

## Interfaces

| No. | From | To | What goes over the interface | Source |
|---|---|---|---|---|
| I1 | User | SpecVwr (TUI part) | keyboard input only; table, doc view, warnings, errors and markers in the terminal | QA 0.0020, 1.0020, 1.0030, 4.0030; REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 |
| I2 | OpenCode 2 | SpecVwr | plugin API (`Plugin.define`, `ctx.options`) for the server part and the TUI part, TUI API; the TUI part calls the server part through the RPC `specvwr`, which is registered per location (folder), so the TUI part passes its location; OpenCode loads the server part lazily, so the first call after a start can fail with `rpc.unavailable` and the TUI part retries; the event `filesystem.changed` is a candidate for the note when the docs on disk changed (REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d, draft). Tested with OpenCode 2.5.1 on Windows and in WSL 2 | QA 7.0010, 3.0060; REQ c61eb452-905b-4133-87f2-ce2aca714e52; TXT 57546c95-4db4-4221-abaf-336607ce7b5e |
| I3 | SpecVwr (server part) | docs folder | A1 (recommended): read the Markdown docs and the frontmatter of the SVG docs of the supported types, including the language folders; structured references and UUIDs in the free text. The proof of concept read and parsed 3,285 docs in about 190 ms on Windows and 25 ms in WSL 2 | QA 1.0010, 3.0010, 3.0040; REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994; TXT 57546c95-4db4-4221-abaf-336607ce7b5e, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 |
| I4 | SpecVwr | .env | read SPECMGR_DOCS_DIR (default docs); an error when the setup is not usable | QA 3.0010; REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd |
| I5 | SpecVwr (server part) | specmgr CLI | A3 (optional): one `specmgr lint` call for one doc, in the background; SpecVwr shows the doc at once and adds the result as a warning when it arrives (one call takes about 5.4 s on Windows, 12.5 s for the first call, and 1.3 s in WSL 2). SpecVwr sets `PYTHONUTF8=1`, calls specmgr in the parent folder of the docs folder, and needs specmgr with the extra `[mcp]`. A2 (read all docs through the CLI) is not suitable with specmgr 0.40.0 (GitHub issue #37). SpecVwr must not start a second SpecMgr instance (no MCP server as a child process) | QA 3.0060; DEC d2b567df-ca4d-499b-b1c5-b9420659df25; TXT 57546c95-4db4-4221-abaf-336607ce7b5e, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 |
| I6 | SpecVwr (TUI part) | clipboard | the UUID of a doc | QA 1.0050; REQ 0e5b76b5-a109-4b53-8339-e25586372c77 |
| I7 | npm registry | OpenCode | installation of the public SpecVwr package with a pinned version; version 1 is installed from the public npm registry only | QA 7.0020; QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100; REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 |
| I8 | SpecVwr | log files | the logs (OpenTelemetry) in the folder from an environment variable, else in the current working directory; one `.gitignore` entry keeps them out of a repository | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d |
| I9 | SpecVwr | log server | the logs over the network (OTel export), only when the user switches this on; independent of I8 | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b |

There is no interface from SpecVwr to the AI model. The only interface to a system outside the local computer is I9, the optional log server (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).

## System Boundary

Inside the boundary (SpecVwr is responsible):

- read and show the docs in a table, with search, filter, sort, paging, languages, and the outgoing and incoming references (structured and in the free text);
- show warnings for invalid docs and missing references, an error when the setup is not usable, a row marked "unsupported type" for a doc of an unknown type, and a neutral marker for a reference to an ADR, FEAT or SYSRS (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd, REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9, REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f);
- copy the UUID of a doc;
- show the doc content and each cell of the table without Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65); the OpenTUI TextTable does not filter escape sequences, so SpecVwr cleans each cell itself (TXT 57546c95-4db4-4221-abaf-336607ce7b5e);
- write its logs to a local file and, if switched on, send them to a log server (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b).

Outside the boundary (other systems are responsible):

- create, change and validate docs: SpecMgr MCP server (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053, REQ c2f70569-d631-49ed-8d81-060b5e4334f4); SpecVwr may only ask the specmgr CLI for the validation result of one doc (I5, optional);
- the chat and the AI model: OpenCode and the AI model provider. SpecVwr sends no data to them; it is an OpenCode plugin, not an MCP server, and has no tools for the AI model (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, QA 6.0030);
- the doc format: specmgr maintainer (QA 3.0020);
- the log server and who may read the logs;
- which docs a user may see: the rights of the logged-in user (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0070);
- ADRs, FEATs and SYSRSs, the OpenCode desktop interface (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a, DEC 31ec07ed-0384-4379-94a2-9bafd9cc291a).

## Open Points

- How SpecVwr reads the docs (DEC d2b567df-ca4d-499b-b1c5-b9420659df25, draft): A1 is recommended, A3 is optional (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1); the weighted scoring with the maintainer on 2026-12-21 (task 14 of the project plan) decides the docs index (B1 or B2). A2 depends on the answer of the maintainer about a JSON command (GitHub issue #37).
- Which part of SpecVwr (server part or TUI part) reads the .env file and writes the logs (I4, I8, I9).
- The proof of concept took the docs folder from a plugin option (`docsDir`), not from the .env file; align this with REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, together with where SpecVwr looks for the .env file.
- Whether SpecVwr uses the event `filesystem.changed` for the note when the docs on disk changed (REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d, draft).
- The lowest OpenCode 2 version that SpecVwr supports (REQ c61eb452-905b-4133-87f2-ce2aca714e52); the proof of concept used 2.5.1.
- The name of the environment variable for the log folder, and which log output (file, network or both) is on by default (REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-16 16:52:00.000Z - C4 system context view (VP01)

Added the system context as a C4 system context view in the Structurizr DSL (Context viewpoint VP01), decided by the project lead: the workspace and the export script are in the feature folder of feat-41-task-5-system-context, the SVG is SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 (stored with `adopt_svg`). The PlantUML diagram stays. Exported with the Structurizr CLI 2026.10.26 (format `plantuml/structurizr`) and PlantUML 1.2026.10, both locally without network.

### 2026-12-16 16:25:00.000Z - Updated after the proof of concept

Updated with the results of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and the recommendation of the assessment of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1), decided by the project lead (feature feat-41-task-5-system-context, GitHub issue #41): SpecVwr is shown with its TUI part and its server part, which talk through the RPC `specvwr` per location; the server part reads the docs (A1, recommended) and may call `specmgr lint` for one doc in the background (A3, optional); the event `filesystem.changed` is a candidate for REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d; the boundary names the cleaning of the table cells. Open points updated. Diagram rendered again. The review with the maintainer follows (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9).

### 2026-12-09 07:30:00.000Z - REQ c4c064eb rejected

The product owner rejected REQ c4c064eb-3d97-442d-9d6a-a98790091728 (no tools for the AI model) in the review of PR #1: SpecVwr is an OpenCode plugin, not an MCP server. The text no longer refers to it; the diagram does not change.

### 2026-12-08 10:40:00.000Z - Interfaces from the CISO meeting

From the CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): new interfaces I8 (log files) and I9 (optional log server, the only interface to a system outside the local computer); I7 is the public npm registry only (no local folder in version 1); the boundary names the protection against Markdown injection and the logging. Diagram rendered again.

### 2026-12-07 12:58:00.000Z - P0 version after the maintainer meeting

Updated with the results of the maintainer meeting of 2026-12-06 and the review of PR #1: the SpecMgr MCP server is no longer an interface of SpecVwr (no second SpecMgr instance); the specmgr CLI is the second variant for reading the docs (I5); SVG docs, SYSRS, the public npm package, references in the free text, the setup error, unsupported types and neutral markers are added. This is the P0 version (task 5 of the project plan). It is updated after the proof of concept (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9) and then reviewed with the maintainer.

### 2026-11-30 21:05:00.000Z - Diagram rendered

The diagram is rendered locally to an SVG in docs/img/ and linked below the PlantUML block, so that it shows on GitHub. The diagram itself is unchanged.

### 2026-11-30 19:20:00.000Z - Created

Draft made from the interview answers and the decisions. Not rendered and not yet reviewed with the maintainer.
