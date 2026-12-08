---
classification: null
created: '2026-11-30T20:09:56.589+01:00'
id: 3667bb3a-a933-4212-8e65-c47856ee4fd4
status: draft
type: req
updated: '2026-12-08T11:34:57.372+01:00'
version: 1.0.0
---

# Keep All Data on the Local Computer

SpecVwr MUST NOT send data to a system outside the local computer, except its logs over the network when the user switches this on.

## Description

There is no other exception, for example no diagram service. The
exception for the logs was confirmed by the CISO on 2026-12-08 (QA
f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ
47ab37a7-dc8b-4fb9-9955-221695c08f2b). SpecVwr does not have to prevent
the user from putting doc content into the OpenCode chat: SpecVwr runs
in the security context of the logged-in user (QA f1070db2, 6.0070).

## Characteristics

1. Security

## Level

MUST NOT

## Priority

5

## Tags

- security
- data-protection

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 6.0020 and 6.0030 (maintainer); QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060 and 6.0070 (CISO)

## Related Artifacts

### Requirements

- REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b: Log to a Local File and Over the Network Independently

### Decisions

- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: Show All Docs Regardless of Classification and Keep All Data Local

## Notes

The CISO interview can add to this requirement.

2026-12-08: the CISO permits logs over the network when the user
switches this on (exception to the answer "no exception" of the
maintainer in 6.0020). The product owner is informed in PR #1 together
with the results of the requirements walkthrough.
