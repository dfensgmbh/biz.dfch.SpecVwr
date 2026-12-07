---
classification: null
created: '2026-12-07T13:37:37.601+01:00'
id: c4c064eb-3d97-442d-9d6a-a98790091728
status: draft
type: req
updated: '2026-12-07T13:37:37.601+01:00'
version: 1.0.0
---

# Do Not Give Doc Content to the AI Model

SpecVwr MUST NOT register tools or other interfaces that give the content of docs to the AI model of OpenCode.

## Description

SpecMgr docs can be classified. SpecVwr shows them only to the user in the terminal (DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17). The CISO interview can extend this rule.

## Characteristics

1. Security

## Level

MUST NOT

## Priority

10

## Tags

- security
- classification

## Source

Review of PR #1 by the product owner, 2026-12-07

## Related Artifacts

### Requirements

- REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4: Keep All Data on the Local Computer
- REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772: Show All Docs Regardless of Classification

### Decisions

- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: Show All Docs Regardless of Classification and Keep All Data Local
