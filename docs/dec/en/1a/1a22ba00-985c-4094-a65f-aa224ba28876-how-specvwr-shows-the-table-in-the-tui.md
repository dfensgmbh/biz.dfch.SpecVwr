---
classification: null
created: '2026-12-26T11:37:46.329+01:00'
id: 1a22ba00-985c-4094-a65f-aa224ba28876
status: accepted
type: dec
updated: '2026-12-26T11:37:56.052+01:00'
version: 1.0.0
---

# How SpecVwr Shows the Table in the TUI

## Context and Problem Statement

The TUI part of SpecVwr shows the docs in a table with columns, a
selected row, paging and a colour for the warnings in each cell (REQ
6d2bb968-598d-4418-b06c-7c617b8bbc65 asks that no Markdown injection
reaches the table). Group C of the weighted scoring of task 14 (TXT
b048e07f-429c-4cbb-81f0-70080b62c52c) compares three ways to build the
table. Which one does SpecVwr use?

## Decision Drivers

- The must criteria M1 to M6 of TXT b048e07f-429c-4cbb-81f0-70080b62c52c;
  C1, C2 and C3 meet them (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
- The criteria and weights, confirmed by the product owner on 2026-12-25
  (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0020): K1 maintainability
  0.22, K2 functionality 0.34, K3 effort until the deadline 0.17, K4
  dependencies and platform risk 0.22, K5 performance reserve 0.05; K5
  does not separate the variants of group C.
- All variants need SpecVwr's own cleaning of each cell (TXT
  6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, section C; TXT
  57546c95-4db4-4221-abaf-336607ce7b5e, edge case `inj-title`).

## Considered Options

C1: OpenTUI TextTable. C2: an own table from boxes and texts. C3:
OpenTUI Select or `ui.dialog.select`. C4 (Markdown table) is excluded
before the scoring (TXT b048e07f-429c-4cbb-81f0-70080b62c52c, Must
Criteria).

## Decision Outcome

C1 with SpecVwr's own cleaning of each cell; C2 stays the fallback (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0040).

| Criterion | Weight | C1 | C2 | C3 | Reason |
|---|---|---|---|---|---|
| K1 maintainability | 0.22 | 4 | 2 | 3 | C1: own code only for the selected row and the paging. C2: the most own code. C3: little code, but the padding of the columns is a workaround. |
| K2 functionality | 0.34 | 4 | 4 | 2 | C1 and C2 can show real columns and a colour for ⚠ and ✖ in each cell. C3 has no real columns and one colour for each line. |
| K3 effort until the deadline | 0.17 | 4 | 2 | 3 | C2 builds and tests the whole table. |
| K4 dependencies and platform risk | 0.22 | 4 | 4 | 4 | All use OpenTUI, which the TUI part needs anyway; C1 also depends on the API of TextTable, a small risk inside the same library. |
| K5 performance reserve | 0.05 | 5 | 5 | 5 | Does not separate. |
| Weighted sum | | 4.05 | 3.27 | 2.98 | |

Sensitivity (each weight +0.05 and -0.05, the others in proportion): C1
between 4.00 and 4.10, C2 between 3.18 and 3.36, C3 between 2.87 and
3.09; the result does not change.

### Consequences

- SpecVwr adds the selected row and the paging to TextTable (task 27).
- SpecVwr cleans each cell before it shows it, because TextTable has no
  filter of escape sequences (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65;
  QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0040).
- If TextTable does not work as needed, SpecVwr builds its own table
  (C2).

### Confirmation

The points were proposed by the project lead on 2026-12-21 and accepted
by the product owner (the specmgr maintainer) on 2026-12-25 (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0040).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

## Tags

- architecture
- user-interface

## Source

TXT b048e07f-429c-4cbb-81f0-70080b62c52c (criteria and weights); TXT 57546c95-4db4-4221-abaf-336607ce7b5e (proof of concept); TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 (assessment of the variants, section C); QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0020, 0.0040).

## Pros and Cons

### Option 1: C1, OpenTUI TextTable

Pro: columns, column widths, wrapping and a colour for each cell. Con:
no selected row, no paging and no filter of escape sequences; SpecVwr
adds them.

### Option 2: C2, own table from boxes and texts

Pro: SpecVwr controls everything; no dependency on the API of
TextTable. Con: SpecVwr builds and tests all of it.

### Option 3: C3, OpenTUI Select or ui.dialog.select

Pro: little code. Con: no real columns (values padded in one string) and
one colour for each line.

### Option 4: C4, Markdown table

Con: every value of a doc becomes Markdown source, so SpecVwr would have
to escape every Markdown construct in every cell; this set is open-ended,
and a mistake is a Markdown injection. Excluded before the scoring (TXT
b048e07f-429c-4cbb-81f0-70080b62c52c).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-26 10:37:46.000Z - Created

Created from the answer of the product owner of 2026-12-25 (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0040) with the points of group C
of task 14.
