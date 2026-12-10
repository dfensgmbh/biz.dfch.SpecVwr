---
classification: null
created: '2026-11-30T20:01:57.484+01:00'
id: 31ec07ed-0384-4379-94a2-9bafd9cc291a
status: accepted
type: dec
updated: '2026-12-06T13:00:39.769+01:00'
version: 1.0.0
---

# Support Only the Terminal User Interface in the First Version

## Context and Problem Statement

The OpenCode v2 plugin API has two user interfaces: the terminal interface
(`@opencode/plugin/tui`) and the experimental desktop interface
(`./gui-experimental`) (QA 7.0010). Which one must the first version
support?

## Decision Drivers

- The deadline has priority over the scope (QA 0.0060).
- The desktop interface is experimental.
- Keyboard-only use must be possible (QA 4.0030).

## Considered Options

The terminal interface only; the desktop interface only; both.

## Decision Outcome

The first version supports only the terminal user interface (TUI).

### Consequences

- The table, the artifact view and the navigation must work in a terminal
  and with the keyboard only.
- A desktop interface is possible in a later version.

### Confirmation

Maintainer answer to follow-up question 1.0060 (2026-11-29).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- user-interface
- scope

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (1.0060, 4.0030, 7.0010).

## Pros and Cons

### Option 1: Terminal interface only

Pro: stable API; one interface to build and test; fits the deadline. Con:
fewer layout possibilities than a graphical interface.

### Option 2: Desktop interface only

Pro: more layout possibilities. Con: the API is experimental.

### Option 3: Both interfaces

Pro: all users are covered. Con: about double the user-interface effort;
does not fit the deadline.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
