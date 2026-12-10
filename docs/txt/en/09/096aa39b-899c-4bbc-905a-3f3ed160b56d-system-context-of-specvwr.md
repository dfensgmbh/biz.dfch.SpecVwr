---
classification: null
created: '2026-11-30T20:11:13.954+01:00'
id: 096aa39b-899c-4bbc-905a-3f3ed160b56d
status: draft
type: txt
updated: '2026-12-10T07:34:02.532+01:00'
version: 1.0.0
---

# System Context of SpecVwr

<!-- Context and boundary of the first version of SpecVwr (competency a1.3; task 5 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). P0 version, made from the interview answers and the maintainer meeting of 2026-12-06. Updated after the proof of concept (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9) and then reviewed with the maintainer. The PlantUML diagram is rendered locally (never on a public PlantUML server) to docs/img/ with scripts/render-diagrams.sh. -->

This document shows the system context of the first version of SpecVwr: the users, the neighbour systems, the interfaces between them, and what is inside and outside the system boundary. It is the P0 version, made from the interviews (QA 850d1d09-40af-480b-b716-33295a157159), the maintainer meeting of 2026-12-06 and the decisions in docs/dec/. How SpecVwr reads the docs (interface I5) is decided only after the proof of concept (DEC d2b567df-ca4d-499b-b1c5-b9420659df25); then this document is updated and reviewed with the maintainer.

## Context Diagram

```plantuml
@startuml
title System Context of SpecVwr (first version, P0 version)
left to right direction

actor "Business analyst" as BA
actor "Architect" as AR
actor "Tester" as TE
actor "specmgr maintainer" as MA

rectangle "Local computer (Linux or Windows)" {
  rectangle "OpenCode v2 (TUI)" as OC
  component "SpecVwr (plugin: server part and TUI part)" as SV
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

BA --> SV : uses with the keyboard
AR --> SV : uses with the keyboard
TE --> SV : uses with the keyboard
OC --> SV : hosts (plugin API, TUI, RPC)
SV --> DOCS : reads the docs (read-only), variant A
SV ..> CLI : short calls, variant B (decided after the proof of concept)
CLI --> DOCS : reads and validates the docs
SV --> ENV : reads SPECMGR_DOCS_DIR
SM --> DOCS : creates and changes docs (only system)
SV --> CB : copies the UUID of a doc
SV --> LOG : writes logs (OTel), if switched on
SV ..> LS : sends logs (OTel), if switched on
OC --> AI : chat content (no doc content from SpecVwr)
REG --> OC : installs SpecVwr
MA ..> DOCS : defines the doc format
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![System context of SpecVwr](../../../img/096aa39b-899c-4bbc-905a-3f3ed160b56d-system-context-of-specvwr.svg)

## Interfaces

| No. | From | To | What goes over the interface | Source |
|---|---|---|---|---|
| I1 | User | SpecVwr | keyboard input only; table, doc view, warnings, errors and markers in the terminal | QA 0.0020, 1.0020, 1.0030, 4.0030; REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 |
| I2 | OpenCode v2 | SpecVwr | plugin API (Plugin.define, ctx.options), TUI API, RPC between the server part and the TUI part | QA 7.0010, 3.0060; REQ c61eb452-905b-4133-87f2-ce2aca714e52 |
| I3 | SpecVwr | docs folder | variant A: read the Markdown docs and the frontmatter of the SVG docs of the supported types, including the language folders; structured references and UUIDs in the free text | QA 1.0010, 3.0010, 3.0040; REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994 |
| I4 | SpecVwr | .env | read SPECMGR_DOCS_DIR (default docs); an error when the setup is not usable | QA 3.0010; REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd |
| I5 | SpecVwr | specmgr CLI | variant B: short calls of the specmgr CLI that read the docs; SpecVwr must not start a second SpecMgr instance (no MCP server as a child process) | QA 3.0060; DEC d2b567df-ca4d-499b-b1c5-b9420659df25 |
| I6 | SpecVwr | clipboard | the UUID of a doc | QA 1.0050; REQ 0e5b76b5-a109-4b53-8339-e25586372c77 |
| I7 | npm registry | OpenCode | installation of the public SpecVwr package with a pinned version; version 1 is installed from the public npm registry only | QA 7.0020; QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100; REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 |
| I8 | SpecVwr | log files | the logs (OpenTelemetry) in the folder from an environment variable, else in the current working directory; one `.gitignore` entry keeps them out of a repository | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d |
| I9 | SpecVwr | log server | the logs over the network (OTel export), only when the user switches this on; independent of I8 | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b |

There is no interface from SpecVwr to the AI model. The only interface to a system outside the local computer is I9, the optional log server (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).

## System Boundary

Inside the boundary (SpecVwr is responsible):

- read and show the docs in a table, with search, filter, sort, paging, languages, and the outgoing and incoming references (structured and in the free text);
- show warnings for invalid docs and missing references, an error when the setup is not usable, a row marked "unsupported type" for a doc of an unknown type, and a neutral marker for a reference to an ADR, FEAT or SYSRS (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd, REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9, REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f);
- copy the UUID of a doc;
- show the doc content without Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65);
- write its logs to a local file and, if switched on, send them to a log server (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b).

Outside the boundary (other systems are responsible):

- create, change and validate docs: SpecMgr MCP server (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053, REQ c2f70569-d631-49ed-8d81-060b5e4334f4);
- the chat and the AI model: OpenCode and the AI model provider. SpecVwr sends no data to them; it is an OpenCode plugin, not an MCP server, and has no tools for the AI model (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, QA 6.0030);
- the doc format: specmgr maintainer (QA 3.0020);
- the log server and who may read the logs;
- which docs a user may see: the rights of the logged-in user (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0070);
- ADRs, FEATs and SYSRSs, the OpenCode desktop interface (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a, DEC 31ec07ed-0384-4379-94a2-9bafd9cc291a).

## Open Points

- After the proof of concept (tasks 12 and 13 of the project plan): variant A (I3) or variant B (I5), and how SpecVwr reads the frontmatter of the SVG docs. Then update the diagram and the interfaces (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9) and review this document with the maintainer.
- Where SpecVwr looks for the .env file (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f).
- The lowest OpenCode v2 version that SpecVwr supports (REQ c61eb452-905b-4133-87f2-ce2aca714e52).
- The name of the environment variable for the log folder, and which log output (file, network or both) is on by default (REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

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
