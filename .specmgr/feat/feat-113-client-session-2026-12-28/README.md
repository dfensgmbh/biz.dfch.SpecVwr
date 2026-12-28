---
classification: null
created: '2026-12-25T10:37:03.699+01:00'
id: feat-113-client-session-2026-12-28
status: progress
type: feat
updated: '2026-12-27T10:48:19.372+01:00'
version: 1.0.0
---

# Feature: QA for the Session With the Client on 2026-12-27

## Plan

### Overview

The session with the client on Sun 2026-12-27 (moved from Mon 2026-12-28 by the project lead on 2026-12-27; GitHub issue #5) covers the review of the UI mockups of task 18 (TXT 9d185645 in PR #112) and the time jump of task 40 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). This unit writes the guide for the session as QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31 and, after the session, the answers of the client. GitHub issue #113.

### Requirements

- REQ-001: QA eee0d81d has the time-jump scenario along UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 and the questions on the mockups that the project lead checked on 2026-12-25, each with her view.
- REQ-002: After the session, the answers of the client are in the QA.

### Acceptance Criteria

- [x] ACC-001: Irene has checked the guide before the session.
- [x] ACC-002: The answers of the client are recorded after the session. Done on 2026-12-27.
- [x] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`); the pull request closes #113. Done on 2026-12-27: all CI checks of PR #129 pass.

### Scope

#### Included

- QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31.

#### Explicitly Out Of Scope

- The changes of the mockups and of the requirements that follow from the answers (their own work units).
- The part of task 40 with the maintainer.
- The clickable prototype (task 18, feat-131, PR #132); the session shows it, but it is its own work unit.

### Dependencies

#### Depends On

- PR #112 (the UI mockups, merged on 2026-12-25): the QA cites them by the pull request, because TXT 9d185645 was not on `dev` when the guide was written.

#### Blocks

- None.

### Design Notes

- The QA cites TXT 9d185645 in its short form and names PR #112, so that the QA has no reference to a doc that is not on `dev`.

### Task List

#### Phase 100: Guide

- [x] Task 100.100: Write QA eee0d81d with the time jump (0.0010, 0.0020) and the questions on the mockups (4.0010 to 4.0050, 5.0010). Done on 2026-12-25.
- [x] Task 100.110: Irene checks the guide. Done on 2026-12-25.

#### Phase 200: Session

- [x] Task 200.100: Session with the client on Sun 2026-12-27 (moved from Mon 2026-12-28); record the answers in QA eee0d81d. Done on 2026-12-27, 10:04 to 10:30, with the clickable prototype; the answers are in QA eee0d81d (checked by Irene).

#### Phase 300: Pull request

- [x] Task 300.100: Run the gates, commit, push and open the pull request (closes #113). Done on 2026-12-27: PR #129 ready for the review of the product owner.

## Progress

### Current Status

**As of 2026-12-27, 09:32Z**: The session was held on 2026-12-27, 10:04 to 10:30, with the clickable prototype; the answers are in QA eee0d81d, checked by Irene. Main results: a calmer, pastel colour palette (0.0020, 4.0020); space between the rows (4.0010); the trail with type and title instead of the UUID and an optional graphical view of where she is (4.0040); labels for ← and → (4.0050); more text on what to do when the folder is not found (5.0010); sort by the columns and search on every screen (0.0010). The changes to the prototype go to feat-131. The part of the maintainer in task 40 is still open. PR #129 is ready for the review of the product owner (2026-12-27, 09:48Z). Next: his review and merge.

**As of 2026-12-27**: The session moves to today, Sun 2026-12-27 (decided by Irene). The guide QA eee0d81d has the new date and says that the clickable prototype (feat-131, draft PR #132) is shown, with mockups 2, 5a and 5b as mockups. The maintainer part of task 40 is not in this session and is still open. The feature id, the branch and the file name keep 2026-12-28 because they are ids. Next: the session (Task 200.100).

**As of 2026-12-25**: Phase 100 done; Irene checked the guide. The branch is rebased on `dev` and pushed; draft PR #129 shows the guide before the session. Next: the session with the client on Mon 2026-12-28 (Task 200.100), then the answers in the QA, and the pull request ready for review (Task 300.100).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 09:48:10.000Z - PR #129 ready for review

All CI checks pass. PR #129 is ready for the review of the product owner; its title has the new date of the session.

#### 2026-12-27 09:31:47.000Z - Session held, answers recorded

The project lead held the session with the client on 2026-12-27, 10:04 to 10:30, with the clickable prototype (feat-131) and mockups 2, 5a and 5b. The answers are in QA eee0d81d; Irene checked the text before it was saved.

#### 2026-12-27 08:52:30.000Z - Session moved to 2026-12-27

Decided by Irene: the session with the client is today. The guide and this plan have the new date; the guide says that the prototype of feat-131 is shown.

#### 2026-12-25 15:29:40.000Z - Draft PR #129

The branch is rebased on `dev` (7e36b7a); the gates pass locally (`commit-check`, `validate`, `reuse-lint`, `render-diagrams.sh --check`). Pushed and draft PR #129 opened (closes #113), so that the guide is on GitHub before the session.

#### 2026-12-25 09:45:00.000Z - Checked by Irene

Irene checked the guide in QA eee0d81d and agreed to it as it is.

#### 2026-12-25 09:37:00.000Z - Created

Work unit created: GitHub issue #113, this feature, the branch from `origin/dev`, and QA eee0d81d with the guide for the session.
