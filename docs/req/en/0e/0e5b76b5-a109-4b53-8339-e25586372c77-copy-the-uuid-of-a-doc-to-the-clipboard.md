---
classification: null
created: '2026-11-30T20:09:55.440+01:00'
id: 0e5b76b5-a109-4b53-8339-e25586372c77
status: draft
type: req
updated: '2026-12-12T21:03:59.388+01:00'
version: 1.0.0
---

# Copy the UUID of a Doc to the Clipboard

SpecVwr MUST let the user copy the UUID of a doc to the clipboard, and when the copy is not possible, SpecVwr MUST show the UUID so that the user can select and copy it.

## Description

With the UUID, the user can name the doc in another tool, for example in a
request to the AI agent in OpenCode to change the doc.

The copy is not possible, for example, in a terminal over SSH, which the
client sometimes uses (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0030
and 3.0020). After a copy, SpecVwr confirms it (REQ
7a9e0259-9eb4-4ede-87fe-64396fa6a393).

## Characteristics

1. Functional Suitability

## Level

SRS

## Priority

40

## Tags

- clipboard

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 1.0050 (maintainer)

## Related Artifacts

### Decisions

- DEC 55a9631b-a606-4bcb-9c98-964b47fb3053: Keep SpecVwr Read-Only
