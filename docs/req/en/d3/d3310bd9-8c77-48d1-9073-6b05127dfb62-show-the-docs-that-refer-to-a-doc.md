---
classification: null
created: '2026-11-30T22:00:24.000+01:00'
id: d3310bd9-8c77-48d1-9073-6b05127dfb62
status: draft
type: req
updated: '2026-12-12T21:04:05.423+01:00'
version: 1.0.0
---

# Show the Docs That Refer to a Doc

For each doc, SpecVwr MUST show in the table the docs that refer to it (incoming references), and the user MUST be able to open each of them.

## Description

A business analyst (user) creates new artifacts after an interview and wants to
see how they relate to the existing ones. The outgoing references of a doc
are shown by REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994; this requirement
adds the other direction, for example all decisions and requirements that
refer to a goal.

A reference is a structured reference or the UUID of the doc in the free
text of another doc (QA 850d1d09-40af-480b-b716-33295a157159, 1.0010).

The incoming references show which docs are impacted when a doc changes.
This is one of the main reasons for SpecVwr, so the requirement is in the
scope of the first version.

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

10

## Tags

- references
- navigation
- impact-analysis

## Source

Review of the project charter by Irene Hofstetter on 2026-11-30, from GOL b81c9c0c-8f80-4265-b117-971533c5abb0 and QA 850d1d09-40af-480b-b716-33295a157159, 0.0021 and 0.0050 (client)

## Related Artifacts

### Requirements

- REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994: Follow a Reference to the Referenced Doc
- REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937: Show a Warning for a Missing Referenced Doc

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-11-30: Irene Hofstetter put the incoming references in the scope of
the first version (review of the project charter TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af). 2026-12-06: the maintainer
confirmed it; the incoming references are part of the acceptance criteria
(QA 850d1d09-40af-480b-b716-33295a157159, 1.0080).

2026-12-12: the incoming references are shown only in the table (the
references cell of the row, REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd);
the open doc does not need to show them. The user uses them when they
know only one doc and search from there through the references (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0040, client).
