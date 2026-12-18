---
classification: null
created: '2026-12-18T20:26:34.582+01:00'
id: feat-61-reqs-vnext-and-opencode-version
status: planning
type: feat
updated: '2026-12-18T21:10:19.088+01:00'
version: 1.0.0
---

# Feature: REQs From the Meeting of 2026-12-18 - Vnext and the OpenCode Version

## Plan

### Overview

Change the REQs after the answers of the product owner in the meeting of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020 and 3.0010). GitHub issue #61.

### Requirements

- REQ-001: REQ 21b5b56d, REQ c8844346 and REQ 7a88b78e move to Vnext: status `proposed`, tag `vnext`, and a note with the source (1.0020 and its clarification; the tag decided by the project lead on 2026-12-18).
- REQ-002: REQ d86aa7cc gets the same change on the branch of feat-33 (PR #54), because it is not on `dev` yet.
- REQ-003: REQ c61eb452 says that SpecVwr supports the OpenCode version that is current at the release, without backward compatibility (3.0010).
- REQ-004: The product owner is told in the pull request that these REQs moved to Vnext and are back in the status `proposed`, and is asked about UC abfa2eb2, which is built on them.

### Acceptance Criteria

- [x] ACC-001: The three REQs on `dev` have the status `proposed`, the tag `vnext` and the note.
- [x] ACC-002: REQ c61eb452 has the new text and a note.
- [x] ACC-003: REQ d86aa7cc is changed on the branch of feat-33.
- [x] ACC-004: The pull request tells the product owner about the move and asks about UC abfa2eb2.

### Scope

#### Included

- REQ 21b5b56d, REQ c8844346, REQ 7a88b78e, REQ c61eb452 (this branch); REQ d86aa7cc (branch of feat-33).

#### Explicitly Out Of Scope

- UC abfa2eb2-c1f0-4043-8edc-f91969ca891e itself: it changes after the answer of the product owner. Included as a proposal: the new UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 for the first version and its sequence diagram in TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 (requested by Irene on 2026-12-18).
- The rule of DEC 31b07d53 and QA 850d1d09, 0.0063 (the RFC 2119 keyword decides what is in the first version): unchanged (option b, decided by the project lead on 2026-12-18); the tag `vnext` marks the exception.
- The system context and the data model: in their own work units (feat-41, feat-55).

### Dependencies

#### Depends On

- QA 9b4d0dec (feat-57).

#### Blocks

- The update of UC abfa2eb2.

### Design Notes

- Three of the Vnext REQs are MUST. The rule of QA 850d1d09, 0.0063 says that a MUST is in the first version; the tag `vnext` and the status `proposed` mark them as not in the first version without changing the rule (option b of 2026-12-18).

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change REQ 21b5b56d, REQ c8844346, REQ 7a88b78e and REQ c61eb452. Done on 2026-12-18.
- [x] Task 100.110: Change REQ d86aa7cc on the branch of feat-33. Done on 2026-12-18: f74a095 (PR #54).
- [x] Task 100.120: Run the gates, commit, open the pull request with the product owner as reviewer and the message about Vnext. Done on 2026-12-18.

## Progress

### Current Status

**As of 2026-12-18**: all four Vnext REQs and REQ c61eb452 are changed; the pull request waits for the review of the product owner and his answer on UC abfa2eb2.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-18 20:10:00.000Z - To-be process for the first version

Second activity diagram in TXT b2f03546-0ead-40e9-8dea-b175e5791c7c (to-be process, task 8 of the project plan) for the first version, after UC 72ed8ae2, as a proposal for the product owner in PR #62 (requested by Irene on 2026-12-18). The first diagram, which the client saw, is unchanged.

#### 2026-12-18 20:00:00.000Z - UC for the first version

New UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 "Check New Artifacts After an Interview in the First Version" with its sequence diagram (TXT 8271c906), as a proposal for the product owner together with the question in PR #62 (requested by Irene on 2026-12-18): the business analyst opens SpecVwr again and sorts by the date of the last change (extension 4a of UC abfa2eb2) instead of the refresh key and the filter of new and changed rows.

#### 2026-12-18 19:30:00.000Z - Created

Created for GitHub issue #61, requested by Irene on 2026-12-18 after the meeting with the product owner.

### Related PRs / Commits

- GitHub issue #61
