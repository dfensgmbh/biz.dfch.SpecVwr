---
classification: null
created: '2026-12-27T17:23:02.972+01:00'
id: feat-148-req-feat-references
status: planning
type: feat
updated: '2026-12-31T15:00:11.805+01:00'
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

- [x] ACC-001: The product owner answered the question of issue #148. Done on 2026-12-28: narrow REQ 8cc825b6 to ADR and SYSRS (D5, comment on PR #147).
- [x] ACC-002: REQ 8cc825b6 is changed with the specmgr tool `edit` (and the test set, if needed); the gates pass. Done on 2026-12-31: changed by hand in a worktree, because the specmgr server works on the main working tree; the test set needs no change (case `unsupported-refs` was changed with PR #140).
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

- [x] Task 100.100: Record the answer of the product owner. Done on 2026-12-31: D5, comment on PR #147 of 2026-12-28.
- [x] Task 100.110: Change REQ 8cc825b6 (and the test set, if needed); run the gates. Done on 2026-12-31.

#### Phase 200: Pull request

- [ ] Task 200.100: Commit, push and open the pull request (closes #148).

## Progress

### Current Status

**As of 2026-12-31, 14:00Z**: The product owner decided on 2026-12-28 (D5, comment on PR #147): narrow REQ 8cc825b6 to ADR and SYSRS. REQ 8cc825b6 is changed on this branch; a FEAT id is no reference (REQ 87389da8-30de-42ef-929c-1fac77c9dea4). Next: commit and push (Task 200.100); then "Closes #148" in PR #147 is right.

**As of 2026-12-27**: Work unit created (GitHub issue #148); it shares the branch `feat-143-task-25-test-concept` and PR #147, which wait for the answers of the product owner anyway (decided by Irene on 2026-12-27). The question goes to him with the weekly report 2026-W53. Next: his answer.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 14:00:11.887Z - REQ 8cc825b6 narrowed to ADR and SYSRS

The product owner decided on 2026-12-28 (D5, comment on PR #147) to narrow REQ 8cc825b6 to ADR and SYSRS. The statement, the example of the marker ("ADR - not shown"), a note and the reference to REQ 87389da8 are changed. The test set needs no change.

#### 2026-12-27 16:22:50.000Z - Created

Work unit created from finding 4 of the review of PR #140 (decided by Irene on 2026-12-27).
