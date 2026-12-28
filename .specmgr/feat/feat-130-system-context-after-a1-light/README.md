---
classification: null
created: '2026-12-26T20:12:20.816+01:00'
id: feat-130-system-context-after-a1-light
status: review
type: feat
updated: '2026-12-26T20:14:18.938+01:00'
version: 1.0.0
---

# Feature: System Context After A1 Light and A3 in Vnext

## Plan

### Overview

TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d (system context, task 5 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) still describes the state before the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70): how SpecVwr reads the docs is "recommended", interface I5 is the `specmgr lint` call of A3, and the open points name decided questions. PR #115 (feat-110) removes the specmgr CLI from VP01, which this TXT shows. GitHub issue #130. The work unit shares the branch and the pull request of feat-110, because it follows from the change of VP01 there and the pull request can still be reviewed in one pass (AGENTS.md, "Work units").

### Requirements

- REQ-001: The TXT says that SpecVwr reads the docs in the form "A1 light" (DEC d2b567df-ca4d-499b-b1c5-b9420659df25; product owner, 2026-12-20, review of PR #72).
- REQ-002: Interface I5 is marked as Vnext (A3; QA 04c20099, 0.0010), also in the system boundary.
- REQ-003: The open points that are decided are moved to the answered points with their sources.

### Acceptance Criteria

- [x] ACC-001: The intro, I3, I5, the system boundary and the open points of TXT 096aa39b agree with DEC d2b567df and QA 04c20099. Done on 2026-12-26.
- [x] ACC-002: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`). Done on 2026-12-26.

### Scope

#### Included

- TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d.

#### Explicitly Out Of Scope

- The architecture model and VP01 (feat-110, PR #115).

### Dependencies

#### Depends On

- feat-110-task-19-realisation-concept (PR #115): VP01 without the specmgr CLI.
- feat-43-task-14-weighted-scoring (PR #44): DEC d2b567df accepted, DEC 8237ddad.

#### Blocks

- None.

### Design Notes

- The interface keeps its number I5, so that the references in other docs (for example the threat model) still point to it.

### Task List

#### Phase 100: System context

- [x] Task 100.100: Change the intro, I3, I5, the system boundary and the open points of TXT 096aa39b. Done on 2026-12-26.
- [x] Task 100.110: Run the gates; commit on the branch of feat-110; the pull request #115 closes #130. Done on 2026-12-26.

## Progress

### Current Status

**As of 2026-12-26**: Done on the branch `feat-110-task-19-realisation-concept` (GitHub issue #130); PR #115 closes #130. Next: the review of the product owner in PR #115.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-26 19:12:20.000Z - Created

Created from the follow-up of feat-110 (TXT f66c44fd, Open Points), requested by Irene on 2026-12-26.
