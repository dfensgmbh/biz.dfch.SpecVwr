---
classification: null
created: '2026-12-15T18:15:42.339+01:00'
id: c123cdb2-e89f-410a-9bc6-5a58ea25c319
status: accepted
type: req
updated: '2026-12-15T18:22:45.060+01:00'
version: 1.0.0
---

# Comply with the REUSE Specification

The repository of SpecVwr MUST comply with the REUSE Specification 3.3 (https://reuse.software), and `reuse lint` MUST pass as a CI gate.

## Description

Each file has its copyright and its licence in a form that tools can read:

1. Each source code file that can hold a comment starts with these two lines, in the comment syntax of the language:

   <!-- REUSE-IgnoreStart -->

   ```text
   SPDX-License-Identifier: AGPL-3.0-only
   SPDX-FileCopyrightText: <year> <name>, https://d-fens.ch
   ```

   <!-- REUSE-IgnoreEnd -->

2. The copyright holder is always the person who contributes, for example `2026 Ronald Rink, https://d-fens.ch`. The year is the year of the contribution. A new contributor adds an own `SPDX-FileCopyrightText` line and keeps the lines that exist.
3. The URL is separated from the name by a comma, not in angle brackets, and the line has no punctuation at the end.
4. Files that cannot hold a comment, generated files (for example the SVGs in `docs/img/`) and the specmgr documents get their information from an annotation in `REUSE.toml`.
5. The full licence text is in `LICENSES/AGPL-3.0-only.txt`. The `LICENSE` file stays for GitHub.

The gate runs `reuse lint` in the version that the gate script pins.

## Characteristics

1. Maintainability

## Level

StRS

## Priority

10

## Tags

- licence

## Source

Decided by the product owner on 2026-12-15: REUSE as a whole, the header format and the copyright holder (the person who contributes). The copyright of the files that existed on 2026-12-15 is Irene Hofstetter, who did the work (decided by the product owner on 2026-12-15).

## Related Artifacts

### Requirements

- REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f: Publish Under AGPL-3.0-only
- REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024: Pass the CI Gates Before a Merge

### Goals

- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens
