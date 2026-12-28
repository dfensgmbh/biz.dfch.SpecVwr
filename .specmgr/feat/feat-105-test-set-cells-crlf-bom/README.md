---
classification: null
created: '2026-12-24T18:39:43.331+01:00'
id: feat-105-test-set-cells-crlf-bom
status: done
type: feat
updated: '2026-12-25T14:49:24.325+01:00'
version: 1.0.0
---

# Feature: Test Set, Injection in Table Cells, CRLF and BOM

## Plan

### Overview

The test set of feat-8 (`tests/fixtures/reference-docs/`) misses cases that SpecVwr must handle: the injection payloads with OSC 8, OSC 52, C1 controls, bidi and zero-width characters are only in the body of their docs, not in a table cell, and no doc has CRLF line endings or a UTF-8 byte order mark (BOM). Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #105.

### Requirements

- REQ-001: The set has a case with OSC 8, OSC 52, C1 controls, a right-to-left override and a zero-width character in the title (a table cell).
- REQ-002: The set has a valid REQ with CRLF line endings and a REQ with a UTF-8 BOM, and `CASES.md` records the result of `specmgr lint` for both.
- REQ-003: The docs and cases that exist stay byte for byte the same.
- REQ-004: What SpecVwr shows for the cases of REQ-002 follows from REQ e5afbfa8-8c8b-4a58-a047-e17275703744 where it can; what it leaves open is asked of the product owner, not decided in this unit.

### Acceptance Criteria

- [ ] ACC-001: `just check-reference-docs` passes (200 files, 47 linted cases, no difference), also after the commit (the CRLF doc keeps its line endings in git).
- [ ] ACC-002: The diff of the set has only the three new docs and their rows in `CASES.md`.
- [ ] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`).
- [ ] ACC-004: The product owner has answered the question on the case `bom`, and approved the pull request; it closes #105.

### Scope

#### Included

- The generator `.specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py`: the cases `inj-cells`, `crlf`, `bom` and their expected values.
- `tests/fixtures/reference-docs/`: the set made again, `README.md` (counts, finding, coverage).
- `.gitattributes`: `-text` for the doc of the case `crlf`.

#### Explicitly Out Of Scope

- The comparison per file in `check-reference-docs` (issue #49).
- The setup cases in `tests/fixtures/setup/` and a check of the counts in the README.
- The other findings of the review of 2026-12-23.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- The new cases use their own random generator (`random.Random("feat-105")`), which is put back afterwards; so the generated docs, the other cases and the 40 references to the hub stay the same.
- `specmgr lint` 0.40.0 does not find the frontmatter after a BOM ("expected heading h1, got h2"), so the case `bom` is invalid; the case `crlf` is valid; the case `inj-cells` is valid.
- `.gitattributes` has `* text=auto eol=lf`; without `-text`, git would store the CRLF doc with LF, and the gate would fail after the commit.
- Spike B (PR #88) reads single files of the set in `reader.test.ts`, not counts; the new docs do not change its tests.
- REQ e5afbfa8-8c8b-4a58-a047-e17275703744 (product owner, 2026-12-20) lists the problems for which SpecVwr shows a doc as invalid, and says that SpecVwr does not check the schema, which is the task of specmgr. CRLF is not in the list, so the case `crlf` is a normal row. For the case `bom`, the open point is only whether a BOM before `---` counts as "the file has no frontmatter"; the reader of spike B (PR #88) skips the BOM.

### Task List

#### Phase 100: Cases

- [x] Task 100.100: Add the cases `inj-cells`, `crlf` and `bom` to the generator with their own random generator, and make the set again. Done on 2026-12-24.
- [x] Task 100.110: `.gitattributes` (`-text` for the CRLF doc) and the README of the set. Done on 2026-12-24.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #105) with the question to the product owner on the cases `crlf` and `bom`. Done on 2026-12-24: commit 760fcb9, PR #107.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #107 (merge commit 0b621f1, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #105 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-24**: All tasks done. PR #107 with the product owner as reviewer and the question on the case `bom`; the case `crlf` follows from REQ e5afbfa8. Next: the answer and the review of the product owner (ACC-004); record the answer in the generator (column "SpecVwr" of `CASES.md`); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #107 (merge commit 0b621f1, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #105 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-24 18:38:00.000Z - Earlier decisions of the product owner

A check of the units of the review against the earlier decisions found that REQ e5afbfa8 (product owner, 2026-12-20) mostly answers the question of this unit. The case `crlf` is a normal row; the question to the product owner is narrowed to the case `bom`. The generator, `CASES.md` and the README of the set say so.

#### 2026-12-24 17:45:00.000Z - PR #107

Committed (760fcb9) and pushed with Irene's permission; PR #107 opened with the product owner as reviewer and the question on the cases `crlf` and `bom`.

#### 2026-12-24 17:39:00.000Z - Created and changed

Work unit created: GitHub issue #105, this feature, the branch from `origin/dev`. Phase 100 done; `check-reference-docs` passes (200 files, 47 linted cases).
