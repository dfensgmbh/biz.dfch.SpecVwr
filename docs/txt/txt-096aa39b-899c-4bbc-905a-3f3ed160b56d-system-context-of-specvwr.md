---
classification: null
created: '2026-11-30T20:11:13.954+01:00'
id: 096aa39b-899c-4bbc-905a-3f3ed160b56d
status: draft
type: txt
updated: '2026-11-30T22:05:45.309+01:00'
version: 1.0.0
---

# System Context of SpecVwr

<!-- Context and boundary of the first version of SpecVwr (competency a1.3). Draft made from the interview answers; to be reviewed with the maintainer. The PlantUML diagram is rendered locally (never on a public PlantUML server) to docs/img/ with scripts/render-diagrams.sh. -->

This document shows the system context of the first version of SpecVwr: the users, the neighbour systems, the interfaces between them, and what is inside and outside the system boundary. It is a draft from the interviews (QA 850d1d09-40af-480b-b716-33295a157159) and the decisions in docs/dec/. It must be reviewed with the maintainer.

## Context Diagram

```plantuml
@startuml
title System Context of SpecVwr (first version)
left to right direction

actor "Business analyst" as BA
actor "Architect" as AR
actor "Tester" as TE
actor "specmgr maintainer" as MA

rectangle "Local computer (Linux or Windows)" {
  rectangle "OpenCode v2" as OC
  component "SpecVwr (plugin, TUI)" as SV
  folder "SpecMgr docs folder" as DOCS
  file ".env" as ENV
  component "SpecMgr MCP server" as SM
  component "Clipboard" as CB
}

cloud "AI model provider" as AI
cloud "Plugin source (npm registry or local folder)" as REG

BA --> SV : uses with the keyboard
AR --> SV : uses with the keyboard
TE --> SV : uses with the keyboard
OC --> SV : hosts (plugin API, TUI, RPC)
SV --> DOCS : reads Markdown docs (read-only)
SV --> ENV : reads SPECMGR_DOCS_DIR
SV ..> SM : reads docs (option, decision open)
SM --> DOCS : creates and changes docs
SV --> CB : copies the UUID of a doc
OC --> AI : chat content (not from SpecVwr)
REG --> OC : installs SpecVwr
MA ..> DOCS : defines the doc format
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![System context of SpecVwr](../img/txt-096aa39b-899c-4bbc-905a-3f3ed160b56d-system-context-of-specvwr.svg)

## Interfaces

| No. | From | To | What goes over the interface | Source |
|---|---|---|---|---|
| I1 | User | SpecVwr | keyboard input; table, doc view, warnings in the terminal | QA 0.0020, 1.0020, 1.0030, 4.0030 |
| I2 | OpenCode v2 | SpecVwr | plugin API (Plugin.define, ctx.options), TUI API, RPC between the server part and the TUI part | QA 7.0010, 3.0060 |
| I3 | SpecVwr | docs folder | read the Markdown files of the supported types, including the language folders | QA 3.0010, 3.0040, 3.0050 |
| I4 | SpecVwr | .env | read SPECMGR_DOCS_DIR (default docs) | QA 3.0010 |
| I5 | SpecVwr | SpecMgr MCP server | option: start the server as a child process and read the docs with MCP tool calls | QA 3.0060, DEC d2b567df-ca4d-499b-b1c5-b9420659df25 |
| I6 | SpecVwr | clipboard | the UUID of a doc | QA 1.0050 |
| I7 | plugin source | OpenCode | installation of the SpecVwr package | QA 7.0020 |

## System Boundary

Inside the boundary (SpecVwr is responsible):

- read and show the docs in a table, with search, filter, sort, paging, references and languages;
- show warnings for invalid docs and missing references;
- copy the UUID of a doc.

Outside the boundary (other systems are responsible):

- create, change and validate docs: SpecMgr MCP server (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053);
- the chat and the AI model: OpenCode and the AI model provider. SpecVwr sends no data to them (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, QA 6.0030);
- the doc format: specmgr maintainer (QA 3.0020);
- ADRs, FEATs, the OpenCode desktop interface (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a, DEC 31ec07ed-0384-4379-94a2-9bafd9cc291a).

## Open Points

- Interface I5 depends on the answer to QA 3.0060.
- The CISO interview can add interfaces or rules, for example for logs or caches on the disk.
- Where SpecVwr looks for the .env file.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-11-30 21:05:00.000Z - Diagram rendered

The diagram is rendered locally to an SVG in docs/img/ and linked below the PlantUML block, so that it shows on GitHub. The diagram itself is unchanged.

### 2026-11-30 19:20:00.000Z - Created

Draft made from the interview answers and the decisions. Not rendered and not yet reviewed with the maintainer.
