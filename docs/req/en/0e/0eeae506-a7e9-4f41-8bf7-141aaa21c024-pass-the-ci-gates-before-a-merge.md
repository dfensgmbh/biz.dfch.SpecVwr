---
classification: null
created: '2026-11-30T20:09:57.350+01:00'
id: 0eeae506-a7e9-4f41-8bf7-141aaa21c024
status: draft
type: req
updated: '2026-12-10T07:45:00.000+01:00'
version: 1.0.0
---

# Pass the CI Gates Before a Merge

Each pull request to dev or main MUST pass the CI gates and MUST have the approval of a person other than the developer.

## Description

The rules are the same as in biz.dfch.SpecMgrDemo: each CI job runs one
just recipe, each action is pinned to a full commit SHA, and CODEOWNERS
protects the CI configuration, the justfile, the gate scripts and the
decisions. Gates for SpecVwr (QA 850d1d09-40af-480b-b716-33295a157159,
7.0010): valid specmgr docs, Conventional Commits (feature number as
scope; no scope for commits that belong to no feature, 0.0140), permitted
licences (SBOM), lint, unit tests with 99 % line coverage (0.0110),
end-to-end tests that check that all functions work with the keyboard
only, mutation tests, architecture tests, traceability, scans for
vulnerabilities, secrets and workflows, `scripts/render-diagrams.sh
--check`, and a check that compares the list of supported types with the
types of SpecMgr (DEC d3449452-ae91-4f67-b9c8-821a92985add). The gates for the Java backend of biz.dfch.SpecMgrDemo do not
apply.

## Characteristics

1. Maintainability
2. Security

## Level

StRS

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

2026-12-06: the maintainer selected the gates (QA
850d1d09-40af-480b-b716-33295a157159, 7.0010): all gates of
biz.dfch.SpecMgrDemo except the Java gates, plus the diagram check, from
the start of P2; not introduced step by step.
