---
classification: null
created: '2026-11-30T20:11:13.954+01:00'
id: 096aa39b-899c-4bbc-905a-3f3ed160b56d
status: draft
type: txt
updated: '2026-12-26T20:12:58.733+01:00'
version: 1.0.0
---

# System Context of SpecVwr

<!-- Context and boundary of the first version of SpecVwr (competency a1.3; task 5 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). P0 version, made from the interview answers and the maintainer meeting of 2026-12-06; updated after the proof of concept (feature feat-41-task-5-system-context, GitHub issue #41) and then reviewed with the maintainer (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9). The diagram is the C4 system context view of the architecture model (architecture/workspace.dsl), exported locally (never on a public server) with scripts/export-architecture-view.sh. -->

This document shows the system context of the first version of SpecVwr: the users, the neighbour systems, the interfaces between them, and what is inside and outside the system boundary. It is made from the interviews (QA 850d1d09-40af-480b-b716-33295a157159), the maintainer meeting of 2026-12-06, the decisions in docs/dec/, and the results of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and of the assessment of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). SpecVwr reads the docs directly in the form "A1 light" (DEC d2b567df-ca4d-499b-b1c5-b9420659df25; product owner, 2026-12-20, review of PR #72; confirmed on 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010). This version was reviewed with the maintainer on 2026-12-18; the answers are in QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6.

## Context Diagram

The system context is the C4 system context view in the Structurizr DSL, the first view of the architecture model (REQ 37f868d0-a671-4a02-8316-0a46c52b3007, Context viewpoint VP01 of Rozanski and Woods). The workspace is `architecture/workspace.dsl`; the view is exported locally with `scripts/export-architecture-view.sh VP01-SystemContext <output.svg>` (Structurizr CLI and PlantUML in containers without network) and stored as SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 with the specmgr tool `adopt_svg`. A C4 system context view shows SpecVwr as one software system; its TUI part and server part are containers in the model and appear in the container view of the Functional viewpoint (VP02, task 19 of the project plan); until then, the section Interfaces names them. Dashed lines are optional relationships.

The relationships to `.env`, the log files and the log server start at SpecVwr in this view. In SpecVwr, the server part reads everything: the docs, the `.env` file and the configuration, and it writes the logs; the TUI part only shows what it gets through the RPC (product owner, review of 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 7.0010). The container view (task 19 of the project plan) shows this with the parts.

Until 2026-12-17 this TXT also had the same context as a PlantUML diagram. The product owner decided to keep only the C4 view, so that one context is not kept in two diagrams (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0050).

![C4 system context view of SpecVwr](../../../svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-system-context-of-specvwr-c4-context-viewpoint-vp01.svg)

## Interfaces

| No. | From | To | What goes over the interface | Source |
|---|---|---|---|---|
| I1 | User | SpecVwr (TUI part) | keyboard input only; table, doc view, warnings, errors and markers in the terminal | QA 0.0020, 1.0020, 1.0030, 4.0030; REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 |
| I2 | OpenCode 2 | SpecVwr | plugin API (`Plugin.define`, `ctx.options`) for the server part and the TUI part, TUI API; the TUI part calls the server part through the RPC `specvwr`, which is registered per location (folder), so the TUI part passes its location; OpenCode loads the server part lazily, so the first call after a start can fail with `rpc.unavailable` and the TUI part retries; the event `filesystem.changed` and the note when the docs on disk changed are in Vnext, not in the first version (REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d; QA 9b4d0dec, 1.0020). SpecVwr supports the OpenCode version that is current at the release (QA 9b4d0dec, 3.0010). Tested with OpenCode 2.5.1 (proof of concept, task 13) and 2.6.6 (spike B, TXT 7b899d46-8d99-465b-bbd2-f060d635b532) on Windows and in WSL 2 | QA 7.0010, 3.0060; QA 9b4d0dec, 1.0020, 3.0010; REQ c61eb452-905b-4133-87f2-ce2aca714e52; TXT 57546c95-4db4-4221-abaf-336607ce7b5e |
| I3 | SpecVwr (server part) | docs folder | A1 light (DEC d2b567df-ca4d-499b-b1c5-b9420659df25): read the Markdown docs and the frontmatter of the SVG docs of the supported types, including the language folders; structured references and UUIDs in the free text. The proof of concept read and parsed 3,285 docs in about 190 ms on Windows and 25 ms in WSL 2 | QA 1.0010, 3.0010, 3.0040; REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994; TXT 57546c95-4db4-4221-abaf-336607ce7b5e, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 |
| I4 | SpecVwr (server part) | .env | read SPECMGR_DOCS_DIR from the environment, else from the first .env file upward from the location directory of OpenCode, else docs, as SpecMgr does when OpenCode starts it (REQ e445fab2, note of 2026-12-20, with its known limits); no plugin option; an error when the setup is not usable. SpecVwr does not take the docs folder from the SpecMgr MCP server (spike A, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc; product owner, 2026-12-20) | QA 3.0010; QA 9b4d0dec, 1.0010, 7.0010; REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd |
| I5 | SpecVwr (server part) | specmgr CLI | Not in the first version: A3 is in Vnext (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010), so VP01 has no specmgr CLI (PR #115). Kept for Vnext: one `specmgr lint` call for one doc, in the background; SpecVwr shows the doc at once and adds the result as a warning when it arrives (one call takes about 5.4 s on Windows, 12.5 s for the first call, and 1.3 s in WSL 2). SpecVwr sets `PYTHONUTF8=1`, calls specmgr in the parent folder of the docs folder, and needs specmgr with the extra `[mcp]`. In production, a pinned specmgr must be installed beforehand, because `uvx` cannot download behind the network isolation (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). A2 (read all docs through the CLI) is not suitable with specmgr 0.40.0 (GitHub issue #37). SpecVwr must not start a second SpecMgr instance (no MCP server as a child process) | QA 3.0060; DEC d2b567df-ca4d-499b-b1c5-b9420659df25; TXT 57546c95-4db4-4221-abaf-336607ce7b5e, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 |
| I6 | SpecVwr (TUI part) | clipboard | the UUID of a doc | QA 1.0050; REQ 0e5b76b5-a109-4b53-8339-e25586372c77 |
| I7 | npm registry | OpenCode | installation of the public SpecVwr package with a pinned version; version 1 is installed from the public npm registry only | QA 7.0020; QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100; REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 |
| I8 | SpecVwr (server part) | log files | the logs (OpenTelemetry) in the folder from the environment variable `SPECVWR_LOG_DIR` (QA 9b4d0dec, 6.0010), else in the current working directory; on by default (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 6.0020); one `.gitignore` entry keeps them out of a repository | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d |
| I9 | SpecVwr (server part) | log server | the logs over the network (OTel export), only when the user switches this on (off by default); independent of I8 | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b |

The TUI part and the server part can run in different containers on the same computer; the RPC between them still goes over 127.0.0.1 (product owner, 2026-12-18, QA 9b4d0dec, 7.0010). There is no interface from SpecVwr to the AI model. The only interface to a system outside the local computer is I9, the optional log server (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).

## System Boundary

Inside the boundary (SpecVwr is responsible):

- read and show the docs in a table, with search, filter, sort, paging, languages, and the outgoing and incoming references (structured and in the free text);
- show warnings for invalid docs and missing references, an error when the setup is not usable, a row marked "unsupported type" for a doc of an unknown type, and a neutral marker for a reference to an ADR, FEAT or SYSRS (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd, REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9, REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f);
- copy the UUID of a doc;
- show the doc content and each cell of the table without Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65); the OpenTUI TextTable does not filter escape sequences, so SpecVwr cleans each cell itself (TXT 57546c95-4db4-4221-abaf-336607ce7b5e);
- write its logs to a local file and, if switched on, send them to a log server (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b).

Outside the boundary (other systems are responsible):

- create, change and validate docs: SpecMgr MCP server (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053, REQ c2f70569-d631-49ed-8d81-060b5e4334f4); in the first version SpecVwr does not call specmgr; asking the specmgr CLI for the validation result of one doc (I5, A3) is in Vnext;
- the chat and the AI model: OpenCode and the AI model provider. SpecVwr sends no data to them; it is an OpenCode plugin, not an MCP server, and has no tools for the AI model (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, QA 6.0030);
- the doc format: specmgr maintainer (QA 3.0020);
- the log server and who may read the logs;
- which docs a user may see: the rights of the logged-in user (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0070);
- ADRs, FEATs and SYSRSs, the OpenCode desktop interface (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a, DEC 31ec07ed-0384-4379-94a2-9bafd9cc291a).

## Open Points

None in the first version.

Answered on 2026-12-20 and 2026-12-25 (product owner):

- How SpecVwr reads the docs: "A1 light" (DEC d2b567df-ca4d-499b-b1c5-b9420659df25; review of PR #72); A3 is in Vnext, and A2 stays excluded (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010); the docs index uses B1 (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f; 0.0030). Whether specmgr gets a JSON command is still GitHub issue #37; it does not change the first version.
- Where SpecVwr takes the docs folder from: `SPECMGR_DOCS_DIR` from the environment, else from the first `.env` file upward, else `docs`, with no plugin option; SpecVwr does not take it from the SpecMgr MCP server (spike A, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc; REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f; see I4).

Answered in the review of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6): the server part reads everything and writes the logs (7.0010; I4, I8, I9); the event `filesystem.changed` and the note when the docs on disk changed are in Vnext (1.0020); SpecVwr supports the OpenCode version that is current at the release (3.0010; REQ c61eb452-905b-4133-87f2-ce2aca714e52); the log folder comes from `SPECVWR_LOG_DIR` (6.0010; REQ 83ba66d1-a64a-4537-96b7-93f862930d1b), the log file is on and the logging over the network is off by default (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-26 19:12:41.000Z - A1 light decided, I5 in Vnext

After the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010, 0.0030) and PR #115, which removes the specmgr CLI from VP01 (feature feat-130-system-context-after-a1-light, GitHub issue #130): the intro and I3 say "A1 light" (DEC d2b567df); I5 (A3) is not in the first version, also in the system boundary; the two open points are answered.

### 2026-12-25 12:55:00.000Z - OpenCode 2.6.6

Interface I2 and the C4 view VP01 (SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1, exported again from `architecture/workspace.dsl`) name OpenCode 2.6.6, the version of spike B and of the install script since 2026-12-21 (GitHub issue #114, feature feat-114-opencode-2-6-6-leftovers).

### 2026-12-18 19:35:00.000Z - Reviewed with the maintainer

Review of the system context with the product owner (the specmgr maintainer) on 2026-12-18, task 5 of the project plan and task 21 of TSK 99136108 (agenda: comment of the product owner on PR #42 of 2026-12-17 14:16Z; answers in QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, recorded by the project lead in the meeting). Recorded here by the project lead: the server part reads everything and writes the logs (I4, I8, I9); the TUI part and the server part can run in containers on the same computer, the RPC still goes over 127.0.0.1; `filesystem.changed` and REQ d86aa7cc are in Vnext; the current OpenCode version at the release; `SPECVWR_LOG_DIR`. The source of the docs folder, open after the review, was decided after spike A on 2026-12-20 (I4; TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc). The C4 view shows SpecVwr as one software system; after the review, its relationships no longer show the event `filesystem.changed` (Vnext), and the log file is on by default (changed by the product owner on 2026-12-20, review of PR #42).

### 2026-12-17 12:04:00.000Z - C4 view only, model at a permanent path

Changed by the product owner after the review of PR #42 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0030 to 7.0050): the PlantUML diagram and its SVG are removed; the C4 system context view is the only context diagram. The architecture model moved from the feature folder to `architecture/workspace.dsl`, and the export script to `scripts/export-architecture-view.sh` (with the view key as an argument). The export through `plantuml/structurizr` is accepted by the code owner; AGENTS.md is changed in GitHub issue #50.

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
