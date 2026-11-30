---
classification: null
created: '2026-11-30T20:01:58.742+01:00'
id: d2b567df-ca4d-499b-b1c5-b9420659df25
status: draft
type: dec
updated: '2026-11-30T20:01:58.742+01:00'
version: 1.0.0
---

# How SpecVwr Reads the SpecMgr Docs

## Context and Problem Statement

SpecVwr must read the specmgr docs to show them. The maintainer first said
that SpecVwr reads the Markdown files directly, because it cannot call the
SpecMgr MCP server (QA 3.0010). The research of 2026-11-29 showed that the
server part of the plugin can probably start the SpecMgr MCP server itself
and call its tools, and give the data to the TUI part through RPC
(QA 3.0060). Which way must SpecVwr read the docs?

## Decision Drivers

- The specmgr format is stable; every type is an AST (QA 3.0020).
- The first page must load within 20 seconds, each next page within 7
  seconds, with some thousand docs (QA 2.0010, 2.0030).
- Invalid docs and missing references must show a warning (QA 5.0030).
- SpecVwr must be easy to maintain (QA 0.0030).
- No data leaves the local computer (QA 6.0020).
- The docs path comes from `SPECMGR_DOCS_DIR` or the default `docs`
  (QA 3.0010).

## Considered Options

Parse the Markdown files in SpecVwr; start the SpecMgr MCP server as a
child process and call its tools.

## Decision Outcome

Not decided yet. The decision waits for the answer of the maintainer to
3.0060 (TSK 99136108-dccf-45ba-a974-ded247d4a2c9, tasks 11 and 16) and for
the proof of concept and the weighted scoring in the project plan (TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3, tasks 12 to 14).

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

Pro: no extra process; no Python dependency at run time; possibly faster.
Con: SpecVwr must copy the parse and validation rules of specmgr in
TypeScript and keep them up to date.

### Option 2: Start the SpecMgr MCP server as a child process

Pro: SpecMgr parses and validates; its errors can be shown (QA 5.0020).
Con: needs Python and uvx on the computer of each user; not tested; the
speed with some thousand docs is unknown.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-11-30 19:00:00.000Z - Created

Created as a draft with the known options. The outcome is open until the
answer to QA 3.0060.
