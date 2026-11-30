---
classification: null
created: '2026-11-30T20:09:56.053+01:00'
id: e445fab2-3e58-43f6-84dd-165b3c17cf3f
status: draft
type: req
updated: '2026-11-30T20:09:56.053+01:00'
version: 1.0.0
---

# Read the Docs Folder From the SpecMgr Configuration

SpecVwr MUST read the docs from the folder in the variable SPECMGR_DOCS_DIR of the .env file, and MUST use the folder "docs" when the variable is not set.

## Description

SpecVwr uses the same configuration and the same default as SpecMgr.

## Characteristics

1. Compatibility

## Level

MUST

## Priority

10

## Tags

- configuration
- interfaces

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 3.0010 and 3.0050 (maintainer)

## Related Artifacts

### Decisions

- DEC d2b567df-ca4d-499b-b1c5-b9420659df25: How SpecVwr Reads the SpecMgr Docs
- DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a: Do Not Support ADRs and FEATs in the First Version

## Notes

Open: where SpecVwr looks for the .env file (the folder where OpenCode
was started?).
