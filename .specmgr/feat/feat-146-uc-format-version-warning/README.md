---
classification: null
created: '2026-12-27T16:44:27.169+01:00'
id: feat-146-uc-format-version-warning
status: planning
type: feat
updated: '2026-12-27T16:44:27.169+01:00'
version: 1.0.0
---

# Feature: UC 88392659: An Unsupported Format Version Is a Warning of the Doc

## Plan

### Overview

UC 88392659-e2a7-4aff-9071-ebc40d7dbafb, extension 4d, still said that an unsupported format version is an error that ends the use case. The product owner decided on 2026-12-25 that it is a warning of the doc (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030); REQ e5afbfa8-8c8b-4a58-a047-e17275703744 and REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd were changed with PR #122, the UC was missed. The test concept found it (TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b, TC-BRW-13). The change carries out his decision and needs no new decision (decided by the project lead on 2026-12-27). GitHub issue #146. Shares the branch `feat-143-task-25-test-concept` and its pull request.

### Requirements

- REQ-001: Extension 4d of UC 88392659 says that SpecVwr shows the row of the doc with a warning that names the format version, and that the use case continues with step 5.
- REQ-002: The sequence diagram of the UC (TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5) and its SVG follow the UC.

### Acceptance Criteria

- [x] ACC-001: UC 88392659 changed with the specmgr tool `edit`, with a note that cites QA 04c20099, 1.0030. Done on 2026-12-27.
- [x] ACC-002: TXT 8271c906 changed and its SVG rendered with `scripts/render-diagrams.sh`; `--check` passes. Done on 2026-12-27.
- [ ] ACC-003: The gates pass; the product owner merges the pull request, which closes #146.

### Scope

#### Included

- Extension 4d of UC 88392659, its diagram and SVG.

#### Explicitly Out Of Scope

- Extension 4c (the raw Markdown of an unknown type): open for the product owner in the test concept.

### Dependencies

#### Depends On

- PR #122 (the REQs after QA 04c20099), merged.

#### Blocks

- None.

### Design Notes

- None.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change extension 4d and the note of UC 88392659. Done on 2026-12-27.
- [x] Task 100.110: Change the diagram in TXT 8271c906 and render its SVG. Done on 2026-12-27.

## Progress

### Current Status

**As of 2026-12-27**: Done on the branch `feat-143-task-25-test-concept`; the pull request of the branch closes #146. Next: the review of the product owner.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 15:42:23.000Z - Created and done

Irene decided that the UC follows the decision of the product owner without a new question to him. Work unit created (GitHub issue #146); UC 88392659, TXT 8271c906 and its SVG changed.
