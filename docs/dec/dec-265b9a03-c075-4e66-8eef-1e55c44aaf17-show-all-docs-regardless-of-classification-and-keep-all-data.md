---
classification: null
created: '2026-11-30T20:01:58.532+01:00'
id: 265b9a03-c075-4e66-8eef-1e55c44aaf17
status: accepted
type: dec
updated: '2026-12-07T13:36:49.420+01:00'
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
- No data leaves the local computer, without exception (QA 6.0020).
- OpenCode sends the chat content to an AI model provider (QA 6.0030).

## Considered Options

Hide or mask content by classification; show all docs and keep all data
local.

## Decision Outcome

SpecVwr shows all docs, regardless of their classification, and shows the
classification in a column, so that the users see it before they paste
content into the OpenCode chat. SpecVwr sends no data outside the local
computer, for example to a diagram service. SpecVwr must not register
tools that give doc content to the AI model. Making sure that the users do
not paste doc content into the OpenCode chat is not a task of SpecVwr (QA
6.0030).

### Consequences

- SpecVwr uses no external services and loads nothing at run time from the
  internet.
- SpecVwr does not give doc content to the AI model, for example as a tool
  result (see also the read-only decision and QA 1.0040).

### Confirmation

Maintainer answers of 2026-11-22 (QA 6.0010, 6.0020) and of 2026-11-29
(QA 6.0030). The CISO interview is still open and can change this
decision.

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Consulted

- The CISO (interview still open)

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
