---
classification: null
created: '2026-11-30T20:01:58.532+01:00'
id: 265b9a03-c075-4e66-8eef-1e55c44aaf17
status: accepted
type: dec
updated: '2026-12-09T08:24:24.529+01:00'
version: 1.0.0
---

# Show All Docs Regardless of Classification and Keep All Data Local

## Context and Problem Statement

specmgr docs can contain classified information; the field
`classification` in the frontmatter shows the level (QA 6.0010). Must
SpecVwr hide classified content, and can it send data outside the local
computer?

## Decision Drivers

- SpecMgr and SpecVwr operate in classified environments (QA 6.0010).
- No data leaves the local computer, without exception (QA 6.0020); the
  CISO permits logs over the network when the user switches this on (QA
  f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060).
- OpenCode sends the chat content to an AI model provider (QA 6.0030).

## Considered Options

Hide or mask content by classification; show all docs and keep all data
local.

## Decision Outcome

SpecVwr shows all docs, regardless of their classification and without a
warning, and does not show the classification (decided by the CISO on
2026-12-08). SpecVwr runs in the security context of the logged-in user,
so it shows only the docs that the user may see anyway. SpecVwr sends no data outside the local
computer, for example to a diagram service; the only exception are its
logs over the network when the user switches this on (REQ
47ab37a7-dc8b-4fb9-9955-221695c08f2b). Making sure that the users do
not paste doc content into the OpenCode chat is not a task of SpecVwr (QA
6.0030).

### Consequences

- SpecVwr uses no external services and loads nothing at run time from the
  internet; it only sends its logs to a log server when the user switches
  this on.
- SpecVwr writes no data to the disk except its log files (REQ
  83ba66d1-a64a-4537-96b7-93f862930d1b, REQ
  343d6750-6cfe-4491-bab9-51ffb6fa033d).
- SpecVwr does not give doc content to the AI model, for example as a tool
  result (see also the read-only decision and QA 1.0040).

### Confirmation

Maintainer answers of 2026-11-22 (QA 6.0010, 6.0020) and of 2026-11-29
(QA 6.0030). CISO meeting of 2026-12-08 (QA
f1070db2-2f12-4885-99ae-ad067904eb48, 6.0050, 6.0070): no
classification column; confirmed by the product owner.

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Consulted

- The CISO (meeting of 2026-12-08)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- security
- data-protection

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (6.0010, 6.0020, 6.0030).

## Pros and Cons

### Option 1: Hide or mask content by classification

Pro: less exposure of classified content on the screen. Con: the users
work in classified environments and need all content; more effort.

### Option 2: Show all docs, keep all data local

Pro: the users see everything they need; no data leaves the computer. Con:
SpecVwr relies on the protection of the environment.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-09 07:30:00.000Z - No rule on tools for the AI model

Decided by the product owner (review of PR #1): the rule "SpecVwr must
not register tools that give doc content to the AI model" is removed, and
REQ c4c064eb-3d97-442d-9d6a-a98790091728 is rejected. SpecVwr is an
OpenCode plugin, not an MCP server, and cannot register MCP tools, so the
rule is irrelevant. The product owner also confirmed that the CISO's
decision applies: SpecVwr does not show the classification, also not as
a field in the formatted frontmatter (REQ
3c3b3a6e-1b64-40d1-8651-a55c273ba772).

### 2026-12-08 10:20:00.000Z - Logs as the only data written and sent

Confirmed by the CISO after the meeting of 2026-12-08 (QA
f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060): SpecVwr writes only its
logs (OpenTelemetry), to a local file and over the network,
independently; the log folder is set by an environment variable, else
the current working directory; a `.gitignore` entry keeps the log files
out of a repository. New REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ
47ab37a7-dc8b-4fb9-9955-221695c08f2b, REQ
83ba66d1-a64a-4537-96b7-93f862930d1b and REQ
343d6750-6cfe-4491-bab9-51ffb6fa033d; REQ
3667bb3a-a933-4212-8e65-c47856ee4fd4 has the exception for the logs.
Still open: whether the rule on tools for the AI model (REQ
c4c064eb-3d97-442d-9d6a-a98790091728) stays; the product owner decides.

### 2026-12-08 10:00:00.000Z - No classification column (CISO)

The CISO decided in the meeting of 2026-12-08 that SpecVwr does not show
the classification: SpecVwr runs with the rights of the logged-in user
and treats all docs equally (QA f1070db2-2f12-4885-99ae-ad067904eb48,
6.0050, 6.0070). This overrules the classification column of
2026-12-07; the product owner confirmed it. Still open from the same
meeting: the exception for logs sent over the network (6.0060) and
whether the rule on tools for the AI model stays.

### 2026-12-07 10:30:00.000Z - Classification column, no tools for the AI model

Changed after the review of the product owner (PR #1): the classification
is a column; SpecVwr must not register tools that give doc content to the
AI model. The CISO can extend this.

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130). The CISO
interview (6.0040 to 6.0140) can extend this decision.

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
