---
classification: null
created: '2026-11-30T20:01:56.835+01:00'
id: 6aebed76-8d20-4fe1-be22-f5f36eec0e0b
status: accepted
type: dec
updated: '2026-12-06T13:00:40.473+01:00'
version: 1.0.0
---

# Show the Artifacts in a Table Instead of a Diagram

## Context and Problem Statement

The first project idea showed the specmgr artifacts as a diagram: nodes are
artifacts, edges are references. A large specmgr repository has several
hundred to some thousand docs with about 20 references each (QA 2.0010).
How must SpecVwr show the artifacts and their references?

## Decision Drivers

- The project is a success when the users can search, filter, sort and
  follow the references in the docs (QA 0.0020, 1.0070).
- The BA wants a quick and thorough overview and an easy way to see the
  relations between artifacts (QA 0.0021).
- The BA wants filter and sort functions as in common spreadsheet apps
  (QA 1.0020).
- Large repositories need paging (QA 2.0010).

## Considered Options

A diagram with clickable nodes, and a spreadsheet-like table with clickable
reference cells.

## Decision Outcome

SpecVwr shows the docs in a spreadsheet-like table. A cell is clickable when
a doc refers to another doc. A click on an artifact shows the formatted
frontmatter, the title and a scrollable Markdown view (QA 1.0030).

### Consequences

- The table needs filter on several columns, search in one column with
  highlighted hits, sort and paging (QA 1.0020, 2.0010).
- specmgr already makes static PlantUML reference diagrams, so a diagram
  view is not lost.

### Confirmation

Confirmed by the maintainer on 2026-11-22 (QA 0.0020) and supported by the
BA answers of 2026-11-29 (QA 0.0021, 1.0020, 1.0030).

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

- user-interface
- scope

## Source

Maintainer interview of 2026-11-22 and BA interview of 2026-11-29, QA 850d1d09-40af-480b-b716-33295a157159 (0.0020, 0.0021, 1.0020, 1.0030, 2.0010).

## Pros and Cons

### Option 1: Diagram with clickable nodes

Pro: shows the structure at a glance. Con: becomes unreadable with some
thousand docs and about 20 references each; search, filter and sort are
difficult; hard to do in a terminal user interface.

### Option 2: Spreadsheet-like table

Pro: scales with paging; search, filter and sort work as users know them
from spreadsheet apps; works in a terminal. Con: the structure of the
references is less visible than in a diagram.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the interview answers in QA
850d1d09-40af-480b-b716-33295a157159.
