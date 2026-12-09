---
classification: null
created: '2026-11-30T20:09:55.338+01:00'
id: 58c1fdb8-871a-4bd7-99d3-13e95d29474a
status: draft
type: req
updated: '2026-12-09T08:24:24.862+01:00'
version: 1.0.0
---

# Show the Content of a Doc

When the user opens a doc, SpecVwr MUST show its formatted frontmatter without the field classification, its title and its body as a scrollable, formatted Markdown view.

## Description

The business analyst wants a rich Markdown view, not the raw text. SpecVwr does not show the classification anywhere (REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772, CISO 2026-12-08), so the formatted frontmatter leaves out this field.

## Characteristics

1. Functional Suitability
2. Interaction Capability

## Level

MUST

## Priority

15

## Tags

- artifact-view

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 1.0030 (business analyst)

## Related Artifacts

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode

## Notes

Open: can the user also select the references in the body of a doc in this view, to open the referenced doc?
