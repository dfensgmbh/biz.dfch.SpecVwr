---
classification: null
created: '2026-11-30T20:09:55.843+01:00'
id: 10e41b79-c642-4adf-8fec-9f2060315680
status: draft
type: req
updated: '2026-12-13T00:24:00.890+01:00'
version: 1.0.0
---

# Show the Result of a Search, Filter or Sort Within 7 Seconds

SpecVwr MUST show the first page of the result of a search, a filter or a sort over all docs within 7 seconds.

## Description

The maintainer accepts best effort for search, filter and sort within the
load-time limits (QA 2.0030). Best effort means: the result is complete
(all docs, not only the page that is shown), and its first page is shown
within the limit for a next page (REQ
a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e). The limit applies to the same large
repository as the limit for the first page (REQ
316a93c5-4a82-4ebf-8937-36d731c36924).

## Characteristics

1. Performance Efficiency

## Level

SRS

## Priority

30

## Tags

- performance
- search
- filter

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 2.0030 (maintainer)

## Related Artifacts

### Requirements

- REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e: Show Each Next and Previous Page Within 7 Seconds
- REQ 316a93c5-4a82-4ebf-8937-36d731c36924: Show the First Page Within 20 Seconds

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode

## Notes

2026-12-07: changed from SHOULD to MUST in the review of PR #1 by the
product owner, because all requirements stay MUST (QA 0.0062). The
statement now has a measurable limit: 7 seconds, the limit for a next
page.

2026-12-12: title changed from "Search, Filter and Sort With Best Effort"
to match the statement (a fixed limit, not best effort), in the review of
PR #1 by the developer.
