---
classification: null
created: '2026-11-30T20:10:43.475+01:00'
id: 54fc7288-f870-4b0d-93dc-a4c200f35429
status: draft
type: uc
updated: '2026-11-30T20:10:43.475+01:00'
version: 1.0.0
---

# Find Docs With Search, Filter and Sort

## Characteristic Information

### Goal in Context

A user wants to find the docs that are important for a task, for example all accepted requirements with a given tag, from some thousand docs.

### Scope

SpecVwr (OpenCode v2 plugin, terminal user interface)

### Level

User Goal

### Preconditions

- SpecVwr shows the table (Browse the Docs in the Table).

### Success End Condition

- The table shows only the docs that match all filters and the search, in the selected sort order, and the search hits are highlighted.

### Failed End Condition

- The table shows that no doc matches, and the user can remove the filters.

### Primary Actor

User (business analyst, architect or tester)

### Trigger

The user wants to find specific docs.

### Frequency

Many times per day for each user.

### Priority

Top

### Performance Target

Best effort within 20 seconds for the first page and 7 seconds for each next page.

### Channels to Primary Actor

- OpenCode terminal user interface, keyboard only

### Related Use Cases

- Browse the Docs in the Table
- Read a Doc

## Main Success Scenario

1. The user sets a filter on a column.
2. SpecVwr shows the first page of the docs that match the filter.
3. The user sets a filter on a second column.
4. SpecVwr shows the first page of the docs that match both filters.
5. The user searches for a text in one column.
6. SpecVwr shows the matching docs and highlights the hits.
7. The user sorts the table by a column.
8. SpecVwr shows the first page in the new order.

## Extensions

### Extension 6a. No doc matches

1. SpecVwr shows that no doc matches.
2. The user removes or changes a filter or the search. Continue with step 2.

## Open Issues

- Does the search look in the body of a doc too, or only in the column values?
- Is a sort by more than one column necessary?

## Related Information

### Notes

- Requirements: REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ 10e41b79-c642-4adf-8fec-9f2060315680, REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7.
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0020, 1.0020, 1.0070, 2.0030.

### Assumptions

- Search, filter and sort apply to all docs, not only to the page that is shown.
