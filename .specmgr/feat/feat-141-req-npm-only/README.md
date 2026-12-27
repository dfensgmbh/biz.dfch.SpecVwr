---
classification: null
created: '2026-12-27T12:01:58.613+01:00'
id: feat-141-req-npm-only
status: planning
type: feat
updated: '2026-12-27T12:02:11.734+01:00'
version: 1.0.0
---

# Feature: REQ 4234b4d7: Version 1 From the Public npm Registry Only

## Plan

### Overview

REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 still names a local plugin folder for environments without internet access, and its note says that the conditions for classified environments are open. The CISO answered on 2026-12-08: version 1 supports the public npm registry only (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100). The project lead proposed the change in task 20 (TXT b097e48c-517f-407e-acda-cd40b83a20b4, open point 6); the product owner answers on 2026-12-29. GitHub issue #141. Shares the branch `feat-133-task-21-work-breakdown` and PR #137 (decided by the project lead on 2026-12-27).

### Requirements

- REQ-001: The description of REQ 4234b4d7 says that version 1 is installed from the public npm registry only; the sentence about the local folder is removed or marked as not supported in version 1.
- REQ-002: The note of REQ 4234b4d7 records the decision of 2026-12-08 (QA f1070db2, 6.0100) and the answer of the product owner of 2026-12-29; the statement does not change.

### Acceptance Criteria

- [ ] ACC-001: The product owner answered open point 6 of TXT b097e48c.
- [ ] ACC-002: REQ 4234b4d7 is changed with the specmgr tool `edit` after his answer; `just validate` passes.
- [ ] ACC-003: PR #137 closes #141.

### Scope

#### Included

- The description and the note of REQ 4234b4d7.

#### Explicitly Out Of Scope

- A REQ for a local folder or an internal registry in Vnext; it gets its own work unit if the product owner wants it.

### Dependencies

#### Depends On

- The session with the product owner on task 20 on 2026-12-29 (feat-134).

#### Blocks

- None.

### Design Notes

- None.

### Task List

#### Phase 100: Change

- [ ] Task 100.100: Record the answer of the product owner to open point 6 (2026-12-29).
- [ ] Task 100.110: Change REQ 4234b4d7 with `edit` and run `just validate`.

## Progress

### Current Status

**As of 2026-12-27**: Work unit created (GitHub issue #141) on the branch `feat-133-task-21-work-breakdown`. Next: the answer of the product owner on 2026-12-29.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 11:01:58.000Z - Created

Work unit created: GitHub issue #141 and this feature, on the branch of feat-133 (decided by Irene on 2026-12-27).
