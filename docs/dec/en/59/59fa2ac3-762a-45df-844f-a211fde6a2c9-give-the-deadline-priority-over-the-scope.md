---
classification: null
created: '2026-11-30T20:01:57.061+01:00'
id: 59fa2ac3-762a-45df-844f-a211fde6a2c9
status: accepted
type: dec
updated: '2026-12-09T08:31:28.245+01:00'
version: 1.0.0
---

# Give the Deadline Priority over the Scope

## Context and Problem Statement

The maintainer set the deadline 2027-02-20 (QA 0.0030). The client needs
SpecVwr only in early June 2027 (QA 0.0061). The requested functions (table,
search, filter, sort, paging, references, languages, warnings) are a large
scope for one developer in 90 days. What has priority when scope and
deadline are in conflict?

## Decision Drivers

- The maintainer named scope against deadline as the main goal conflict
  (QA 0.0060).
- The client is only interested in the functions and needs them in early June
  2027 (QA 0.0061).

## Considered Options

Keep the deadline and reduce the scope; keep the scope and move the
deadline to early June 2027.

## Decision Outcome

The deadline 2027-02-20 has priority 1. Reduced functionality is
acceptable. The deadline is not moved to the date of the client in advance.
All requirements stay MUST (QA 0.0062), so no scope is dropped in advance.
When the deadline is at risk, the project lead informs the product owner at
once, and the product owner decides at that time what is dropped or whether
the deadline moves (QA 0.0130; project charter TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af, section Communication).

### Consequences

- The functions must be prioritised so that the most important ones are
  ready by 2027-02-20.
- A change of scope or of the deadline is a decision of the product owner,
  not of the project team. The checkpoint at the end of P1 (task 42 of the
  project plan) is the planned point for this decision.
- The time between 2027-02-20 and early June 2027 is available for
  corrections and support.

### Confirmation

Maintainer answer of 2026-11-22 (QA 0.0060); decision of 2026-11-29
recorded in QA 0.0061.

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Consulted

- The client (key user)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- goal-conflict
- planning

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (0.0030, 0.0060, 0.0061), decision of 2026-11-29.

## Pros and Cons

### Option 1: Keep the deadline, reduce the scope

Pro: the date that the maintainer set is kept; a first version is ready
early. Con: some functions can come later than wanted.

### Option 2: Keep the scope, move the deadline

Pro: more functions in the first version. Con: contradicts the priority of
the maintainer; the risk of a late project grows.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-07 13:45:00.000Z - Rule for a deadline at risk in the outcome

From the review of PR #1 by the product owner: the rule of the acceptance
(all requirements stay MUST; when the deadline is at risk, the product
owner decides what is dropped or whether the deadline moves) is now in the
Decision Outcome, not only in the Updates. "Fixed" is replaced by
"priority 1", because the product owner can move the deadline. The
checkpoint at the end of P1 (task 42) is named in the Consequences.

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130). All
requirements stay MUST (0.0062), so no scope is dropped in advance. When
the deadline is at risk, the product owner decides at that time what is
dropped or whether the deadline moves; the project lead informs the
product owner at once (project charter TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af, section Communication).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers and the decision of 2026-11-29 in QA
850d1d09-40af-480b-b716-33295a157159.
