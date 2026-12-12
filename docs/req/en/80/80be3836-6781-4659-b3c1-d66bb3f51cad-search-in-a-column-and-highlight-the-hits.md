---
classification: null
created: '2026-11-30T20:09:54.989+01:00'
id: 80be3836-6781-4659-b3c1-d66bb3f51cad
status: draft
type: req
updated: '2026-12-12T21:03:01.734+01:00'
version: 1.0.0
---

# Search in the Columns and Highlight the Hits

SpecVwr MUST let the user search for a text in all columns or in one column, MUST find a part of a word, MUST ignore upper and lower case, and MUST highlight the hits.

## Description

The search applies to all docs, not only to the page that is shown. For
example, "conf" finds "Configuration" (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0020, client).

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

QA 850d1d09-40af-480b-b716-33295a157159, 0.0020 (maintainer), 1.0020 (client), 2.0030 (maintainer)

## Related Artifacts

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode

## Notes

Open: does the search also look in the body of a doc, or only in the
values of the columns? The client did not answer this in the walkthrough;
asked to the product owner in PR #1 (2026-12-12).

2026-12-12: the statement now has the search in all columns, the part of
a word and the case rule (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7,
1.0020). Title changed from "Search in a Column and Highlight the Hits".
