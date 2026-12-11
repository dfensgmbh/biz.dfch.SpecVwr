---
classification: null
created: '2026-11-30T20:09:55.641+01:00'
id: 316a93c5-4a82-4ebf-8937-36d731c36924
status: draft
type: req
updated: '2026-12-11T12:33:15.513+01:00'
version: 1.0.0
---

# Show the First Page Within 20 Seconds

SpecVwr MUST show the first page of the table within 20 seconds after the user opens SpecVwr.

## Description

The limit applies to a large repository (several hundred to some thousand
docs, about 20 references each).

The speed is tested with a reference set of up to 3,000 docs: synthetic
docs of all supported doc types with references between them, made by
the generator of feat-8 (GitHub issue #8) (product owner, 2026-12-11, QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010).

## Characteristics

1. Performance Efficiency

## Level

SRS

## Priority

20

## Tags

- performance

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 2.0020 (client), 2.0030 (maintainer)

## Related Artifacts

### Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode

## Notes

Open, needed to make the limit measurable: the reference repository for
the test (number of docs and references) and the reference computer.
