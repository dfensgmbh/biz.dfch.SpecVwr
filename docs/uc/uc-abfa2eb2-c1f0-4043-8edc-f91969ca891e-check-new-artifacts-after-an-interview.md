---
classification: null
created: '2026-11-30T20:10:44.555+01:00'
id: abfa2eb2-c1f0-4043-8edc-f91969ca891e
status: draft
type: uc
updated: '2026-11-30T20:10:44.555+01:00'
version: 1.0.0
---

# Check New Artifacts After an Interview

## Characteristic Information

### Goal in Context

During or after an interview, the business analyst has created new SpecMgr artifacts and wants to see how they relate to the existing artifacts and whether they contradict them.

### Scope

SpecVwr (OpenCode v2 plugin, terminal user interface)

### Level

Summary

### Preconditions

- The business analyst has created or changed artifacts with the SpecMgr MCP server.

### Success End Condition

- The business analyst knows how the new artifacts relate to the existing ones and has found the contradictions that the references show.

### Primary Actor

Business analyst

### Secondary Actors

- SpecMgr MCP server (creates and changes the artifacts; outside SpecVwr)

### Trigger

An interview or a follow-up interview is finished, or new artifacts were created during the interview.

### Frequency

After each interview.

### Priority

High

### Channels to Primary Actor

- OpenCode terminal user interface, keyboard only

### Related Use Cases

- Find Docs With Search, Filter and Sort
- Read a Doc
- Follow a Reference to a Related Doc

## Main Success Scenario

1. The business analyst opens SpecVwr.
2. The business analyst finds the new artifacts, for example by a filter on the date of the last change.
3. The business analyst reads a new artifact.
4. The business analyst follows its references to the existing artifacts.
5. The business analyst compares the artifacts and notes contradictions.
6. The business analyst repeats steps 3 to 5 for each new artifact.

## Extensions

### Extension 4a. A reference points to a missing artifact

1. SpecVwr shows a warning.
2. The business analyst notes the missing artifact. Continue with step 5.

## Open Issues

- Does SpecVwr show new docs without a restart, or must the user open it again after a change?
- Must SpecVwr help to find contradictions in other ways than the references?

## Related Information

### Notes

- Goal: GOL b81c9c0c-8f80-4265-b117-971533c5abb0.
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0011, 0.0050 (business analyst).

### Assumptions

- The business analyst changes the artifacts with the SpecMgr MCP server, not with SpecVwr.
