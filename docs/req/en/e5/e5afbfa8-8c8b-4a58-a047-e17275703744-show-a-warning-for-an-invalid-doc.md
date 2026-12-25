---
classification: null
created: '2026-11-30T20:09:56.288+01:00'
id: e5afbfa8-8c8b-4a58-a047-e17275703744
status: draft
type: req
updated: '2026-12-20T18:19:12.265+01:00'
version: 1.0.0
---

# Show a Warning for an Invalid Doc

When a doc is not valid, SpecVwr MUST show a warning in the warning column that says what the problem is, MUST mark the cell with the problem, MUST make the warning clear with colour and with the symbol ⚠ (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061), and MUST continue to show the other docs.

## Description

An invalid doc must not block the view. The warning is in the warning
column of the row, and the cell with the problem is marked. The warning
is also clear without colour, because not all terminals show colour (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 5.0010, client).

In the first version, a doc is not valid when SpecVwr finds one of these
problems while it reads the doc (product owner, 2026-12-20, review of PR
#72):

- the file is not UTF-8;
- the file has no frontmatter, or the frontmatter is not valid YAML;
- the frontmatter has no `id` or no `type`;
- the type is not one of the supported types (REQ
  12682c70-07ab-4469-ad29-2d5c115e2ed3);
- the `id` differs from the UUID in the file name;
- the format version (`version`) is not a supported one (REQ
  31d2ae86-09f0-48bb-ab80-76c08a279afd);
- the doc has no H1 title outside a fenced code block.

SpecVwr does not check the schema of a doc (for example the mandatory
sections or the allowed status values); this is the task of specmgr
(`specmgr lint`, optionally in the background, variant A3).

## Characteristics

1. Reliability
2. Safety

## Level

SRS

## Priority

20

## Tags

- warnings

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 5.0010 and 5.0030 (maintainer), 5.0011 (client); the symbol ⚠ from the review of PR #1 by the product owner, 2026-12-12 (answer 1)

## Related Artifacts

### Decisions

- DEC f2633a37-873f-4ed7-b7d6-eb3d68986061: Show a Warning for Invalid Artifacts and Missing Data

## Notes

2026-12-20: the list of problems in the description is new. The product owner decided in the review of spike A (PR #72, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc) that SpecVwr reads only a fixed set of the format (frontmatter fields, the first H1, the references) and does not repeat the validation of specmgr, so that a change of the schemas in specmgr does not break SpecVwr.
