---
classification: null
created: '2026-11-30T20:01:57.680+01:00'
id: 29aeb2a0-ddf1-4011-a7d2-ff08f049259a
status: accepted
type: dec
updated: '2026-12-07T13:36:46.835+01:00'
version: 1.0.0
---

# Do Not Support ADRs and FEATs in the First Version

## Context and Problem Statement

Most specmgr types are in the folder that `SPECMGR_DOCS_DIR` names. ADRs use
`SPECMGR_ADR_DIR` (default `docs/adr`) and FEATs use `SPECMGR_FEAT_DIR`
(default `.specmgr/feat`). Must SpecVwr show ADRs and FEATs too?

## Decision Drivers

- ADRs are deprecated in specmgr (QA 3.0050).
- The deadline has priority over the scope (QA 0.0060).

## Considered Options

Show all types including ADRs and FEATs; show all types except ADRs and
FEATs.

## Decision Outcome

SpecVwr does not support ADRs. The first version does not support FEATs
and SYSRSs (QA 850d1d09-40af-480b-b716-33295a157159, 1.0010). SpecVwr
reads only `SPECMGR_DOCS_DIR` (default `docs`).

### Consequences

- SpecVwr does not need to read `SPECMGR_ADR_DIR` and `SPECMGR_FEAT_DIR`.
- A reference from a supported doc to an ADR, a FEAT or a SYSRS cannot be
  followed. SpecVwr shows such a reference with a neutral marker, for
  example "FEAT - not shown", and not with a warning. Otherwise every
  reference to an old ADR or a FEAT would give a false warning, and the
  users would learn to ignore warnings (DEC
  f2633a37-873f-4ed7-b7d6-eb3d68986061).

### Confirmation

Maintainer answer to follow-up question 3.0050 (2026-11-29).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- scope

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (3.0010, 3.0050).

## Pros and Cons

### Option 1: All types including ADRs and FEATs

Pro: complete view. Con: ADRs are deprecated; FEATs have a different
folder and structure; more effort.

### Option 2: All types except ADRs and FEATs

Pro: one docs folder; less effort. Con: references to ADRs and FEATs
cannot be followed.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-07 10:30:00.000Z - Neutral marker for unsupported types

Changed after the review of the product owner (PR #1): a reference to an
ADR, a FEAT or a SYSRS shows a neutral marker, not a warning.

### 2026-12-06 12:00:00.000Z - Accepted with SYSRS

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130), with a
change: the first version also does not support SYSRSs (1.0010). The
title still names only ADRs and FEATs, so that the references to this
decision stay valid.

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
