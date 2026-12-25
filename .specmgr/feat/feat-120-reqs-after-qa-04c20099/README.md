---
classification: null
created: '2026-12-25T14:41:24.032+01:00'
id: feat-120-reqs-after-qa-04c20099
status: done
type: feat
updated: '2026-12-25T14:43:02.544+01:00'
version: 1.0.0
---

# Feature: REQs After the Answers of QA 04c20099

## Plan

### Overview

The product owner answered QA 04c20099-b200-46ad-a919-2e82f8b10f70 on 2026-12-25 (PR #79). The check of the answers for consistency found three places that contradict them: REQ e5afbfa8-8c8b-4a58-a047-e17275703744 still names the background call of `specmgr lint` (A3) as an option, although A3 is in Vnext (0.0010); REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd still makes an unsupported format version an error of the setup, although it is a warning of the doc and the supported versions are kept per type (1.0030); the setup case `unsupported-version` of the test set still expects the error. GitHub issue #120.

### Requirements

- REQ-001: REQ e5afbfa8 says that A3 is in Vnext and that the format version is checked against the supported version of the type of the doc.
- REQ-002: REQ 31d2ae86 no longer lists the format version as an error of the setup, and says that SpecVwr knows the supported format version of each type.
- REQ-003: The setup case `unsupported-version` expects a warning of the doc, not an error.
- REQ-004: Task 44 of the project plan records the answer to its question to the product owner.

### Acceptance Criteria

- [x] ACC-001: REQ e5afbfa8 and REQ 31d2ae86 are changed with the specmgr tool `edit`, each with a dated note.
- [x] ACC-002: `tests/fixtures/setup/README.md` and the table of REQs in `tests/fixtures/reference-docs/README.md` show the new expectation.
- [x] ACC-003: Task 44 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3 names the answer.
- [x] ACC-004: The gates pass; the product owner merges the pull request, which closes #120. Done on 2026-12-25.

### Scope

#### Included

- REQ e5afbfa8, REQ 31d2ae86, the two READMEs of the test set, task 44 of the project plan.

#### Explicitly Out Of Scope

- The architecture model of PR #115 (feat-110) and the threat model of PR #46 (feat-45): their follow-ups are noted on those pull requests.
- The note of REQ 87389da8-30de-42ef-929c-1fac77c9dea4 on the line break (1.0020): it comes with the boundaries that task 26 defines.
- The setup case itself: its doc with the version `2.0.0` stays as it is; only the expectation changes.

### Dependencies

#### Depends On

- PR #79 (the answers), merged.

#### Blocks

- None.

### Design Notes

- The answer to 1.0030 follows the same pattern as the BOM (feat-117): a problem of one doc gives a warning and does not block the view.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Change REQ e5afbfa8 and REQ 31d2ae86. Done on 2026-12-25.
- [x] Task 100.110: Change the two READMEs of the test set and task 44 of the project plan. Done on 2026-12-25.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push, open and merge the pull request (closes #120). Done on 2026-12-25: PR #122, merged by the product owner.

## Progress

### Current Status

**As of 2026-12-25**: Done. PR #122 is merged by the product owner (override of the review rules, 2026-12-25).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:45:00.000Z - Created and changed

Work unit created: GitHub issue #120, this feature, the branch from `origin/dev`, as agreed by the product owner on 2026-12-25 (step 2 of the plan after the answers to QA 04c20099).
