---
classification: null
created: '2026-11-30T20:09:55.941+01:00'
id: 7dceb03d-f390-46a9-afa5-a1fcf76236c0
status: draft
type: req
updated: '2026-12-11T12:32:46.766+01:00'
version: 1.0.0
---

# Show One Row per Doc in the Selected Language

SpecVwr MUST show one row for each doc in the selected language, with English as the default, and MUST show the languages of each doc in a language cell.

## Description

The language cell shows only the languages in which the doc exists. The
user selects a language in the language cell to open that language
variant of the doc; there is no separate link column. The variants of a
doc have the same UUID. When a doc does not exist in the selected
language, SpecVwr shows the row in the language of the doc with a
warning that the selected language is missing, and does not hide it. A reference cell opens the
variant in the selected language, else the EN variant; when the
referenced doc exists in neither language, it opens the doc in its own
language (DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd).

## Characteristics

1. Functional Suitability

## Level

SRS

## Priority

25

## Tags

- languages

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 3.0040 (maintainer), 3.0041 (client), decision of 2026-11-29; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0060 (product owner, 2026-12-11)

## Related Artifacts

### Decisions

- DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd: Show One Row per Artifact in the Selected Language

## Notes

2026-12-11: decided by the product owner after the mockup in QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (1.0060): a warning instead of the
marker; the language cell shows only the existing languages and opens
the variants; no link column.

2026-12-07: decided by the product owner in the review of PR #1: the row
is shown in the language of the doc with a marker.
