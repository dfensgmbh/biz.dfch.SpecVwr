---
classification: null
created: '2026-11-30T20:09:56.288+01:00'
id: e5afbfa8-8c8b-4a58-a047-e17275703744
status: draft
type: req
updated: '2026-12-28T22:18:38.804+01:00'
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
- the type differs from the type of the EN variant of the same doc (a
  check of the language variants of one doc, not of one file; product
  owner, 2026-12-20, open question 4 of the data model TXT
  30490230-e764-49f3-acf1-45e597223d25, confirmed on 2026-12-28, GitHub
  issue #156);
- the format version (`version`) is not a supported one for the type
  of the doc (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd);
- the doc has no H1 title outside a fenced code block;
- the file starts with a UTF-8 byte order mark (BOM). SpecVwr reads
  the doc as if the BOM were not there and shows it in the table, and
  the warning says that `specmgr lint` does not accept the file because
  of the BOM (product owner, 2026-12-25, GitHub issue #117).

SpecVwr does not check the schema of a doc (for example the mandatory
sections or the allowed status values); this is the task of specmgr
(`specmgr lint`). A call of `specmgr lint` in the background (variant
A3) is not in the first version; it is in Vnext (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010).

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

2026-12-28: the type of a language variant against the type of the EN variant is new in the list. The product owner had accepted this finding on 2026-12-20 (open question 4 of the data model TXT 30490230-e764-49f3-acf1-45e597223d25); the list of 2026-12-20 covers the checks of one file and does not revoke it (D1 of his review of PR #56, 2026-12-28). It is a different check from the case `type-mismatch` of the test set, which compares the type in the frontmatter with the folder. GitHub issue #156.

2026-12-25: after the answers of the product owner to QA 04c20099-b200-46ad-a919-2e82f8b10f70, the background call of `specmgr lint` (A3) is in Vnext (0.0010), and the format version is checked against the supported version of the type of the doc (1.0030; REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd). GitHub issue #120.

2026-12-25: the byte order mark (BOM) is new in the list. `specmgr lint` 0.40.0 does not find the frontmatter of a file that starts with a BOM (case `bom` of the test set, GitHub issue #105). The product owner chose option C: SpecVwr reads the doc and shows a warning. Not chosen: A, the doc is invalid with "no frontmatter" (the row would lose its id, type and title although the content is fine); B, the doc is valid without a warning (SpecVwr would show a doc as fine that `specmgr lint` rejects). GitHub issue #117.

2026-12-20: the list of problems in the description is new. The product owner decided in the review of spike A (PR #72, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc) that SpecVwr reads only a fixed set of the format (frontmatter fields, the first H1, the references) and does not repeat the validation of specmgr, so that a change of the schemas in specmgr does not break SpecVwr.
