---
classification: null
created: '2026-12-27T08:49:48.910+01:00'
id: feat-134-task-20-platform-and-deployment
status: planning
type: feat
updated: '2026-12-31T20:03:26.705+01:00'
version: 1.0.0
---

# Feature: Task 20 - Platform, Integration and Deployment Practices and Artifact Management

## Plan

### Overview

Task 20 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): define the platform, the integration and deployment practices and the artifact management of SpecVwr, and review them in the team with the product owner (team member). Version 1 comes from the public npm registry only (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100). GitHub issue #134. Shares the branch `feat-133-task-21-work-breakdown` and its pull request with feat-133 (task 21) and feat-135 (task 22), because the work breakdown estimates the platform and deployment work and the presentation shows both (decided by Irene on 2026-12-27).

### Requirements

- REQ-001: A specmgr TXT document defines the platform (OpenCode v2, Node.js and TypeScript, Windows and Linux), the integration practices (branches, pull requests, the gates of the CI) and the deployment practices (release from the CI to the public npm registry).
- REQ-002: The TXT defines the artifact management: what is versioned and published, where, and how a release can be traced to its commit.
- REQ-003: The product owner reviews the TXT in the team; his changes are recorded.

### Acceptance Criteria

- [x] ACC-001: The TXT has REQ-001 and REQ-002, with the source of each rule; Irene checked it. Done on 2026-12-27 (Task 100.110).
- [ ] ACC-002: The review with the product owner is held and recorded.
- [ ] ACC-003: The gates pass; the product owner merges the pull request, which closes #134; task 20 of the project plan is ticked after the merge.

### Scope

#### Included

- The TXT of task 20 and the review with the product owner.

#### Explicitly Out Of Scope

- The CI pipeline itself (task 24), the packaging (task 31) and the security and roles concept (task 43).

### Dependencies

#### Depends On

- The realisation concept (task 19, PR #115).

#### Blocks

- Task 24 (CI pipeline) and task 31 (packaging).

### Design Notes

- None yet.

### Task List

#### Phase 100: Draft

- [x] Task 100.100: Write the draft TXT. Done on 2026-12-27: TXT b097e48c-517f-407e-acda-cd40b83a20b4.
- [x] Task 100.110: Irene checks the draft. Done on 2026-12-27: Irene went through the draft and gave her view on each of the eight open points (TXT b097e48c, section "View of the Project Lead").

#### Phase 200: Review

- [ ] Task 200.100: Review the TXT with the product owner and record his changes.

#### Phase 300: Pull request

- [ ] Task 300.100: Run the gates; the shared pull request of the branch `feat-133-task-21-work-breakdown` closes #134.

## Progress

### Current Status

**As of 2026-12-31, 19:00Z**: The review is in the session with the product owner today, Thu 2026-12-31 (QA 021010d2-5538-4011-89ff-bbdbb09540a4, 0.0010 and the questions on open points 3, 4, 5, 7, 8 and 9 and the second part of point 1). The rules of TXT b097e48c are changed after D4 and D7: a merge commit for the release from `dev` to `main`, and Semantic Versioning. Next: the review (Task 200.100); the exception for the release in `AGENTS.md` after it (review of the code owner).

**As of 2026-12-29, 22:31Z**: The review of Tue 2026-12-29 did not take place; a new date is open. TXT b097e48c has the written answers of the product owner of 2026-12-28 on open points 1 (SemVer, D4), 2 (release with a merge commit, D7; branches from the version tag for fixes of the previous version, D4) and 6 (npm only, #141). Still open: points 3, 4, 5, 7, 8, 9 and the second part of point 1. The text of the rules (for example "squash commits on `dev` and `main`" in Artifact Management) is not yet changed after D7. Next: a new date for the review (Task 200.100).

**As of 2026-12-28, 22:00Z**: Open point 9 added to TXT b097e48c, with the view of the project lead: whether the gate `check-reference-docs` and the reader tests close the point of the product owner on a conformance test with `specmgr lint` as the reference (QA 1e1a7781, 0.0110 and 3.0010); a new task of the project plan only if he wants the test. Next: the review with the product owner on Tue 2026-12-29 (Task 200.100).

**As of 2026-12-28, 12:41Z**: Open point 2 of TXT b097e48c changed (35d7e03): the release pull request from `dev` to `main` is merged with "Squash and merge" like every pull request (`AGENTS.md`), not with a merge commit. Next: the review with the product owner on Tue 2026-12-29 (Task 200.100).

**As of 2026-12-27, 10:40Z**: Task 100.110 done: TXT b097e48c has the view of the project lead on the eight open points (SemVer; merge commit from `dev` to `main` and a tag; the CI publishes with trusted publishing and provenance, approved through a protected environment; CHANGELOG as in biz.dfch.SpecMgr; the traceability chain; REQ 4234b4d7 changes in an own work unit; no unpublish, deprecate instead; the backup script with a restore test, the storage open). Next: the review with the product owner on Tue 2026-12-29 (Task 200.100).

**As of 2026-12-27, 08:43Z**: draft TXT b097e48c-517f-407e-acda-cd40b83a20b4 written: platform, integration, deployment and artifact management from their sources, and eight open points for the product owner (versions, release branch and tag, release job, release notes, traceability, REQ 4234b4d7 and the local plugin folder, retention, backup). Next: Irene checks the draft (Task 100.110), then the review with the product owner on Tue 2026-12-29 (Task 200.100).

**As of 2026-12-27**: Work unit created (GitHub issue #134). Next: the draft (Task 100.100), after task 21 is prepared.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-29 22:31:30.000Z - Review not held; written answers recorded

The review of 2026-12-29 did not take place (Irene, 2026-12-29). The written answers of the product owner of 2026-12-28 on open points 1, 2 and 6 are in TXT b097e48c-517f-407e-acda-cd40b83a20b4.

#### 2026-12-28 22:00:44.000Z - Open point 9: conformance test

Open point 9 of TXT b097e48c-517f-407e-acda-cd40b83a20b4 with the view of the project lead (decided by Irene on 2026-12-28): the conformance test of QA 1e1a7781, 0.0110 is asked in the review of 2026-12-29 instead of a new task now. Sources: TXT 6eeeb7ec, TXT 7b899d46, `tests/fixtures/reference-docs/CASES.md`, the gate `check-reference-docs` and the reader tests.

#### 2026-12-27 08:43:03.000Z - Draft written

Draft TXT b097e48c-517f-407e-acda-cd40b83a20b4 (Task 100.100), from the realisation concept TXT f66c44fd (VP05 to VP07), `AGENTS.md`, `ci.yml`, the `justfile`, `.github/CODEOWNERS` and the answers in QA 850d1d09, QA f1070db2, QA 04c20099 and QA 9b4d0dec. No PlantUML block. Eight points are open for the product owner.

#### 2026-12-27 07:50:00.000Z - Created

Work unit created: GitHub issue #134 and this feature (decided by Irene on 2026-12-27).
