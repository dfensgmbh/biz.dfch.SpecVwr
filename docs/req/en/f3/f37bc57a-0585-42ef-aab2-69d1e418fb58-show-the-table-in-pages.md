---
classification: null
created: '2026-11-30T20:09:55.538+01:00'
id: f37bc57a-0585-42ef-aab2-69d1e418fb58
status: draft
type: req
updated: '2026-12-13T00:22:45.111+01:00'
version: 1.0.0
---

# Show the Table in Pages

SpecVwr MUST show the table in pages, MUST let the user go to the next and to the previous page, and MUST show the page number with the number of pages (for example "page 3 of 12").

## Description

A large SpecMgr repository has several hundred to some thousand docs, and
each doc has about 20 references on average. The reference set for the
speed tests has up to 3,000 docs (REQ
316a93c5-4a82-4ebf-8937-36d731c36924).

With two lines for each row (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd)
and the minimum terminal size of 113 columns and 19 rows, a page shows
about 7 docs.

## Characteristics

1. Performance Efficiency
2. Interaction Capability

## Level

SRS

## Priority

15

## Tags

- table
- paging

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 2.0010 (maintainer); the previous page and the page number from the review of PR #1 by the product owner, 2026-12-12 (answer 2)

## Related Artifacts

### Requirements

- REQ 303c5812-5deb-487f-8a98-6f8bbbab7694: Show the Number of Docs in the Table

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode

## Notes

Open: how many rows a page has, or whether the page size follows the size
of the terminal.
