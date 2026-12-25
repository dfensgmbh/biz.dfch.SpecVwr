---
classification: null
created: '2026-12-18T20:26:34.582+01:00'
id: feat-61-reqs-vnext-and-opencode-version
status: done
type: feat
updated: '2026-12-23T21:20:13.337+01:00'
version: 1.0.0
---

# Feature: REQs From the Meeting of 2026-12-18 - Vnext and the OpenCode Version

## Plan

### Overview

Change the REQs after the answers of the product owner in the meeting of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020 and 3.0010) and his review of 2026-12-20. GitHub issue #61.

### Requirements

- REQ-001: REQ 21b5b56d, REQ c8844346, REQ 7a88b78e and REQ d86aa7cc move to Vnext: tag `vnext` and a note with the source (1.0020 and its clarification). The status stays `draft` and the keyword stays (product owner, 2026-12-20).
- REQ-002: DEC 31b07d53 says that the tag `vnext` decides the version of a REQ; the keyword says how strong the need is, the status how mature the REQ is.
- REQ-003: REQ c61eb452 says that SpecVwr supports the OpenCode version that is current at the release, without backward compatibility (3.0010); the working version is pinned in the install script of feat-31, not in the REQ.
- REQ-004: The docs that said "OpenCode 2.0 or later" (UC 88392659, TXT 8271c906) and task 13 of the project plan follow the new REQs.

### Acceptance Criteria

- [x] ACC-001: The four Vnext REQs have the tag `vnext`, the status `draft` and the note.
- [x] ACC-002: REQ c61eb452 has the new text and a note.
- [x] ACC-003: DEC 31b07d53 has the row for the version of a REQ (review of the code owner).
- [x] ACC-004: No REQ, UC or sequence diagram says "OpenCode 2.0 or later" (TXT bbf7604b quotes the old text of UC 88392659 as a record of 2026-12; it stays); task 13 of the project plan has no reading of the docs after a change in the first version.

### Scope

#### Included

- REQ 21b5b56d, REQ c8844346, REQ 7a88b78e, REQ d86aa7cc, REQ c61eb452, DEC 31b07d53, UC 88392659, TXT 8271c906 (precondition and its SVG), task 13 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

#### Explicitly Out Of Scope

- UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 for the first version, its sequence diagram and the second to-be process: proposed here on 2026-12-18, moved to their own work unit by the product owner on 2026-12-20 (GitHub issue #66, feat-66, PR #67).
- UC abfa2eb2-c1f0-4043-8edc-f91969ca891e: decided in feat-66.
- The OpenCode version of the install script: feat-31 (PR #32).
- The system context and the data model: in their own work units (feat-41, feat-55).

### Dependencies

#### Depends On

- QA 9b4d0dec (feat-57, PR #65, merged); REQ d86aa7cc (feat-33, PR #54, merged).

#### Blocks

- feat-66 (PR #67).

### Design Notes

- Before 2026-12-20, no rule said which REQs are in the first version: DEC 31b07d53 says only that the priority does not decide it. The new row of the DEC makes the tag `vnext` the rule, so the Vnext REQs keep their keyword.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change REQ 21b5b56d, REQ c8844346, REQ 7a88b78e and REQ c61eb452. Done on 2026-12-18.
- [x] Task 100.110: Change REQ d86aa7cc. Done on 2026-12-18 on the branch of feat-33 (f74a095); taken out of PR #54 by the product owner and done on this branch on 2026-12-20.
- [x] Task 100.120: Run the gates, commit, open the pull request with the product owner as reviewer and the message about Vnext. Done on 2026-12-18.

#### Phase 200: Review of the product owner

- [x] Task 200.100: Make the changes of the review. Done on 2026-12-20 by the product owner: status `draft` for the Vnext REQs, the tag on REQ d86aa7cc, the row in DEC 31b07d53, "OpenCode 2.0 or later" in UC 88392659 and TXT 8271c906, task 13 of the project plan, the working version in REQ c61eb452; the UC and the to-be process moved to feat-66.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #62 was merged on 2026-12-20; issue #61 is closed.

**As of 2026-12-20**: the product owner reviewed the pull request and made the changes of his review himself; it is approved and merged.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #62 was merged on 2026-12-20, and issue #61 is closed.

#### 2026-12-20 14:20:00.000Z - Review of the product owner

Decisions of the product owner in the review of PR #62:

- The Vnext REQs keep the status `draft`: the status shows the maturity, the tag `vnext` the version, the keyword the strength of the need. DEC 31b07d53 gets a row for it (code owner).
- REQ d86aa7cc gets the tag `vnext` on this branch, after PR #54 was merged without it.
- The new UC 72ed8ae2 and the second to-be process move to their own work unit (issue #66, PR #67); the two commits are reverted here (c66b25f).
- REQ c61eb452 names no version number; the working version is pinned in the install script.
- `dev` is merged into this branch (no rebase, so that the history of the pull request stays).

#### 2026-12-18 19:30:00.000Z - Created

Created for GitHub issue #61, requested by Irene on 2026-12-18 after the meeting with the product owner.

### Related PRs / Commits

- GitHub issue #61
- PR #62
- PR #67 (feat-66), split from this pull request
