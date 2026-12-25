---
classification: null
created: '2026-12-25T14:38:02.576+01:00'
id: feat-119-agents-work-unit-rules
status: done
type: feat
updated: '2026-12-25T14:49:25.841+01:00'
version: 1.0.0
---

# Feature: AGENTS.md: Rules for Work Units That Share a Pull Request

## Plan

### Overview

Commit `c7578d5` (2026-12-25) changed the rule for work units in `AGENTS.md`: several features can share one pull request. Other rules in `AGENTS.md` still assumed one feature per branch and per pull request, the new rule had no source and no criterion, and pull requests #116 and #118 were merged by the product owner without a second approval. GitHub issue #119 lists the points. On 2026-12-25 the product owner decided how to resolve them; this feature makes `AGENTS.md` agree with these decisions. Commit `c7578d5` is the first part of this work unit.

### Requirements

- REQ-001: A branch and the squash commit of a pull request with several work units use the feature id with the lowest issue number.
- REQ-002: Several work units share a branch and a pull request only when they are related (one needs the other, or they change the same files) and the pull request can still be reviewed in one pass.
- REQ-003: The weekly report stays one work unit with its own branch and pull request.
- REQ-004: When the product owner is the developer, the product owner may merge the pull request without a second approval; the pull request says so.

### Acceptance Criteria

- [x] ACC-001: `AGENTS.md` has the rules of REQ-001 to REQ-004, with their source and date, and no rule assumes one feature per pull request where it is no longer true (lines 9-11, 22, 24-26, 61-65, 71-74, 80-82 and 90-100 of `AGENTS.md` at `13a9141`).
- [x] ACC-002: The rule for work units is wrapped at 72 characters as the rest of the file.
- [x] ACC-003: The gates pass, and the pull request closes #119. The product owner is the developer and merges it under REQ-004. Done on 2026-12-25: the gates pass in CI; the product owner is the developer and merged the pull request without a second approval (exception of 2026-12-25, GitHub issue #119).

### Scope

#### Included

- `AGENTS.md` (sections "Git workflow", "Work units" and "Weekly report").
- Commit `c7578d5`, which reached `dev` without a pull request and with the scope `feat-0`: it stays in the history as it is and is recorded here as the first part of this work unit.

#### Explicitly Out Of Scope

- A change of the gate `commit-check` so that it checks that the scope names an existing feature.
- The weekly reports of past weeks, which describe the old rule as history.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- Lowest issue number: a mechanical rule, so that the name of the branch and the scope of the squash commit do not need a choice. Decided by the product owner on 2026-12-25; the option "the lead feature" was not chosen.
- Criterion for a shared pull request: "related and reviewable in one pass". Decided by the product owner on 2026-12-25; the option "the product owner agrees for each pull request" was not chosen.
- Pull requests #116 and #118 (feat-114, feat-117) are accepted under the exception of REQ-004; their ACC-003 can be checked with a note that the exception applies.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Change `AGENTS.md` as REQ-001 to REQ-004 say. Done on 2026-12-25.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #119). Done on 2026-12-25: PR #121.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #121 (merge commit b5002f8, 2026-12-25) was merged by the product owner under the exception of 2026-12-25 (GitHub issue #119); issue #119 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-25**: All tasks done; PR #121. Next: the merge by the product owner under REQ-004 (ACC-003); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #121 (merge commit b5002f8, 2026-12-25) was merged by the product owner under the exception of 2026-12-25 (GitHub issue #119); issue #119 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-25 13:45:00.000Z - PR #121

The gates pass locally (`validate`, `reuse-lint`, `commit-check`); committed, pushed and PR #121 opened.

#### 2026-12-25 13:38:00.000Z - Plan and changes

The product owner answered the four questions of issue #119; `AGENTS.md` is changed.
