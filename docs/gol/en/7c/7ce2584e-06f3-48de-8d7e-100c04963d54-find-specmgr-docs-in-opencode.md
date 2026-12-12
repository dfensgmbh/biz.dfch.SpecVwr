---
classification: null
created: '2026-11-30T20:08:29.170+01:00'
id: 7ce2584e-06f3-48de-8d7e-100c04963d54
status: draft
type: gol
updated: '2026-12-12T21:03:12.162+01:00'
version: 1.0.0
---

# Find SpecMgr Docs in OpenCode

The users can search, filter and sort the SpecMgr docs and open their content in OpenCode.

## Description

Today the users open the docs folder in a code editor. SpecVwr must make it
much easier to find the docs in OpenCode. The maintainer defines the
project as a success when this goal and GOL
b81c9c0c-8f80-4265-b117-971533c5abb0 (the references between the docs) are
met; together they are the acceptance criteria of the first version (QA
850d1d09-40af-480b-b716-33295a157159, 1.0070).

The goal is met when, at the acceptance, with the keyboard only (REQ
9cd9aa50-cce0-443a-9399-2fbb57b739f7):

1. The user searches for a text in a column and sees the hits highlighted
   (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad).
2. The user filters the table on more than one column (REQ
   472493f8-07c9-43b9-8dba-c187a2362bf1).
3. The user sorts the table by a column (REQ
   15c537b0-6922-4690-9eb8-0af7ce4b037c).
4. The user opens the content of a doc (REQ
   58c1fdb8-871a-4bd7-99d3-13e95d29474a).

## Priority

10

## Tags

- success-criterion
- acceptance

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0020 and 1.0070 (maintainer)

## Related Artifacts

### Requirements

- REQ 80be3836-6781-4659-b3c1-d66bb3f51cad: Search in the Columns and Highlight the Hits
- REQ 472493f8-07c9-43b9-8dba-c187a2362bf1: Filter the Table on More Than One Column
- REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c: Sort the Table by a Column
- REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a: Show the Content of a Doc
- REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7: Use All Functions With the Keyboard Only

### Decisions

- DEC 1c383064-b767-4329-b02b-6ce2159da815: Build SpecVwr as an OpenCode v2 Plugin
- DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b: Show the Artifacts in a Table Instead of a Diagram

## Notes

2026-12-05: renamed from "Find and Navigate SpecMgr Docs in OpenCode";
following the references is now only in GOL
b81c9c0c-8f80-4265-b117-971533c5abb0. The measurable criteria were added in
the review of the goals.
