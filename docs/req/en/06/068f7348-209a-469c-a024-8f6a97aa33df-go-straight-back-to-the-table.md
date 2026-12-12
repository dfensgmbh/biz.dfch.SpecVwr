---
classification: null
created: '2026-12-12T20:57:50.821+01:00'
id: 068f7348-209a-469c-a024-8f6a97aa33df
status: draft
type: req
updated: '2026-12-12T20:57:56.484+01:00'
version: 1.0.0
---

# Go Straight Back to the Table

SpecVwr MUST let the user go from an opened doc straight back to the table with one key.

## Description

After the user has followed several references, the user does not have
to go back step by step through the whole trail of opened docs (REQ
dc61158b-38ce-4236-8be3-4a4e5613fe38). The client asked for a way back to the
table together with the trail (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7,
1.0040).

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

10

## Tags

- references
- navigation

## Source

QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0040 (client)

## Related Artifacts

### Requirements

- REQ dc61158b-38ce-4236-8be3-4a4e5613fe38: Go Back Along the Trail of Opened Docs
- REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994: Follow a Reference to the Referenced Doc
- REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7: Use All Functions With the Keyboard Only

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-12-12: added from the walkthrough finding 1.0040 (UC
a788d4f7-6040-496b-a85d-9b9b0df076b6, extension 5a). Open: which key
takes the user straight back to the table. The key must not conflict
with the keys of OpenCode that SpecVwr must not take away (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 4.0010).
