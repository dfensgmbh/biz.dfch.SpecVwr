---
classification: null
created: '2026-11-30T20:08:29.263+01:00'
id: b81c9c0c-8f80-4265-b117-971533c5abb0
status: draft
type: gol
updated: '2026-12-13T00:24:00.754+01:00'
version: 1.0.0
---

# See the Relations Between Artifacts Quickly

The users get a quick overview of the SpecMgr artifacts and see how they relate to each other.

## Description

During and after an interview, a business analyst (user) creates SpecMgr
artifacts and wants to see how the new artifacts relate to the existing
ones. When the relations are visible, contradictions in the specification
are easier to find; this is a reason for the goal, not a criterion. The
specification is the basis for the work of the architects.

The goal is met when, at the acceptance:

1. From any doc, the user opens a doc that it refers to with one keyboard
   action (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994).
2. For any doc, the user sees the docs that refer to it, and so the docs
   that a change impacts (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62;
   confirmed by the maintainer in QA
   850d1d09-40af-480b-b716-33295a157159, 1.0080).
3. SpecVwr shows the first page within 20 seconds and each next page within
   7 seconds, with the reference set of up to 3,000 docs (REQ
   316a93c5-4a82-4ebf-8937-36d731c36924, REQ
   a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e).

## Priority

20

## Tags

- overview
- business-analysis

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0011, 0.0021 and 0.0050 (client)

## Related Artifacts

### Requirements

- REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994: Follow a Reference to the Referenced Doc
- REQ d3310bd9-8c77-48d1-9073-6b05127dfb62: Show the Docs That Refer to a Doc
- REQ 316a93c5-4a82-4ebf-8937-36d731c36924: Show the First Page Within 20 Seconds
- REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e: Show Each Next and Previous Page Within 7 Seconds

### Decisions

- DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b: Show the Artifacts in a Table Instead of a Diagram

## Notes

2026-11-30: the measurable criteria were added after the review of the
project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af).

2026-12-05: "thorough" removed from the statement, because no criterion
measures it; finding contradictions is now a reason in the description.
Following the references is only in this goal, not in GOL
7ce2584e-06f3-48de-8d7e-100c04963d54.
