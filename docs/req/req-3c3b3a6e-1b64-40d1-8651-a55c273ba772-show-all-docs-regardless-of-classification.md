---
classification: null
created: '2026-11-30T20:09:56.695+01:00'
id: 3c3b3a6e-1b64-40d1-8651-a55c273ba772
status: draft
type: req
updated: '2026-12-09T08:24:25.891+01:00'
version: 1.0.0
---

# Show All Docs Regardless of Classification

SpecVwr MUST show all docs, regardless of the value of the field classification, without a warning, and MUST NOT show the classification.

## Description

SpecMgr and SpecVwr operate in the security context of the logged-in
user: SpecVwr shows only the docs that the user may see anyway. SpecVwr
treats all docs equally and supports any classification (the field is
free text in SpecMgr). Decided by the CISO on 2026-12-08 (QA
f1070db2-2f12-4885-99ae-ad067904eb48, 6.0050, 6.0070); DEC
265b9a03-c075-4e66-8eef-1e55c44aaf17.

## Characteristics

1. Functional Suitability
2. Security

## Level

MUST

## Priority

25

## Tags

- security
- classification

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 6.0010 (maintainer); QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0050 and 6.0070 (CISO)

## Related Artifacts

### Decisions

- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: Show All Docs Regardless of Classification and Keep All Data Local

## Notes

2026-12-07: the product owner decided in the review of PR #1 that the
classification is a column. The CISO interview can change this
requirement.

2026-12-08: the CISO decided that SpecVwr does not show the
classification; this overrules the decision of 2026-12-07, and the
product owner confirmed it. The column is removed.

2026-12-09: the product owner confirmed again in the review of PR #1.
"Does not show" applies everywhere: the formatted frontmatter of the doc
view and of an "unsupported type" row leaves out the field classification
(REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a, REQ
76b86c66-157a-49ef-be04-1c20d3cdb1d9).
