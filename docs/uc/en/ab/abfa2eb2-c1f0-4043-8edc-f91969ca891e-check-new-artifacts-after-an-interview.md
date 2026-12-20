---
classification: null
created: '2026-11-30T20:10:44.555+01:00'
id: abfa2eb2-c1f0-4043-8edc-f91969ca891e
status: draft
type: uc
updated: '2026-12-20T16:29:06.965+01:00'
version: 1.0.0
---

# Check New Artifacts After an Interview

## Characteristic Information

### Goal in Context

During or after an interview, the business analyst has created new SpecMgr artifacts and wants to see how they relate to the existing artifacts and whether they contradict them.

### Scope

SpecVwr (OpenCode v2 plugin, terminal user interface), Vnext

### Level

Summary

### Preconditions

- The business analyst has created or changed artifacts with the SpecMgr MCP server.

### Success End Condition

- The business analyst knows how the new artifacts relate to the existing ones and has found the contradictions that the references show.

### Primary Actor

The business analyst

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
2. The business analyst creates or changes artifacts with the SpecMgr MCP server and presses the refresh key.
3. SpecVwr reads the docs again and marks the rows of the new and changed docs.
4. The business analyst finds the new artifacts with the filter for new and changed rows.
5. The business analyst reads a new artifact.
6. The business analyst follows its references to the existing artifacts.
7. The business analyst compares the artifacts and notes contradictions.
8. The business analyst repeats steps 5 to 7 for each new artifact.

## Extensions

### Extension 4a. The business analyst finds the new artifacts in another way

1. The business analyst uses a filter on the date of the last change, or searches for the name of an artifact.
2. Continue with step 5.

### Extension 6a. A reference points to a missing artifact

1. SpecVwr shows a warning.
2. The business analyst notes the missing artifact. Continue with step 7.

### Extension 7a. The business analyst has the feeling that something is amiss

1. The business analyst sets the filter "only rows with warnings".
2. SpecVwr shows only the rows with warnings, including the rows of an "unsupported type", and the number of warnings.
3. Continue with step 5.

## Related Information

### Notes

- Vnext: this UC needs the refresh key and the marks and filter of new and changed docs, which are in Vnext (product owner, 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020). In the first version, UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 (Check New Artifacts After an Interview in the First Version) replaces it (product owner, 2026-12-20, PR #67).
- Sequence diagram: TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 (Sequence Diagrams of the SpecVwr Use Cases).
- Goal: GOL b81c9c0c-8f80-4265-b117-971533c5abb0.
- Requirements: REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61, REQ 21b5b56d-04bb-4a39-b468-e4cb5933cd02, REQ c8844346-90d4-4dd7-a1bb-ee6b0c509b73, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994.
- 2026-12-12 (review of PR #1 by the product owner, answer 5): in the first version, SpecVwr helps to find contradictions only with the references (step 6) and the warnings (extensions 6a and 7a); the business analyst compares the artifacts (step 7).
- 2026-12-12 (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0050 and 1.0070, client): the business analyst refreshes with a key and finds the new artifacts with the filter for new and changed rows, a date filter or by name; the filter "only rows with warnings" when something seems amiss; a row of an "unsupported type" counts as a warning.
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0011, 0.0050 (client).

### Assumptions

- The business analyst changes the artifacts with the SpecMgr MCP server, not with SpecVwr.
- SpecVwr does not find contradictions itself; the business analyst finds them.
