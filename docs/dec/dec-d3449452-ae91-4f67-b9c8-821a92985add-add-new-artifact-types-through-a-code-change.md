---
classification: null
created: '2026-11-30T20:01:57.878+01:00'
id: d3449452-ae91-4f67-b9c8-821a92985add
status: accepted
type: dec
updated: '2026-12-06T13:00:40.644+01:00'
version: 1.0.0
---

# Add New Artifact Types Through a Code Change

## Context and Problem Statement

specmgr can get new artifact types in the future. Must SpecVwr find and
show new types automatically?

## Decision Drivers

- The maintainer will update SpecVwr when specmgr gets new types
  (QA 8.0010).
- Every specmgr type has its own structure (AST), and the format is stable
  (QA 3.0020).
- SpecVwr must be easy to maintain (QA 0.0030).

## Considered Options

Automatic discovery of new types; support for a fixed list of types that is
changed in the code.

## Decision Outcome

SpecVwr supports a fixed list of types. A new type needs a code change and
a new release of SpecVwr. There is no automatic discovery.

### Consequences

- The supported types must be in one place in the code, so that a new type
  is easy to add.
- The specmgr changelog is the source of information about new types
  (QA 3.0020).

### Confirmation

Maintainer answer of 2026-11-22 (QA 8.0010).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)
- The d-fens employees who maintain SpecVwr (QA 7.0010)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- maintainability
- flexibility

## Source

Maintainer interview of 2026-11-22, QA 850d1d09-40af-480b-b716-33295a157159 (3.0020, 8.0010).

## Pros and Cons

### Option 1: Automatic discovery

Pro: new types appear without a release. Con: a generic view cannot use the
structure of each type; more complex code.

### Option 2: Fixed list, changed in the code

Pro: simple; each type can be shown in a way that fits its structure. Con:
each new type needs a release.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
