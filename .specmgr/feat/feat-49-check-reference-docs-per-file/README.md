---
classification: null
created: '2026-12-27T08:49:49.402+01:00'
id: feat-49-check-reference-docs-per-file
status: review
type: feat
updated: '2026-12-28T10:00:00.000+01:00'
version: 1.0.0
---

# Feature: Gate check-reference-docs: Compare per File, the Pinned specmgr Version, a CI Timeout

## Plan

### Overview

Follow-up of the review of PR #21 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0010, items 2, 4 and 5). GitHub issue #49. Shares the branch `feat-23-burndown-ci-jobs` and its pull request with feat-23, feat-108 and feat-136 (decided by Irene on 2026-12-27).

### Requirements

- REQ-001: `scripts/gates/check-reference-docs.py` compares the lint result per file, not per case, so that in the case `de-invalid` a change of the EN file is found (item 2).
- REQ-002: The generator of feat-8 writes the specmgr version that `.mcp.json` pins, not the fixed text "specmgr lint 0.40.0" (item 4).
- REQ-003: The CI job of the gate has a `timeout-minutes`; the status of the feature plan of feat-8 is correct (item 5).

### Acceptance Criteria

- [x] ACC-001: A test shows that a changed lint result of one file in a case with two files makes the gate fail. Done on 2026-12-27: `just test-gates` runs the gate with `--compare-lint` on `scripts/gates/fixtures/refdocs-*`: it passes on the good result and fails when the EN file of a per-file case becomes invalid, when its DE file becomes valid, and when a generated doc outside a case becomes invalid.
- [x] ACC-002: `just reference-docs` gives the same test set, with the pinned version in the output; `just check-reference-docs` passes. Done on 2026-12-27: no doc file changes; `CASES.md` changes only in the rows of feat-108 and the column "Lint" of `de-invalid` (`valid<br>invalid`); the version texts are the same, because the pin is 0.40.0; `just check-reference-docs`: 202 files generated again, 0 differences; 199 files in 49 cases linted, 0 differences.
- [ ] ACC-003: The code owner reviews and merges the pull request, which closes #49.

### Scope

#### Included

- `scripts/gates/check-reference-docs.py`, the generator of feat-8 (`.specmgr/feat/feat-8-reference-doc-generator/bin/`), the CI job, the status of feat-8.

#### Explicitly Out Of Scope

- The expectations in `CASES.md` (feat-108).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- feat-108 changes the same generator; do feat-49 first, then generate the test set once after both.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Compare per file in the gate, with a test. Done on 2026-12-27: `scripts/gates/check-reference-docs.py` (`expected_lint`, `compare_lint`, option `--compare-lint`); the column "Lint" of `CASES.md` has one value for the case or one value for each file, separated by `<br>`; the fixtures `scripts/gates/fixtures/refdocs-*` and four tests in `scripts/gates/test-gates.sh`.
- [x] Task 100.110: Read the pinned version in the generator. Done on 2026-12-27: `specmgr_version()` reads `.mcp.json`; the texts of `CASES.md` (the description and the case `bom`) use it. The case `ref-linebreak` keeps the fixed text "checked by hand: specmgr 0.40.0" (finding 8 of the review of PR #140, feat-108).
- [x] Task 100.120: Add `timeout-minutes` and correct the status of feat-8. Done on 2026-12-27: `timeout-minutes: 10` on the job `check-reference-docs` (it takes about 25 s); feat-8 is `done`.

#### Phase 200: Gates

- [x] Task 200.100: Run `just reference-docs`, `just check-reference-docs` and `just test-gates`. Done on 2026-12-27: all pass (`test-gates`: 40 tests).

## Progress

### Current Status

**As of 2026-12-27, 16:33Z**: Phases 100 and 200 done and committed (ee9df64, 9dc70c5), with the fixes of findings 1, 2, 7 and 10 of the review of PR #140; `just test-gates` has 44 tests, all pass. Next: the review of the code owner (ACC-003).

**As of 2026-12-27, 10:25Z**: Phases 100 and 200 done; not committed yet. Next: the commit with the other units of the branch (Irene asks), then the review of the code owner (ACC-003).

**As of 2026-12-27**: Work unit created on the branch `feat-23-burndown-ci-jobs`. Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 16:33:02.000Z - Findings of the review of PR #140

A review of PR #140 found 11 points. Irene decided to fix the points in the code; the AI did it and committed 9dc70c5:
- Finding 1: every row of `CASES.md` after the separator is a case, and a broken row stops the gate.
- Finding 2: a broken `CASES.md` or pin exits with 2.
- Finding 7: the pin is read from `.mcp.json` as JSON, with a strict PEP 440 version.
- Finding 10: the comments are updated.

`test-gates` has 44 tests, all passing. Finding 3 (`type-mismatch`) is a question for the product owner (test concept, PR #147), and finding 4 has its own issue (#148). Status `review`.

#### 2026-12-27 10:25:24.000Z - Per file, pinned version, timeout, feat-8 done

The gate compares the lint result of each file; the generator writes the pinned specmgr version and one lint value for each file of `de-invalid`; the CI job has a timeout; feat-8 is `done`. All gates pass locally.

#### 2026-12-27 07:50:00.000Z - Created

Work unit created for GitHub issue #49 (decided by Irene on 2026-12-27).
