---
classification: null
created: '2026-11-30T20:01:58.742+01:00'
id: d2b567df-ca4d-499b-b1c5-b9420659df25
status: draft
type: dec
updated: '2026-12-08T11:23:52.384+01:00'
version: 1.0.0
---

# How SpecVwr Reads the SpecMgr Docs

## Context and Problem Statement

SpecVwr must read the specmgr docs to show them. The maintainer first said
that SpecVwr reads the Markdown files directly, because it cannot call the
SpecMgr MCP server (QA 3.0010). The research of 2026-11-29 showed that the
server part of the plugin can probably start the SpecMgr MCP server itself
(QA 3.0060). The maintainer did not permit this on 2026-12-06: SpecVwr must
not start a second SpecMgr instance, but short calls of the specmgr CLI are
acceptable, and Python is always available because SpecMgr is a dependency
(QA 3.0060). Which way must SpecVwr read the docs: parse the Markdown files
itself, or call the specmgr CLI?

## Decision Drivers

- The specmgr format is stable; every type is an AST (QA 3.0020).
- The first page must load within 20 seconds, each next page within 7
  seconds, with some thousand docs (QA 2.0010, 2.0030).
- Invalid docs and missing references must show a warning (QA 5.0030).
- SpecVwr must be easy to maintain (QA 0.0030).
- No data leaves the local computer (QA 6.0020); the only exception are
  the logs over the network when the user switches this on (CISO, QA
  f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060).
- The docs path comes from `SPECMGR_DOCS_DIR` or the default `docs`
  (QA 3.0010).

## Considered Options

Parse the Markdown files in SpecVwr; start the SpecMgr MCP server as a
child process and call its tools (not permitted); call the specmgr CLI.

## Decision Outcome

Not decided yet. The maintainer answered 3.0060 on 2026-12-06: first a
proof of concept (spike); SpecMgr is always a dependency, so Python is
always available; SpecVwr must not start a second SpecMgr instance; short
calls of the specmgr CLI are acceptable. The decision follows from the
proof of concept and the weighted scoring in the project plan (TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3, tasks 12 to 14). The proof of
concept compares two variants: parse the Markdown files in SpecVwr, or
call the specmgr CLI. It also measures how long it takes to find the
UUIDs of other docs in the free text of some thousand docs, because
SpecVwr shows both structured references and references in the free text
(QA 1.0010).

### Confirmation

To be confirmed by the maintainer after the weighted scoring.

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

## Tags

- architecture
- interfaces

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (3.0010, 3.0060), research notes of 2026-11-22 and 2026-11-29.

## Pros and Cons

### Option 1: Parse the Markdown files in SpecVwr

Pro: no extra process; possibly faster.
Con: SpecVwr must copy the parse and validation rules of specmgr in
TypeScript and keep them up to date.

### Option 2: Start the SpecMgr MCP server as a child process

Pro: SpecMgr parses and validates; its errors can be shown (QA 5.0020).
Con: not permitted; SpecVwr must not start a second SpecMgr instance (QA
3.0060, 2026-12-06).

### Option 3: Call the specmgr CLI

Pro: SpecMgr parses and validates; Python is always available, because
SpecMgr is a dependency; short CLI calls are permitted (QA 3.0060). Con:
one process per call; the speed with some thousand docs is unknown; the
proof of concept measures it.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-07 13:45:00.000Z - Context after the answer to 3.0060

From the review of PR #1 by the product owner: the Context now states the
answer to 3.0060 (no second SpecMgr instance, short CLI calls are
acceptable). The pro "no Python dependency at run time" of option 1 is
removed, because Python is always available. The status stays draft.

### 2026-12-06 12:00:00.000Z - Answer to 3.0060

The maintainer answered 3.0060 in the meeting of 2026-12-06: no second
SpecMgr instance, short specmgr CLI calls are acceptable, a proof of
concept comes first. Option 2 is not permitted; option 3 (specmgr CLI) is
new. The status stays draft until the proof of concept.

### 2026-11-30 19:00:00.000Z - Created

Created as a draft with the known options. The outcome is open until the
answer to QA 3.0060.
