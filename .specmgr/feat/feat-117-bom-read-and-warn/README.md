---
classification: null
created: '2026-12-25T13:53:55.659+01:00'
id: feat-117-bom-read-and-warn
status: done
type: feat
updated: '2026-12-25T14:49:25.474+01:00'
version: 1.0.0
---

# Feature: BOM Before the Frontmatter: Read the Doc and Show a Warning

## Plan

### Overview

`specmgr lint` 0.40.0 does not find the frontmatter of a doc that starts with a UTF-8 byte order mark (BOM); the case `bom` of the test set (GitHub issue #105, PR #107) left the expectation of SpecVwr open, and the reader of spike B shows such a doc as valid without a warning. On 2026-12-25 the product owner chose option C: SpecVwr reads the doc as if the BOM were not there and shows a warning. GitHub issue #117.

### Requirements

- REQ-001: REQ e5afbfa8-8c8b-4a58-a047-e17275703744 lists the BOM as a problem of a doc, with the rule that the doc is read and gets a warning.
- REQ-002: The expectation of the case `bom` in the test set follows REQ e5afbfa8.

### Acceptance Criteria

- [x] ACC-001: REQ e5afbfa8 has the new item and a note with the decision and the options that were not chosen.
- [x] ACC-002: The generator of feat-8 has the new expectation; `CASES.md` and the README of the test set match it; `just check-reference-docs` shows no difference.
- [x] ACC-003: The gates pass, and a person other than the developer approves the pull request (the generator needs the code owner); it closes #117. Done on 2026-12-25: the gates pass in CI; the product owner is the developer and merged the pull request without a second approval (exception of 2026-12-25, GitHub issue #119).

### Scope

#### Included

- REQ e5afbfa8, the generator of feat-8 (`SPECVWR["bom"]`), `tests/fixtures/reference-docs/CASES.md` (made again) and `README.md`.

#### Explicitly Out Of Scope

- The reader of the proof of concept (`poc/specvwr-poc/src/reader.ts`): it removes the BOM but gives no warning; the warning comes with the implementation of the server part (task 26 of the project plan).
- The other expectations of `CASES.md` after the decisions of 2026-12-20 (GitHub issue #108).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- Options: A, the doc is invalid with "no frontmatter", as `specmgr lint`; B, the doc is valid without a warning, as the reader of spike B; C, the doc is read and gets a warning. C keeps the doc usable (REQ e5afbfa8: an invalid doc must not block the view) and tells the user why `specmgr lint` fails. Decided by the product owner on 2026-12-25 on the recommendation of the AI.
- The BOM case is rare: specmgr itself never writes a BOM; some Windows editors do.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Add the BOM to REQ e5afbfa8 with the specmgr tool `edit`. Done on 2026-12-25.
- [x] Task 100.110: Change the expectation in the generator, make the test set again (`just reference-docs`) and change its README. Done on 2026-12-25: only the row `bom` of `CASES.md` changes.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #117). Done on 2026-12-25: PR #118.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #118 (merge commit 13a9141, 2026-12-25) was merged by the product owner under the exception of 2026-12-25 (GitHub issue #119); issue #117 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-25**: All tasks done; PR #118. Next: the review by a person other than the developer (ACC-003); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #118 (merge commit 13a9141, 2026-12-25) was merged by the product owner under the exception of 2026-12-25 (GitHub issue #119); issue #117 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-25 13:08:00.000Z - PR #118

The gates pass locally (`validate`, `reuse-lint`, `check-reference-docs`, `test-gates`); committed, pushed and PR #118 opened.

#### 2026-12-25 13:05:00.000Z - Created and changed

Work unit created: GitHub issue #117, this feature, the branch from `origin/dev`. The product owner decided option C on 2026-12-25 and asked the AI to record it.
