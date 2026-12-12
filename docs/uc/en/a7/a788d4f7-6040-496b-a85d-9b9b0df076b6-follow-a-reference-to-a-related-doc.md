---
classification: null
created: '2026-11-30T20:10:44.188+01:00'
id: a788d4f7-6040-496b-a85d-9b9b0df076b6
status: draft
type: uc
updated: '2026-12-12T21:34:39.992+01:00'
version: 1.0.0
---

# Follow a Reference to a Related Doc

## Characteristic Information

### Goal in Context

A user wants to go from one artifact to a related artifact, for example from a risk to the decision that treats it, to understand how the specification fits together.

### Scope

SpecVwr (OpenCode v2 plugin, terminal user interface)

### Level

User Goal

### Preconditions

- SpecVwr shows the table or a doc that has at least one reference.

### Success End Condition

- SpecVwr shows the referenced doc, and the user can go back to where they started.

### Failed End Condition

- SpecVwr shows a warning that the referenced doc does not exist.

### Primary Actor

The user (business analyst, architect or tester)

### Trigger

The user wants to see a doc that is related to the doc that SpecVwr shows.

### Frequency

Many times per day for each user.

### Priority

Top

### Channels to Primary Actor

- OpenCode terminal user interface, keyboard only

### Related Use Cases

- Browse the Docs in the Table
- Read a Doc

## Main Success Scenario

1. The user selects a reference cell of a doc.
2. SpecVwr shows the referenced doc.
3. The user follows a reference of this doc.
4. SpecVwr shows that doc.
5. The user goes back.
6. SpecVwr shows the previous doc.

## Extensions

### Extension 1a. The user knows only one doc and looks for the docs that refer to it

1. The user selects the incoming references cell (←) of the row of the doc in the table.
2. SpecVwr shows the docs that refer to this doc.
3. The user selects one of them. Continue with step 2.

### Extension 2a. The referenced doc does not exist

1. SpecVwr shows a warning, highlighted in colour, with the reference that it could not find.
2. The use case ends.

### Extension 2b. The referenced doc is an ADR, a FEAT or a SYSRS

1. The reference cell shows a neutral marker, for example "FEAT - not shown", not a warning. SpecVwr does not open the referenced doc.
2. The use case ends.

### Extension 5a. The user goes straight back to the table

1. SpecVwr shows the table.
2. The use case ends.

## Open Issues

- Which key takes the user straight back to the table (REQ 068f7348-209a-469c-a024-8f6a97aa33df)?

## Related Information

### Notes

- Sequence diagram: TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 (Sequence Diagrams of the SpecVwr Use Cases).
- Requirements: REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62, REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f, REQ dc61158b-38ce-4236-8be3-4a4e5613fe38, REQ 068f7348-209a-469c-a024-8f6a97aa33df.
- 2026-12-12 (review of PR #1 by the developer): the trigger is the wish of the user, not a copy of step 1; the primary actor is "The user", so that the specmgr sequence skeleton attributes the steps (ASD-STE100: articles kept).
- 2026-12-12 (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0040, client): the user goes back step by step along the trail of opened docs, up to the table (REQ dc61158b-38ce-4236-8be3-4a4e5613fe38), or straight back to the table (REQ 068f7348-209a-469c-a024-8f6a97aa33df, extension 5a).
- 2026-12-07 (review of PR #1): a reference to an ADR, a FEAT or a SYSRS shows a neutral marker, not a warning (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f).
- 2026-12-06 (QA 1.0010, 1.0080): a reference is a structured reference or the UUID of another doc in the free text; SpecVwr also shows the incoming references (MUST).
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0020, 0.0021, 1.0070, 5.0010, 5.0011.

### Assumptions

- The references are in the docs; SpecVwr does not make new references.
