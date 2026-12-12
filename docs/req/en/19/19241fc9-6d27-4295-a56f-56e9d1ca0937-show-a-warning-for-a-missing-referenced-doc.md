---
classification: null
created: '2026-11-30T20:09:56.395+01:00'
id: 19241fc9-6d27-4295-a56f-56e9d1ca0937
status: draft
type: req
updated: '2026-12-13T00:19:07.183+01:00'
version: 1.0.0
---

# Show a Warning for a Missing Referenced Doc

When a reference points to a doc that does not exist, SpecVwr MUST show a warning in the warning column that names the missing reference, MUST mark the cell of the reference, and MUST make the warning clear with colour and with the symbol ⚠ (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061).

## Description

Missing data can cause wrong decisions, so it must be visible. The
warning tells what the problem is; it is in the warning column of the
row, and the cell with the problem is marked. The warning is also clear
without colour, because not all terminals show colour (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 5.0010, client).

## Characteristics

1. Reliability
2. Safety

## Level

SRS

## Priority

20

## Tags

- warnings
- references

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 5.0010 and 9.0010 (maintainer), 5.0011 and 9.0011 (client); the symbol ⚠ from the review of PR #1 by the product owner, 2026-12-12 (answer 1)

## Related Artifacts

### Decisions

- DEC f2633a37-873f-4ed7-b7d6-eb3d68986061: Show a Warning for Invalid Artifacts and Missing Data

## Notes

2026-12-07: a reference to a type that SpecVwr does not support (ADR,
FEAT, SYSRS) is not a missing doc; it shows a neutral marker, not a
warning (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a).

2026-12-12: the statement now says where the warning is shown and that
it is clear without colour (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7,
5.0010; second review of PR #1 by the product owner).
