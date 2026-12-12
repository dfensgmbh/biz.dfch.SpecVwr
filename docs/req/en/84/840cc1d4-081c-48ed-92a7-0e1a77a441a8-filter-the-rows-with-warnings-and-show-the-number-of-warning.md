---
classification: null
created: '2026-12-07T13:37:37.476+01:00'
id: 840cc1d4-081c-48ed-92a7-0e1a77a441a8
status: draft
type: req
updated: '2026-12-12T21:02:03.083+01:00'
version: 1.0.0
---

# Filter the Rows With Warnings and Show the Number of Warnings

SpecVwr MUST let the user filter the table so that it shows only the rows with warnings, and MUST show the number of warnings.

## Description

The client uses SpecVwr to find contradictions in the specification (QA 850d1d09-40af-480b-b716-33295a157159, 0.0050). The filter and the count show the problems quickly (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061).

A row of an "unsupported type" (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9) counts as a warning, in the filter and in the number of warnings (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0050, client).

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

20

## Tags

- warnings
- filter

## Source

Review of PR #1 by the product owner, 2026-12-07

## Related Artifacts

### Requirements

- REQ e5afbfa8-8c8b-4a58-a047-e17275703744: Show a Warning for an Invalid Doc
- REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937: Show a Warning for a Missing Referenced Doc

### Decisions

- DEC f2633a37-873f-4ed7-b7d6-eb3d68986061: Show a Warning for Invalid Artifacts and Missing Data
