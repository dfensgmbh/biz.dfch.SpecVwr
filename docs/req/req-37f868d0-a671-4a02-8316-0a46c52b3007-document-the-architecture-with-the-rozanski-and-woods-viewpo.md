---
classification: null
created: '2026-12-06T13:02:02.013+01:00'
id: 37f868d0-a671-4a02-8316-0a46c52b3007
status: draft
type: req
updated: '2026-12-06T13:02:02.013+01:00'
version: 1.0.0
---

# Document the Architecture With the Rozanski and Woods Viewpoints in Structurizr

The architecture of SpecVwr MUST be documented as a C4 model in the Structurizr DSL, with all seven viewpoints of Rozanski and Woods.

## Description

The seven viewpoints are Context, Functional, Information, Concurrency,
Development, Deployment and Operational. The views are exported to SVG
with the Structurizr CLI, which runs locally in a container. No model or
diagram goes to a Structurizr cloud service or another public server. The
architecture model is part of the developer documentation (GOL
fcb3a8e1-db52-455e-94c1-33b4c359c0a9) and of the realisation concept
(task 19 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

## Characteristics

1. Maintainability

## Level

MUST

## Priority

20

## Tags

- architecture
- documentation

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0110 (maintainer, meeting of 2026-12-06)

## Related Artifacts

### Goals

- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens

## Notes

Open: the export path. The Structurizr CLI exports to C4-PlantUML, and
newer versions also directly to SVG; the realisation concept selects one.
