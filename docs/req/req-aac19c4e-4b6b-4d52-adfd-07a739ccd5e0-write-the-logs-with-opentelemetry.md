---
classification: null
created: '2026-12-08T11:22:22.392+01:00'
id: aac19c4e-4b6b-4d52-adfd-07a739ccd5e0
status: draft
type: req
updated: '2026-12-08T11:22:55.662+01:00'
version: 1.0.0
---

# Write the Logs With OpenTelemetry

SpecVwr MUST write its logs with OpenTelemetry (OTel).

## Description

Logging is the only data that SpecVwr writes (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060). Where the logs go is set by REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b (local file and network) and REQ 83ba66d1-a64a-4537-96b7-93f862930d1b (log folder).

## Characteristics

1. Maintainability

## Level

MUST

## Priority

20

## Tags

- logging
- security

## Source

QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060 (CISO, 2026-12-08)

## Related Artifacts

### Requirements

- REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4: Keep All Data on the Local Computer

### Decisions

- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: Show All Docs Regardless of Classification and Keep All Data Local
