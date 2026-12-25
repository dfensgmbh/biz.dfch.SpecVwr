---
classification: null
created: '2026-12-23T20:55:53.325+01:00'
id: feat-98-spike-a-cut-lines
status: done
type: feat
updated: '2026-12-25T14:49:22.698+01:00'
version: 1.0.0
---

# Feature: Spike A, Check the Results That Rest on Lines Cut to 120 Characters

## Plan

### Overview

In the proof of concept, the page of `/specvwr-mcp` and `/specvwr-mcp-all` passes every line through `clean()`, which also cuts text to 120 characters. The text of `specmgr://config` was shown in pieces of 150 characters, so 30 of every 150 characters were not shown; error messages were cut as well. This unit checks which results of spike A (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, feat-58) rest on cut lines and records the result in the report. Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #98.

### Requirements

- REQ-001: Each result of spike A that rests on a cut line is named in TXT 7abbcc52, with its effect on the recommendation.

### Acceptance Criteria

- [ ] ACC-001: TXT 7abbcc52 has an update entry with the check.
- [ ] ACC-002: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`); the pull request closes #98.

### Scope

#### Included

- TXT 7abbcc52: an update entry.

#### Explicitly Out Of Scope

- Fixing `clean()` and the other findings in the proof of concept (separate work unit).
- Repeating the measurements of spike A.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- The summary line of `/specvwr-mcp-all` (`all types: ... slowest call ... ms`) has at most about 113 characters with the values of the table of REQ-003, so these values were shown in full.
- The recommendation does not use `specmgr://config`; the docs folder comes from the environment and the .env file (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f).

### Task List

#### Phase 100: Check

- [x] Task 100.100: Check the lines of the page against the results of TXT 7abbcc52 and add an update entry. Done on 2026-12-23: the table and the recommendation are not affected; the details of REQ-002 are not confirmed in full.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #98). Done on 2026-12-23: commit a3d6e34, PR #99.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #99 (merge commit dbf6ca6, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #98 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-23**: All tasks done. Commit a3d6e34, PR #99 with the product owner as reviewer. Next: the review of the product owner; then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #99 (merge commit dbf6ca6, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #98 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-23 20:12:00.000Z - PR #99

Committed (a3d6e34) and pushed with Irene's permission; PR #99 opened with the product owner as reviewer.

#### 2026-12-23 19:56:00.000Z - Created and checked

Work unit created: GitHub issue #98, this feature, the branch from `origin/dev`. The check is in the update entry of 2026-12-23 in TXT 7abbcc52.
