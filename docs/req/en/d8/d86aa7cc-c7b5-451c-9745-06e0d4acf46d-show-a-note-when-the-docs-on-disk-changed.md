---
classification: null
created: '2026-12-16T12:47:20.688+01:00'
id: d86aa7cc-c7b5-451c-9745-06e0d4acf46d
status: draft
type: req
updated: '2026-12-20T15:12:48.317+01:00'
version: 1.0.0
---

# Show a Note When the Docs on Disk Changed

SpecVwr SHOULD show a note when docs in the docs folder were created, changed or deleted after SpecVwr read the docs the last time.

## Description

SpecVwr reads the docs again only when the user presses F5 (REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61); the table does not change at once when a file changes (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070). Without a note, the table can show an old state and the user does not know it. The architect must be able to trust SpecVwr completely, without drift (personas TXT 85c935ea-7d2f-422d-a057-5ed80e381a61, session of the project lead with the product owner on 2026-12-16).

The note tells the user to press F5. The table itself changes only after F5. SHOULD, not MUST: at this time, SpecVwr has no watcher for the docs folder (product owner, 2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0020); this replaces 0.0062 of QA 850d1d09-40af-480b-b716-33295a157159 for this REQ. How SpecVwr finds the changes is open; the proof of concept found the event `filesystem.changed` of OpenCode 2 but did not test it (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

20

## Tags

- refresh
- completeness
- vnext

## Source

TXT 85c935ea-7d2f-422d-a057-5ed80e381a61, persona of the architect (product owner, 2026-12-16); GitHub issue #33; SHOULD decided by the product owner on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0020)

## Related Artifacts

### Requirements

- REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61: Read the Docs Again on a Refresh Key
- REQ 303c5812-5deb-487f-8a98-6f8bbbab7694: Show the Number of Docs in the Table

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-12-16: added from the personas (feature feat-33-complete-references-and-drift). The priority is a proposal; the product owner confirms it.

2026-12-16: a note and F5 are enough; the table does not change on its own when a file changes (session of the project lead with the product owner on 2026-12-16; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070 stays valid).

2026-12-17: the product owner changed MUST to SHOULD (no watcher at this time) and confirmed the priority 20 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0020 and 1.0030; issue #33). This is the first REQ with SHOULD.

2026-12-20: moved to Vnext, the next version after the first one, with the tag `vnext`; the status stays `draft` and the keyword stays SHOULD (product owner, meeting of 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020: the whole topic of changes on disk while SpecVwr is open is not in the first version; reviews of PR #54 and PR #62 on 2026-12-20; DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9). Whether the event `filesystem.changed` of OpenCode can be used is checked in Vnext, not in spike A.
