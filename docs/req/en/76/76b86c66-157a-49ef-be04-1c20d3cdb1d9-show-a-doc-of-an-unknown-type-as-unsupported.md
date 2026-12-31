---
classification: null
created: '2026-12-07T13:37:24.366+01:00'
id: 76b86c66-157a-49ef-be04-1c20d3cdb1d9
status: draft
type: req
updated: '2026-12-31T15:00:11.805+01:00'
version: 1.0.0
---

# Show a Doc of an Unknown Type as Unsupported

When SpecVwr finds a doc of a type that it does not support, it MUST show the doc in one row marked "unsupported type", and its doc view MUST show only its frontmatter (without the field classification) and its raw text, cleaned (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).

## Description

A new SpecMgr type is then visible before the next SpecVwr release, and the view stays complete (DEC d3449452-ae91-4f67-b9c8-821a92985add, DEC f2633a37-873f-4ed7-b7d6-eb3d68986061). This does not apply to ADR, FEAT and SYSRS, which SpecVwr does not show on purpose.

A row of an "unsupported type" counts as a warning, in the filter "only rows with warnings" and in the number of warnings (REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0050, client).

The raw text is not in the table, only in the doc view (decided by the product owner on 2026-12-28, comment on PR #147).

## Characteristics

1. Functional Suitability
2. Flexibility

## Level

SRS

## Priority

20

## Tags

- doc-types

## Source

Review of PR #1 by the product owner, 2026-12-07

## Related Artifacts

### Requirements

- REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3: Support the SpecMgr Doc Types Except ADR, FEAT and SYSRS

### Decisions

- DEC d3449452-ae91-4f67-b9c8-821a92985add: Add New Artifact Types Through a Code Change

## Notes

2026-12-28: the row is in the table; the frontmatter and the cleaned raw
text are only in the doc view (decided by the product owner on 2026-12-28,
comment on PR #147).
