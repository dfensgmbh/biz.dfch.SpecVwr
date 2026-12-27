---
classification: null
created: '2026-12-27T08:49:48.910+01:00'
id: feat-134-task-20-platform-and-deployment
status: planning
type: feat
updated: '2026-12-27T09:06:50.040+01:00'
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

- [ ] ACC-001: The TXT has REQ-001 and REQ-002, with the source of each rule; Irene checked it.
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

- [ ] Task 100.100: Write the draft TXT.
- [ ] Task 100.110: Irene checks the draft.

#### Phase 200: Review

- [ ] Task 200.100: Review the TXT with the product owner and record his changes.

#### Phase 300: Pull request

- [ ] Task 300.100: Run the gates; the shared pull request of the branch `feat-133-task-21-work-breakdown` closes #134.

## Progress

### Current Status

**As of 2026-12-27**: Work unit created (GitHub issue #134). Next: the draft (Task 100.100), after task 21 is prepared.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 07:50:00.000Z - Created

Work unit created: GitHub issue #134 and this feature (decided by Irene on 2026-12-27).
