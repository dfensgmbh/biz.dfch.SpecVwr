---
classification: null
created: '2026-12-27T08:49:49.551+01:00'
id: feat-108-test-set-expectations
status: review
type: feat
updated: '2026-12-28T10:00:00.000+01:00'
version: 1.0.0
---

# Feature: Test Set: Expectations in CASES.md After the Decisions of 2026-12-20

## Plan

### Overview

The expectations in the test set of feat-8 (`tests/fixtures/reference-docs/CASES.md`, written by the generator in `.specmgr/feat/feat-8-reference-doc-generator/bin/`) are older than two decisions of the product owner of 2026-12-20; spike B found it (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, findings 2 and 3; PR #88). GitHub issue #108. Shares the branch `feat-23-burndown-ci-jobs` and its pull request with feat-23, feat-49 and feat-136 (decided by Irene on 2026-12-27).

### Requirements

- REQ-001: SpecVwr does not check the schema of a doc (REQ e5afbfa8-8c8b-4a58-a047-e17275703744): the cases `bad-status`, `type-mismatch` and `de-invalid` expect no warning for the schema.
- REQ-002: The cases `inj-html` and `inj-svg` have the expectation that REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 (injection) gives, not only REQ e5afbfa8.
- REQ-003: Only a UUID is a specmgr id (product owner, 2026-12-20): the case `unsupported-refs` expects no marker for `FEAT feat-99-lorem-ipsum`.

### Acceptance Criteria

- [x] ACC-001: The generator has the new expectations; `just reference-docs` changes only the rows of `CASES.md` of these cases. Done on 2026-12-27: six rows change (bad-status, type-mismatch, unsupported-refs, de-invalid, inj-html, inj-svg); no doc file changes.
- [x] ACC-002: `just check-reference-docs` passes. Done on 2026-12-27.
- [ ] ACC-003: The code owner reviews and merges the pull request, which closes #108.

### Scope

#### Included

- The generator of feat-8 and the generated test set.

#### Explicitly Out Of Scope

- The reader of the proof of concept.

### Dependencies

#### Depends On

- feat-49 (same generator), on the same branch.

#### Blocks

- Task 28 of the project plan (automated tests with the test set).

### Design Notes

- Check each expectation against the REQ that it cites, and name the REQ in the row.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Change the expectations in the generator. Done on 2026-12-27: bad-status, type-mismatch and de-invalid expect no warning (REQ e5afbfa8: no schema check; a type that differs from the folder is not in its list); inj-html and inj-svg expect a safe display and no warning (REQ 6d2bb968, REQ e5afbfa8); unsupported-refs expects a neutral marker for the ADR and the SYSRS only, the FEAT id is not a reference.
- [x] Task 100.110: Generate the test set again and run `just check-reference-docs`. Done on 2026-12-27: passes.

## Progress

### Current Status

**As of 2026-12-27, 16:33Z**: Phase 100 done and committed (72c704a, 086205b), with the fixes of findings 5, 8 and 9 of the review of PR #140; `just check-reference-docs` passes. Open for the product owner: which type SpecVwr shows for `type-mismatch` (test concept, PR #147). Next: the review of the code owner (ACC-003).

**As of 2026-12-27, 10:25Z**: Phase 100 done; not committed yet. Open question for the review: which type SpecVwr shows for `type-mismatch` (the frontmatter or the folder); the row does not say it. Next: the commit with the other units of the branch (Irene asks), then the review of the code owner (ACC-003).

**As of 2026-12-27**: Work unit created on the branch `feat-23-burndown-ci-jobs`. Next: Task 100.100, after feat-49.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 16:33:02.000Z - Findings of the review of PR #140

Fixed and committed in 086205b:
- Finding 5: the `unsupported-refs` row cites REQ 87389da8.
- Finding 8: `ref-linebreak` keeps the fixed text "checked by hand: specmgr 0.40.0".
- Finding 9: an invalid case without an explicit expectation stops the generator.

In `CASES.md` only 2 rows changed, and `check-reference-docs` shows 0 differences. Open for the product owner: the type in `type-mismatch` (test concept, PR #147). Status `review`.

#### 2026-12-27 10:25:24.000Z - Expectations after the decisions of 2026-12-20

The six rows of `CASES.md` follow REQ e5afbfa8 (no schema check), REQ 6d2bb968 (safe display) and "only a UUID is a specmgr id"; spike B finding 2 lists the same five cases (TXT 7b899d46-8d99-465b-bbd2-f060d635b532).

#### 2026-12-27 07:50:00.000Z - Created

Work unit created for GitHub issue #108 (decided by Irene on 2026-12-27).
