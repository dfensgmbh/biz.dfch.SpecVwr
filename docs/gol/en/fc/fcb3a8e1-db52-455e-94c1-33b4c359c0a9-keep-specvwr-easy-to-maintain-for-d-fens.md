---
classification: null
created: '2026-11-30T20:08:29.420+01:00'
id: fcb3a8e1-db52-455e-94c1-33b4c359c0a9
status: draft
type: gol
updated: '2026-12-13T13:36:30.471+01:00'
version: 1.0.0
---

# Keep SpecVwr Easy to Maintain for d-fens

Employees of d-fens can maintain and extend SpecVwr after the project.

## Description

After the project, employees of the d-fens organisation maintain SpecVwr.
SpecVwr follows the OpenCode v2 plugin conventions and the same process and
CI rules as biz.dfch.SpecMgrDemo. New SpecMgr artifact types are added
through a code change.

The goal is met when:

1. All CI gates pass on the `main` branch at the delivery of release 1.0.0
   (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024).
2. The developer documentation describes the setup, the architecture and
   how to add a new SpecMgr artifact type (DEC
   d3449452-ae91-4f67-b9c8-821a92985add).
3. In P4, an employee of d-fens other than the developer makes a small
   change (for example a new column) with only the documentation, and the
   CI gates pass. The maintainer agreed to make this change.

The CI gates for criterion 1 are selected (QA
850d1d09-40af-480b-b716-33295a157159, 7.0010, REQ
0eeae506-a7e9-4f41-8bf7-141aaa21c024). The developer documentation also
contains the architecture model (REQ
37f868d0-a671-4a02-8316-0a46c52b3007), and the unit tests reach 99 % line
coverage (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c).

## Priority

30

## Tags

- maintainability

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0030, 7.0010 and 8.0010 (maintainer)

## Related Artifacts

### Requirements

- REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024: Pass the CI Gates Before a Merge
- REQ 555544de-a3a9-40bd-b066-eefef50b410a: Follow the OpenCode v2 Plugin Conventions
- REQ 37f868d0-a671-4a02-8316-0a46c52b3007: Document the Architecture With the Rozanski and Woods Viewpoints in Structurizr
- REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c: Reach 99 Percent Line Coverage With the Unit Tests

### Decisions

- DEC d3449452-ae91-4f67-b9c8-821a92985add: Add New Artifact Types Through a Code Change

## Notes

2026-11-30: the measurable criteria were added after the review of the
project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af).
