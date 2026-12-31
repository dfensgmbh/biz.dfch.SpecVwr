---
classification: null
created: '2026-11-30T20:09:57.465+01:00'
id: 4234b4d7-8b63-487e-ade3-4afab3e52b82
status: draft
type: req
updated: '2026-12-31T14:57:55.834+01:00'
version: 1.0.0
---

# Deliver SpecVwr as an OpenCode Plugin Package

SpecVwr MUST be delivered as an OpenCode plugin in a public npm package on npmjs.com.

## Description

Users add the package with a pinned version to the plugins list of
opencode.json(c), or install it with `opencode plugin add`. Version 1 is
installed from the public npm registry only; a local plugin folder or an
internal registry is not supported in version 1. The licence AGPL-3.0-only
permits the public package.

## Characteristics

1. Flexibility

## Level

StRS

## Priority

30

## Tags

- delivery

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 7.0020 (maintainer)

## Related Artifacts

### Decisions

- DEC 1c383064-b767-4329-b02b-6ce2159da815: Build SpecVwr as an OpenCode v2 Plugin

## Notes

2026-12-06: the maintainer confirmed the public npm package (QA
850d1d09-40af-480b-b716-33295a157159, 7.0020). Open: conditions for
classified environments (CISO interview, 6.0100).

2026-12-08: the CISO answered that version 1 supports the public npm
registry only (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100).

2026-12-28: the product owner confirmed it; a local folder or an internal
registry becomes a Vnext REQ (comment on PR #137, GitHub issue #141).
