---
classification: null
created: '2026-11-30T20:09:56.395+01:00'
id: 19241fc9-6d27-4295-a56f-56e9d1ca0937
status: draft
type: req
updated: '2026-11-30T20:09:56.395+01:00'
version: 1.0.0
---

# Show a Warning for a Missing Referenced Doc

When a reference points to a doc that does not exist, SpecVwr MUST show a warning that is highlighted in colour.

## Description

Missing data can cause wrong decisions, so it must be visible.

## Characteristics

1. Reliability
2. Safety

## Level

MUST

## Priority

20

## Tags

- warnings
- references

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 5.0010 and 9.0010 (maintainer), 5.0011 and 9.0011 (business analyst)

## Related Artifacts

### Decisions

- DEC f2633a37-873f-4ed7-b7d6-eb3d68986061: Show a Warning for Invalid Artifacts and Missing Data

## Notes

Open: how SpecVwr shows a reference to an ADR or a FEAT, which it does not
support.
