---
classification: null
created: '2026-12-27T08:49:49.402+01:00'
id: feat-49-check-reference-docs-per-file
status: planning
type: feat
updated: '2026-12-27T08:49:49.402+01:00'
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

- [ ] ACC-001: A test shows that a changed lint result of one file in a case with two files makes the gate fail.
- [ ] ACC-002: `just reference-docs` gives the same test set, with the pinned version in the output; `just check-reference-docs` passes.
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

- [ ] Task 100.100: Compare per file in the gate, with a test.
- [ ] Task 100.110: Read the pinned version in the generator.
- [ ] Task 100.120: Add `timeout-minutes` and correct the status of feat-8.

#### Phase 200: Gates

- [ ] Task 200.100: Run `just reference-docs`, `just check-reference-docs` and `just test-gates`.

## Progress

### Current Status

**As of 2026-12-27**: Work unit created on the branch `feat-23-burndown-ci-jobs`. Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 07:50:00.000Z - Created

Work unit created for GitHub issue #49 (decided by Irene on 2026-12-27).
