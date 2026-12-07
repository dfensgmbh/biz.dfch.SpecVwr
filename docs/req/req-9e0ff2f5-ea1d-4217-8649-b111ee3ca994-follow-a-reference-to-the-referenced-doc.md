---
classification: null
created: '2026-11-30T20:09:55.215+01:00'
id: 9e0ff2f5-ea1d-4217-8649-b111ee3ca994
status: draft
type: req
updated: '2026-12-07T13:29:13.000+01:00'
version: 1.0.0
---

# Follow a Reference to the Referenced Doc

When a doc refers to another doc, SpecVwr MUST show the reference as a cell that the user can select to open the referenced doc.

## Description

The reference cells let the user navigate from one artifact to a related
artifact, for example from a risk to a decision.

A reference is either a structured reference (an item in a list under
`## Related Artifacts`) or the UUID of another doc in the free text (QA
850d1d09-40af-480b-b716-33295a157159, 1.0010).

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

MUST

## Priority

10

## Tags

- references
- navigation

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0020 and 1.0070 (maintainer), 0.0021 (business analyst)

## Related Artifacts

### Decisions

- DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b: Show the Artifacts in a Table Instead of a Diagram

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-12-06: the maintainer answered QA 1.0010: both types of references.
The proof of concept measures how long it takes to find the UUIDs in the
free text of some thousand docs. The incoming references (the docs that
refer to a doc) are REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 (QA 1.0080).
