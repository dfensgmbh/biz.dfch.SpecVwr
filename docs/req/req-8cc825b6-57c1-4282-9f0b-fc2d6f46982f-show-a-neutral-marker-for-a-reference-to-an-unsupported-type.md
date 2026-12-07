---
classification: null
created: '2026-12-07T13:37:24.250+01:00'
id: 8cc825b6-57c1-4282-9f0b-fc2d6f46982f
status: draft
type: req
updated: '2026-12-07T13:37:24.250+01:00'
version: 1.0.0
---

# Show a Neutral Marker for a Reference to an Unsupported Type

When a doc refers to an ADR, a FEAT or a SYSRS, SpecVwr MUST show the reference with a neutral marker, for example "FEAT - not shown", and MUST NOT show a warning for it.

## Description

SpecVwr does not support these types (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a). A warning for each such reference would be a false warning, and the users would learn to ignore warnings (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061).

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

MUST

## Priority

20

## Tags

- references
- warnings

## Source

Review of PR #1 by the product owner, 2026-12-07

## Related Artifacts

### Requirements

- REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937: Show a Warning for a Missing Referenced Doc
- REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3: Support the SpecMgr Doc Types Except ADR, FEAT and SYSRS

### Decisions

- DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a: Do Not Support ADRs and FEATs in the First Version
