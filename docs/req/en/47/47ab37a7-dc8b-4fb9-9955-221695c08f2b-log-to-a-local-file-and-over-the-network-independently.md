---
classification: null
created: '2026-12-08T11:22:43.017+01:00'
id: 47ab37a7-dc8b-4fb9-9955-221695c08f2b
status: draft
type: req
updated: '2026-12-12T21:03:12.771+01:00'
version: 1.0.0
---

# Log to a Local File and Over the Network Independently

SpecVwr MUST support logging to a local file and logging over the network (OTel export), and the user MUST be able to switch each of them on or off independently: one, the other, or both.

## Description

Confirmed by the CISO after the meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060). Logging over the network is the only data that SpecVwr sends outside the local computer, and only when the user switches it on (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4). The logs are written with OpenTelemetry (REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0).

At the first start, logging to the local file is on and logging over the network is off. Logging over the network is opt-in (product owner, 2026-12-11, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 6.0020).

## Characteristics

1. Flexibility
2. Security

## Level

SRS

## Priority

20

## Tags

- logging
- security

## Source

QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060 (CISO, 2026-12-08; clarified by Irene with the CISO)

## Related Artifacts

### Requirements

- REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0: Write the Logs With OpenTelemetry
- REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4: Keep All Data on the Local Computer

### Decisions

- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: Show All Docs Regardless of Classification and Keep All Data Local

## Notes

Open: how the user sets the log server (for example the standard OTel environment variables). To be decided in the concept (task 19 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

2026-12-12: the default is decided (product owner, 2026-12-11, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 6.0020; see the Description); removed from the open points.
