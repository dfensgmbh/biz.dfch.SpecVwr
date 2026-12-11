---
classification: null
created: '2026-11-30T20:09:54.773+01:00'
id: 67443692-c8cf-4827-93e2-c9ada1ecabdd
status: draft
type: req
updated: '2026-12-11T12:19:31.215+01:00'
version: 1.0.0
---

# Show the Docs in a Table

SpecVwr MUST show the SpecMgr docs in a table with one row for each doc.

## Description

The table is similar to a spreadsheet. It replaces the diagram of the first
project idea.

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

SRS

## Priority

10

## Tags

- table

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0020 (maintainer)

## Related Artifacts

### Decisions

- DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b: Show the Artifacts in a Table Instead of a Diagram

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode
- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## More Information

A possible implementation of the table is shown in the mockup of QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (1.0060, decision of the product owner on 2026-12-11): two lines for each doc, colour coded type and status, arrows for the incoming and outgoing references, and a language cell that opens the variants.

![Mockup: possible implementation of the table](../../../img/a3dbc7a1-c850-44d6-b436-4a16ce7494e7-requirements-walkthrough-with-the-client.svg)

## Notes

Open: which columns the table shows (for example type, title, status, id,
classification, updated, references, languages).
