---
classification: null
created: '2026-11-30T20:09:55.215+01:00'
id: 9e0ff2f5-ea1d-4217-8649-b111ee3ca994
status: draft
type: req
updated: '2026-11-30T22:00:24.000+01:00'
version: 1.0.0
---

# Follow a Reference to the Referenced Doc

When a doc refers to another doc, SpecVwr MUST show the reference as a clickable cell that opens the referenced doc.

## Description

The reference cells let the user navigate from one artifact to a related
artifact, for example from a risk to a decision.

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

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find and Navigate SpecMgr Docs in OpenCode
- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

Open: which reference types SpecVwr shows (QA 1.0010 has no answer yet).
The incoming references (the docs that refer to a doc) are REQ
d3310bd9-8c77-48d1-9073-6b05127dfb62 (QA 1.0080).
