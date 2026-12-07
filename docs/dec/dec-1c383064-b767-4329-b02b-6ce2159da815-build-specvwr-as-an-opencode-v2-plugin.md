---
classification: null
created: '2026-11-30T20:01:56.601+01:00'
id: 1c383064-b767-4329-b02b-6ce2159da815
status: accepted
type: dec
updated: '2026-12-07T14:39:59.268+01:00'
version: 1.0.0
---

# Build SpecVwr as an OpenCode v2 Plugin

## Context and Problem Statement

The first project idea (README before 2026-11-22) was an MCP server that
shows specmgr artifacts as a clickable diagram. In the interview of
2026-11-22, the maintainer said that the team works in OpenCode and that
SpecVwr must make it easier to show the docs and their references in
OpenCode. Which kind of application must SpecVwr be?

## Decision Drivers

- The users (business analysts, architects, testers) work in OpenCode
  (QA 0.0020, 3.0030).
- SpecVwr must work with OpenCode v2, not v1 (QA 0.0030).
- SpecVwr must run on Linux and Windows (QA 0.0030).
- The technology is given by OpenCode: Node.js with JavaScript or
  TypeScript (QA 0.0030).
- SpecVwr must be easy to maintain (QA 0.0030, 7.0010).

## Considered Options

An MCP server with its own user interface (the first idea), an OpenCode v2
plugin, and a standalone application.

## Decision Outcome

SpecVwr is an OpenCode v2 plugin. It follows the OpenCode v2 plugin
conventions (QA 7.0010) and runs only in OpenCode v2 (QA 3.0030).

### Consequences

- The OpenCode plugin API sets the limits of SpecVwr. For example, it
  cannot call MCP tools (QA 1.0040).
- The delivery follows the OpenCode recommendation. SpecVwr is published as
  a public npm package on npmjs.com (QA 7.0020, REQ
  4234b4d7-8b63-487e-ade3-4afab3e52b82). The CISO interview (QA 6.0100) can
  add conditions for classified environments.

### Confirmation

Confirmed by the maintainer in the interview of 2026-11-22 (QA 0.0020,
1.0040, 3.0030, 7.0010, 7.0020). The public npm package was confirmed in
the meeting of 2026-12-06 (QA 7.0020).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Consulted

- A business analyst (user)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- architecture
- platform

## Source

Maintainer interview of 2026-11-22, QA 850d1d09-40af-480b-b716-33295a157159 (0.0020, 0.0030, 1.0040, 3.0030, 7.0010, 7.0020).

## Pros and Cons

### Option 1: MCP server with its own user interface

Pro: works in all MCP hosts. Con: the users work in OpenCode, and the
content of MCP tool results goes to the AI model provider.

### Option 2: OpenCode v2 plugin

Pro: runs where the users work, with a terminal user interface and no AI
model in between. Con: depends on the OpenCode v2 plugin API, which cannot
call MCP tools.

### Option 3: Standalone application

Pro: no dependency on OpenCode. Con: the users must leave OpenCode, and the
team must maintain a separate user interface.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-07 13:45:00.000Z - Public npm package confirmed

From the review of PR #1 by the product owner: the Consequences now state
the public npm package that the maintainer confirmed in the meeting of
2026-12-06 (QA 7.0020). The decision itself does not change.

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
