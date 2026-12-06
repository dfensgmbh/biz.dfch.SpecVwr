---
classification: null
created: '2026-11-30T20:10:44.188+01:00'
id: a788d4f7-6040-496b-a85d-9b9b0df076b6
status: draft
type: uc
updated: '2026-12-06T13:06:05.372+01:00'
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

User (business analyst, architect or tester)

### Trigger

The user selects a reference cell.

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

### Extension 2a. The referenced doc does not exist

1. SpecVwr shows a warning, highlighted in colour, with the reference that it could not find.
2. The use case ends.

### Extension 2b. The referenced doc is an ADR or a FEAT

1. SpecVwr shows that this type is not supported.
2. The use case ends.

## Open Issues

- How far back can the user go (a history of the navigation)?

## Related Information

### Notes

- Requirements: REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62.
- 2026-12-06 (QA 1.0010, 1.0080): a reference is a structured reference or the UUID of another doc in the free text; SpecVwr also shows the incoming references (MUST).
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0020, 0.0021, 1.0070, 5.0010, 5.0011.

### Assumptions

- The references are in the docs; SpecVwr does not make new references.
