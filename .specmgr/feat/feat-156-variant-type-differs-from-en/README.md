---
classification: null
created: '2026-12-28T22:24:04.480+01:00'
id: feat-156-variant-type-differs-from-en
status: planning
type: feat
updated: '2026-12-28T22:24:10.695+01:00'
version: 1.0.0
---

# Feature: A Variant With Another Type Than the EN Variant Is an Invalid Doc

## Plan

### Overview

Decided by the product owner on 2026-12-28 (D1 of his review of PR #56): a language variant whose type differs from the type of the EN variant of the same doc is an invalid doc, as he accepted on 2026-12-20 (open question 4 of the data model TXT 30490230-e764-49f3-acf1-45e597223d25). The list of problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 covers the checks of one file and does not revoke it. GitHub issue #156. On the branch of feat-144 (PR #150), because the index of feat-154 gives the finding and its test uses the new case of the test set (decided by Irene on 2026-12-28, fewer pull requests).

### Requirements

- REQ-001: The list of problems of REQ e5afbfa8 has the line "the type differs from the type of the EN variant of the same doc".
- REQ-002: The test set of feat-8 has a case for this check that is different from the case `type-mismatch` (the type against the folder).
- REQ-003: The data model TXT 30490230 says the same (PR #56).

### Acceptance Criteria

- [x] ACC-001: REQ e5afbfa8 has the line and a note of 2026-12-28. Done on 2026-12-28.
- [x] ACC-002: The case `de-other-type` is in the generator and in CASES.md; the other cases and the generated docs stay the same (the case has a random source of its own); `just check-reference-docs` passes. Done on 2026-12-28.
- [x] ACC-003: TXT 30490230 is aligned (PR #56, commit 05b0363). Done on 2026-12-28.
- [x] ACC-004: The index gives the finding `type-differs-from-en`, tested with the new case (feat-154, Task 100.120). Done on 2026-12-28.
- [ ] ACC-005: The product owner reviews and merges the pull request, which closes #156.

### Scope

#### Included

- REQ e5afbfa8, the generator of the test set and the test set, the test of the index with the new case.

#### Explicitly Out Of Scope

- The finding in the index (feat-154, Task 100.120) and the data model (feat-55, PR #56): they are done in their own work units.

### Dependencies

#### Depends On

- The decision D1 of the product owner on PR #56.

### Task List

#### Phase 100: Requirement and Test Set

- [x] Task 100.100: Add the line and the note to REQ e5afbfa8. Done on 2026-12-28.
- [x] Task 100.110: Add the case `de-other-type` to the generator (with a random source of its own) and make the test set again (`just reference-docs`): EN REQ, DE variant DEC in the folder of the DEC; `specmgr lint` finds the DE variant invalid (the sections of a REQ). Done on 2026-12-28.
- [x] Task 100.120: A test of the index with the case. Done on 2026-12-28: 77 tests in `plugin/`.

#### Phase 200: Close

- [ ] Task 200.100: Run the gates, commit and push on the branch of feat-144 (PR #150, which also closes #156).

## Progress

### Current Status

**As of 2026-12-28, 21:23Z**: Phase 100 is done; `check-reference-docs` and the tests of `plugin/` pass. The generator and the test set need the review of the code owner. Next: Task 200.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-28 21:23:48.000Z - Created

Created for GitHub issue #156 of the product owner.

### Related PRs / Commits

- GitHub issue #156
- PR #150
- PR #56 (commit 05b0363)
