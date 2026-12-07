---
classification: null
created: '2026-11-30T20:09:56.695+01:00'
id: 3c3b3a6e-1b64-40d1-8651-a55c273ba772
status: draft
type: req
updated: '2026-12-07T13:37:10.627+01:00'
version: 1.0.0
---

# Show All Docs Regardless of Classification

SpecVwr MUST show all docs, regardless of the value of the field classification, and MUST show the classification of each doc in a column.

## Description

SpecMgr and SpecVwr operate in classified environments. The column shows
the users the classification before they paste content into the OpenCode
chat (DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17).

## Characteristics

1. Functional Suitability
2. Security

## Level

MUST

## Priority

25

## Tags

- security
- classification

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 6.0010 (maintainer)

## Related Artifacts

### Decisions

- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: Show All Docs Regardless of Classification and Keep All Data Local

## Notes

2026-12-07: the product owner decided in the review of PR #1 that the
classification is a column. The CISO interview can change this
requirement.
