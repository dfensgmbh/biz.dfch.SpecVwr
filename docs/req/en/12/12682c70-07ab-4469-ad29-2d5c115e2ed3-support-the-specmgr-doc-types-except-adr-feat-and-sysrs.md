---
classification: null
created: '2026-11-30T20:09:56.176+01:00'
id: 12682c70-07ab-4469-ad29-2d5c115e2ed3
status: draft
type: req
updated: '2026-12-31T15:00:11.805+01:00'
version: 1.0.0
---

# Support the SpecMgr Doc Types Except ADR, FEAT and SYSRS

SpecVwr MUST show the SpecMgr doc types in the docs folder and MUST NOT show ADRs, FEATs and SYSRSs in the first version.

## Description

ADRs are deprecated. FEATs and SYSRSs are not part of the first version.

Supported types:

- GOL, REQ, UC, DEC, RSK, TSK, QA, PRB, SOP, VCR, TXT (Markdown files)
- SET (Markdown file, new in specmgr 0.39.0): one row with the title and
  the description; its items are references to the bundled artifacts
- SVG (the frontmatter is inside an `.svg` file): one row with the
  frontmatter and the title; SpecVwr does not render the image

SpecVwr reads the folder layout of specmgr 0.39.0:
`docs/{type}/{language}/{id[:2]}/{id}-{slug}.md` (`.svg` for SVG).
specmgr 0.39.0 no longer has the type ADR; a reference to an ADR in an
older doc still gets the neutral marker (REQ
8cc825b6-57c1-4282-9f0b-fc2d6f46982f).

When the type in the frontmatter differs from the type of the folder,
SpecVwr shows the type of the folder, without its own warning, as specmgr
0.40.0 does (D2, comment on PR #140).

New types are added through a code change. A doc of an unknown type gets a
row marked "unsupported type" (DEC d3449452-ae91-4f67-b9c8-821a92985add).

## Characteristics

1. Functional Suitability
2. Compatibility

## Level

SRS

## Priority

10

## Tags

- scope
- doc-types

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 1.0010, 3.0050 and 8.0010 (maintainer)

## Related Artifacts

### Decisions

- DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a: Do Not Support ADRs and FEATs in the First Version
- DEC d3449452-ae91-4f67-b9c8-821a92985add: Add New Artifact Types Through a Code Change

## Notes

2026-12-06: the maintainer answered QA 1.0010: all types except ADR, FEAT
and SYSRS. Title and statement changed.

2026-12-07: the product owner asked in the review of PR #1 for an explicit
list and for the SVG type. The proof of concept checks how SpecVwr reads
the frontmatter of SVG docs.

2026-12-10: specmgr 0.39.0 adds the type SET and removes ADR, and it uses
the sharded folder layout. The product owner decided that SET is
supported in the first version.

2026-12-28: the rule for a type in the frontmatter that differs from the
folder is new (D2 of the product owner on 2026-12-28, comment on PR #140).
