---
classification: null
created: '2026-12-18T20:54:32.083+01:00'
id: 72ed8ae2-4177-4c99-b3b6-0f1479ef1934
status: draft
type: uc
updated: '2026-12-20T16:29:06.665+01:00'
version: 1.0.0
---

# Check New Artifacts After an Interview in the First Version

## Characteristic Information

### Goal in Context

During or after an interview, the business analyst has created new SpecMgr artifacts and wants to see how they relate to the existing artifacts and whether they contradict them. In the first version, SpecVwr has no refresh key and does not mark new or changed docs; these are in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020).

### Scope

SpecVwr (OpenCode v2 plugin, terminal user interface), first version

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

1. The business analyst opens SpecVwr; if SpecVwr is already open, the business analyst closes it and opens it again.
2. SpecVwr reads the docs and shows the table.
3. The business analyst sorts the table by the date of the last change, newest first, and finds the new artifacts at the top.
4. The business analyst reads a new artifact.
5. The business analyst follows its references to the existing artifacts.
6. The business analyst compares the artifacts and notes contradictions.
7. The business analyst repeats steps 4 to 6 for each new artifact.

## Extensions

### Extension 3a. The business analyst finds the new artifacts in another way

1. The business analyst uses a filter on the date of the last change, or searches for the name of an artifact.
2. Continue with step 4.

### Extension 5a. A reference points to a missing artifact

1. SpecVwr shows a warning.
2. The business analyst notes the missing artifact. Continue with step 6.

### Extension 6a. The business analyst has the feeling that something is amiss

1. The business analyst sets the filter "only rows with warnings".
2. SpecVwr shows only the rows with warnings, including the rows of an "unsupported type", and the number of warnings.
3. Continue with step 4.

## Related Information

### Notes

- Proposed by the project lead on 2026-12-18 and decided by the product owner on 2026-12-20 (PR #67, issue #66): this UC replaces UC abfa2eb2-c1f0-4043-8edc-f91969ca891e in the first version, because steps 2 to 4 of UC abfa2eb2 (refresh key, marks, filter of new and changed rows) are in Vnext (product owner, 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020). The steps of this UC come from UC abfa2eb2: step 3 and extension 3a from its extension 4a, steps 4 to 7 and the extensions 5a and 6a from its steps 5 to 8 and its extensions 6a and 7a. UC abfa2eb2 stays unchanged as the UC of Vnext.
- Step 1: in the first version, SpecVwr reads the docs only when it is opened (REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61, the refresh key, is in Vnext). Each time the user opens the SpecVwr view, SpecVwr reads the docs and builds the index again, also when OpenCode keeps the server part of SpecVwr loaded; closing and opening SpecVwr does not need a restart of OpenCode (product owner, 2026-12-20, PR #67). The prototype (task 18 of the project plan) checks it.
- Step 3: the date of the last change is the `updated` field that specmgr writes (product owner, 2026-12-20, TXT 30490230-e764-49f3-acf1-45e597223d25, open question 3); the SpecMgr MCP server sets it when it creates or changes an artifact.
- Sequence diagram: TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 (Sequence Diagrams of the SpecVwr Use Cases).
- Goal: GOL b81c9c0c-8f80-4265-b117-971533c5abb0.
- Requirements: REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994.
- Source: UC abfa2eb2-c1f0-4043-8edc-f91969ca891e; QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020 (product owner); QA 850d1d09-40af-480b-b716-33295a157159, 0.0011, 0.0050 (client).

### Assumptions

- The business analyst changes the artifacts with the SpecMgr MCP server, not with SpecVwr.
- SpecVwr does not find contradictions itself; the business analyst finds them.
- The SpecMgr MCP server sets the `updated` field when it creates or changes an artifact, so that the newest artifacts are at the top when the table is sorted by the date of the last change.
