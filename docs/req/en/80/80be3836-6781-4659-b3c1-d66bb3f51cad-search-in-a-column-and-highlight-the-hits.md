---
classification: null
created: '2026-11-30T20:09:54.989+01:00'
id: 80be3836-6781-4659-b3c1-d66bb3f51cad
status: draft
type: req
updated: '2026-12-13T00:29:28.145+01:00'
version: 1.0.0
---

# Search in the Columns and Highlight the Hits

SpecVwr MUST let the user search for a text in the values of all columns or of one column, MUST find a part of a word, MUST ignore upper and lower case, and MUST highlight the hits.

## Description

The search applies to all docs, not only to the page that is shown. For
example, "conf" finds "Configuration" (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0020, client). In the first
version, the search does not look in the body of a doc.

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

10

## Tags

- table
- search

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0020 (maintainer), 1.0020 (client), 2.0030 (maintainer); the column values only, from the review of PR #1 by the product owner, 2026-12-12 (answer 4)

## Related Artifacts

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode

## Notes

2026-12-12: the product owner decided that the search looks only in the
values of the columns, not in the body of a doc, in the first version
(review of PR #1, answer 4).

2026-12-12: the statement now has the search in all columns, the part of
a word and the case rule (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7,
1.0020). Title changed from "Search in a Column and Highlight the Hits".
