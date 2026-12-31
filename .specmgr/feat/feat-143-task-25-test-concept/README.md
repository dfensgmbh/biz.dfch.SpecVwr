---
classification: null
created: '2026-12-27T14:18:21.642+01:00'
id: feat-143-task-25-test-concept
status: planning
type: feat
updated: '2026-12-31T15:20:12.000+01:00'
version: 1.0.0
---

# Feature: Task 25 - Test Concept

## Plan

### Overview

Task 25 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g6.1 to g6.4): the test concept of SpecVwr with the test environment, the test types and the test cases from the UC artifacts of the first version with their expected results. Work package WP-25.1 of the work breakdown (TXT 5b758a4f-6470-4e12-af12-00922f9f73de). Started in P1 on 2026-12-27 (decided by the project lead), so that iteration 1 can start with it. GitHub issue #143.

### Requirements

- REQ-001: A specmgr TXT document describes the test environment (Windows 11 and Linux/WSL 2, OpenCode version, the test set of feat-8, the corpus for the performance tests) and the test types (unit, integration through the RPC, end-to-end with the keyboard only, performance, security, acceptance), each with its tool and its gate.
- REQ-002: The test cases come from the UC artifacts of the first version (the UCs without the tag `vnext`); each test case names its UC and step, its REQs, the input and the expected result.
- REQ-003: The test concept names the test data (test set of feat-8, `tests/fixtures/reference-docs/CASES.md`) and how the expected results of the test set are used.

### Acceptance Criteria

- [x] ACC-001: The draft TXT has REQ-001 to REQ-003; Irene checked it point by point. Done on 2026-12-27.
- [ ] ACC-002: The gates pass; the product owner reviews and merges the pull request, which closes #143; task 25 of the project plan is ticked after the merge.

### Scope

#### Included

- The test concept TXT.

#### Explicitly Out Of Scope

- The automated tests themselves (task 28) and the CI jobs (task 24, feat-144).

### Dependencies

#### Depends On

- The UC and REQ artifacts of the first version; the test set of feat-8 (PR #140 changes its expectations).

#### Blocks

- Task 28 of the project plan.

### Design Notes

- None yet.

### Task List

#### Phase 100: Draft

- [x] Task 100.100: Write the draft of the test concept as a specmgr TXT. Done on 2026-12-27: TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b.
- [x] Task 100.110: Irene checks the draft point by point. Done on 2026-12-27 (see the Updates of TXT 1267bd9e).

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #143). Done on 2026-12-27: draft PR #147.

## Progress

### Current Status

**As of 2026-12-31, 14:00Z**: The decisions of the product owner of 2026-12-28 (comment on PR #147; D2, comment on PR #140) are in REQ 8cc825b6, REQ 76b86c66 and REQ 12682c70 and in the test concept (TC-BRW-03, TC-BRW-12, TC-REF-05, the end-to-end tool, the open questions 2 to 4). Next: commit and push, the pull request ready for review (ACC-002).

**As of 2026-12-28**: Task 200.100 is done (draft PR #147, 2026-12-27). Next: the pull request ready for review, then the review of the product owner (ACC-002).

**As of 2026-12-27, 15:44Z**: Irene checked the test concept, which now has 56 test cases:
- `@microsoft/tui-test` for the end-to-end tests (tried with OpenCode)
- all tests on both systems
- Bun 1.4.4 in the CI
- a short list for the acceptance test

On this branch also feat-146: UC 88392659, extension 4d, follows the decision of the product owner. Next: Task 200.100 (draft PR, closes #143 and #146).

**As of 2026-12-27, 13:23Z**: Task 100.100 done: draft TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b. It has the test environment and seven test types, and 53 test cases: 45 from the five use cases of the first version and 8 for REQs without a use case step. All 53 REQs of the first version are covered by a test case, a gate or a review. Four points are open for the product owner and four for the project lead. Next: Irene checks the draft point by point (Task 100.110).

**As of 2026-12-27**: Work unit created (GitHub issue #143). Next: the draft (Task 100.100).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 14:20:12.000Z - Merge of dev, koffi under T11, UC 88392659 extension 4c

`dev` is merged into the branch (PR #140 and the threat model). RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5 names the native library `koffi` of `@microsoft/tui-test` in its scope, and extension 4c of UC 88392659-e2a7-4aff-9071-ebc40d7dbafb follows REQ 76b86c66 (decided by the product owner on 2026-12-28, comment on PR #147; agreed by Irene on 2026-12-31).

#### 2026-12-31 14:00:11.887Z - Decisions of the product owner of 2026-12-28

The product owner decided on 2026-12-28 (comment on PR #147; D2, comment on PR #140):
- REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f is narrowed to ADR and SYSRS (feat-148, GitHub issue #148).
- REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9: one row marked "unsupported type"; the doc view shows only the frontmatter and the cleaned raw text.
- REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3: a type in the frontmatter that differs from the folder gives the type of the folder, without its own warning.
- `@microsoft/tui-test` is accepted, pinned exactly and installed with `--ignore-scripts`.

The test concept TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b follows them.

#### 2026-12-27 13:23:40.000Z - Draft of the test concept

Draft TXT 1267bd9e written from the five use cases of the first version, the 53 REQs without the tag `vnext`, the gates and the test set of feat-8. Each REQ id in the draft was checked against its file.

#### 2026-12-27 13:17:44.000Z - Created

Work unit created: GitHub issue #143 and this feature (decided by Irene on 2026-12-27: start task 25 in P1).
