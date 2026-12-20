---
classification: null
created: '2026-12-12T21:01:54.168+01:00'
id: 7a88b78e-a8f4-401a-bde3-1b4413540f61
status: draft
type: req
updated: '2026-12-20T15:12:48.050+01:00'
version: 1.0.0
---

# Read the Docs Again on a Refresh Key

SpecVwr MUST read the docs again when the user presses the refresh key F5.

## Description

While SpecVwr is open, the user or the AI agent in OpenCode creates or
changes docs. SpecVwr shows these changes after a refresh, not at once
when a file changes and not only after SpecVwr is opened again (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070). The key is F5 (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 4.0010).

The proof of concept (task 13 of TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3) checks how long a refresh takes.

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

20

## Tags

- refresh
- navigation
- vnext

## Source

QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070 and 4.0010 (client)

## Related Artifacts

### Requirements

- REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7: Use All Functions With the Keyboard Only

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-12-12: added from the walkthrough finding 1.0070 (UC
abfa2eb2-c1f0-4043-8edc-f91969ca891e).

2026-12-18: moved to Vnext, the next version after the first one; status
`proposed`, not yet confirmed (product owner, meeting of 2026-12-18, QA
9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020 and its clarification: the
refresh key also goes to Vnext). Marked with the tag `vnext` (decided by
the project lead on 2026-12-18). Without this REQ, SpecVwr reads the docs
only when it is opened.

2026-12-20: the status is `draft` again: the status shows how mature the REQ is, the tag `vnext` shows the version, and the keyword MUST stays (product owner, reviews of PR #54 and PR #62; DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9).
