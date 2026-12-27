---
classification: null
created: '2026-12-27T17:23:02.972+01:00'
id: feat-148-req-feat-references
status: planning
type: feat
updated: '2026-12-27T18:08:15.667+01:00'
version: 1.0.0
---

# Feature: REQ 8cc825b6: The FEAT Clause and REQ 87389da8

## Plan

### Overview

REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f still says that a reference to a FEAT gets a neutral marker ("FEAT - not shown"). REQ 87389da8-30de-42ef-929c-1fac77c9dea4 (note of 2026-12-20) says that only a UUID is a specmgr id, so a FEAT id in the free text is not a reference; the case `unsupported-refs` of the test set now tests only ADR and SYSRS (PR #140, feat-108). Found in the review of PR #140 (finding 4). The change follows the answer of the product owner. GitHub issue #148.

### Requirements

- REQ-001: REQ 8cc825b6 agrees with REQ 87389da8: it names only the places where a reference to an unsupported type can appear.
- REQ-002: When a reference to a FEAT can still appear somewhere, the test set has a case for it.

### Acceptance Criteria

- [ ] ACC-001: The product owner answered the question of issue #148.
- [ ] ACC-002: REQ 8cc825b6 is changed with the specmgr tool `edit` (and the test set, if needed); the gates pass.
- [ ] ACC-003: The product owner merges the pull request, which closes #148.

### Scope

#### Included

- REQ 8cc825b6 and, if needed, a case of the test set of feat-8.

#### Explicitly Out Of Scope

- The reader of SpecVwr (task 26).

### Dependencies

#### Depends On

- PR #140 (feat-108), for the expectations of `unsupported-refs`.

#### Blocks

- None.

### Design Notes

- View of the project lead (2026-12-27): narrow REQ 8cc825b6 to ADR and SYSRS, unless the product owner names a place where a reference to a FEAT can appear.

### Task List

#### Phase 100: Change

- [ ] Task 100.100: Record the answer of the product owner.
- [ ] Task 100.110: Change REQ 8cc825b6 (and the test set, if needed); run the gates.

#### Phase 200: Pull request

- [ ] Task 200.100: Commit, push and open the pull request (closes #148).

## Progress

### Current Status

**As of 2026-12-27**: Work unit created (GitHub issue #148); it shares the branch `feat-143-task-25-test-concept` and PR #147, which wait for the answers of the product owner anyway (decided by Irene on 2026-12-27). The question goes to him with the weekly report 2026-W53. Next: his answer.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 16:22:50.000Z - Created

Work unit created from finding 4 of the review of PR #140 (decided by Irene on 2026-12-27).
