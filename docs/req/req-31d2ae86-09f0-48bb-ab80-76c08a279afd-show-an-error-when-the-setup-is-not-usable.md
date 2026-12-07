---
classification: null
created: '2026-12-07T13:37:37.351+01:00'
id: 31d2ae86-09f0-48bb-ab80-76c08a279afd
status: draft
type: req
updated: '2026-12-07T14:40:54.422+01:00'
version: 1.0.0
---

# Show an Error When the Setup Is Not Usable

When the docs folder is not found, the `.env` file exists but cannot be read, or the docs have a format version that SpecVwr does not support, SpecVwr MUST show an error that names the problem.

## Description

In these cases SpecVwr cannot show anything useful, so a warning is not enough. Problems with single docs or references stay warnings (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061).

When there is no `.env` file, or the variable SPECMGR_DOCS_DIR is not set, SpecVwr uses the folder `docs` (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f); this is not an error. The format version is the frontmatter field `version` (QA a3356be2-3423-4433-9ba8-435d2f9f1b7c, 0.0020). The first version of SpecVwr supports the format version 1.0.0.

## Characteristics

1. Reliability
2. Interaction Capability

## Level

MUST

## Priority

20

## Tags

- errors
- setup

## Source

Review of PR #1 by the product owner, 2026-12-07

## Related Artifacts

### Requirements

- REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f: Read the Docs Folder From the SpecMgr Configuration

### Decisions

- DEC f2633a37-873f-4ed7-b7d6-eb3d68986061: Show a Warning for Invalid Artifacts and Missing Data
