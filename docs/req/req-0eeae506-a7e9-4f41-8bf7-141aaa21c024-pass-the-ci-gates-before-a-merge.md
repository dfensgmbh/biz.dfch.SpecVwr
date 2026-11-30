---
classification: null
created: '2026-11-30T20:09:57.350+01:00'
id: 0eeae506-a7e9-4f41-8bf7-141aaa21c024
status: draft
type: req
updated: '2026-11-30T20:09:57.350+01:00'
version: 1.0.0
---

# Pass the CI Gates Before a Merge

Each pull request to dev or main MUST pass the CI gates and MUST have the approval of a person other than the developer.

## Description

The rules are the same as in biz.dfch.SpecMgrDemo: each CI job runs one
just recipe, each action is pinned to a full commit SHA, and CODEOWNERS
protects the CI configuration, the justfile, the gate scripts and the
decisions. Gates: valid specmgr docs, Conventional Commits with the feature
number as scope, permitted licences (SBOM), lint, unit tests, end-to-end
tests with an accessibility check, mutation tests, architecture tests,
traceability, and scans for vulnerabilities, secrets and workflows.

## Characteristics

1. Maintainability
2. Security

## Level

MUST

## Priority

20

## Tags

- ci
- process

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 7.0010 (maintainer)

## Related Artifacts

### Goals

- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens

## Notes

Open: which SpecMgrDemo gates apply to SpecVwr (TSK
99136108-dccf-45ba-a974-ded247d4a2c9, task 13).
