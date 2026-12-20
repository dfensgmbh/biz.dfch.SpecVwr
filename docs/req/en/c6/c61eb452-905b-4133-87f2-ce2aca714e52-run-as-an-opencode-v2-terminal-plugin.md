---
classification: null
created: '2026-11-30T20:09:56.963+01:00'
id: c61eb452-905b-4133-87f2-ce2aca714e52
status: draft
type: req
updated: '2026-12-20T15:13:03.028+01:00'
version: 1.0.0
---

# Run as an OpenCode v2 Terminal Plugin

SpecVwr MUST run as a plugin of OpenCode v2 in the terminal user interface.

## Description

SpecVwr does not run in OpenCode v1 or in other tools; SpecVwr does not
support OpenCode 1.x, also not 1.19 (product owner, 2026-12-11, QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 3.0020). SpecVwr supports the
OpenCode version that is current when it is released; there is no
backward compatibility with older OpenCode 2 versions. When the current
OpenCode version changes during the project, the project changes to it
too (product owner, 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6,
3.0010). The version that the project works with is pinned in one place,
the install script of feat-31 (`scripts/install-opencode.sh`), and a work
unit raises it when a new OpenCode version is released; this REQ names
no version number (product owner, 2026-12-20, review of PR #62). The desktop interface is not part of the first version.

## Characteristics

1. Compatibility

## Level

SRS

## Priority

5

## Tags

- platform

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0030, 1.0060 and 3.0030 (maintainer)

## Related Artifacts

### Decisions

- DEC 1c383064-b767-4329-b02b-6ce2159da815: Build SpecVwr as an OpenCode v2 Plugin
- DEC 31ec07ed-0384-4379-94a2-9bafd9cc291a: Support Only the Terminal User Interface in the First Version

## Notes

2026-12-11: the lowest supported version is OpenCode 2.0 (product owner,
QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 3.0020).

2026-12-18: replaced by the current OpenCode version at the release, no
backward compatibility (product owner, QA
9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 3.0010).
