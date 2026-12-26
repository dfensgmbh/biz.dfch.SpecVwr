---
classification: null
created: '2026-11-30T20:01:58.742+01:00'
id: d2b567df-ca4d-499b-b1c5-b9420659df25
status: accepted
type: dec
updated: '2026-12-26T11:36:40.015+01:00'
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

Parse the Markdown files in SpecVwr (A1, in the form "A1 light"); start
the SpecMgr MCP server as a child process and call its tools (not
permitted); call the specmgr CLI (A2); read the docs through the SpecMgr
MCP server with the MCP Apps API of OpenCode; A1 with `specmgr lint` in
the background for the doc that the user opened (A3).

## Decision Outcome

SpecVwr reads the files directly, but only a fixed part of the format
("A1 light"), so that it does not repeat the parsing and the validation
of specmgr and a change of the schemas in specmgr does not break it
(decided by the product owner on 2026-12-20 in the review of PR #72,
TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, Recommendation):

1. Read the frontmatter with a safe YAML parser (threat T05 of TXT
   1d93c08a-effd-4bda-9277-385b80143147) and take a static set of
   fields: `id`, `type`, `status`, `created`, `updated`, `version`.
2. The title is the first H1 outside a fenced code block.
3. References: every `<TYPE> <uuid>` is a typed reference; every other
   UUID in lower case is an untyped reference; the entries of
   `## Related Artifacts` are typed references (REQ
   87389da8-30de-42ef-929c-1fac77c9dea4).
4. The types that SpecVwr recognises are a static list in the first
   version (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3); in Vnext, SpecVwr
   learns them from SpecMgr through a stable interface.

SpecVwr shows a doc as invalid only for the problems it finds while it
reads it (REQ e5afbfa8-8c8b-4a58-a047-e17275703744); the schema is
checked by specmgr. SpecVwr does not use the MCP Apps API of OpenCode.

Group A is not scored in the weighted scoring of task 14 (TXT
b048e07f-429c-4cbb-81f0-70080b62c52c): this decision decides it (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010). A2 stays excluded. A3 is
not in the first version; it moves to Vnext (0.0010).

Reasons:

- Spike A: the direct read is 35 to 135 times faster than the way
  through the MCP server and complete; it does not depend on an
  experimental API, a flag, a session or the permissions of the model
  (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc).
- Spike B: A1 light reads the 3,345 files of the test set in 0.26 to
  0.27 s warm and 2.4 s cold on Windows and in 3.2 to 3.5 s in WSL 2,
  well within the 20 seconds of REQ
  316a93c5-4a82-4ebf-8937-36d731c36924, with one small dependency
  (`yaml`) (TXT 7b899d46-8d99-465b-bbd2-f060d635b532).
- A2: with specmgr 0.40.0, the check of 3,000 docs with `specmgr lint`
  takes about 296 s, and there is no machine-readable output (TXT
  b048e07f-429c-4cbb-81f0-70080b62c52c, Must Criteria).

### Consequences

- The rules of specmgr exist in SpecVwr only for the fixed part of
  "A1 light"; a change of the schemas in specmgr does not break SpecVwr.
- SpecVwr does not show the schema errors that only `specmgr lint`
  finds; A3 can add them in Vnext.
- No specmgr is installed in production for SpecVwr in the first
  version (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0020).

### Confirmation

Decided by the product owner (the specmgr maintainer) on 2026-12-20 in
the review of PR #72 and confirmed on 2026-12-25 in QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010.

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

## Tags

- architecture
- interfaces

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (3.0010, 3.0060), research notes of 2026-11-22 and 2026-11-29; TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc (spike A); TXT 7b899d46-8d99-465b-bbd2-f060d635b532 (spike B); QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0010).

## Pros and Cons

### Option 1: Parse the Markdown files in SpecVwr

Pro: no extra process; fast (spikes A and B). In the form "A1 light",
SpecVwr reads only a fixed part of the format.
Con: SpecVwr keeps the rules of this fixed part in TypeScript.

### Option 2: Start the SpecMgr MCP server as a child process

Pro: SpecMgr parses and validates; its errors can be shown (QA 5.0020).
Con: not permitted; SpecVwr must not start a second SpecMgr instance (QA
3.0060, 2026-12-06).

### Option 3: Call the specmgr CLI

Pro: SpecMgr parses and validates; Python is always available, because
SpecMgr is a dependency; short CLI calls are permitted (QA 3.0060). Con:
with specmgr 0.40.0, about 296 s for 3,000 docs and no machine-readable
output.

### Option 4: Read the docs through the SpecMgr MCP server with the MCP Apps API

Pro: SpecMgr parses the docs. Con: too slow, incomplete with one invalid
file, and the API is experimental (TXT
7abbcc52-a11b-41d8-9a4f-296feaf528dc, option C).

### Option 5: A1 with `specmgr lint` in the background (A3)

Pro: SpecVwr can show the schema errors of the doc that the user opened.
Con: one `specmgr lint` call takes about 5.4 s on Windows; in production,
a pinned specmgr must be installed beforehand. Moved to Vnext (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-26 10:36:33.000Z - Decided: A1 light

Recorded the decision of the product owner of 2026-12-20 (review of PR
#72) and his answer of 2026-12-25 (QA 04c20099, 0.0010): "A1 light" with
the reasons of spikes A and B; group A is not scored; A2 stays excluded;
A3 moves to Vnext. Options 4 and 5 are new. The status is accepted.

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
