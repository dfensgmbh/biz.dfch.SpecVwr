---
classification: null
created: '2026-12-12T21:01:54.272+01:00'
id: 21b5b56d-04bb-4a39-b468-e4cb5933cd02
status: draft
type: req
updated: '2026-12-20T15:12:47.862+01:00'
version: 1.0.0
---

# Mark the New and Changed Docs

SpecVwr MUST mark the rows of the docs that are new or changed since the user opened SpecVwr, with a colour and with a symbol or a short word.

## Description

"New or changed" means since the user opened SpecVwr, not since the last
refresh: after a second refresh, the user still sees the marks from the
first refresh (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070). The mark
is also clear without colour, for example with a symbol or a short word
such as `NEW` or `CHG` (suggestion of the interviewer, accepted by the
client).

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

20

## Tags

- refresh
- marker
- vnext

## Source

QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070 (client)

## Related Artifacts

### Requirements

- REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61: Read the Docs Again on a Refresh Key

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-12-12: added from the walkthrough finding 1.0070 (UC
abfa2eb2-c1f0-4043-8edc-f91969ca891e).

2026-12-18: moved to Vnext, the next version after the first one; status
`proposed`, not yet confirmed (product owner, meeting of 2026-12-18, QA
9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020). Marked with the tag
`vnext` (decided by the project lead on 2026-12-18).

2026-12-20: the status is `draft` again: the status shows how mature the REQ is, the tag `vnext` shows the version, and the keyword MUST stays (product owner, reviews of PR #54 and PR #62; DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9).
