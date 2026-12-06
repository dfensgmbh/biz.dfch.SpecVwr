---
classification: null
created: '2026-12-06T13:02:01.830+01:00'
id: 5d94e14a-5632-4d7b-ad14-eb27b06bf24c
status: draft
type: req
updated: '2026-12-06T13:02:01.830+01:00'
version: 1.0.0
---

# Reach 99 Percent Line Coverage With the Unit Tests

The unit tests of SpecVwr MUST reach a line coverage of at least 99 %.

## Description

The CI gate for the unit tests fails when the line coverage is below 99 %
(REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024). The mutation tests check the
quality of the tests in addition to the coverage.

## Characteristics

1. Maintainability
2. Reliability

## Level

MUST

## Priority

20

## Tags

- tests
- ci

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0110 (maintainer, meeting of 2026-12-06)

## Related Artifacts

### Requirements

- REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024: Pass the CI Gates Before a Merge

### Goals

- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens

## Notes

Open: whether parts of the code are excluded from the coverage, for
example the code that draws the terminal user interface. The test concept
(task 25 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) proposes the
exclusions; the product owner confirms them.
