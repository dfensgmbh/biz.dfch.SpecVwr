---
classification: null
created: '2026-11-30T20:01:57.274+01:00'
id: 55a9631b-a606-4bcb-9c98-964b47fb3053
status: accepted
type: dec
updated: '2026-12-07T10:52:14.798+01:00'
version: 1.0.0
---

# Keep SpecVwr Read-Only

## Context and Problem Statement

SpecVwr shows specmgr docs. Must it also let the users change them?

## Decision Drivers

- The SpecMgr MCP server is the only system that is permitted to change
  SpecMgr docs (QA 1.0040).
- The OpenCode plugin API cannot call MCP tools (QA 1.0040, note of
  2026-11-22).
- The deadline has priority over the scope (QA 0.0060).

## Considered Options

Read-only; read and write through the SpecMgr MCP server; read and write
the Markdown files directly.

## Decision Outcome

SpecVwr is read-only, for the first version and for the foreseeable future.
The reason is a rule of governance: the SpecMgr MCP server is the only
system that is permitted to change SpecMgr docs. The reason is not a
technical limit of the OpenCode plugin API.

### Consequences

- SpecVwr has no edit functions. To change a doc, the users use the SpecMgr
  MCP server, for example through the AI agent in OpenCode.
- The clipboard function (copy the UUID of a doc, QA 1.0050) helps the
  users to name a doc in such a request.

### Confirmation

Maintainer answer of 2026-11-22 (QA 1.0040). The reason was checked in the
OpenCode source code (commit 6d978e2, note in QA 1.0040).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- scope
- architecture

## Source

Maintainer interview of 2026-11-22, QA 850d1d09-40af-480b-b716-33295a157159 (1.0040, 1.0050).

## Pros and Cons

### Option 1: Read-only

Pro: no risk of invalid docs; less effort; the rule that only SpecMgr
changes docs is kept. Con: the users must change docs in a different tool.

### Option 2: Write through the SpecMgr MCP server

Pro: changes stay valid. Con: the plugin API cannot call MCP tools; much
more effort.

### Option 3: Write the Markdown files directly

Pro: technically simple. Con: breaks the rule that only SpecMgr changes
docs; risk of invalid docs.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-07 10:30:00.000Z - Reason stated in the Decision Outcome

From the review of PR #1 by the product owner: the Decision Outcome now
states the reason for read-only, a rule of governance (only the SpecMgr MCP
server changes SpecMgr docs). The missing MCP call function of the plugin
API (Decision Drivers) is not the deciding point. The decision itself does
not change.

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
