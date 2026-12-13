---
classification: null
created: '2026-11-30T20:01:58.310+01:00'
id: f2633a37-873f-4ed7-b7d6-eb3d68986061
status: accepted
type: dec
updated: '2026-12-13T14:28:00.642+01:00'
version: 1.0.0
---

# Show a Warning for Invalid Artifacts and Missing Data

## Context and Problem Statement

A doc can be invalid, and a reference can point to a doc that does not
exist. The first answers were not consistent: 5.0010 asks for a warning,
9.0010 asked for an error. How must SpecVwr show such problems?

## Decision Drivers

- The maintainer and the client want a warning (QA 5.0010, 5.0011, 9.0011).
- The client wants the warning highlighted in colour (QA 5.0011).
- An incomplete view can cause wrong decisions (QA 9.0010).

## Considered Options

A warning; an error; no message.

## Decision Outcome

SpecVwr shows a warning, highlighted in colour, when a doc is invalid, a
reference points to a missing doc, or data is missing. It does not show an
error for these cases. Problems with the whole setup are errors, because
SpecVwr cannot show anything useful then: the docs folder is not found,
the `.env` file cannot be read, or the format `version` of the docs is
unknown. Each warning and each error also has its own Unicode symbol, so
that it is clear without colour: ⚠ for a warning, ✖ for an error. A
filter shows only the rows with warnings, and SpecVwr shows the
number of warnings, so that the business analyst finds contradictions
quickly (QA 850d1d09-40af-480b-b716-33295a157159, 0.0050).

### Consequences

- An invalid doc does not stop SpecVwr from showing the other docs.
- The warning and the error are also visible without colour, through
  their symbol (⚠, ✖), because not all terminals show colour, and some
  users are colour-blind (QA 4.0030).
- If SpecVwr reads the docs through SpecMgr and SpecMgr gives an error,
  SpecVwr shows that error (QA 5.0020).

### Confirmation

Maintainer answer to follow-up question 5.0030 (2026-11-29); 9.0010
updated on 2026-11-29.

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

- reliability
- goal-conflict

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (5.0010, 5.0011, 5.0020, 5.0030, 9.0010, 9.0011).
Review of PR #1 by the product owner, 2026-12-12 (answer 1: the symbols).

## Pros and Cons

### Option 1: Warning

Pro: the user sees the problem and can still work with the other docs. Con:
a user can overlook a warning.

### Option 2: Error

Pro: the problem is very visible. Con: one invalid doc can block the view.

### Option 3: No message

Pro: none. Con: an incomplete view can cause wrong decisions.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-13 14:00:00.000Z - Reason for the symbols corrected

Changed after the review of PR #13 by the product owner (issue #4): the
symbols are necessary because not all terminals show colour and some
users are colour-blind. Keyboard-only use is not a reason, because it is
not related to colour.

### 2026-12-12 23:18:44.000Z - Own symbols for warnings and errors

Changed after the answer of the product owner in the review of PR #1
(2026-12-12, answer 1): each warning and each error has its own Unicode
symbol (⚠ for a warning, ✖ for an error), so that it is clear without
colour (feat-12-product-owner-answers).

### 2026-12-07 10:30:00.000Z - Errors for setup problems, warning filter

Changed after the review of the product owner (PR #1): setup problems are
errors; a filter for rows with warnings and a warning count are added.

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
