---
classification: null
created: '2026-12-20T15:11:05.744+01:00'
id: feat-66-uc-check-new-artifacts-first-version
status: done
type: feat
updated: '2026-12-23T21:20:13.415+01:00'
version: 1.0.0
---

# Feature: UC for Checking New Artifacts in the First Version, and the To-Be Process for the First Version

## Plan

### Overview

The product owner moved the refresh key and the marks and filter of new and changed docs to Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020). The project lead proposed on 2026-12-18 a UC for the first version and a second to-be process without these functions (requested by Irene). The proposal was on the branch of feat-61 (PR #62); the product owner split it into this work unit on 2026-12-20, because it is outside issue #61. GitHub issue #66.

### Requirements

- REQ-001: UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 describes how the business analyst checks new artifacts after an interview in the first version, without the functions of Vnext.
- REQ-002: TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 has the sequence diagram of UC 72ed8ae2.
- REQ-003: TXT b2f03546-0ead-40e9-8dea-b175e5791c7c has a second to-be process for the first version; the first diagram is unchanged.

### Acceptance Criteria

- [x] ACC-001: The UC and the two diagrams exist, with their SVGs; `just validate`, `just diagrams` and `just commit-check` pass.
- [x] ACC-002: The product owner decided whether UC 72ed8ae2 replaces UC abfa2eb2-c1f0-4043-8edc-f91969ca891e in the first version, and whether UC abfa2eb2 becomes the Vnext UC. Done on 2026-12-20: yes and yes; UC abfa2eb2 stays unchanged with the scope Vnext.
- [x] ACC-003: The product owner decided whether the second to-be process is shown to the client. Done on 2026-12-20: yes, before the end of P1 (task 42 of the project plan).

### Scope

#### Included

- UC 72ed8ae2, its sequence diagram in TXT 8271c906, and the second to-be process in TXT b2f03546.

#### Explicitly Out Of Scope

- Changes to UC abfa2eb2: after the decision of ACC-002, in this work unit or its own.
- The REQs for Vnext: feat-61 (PR #62).

### Dependencies

#### Depends On

- PR #62 (feat-61): the REQs for Vnext.

#### Blocks

- None.

### Design Notes

- The commits 4fd6ef9 and ab864ce of the project lead (2026-12-18) are taken from the branch of feat-61 unchanged; only the references to the issue are changed, and the update entry of TXT 8271c906 is moved below the comment.

### Task List

#### Phase 100: Proposal

- [x] Task 100.100: Write the UC and its sequence diagram. Done on 2026-12-18 by the project lead (4fd6ef9 on feat-61).
- [x] Task 100.110: Write the second to-be process. Done on 2026-12-18 by the project lead (ab864ce on feat-61).
- [x] Task 100.120: Move the proposal to this work unit and open the pull request. Done on 2026-12-20 by the product owner.

#### Phase 200: Decision

- [x] Task 200.100: The product owner reviews the UC and decides ACC-002 and ACC-003. Done on 2026-12-20.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #67 was merged on 2026-12-20; issue #66 is closed.

**As of 2026-12-20**: the product owner decided ACC-002 and ACC-003, made the changes himself and merged the pull request.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #67 was merged on 2026-12-20, and issue #66 is closed.

#### 2026-12-20 15:30:00.000Z - Decisions of the product owner

- UC 72ed8ae2 replaces UC abfa2eb2 in the first version; UC abfa2eb2 stays unchanged as the UC of Vnext (scope "Vnext" and a note).
- The client sees the to-be process of the first version and the difference before the end of P1 (task 42 of the project plan).
- Each time the user opens the SpecVwr view, SpecVwr reads the docs again, also when OpenCode keeps the server part loaded (UC 72ed8ae2, step 1); the prototype checks it (task 18 of the project plan). The same note goes into the data model (TXT 30490230, feat-55).
- The texts name PR #67 instead of PR #62; the unused actor of the sequence diagram is removed; the `updated` field is decided (TXT 30490230, question 3).

#### 2026-12-20 14:00:00.000Z - Created

Created by the product owner in the review of PR #62, for GitHub issue #66, with the proposal of the project lead of 2026-12-18.

### Related PRs / Commits

- GitHub issue #66
- PR #62 (feat-61), where the proposal was first
