---
classification: null
created: '2026-12-16T12:47:00.508+01:00'
id: feat-33-complete-references-and-drift
status: planning
type: feat
updated: '2026-12-16T12:47:00.508+01:00'
version: 1.0.0
---

# Feature: Requirements for Complete References and for a Warning When the Docs on Disk Changed

## Plan

### Overview

Finding from the personas (feat-30-task-7-personas, TXT 85c935ea-7d2f-422d-a057-5ed80e381a61): the architect persona needs SpecVwr to be completely trustworthy (no drift, nothing invented, nothing forgotten), the tester persona needs the complete view. The existing requirements do not say that the references are complete and correct, and not that the user sees when the docs on disk changed after the last read. GitHub issue #33. Requested by Irene with the product owner on 2026-12-16.

### Requirements

- REQ-001: A new REQ says that SpecVwr shows every reference that is in the docs and no reference that is not in the docs.
- REQ-002: A new REQ says that SpecVwr shows a note when the docs on disk changed after the last read.

### Acceptance Criteria

- [x] ACC-001: The two REQs exist and pass `just validate`.
- [x] ACC-002: The product owner confirmed the two REQs (text and priority). Done on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0010 to 1.0030).

### Scope

#### Included

- Two new REQ documents.

#### Explicitly Out Of Scope

- Changes to existing REQs, UCs or the personas.
- The design of the check for changed docs (proof of concept, task 13 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61 says that SpecVwr shows changes after a refresh with F5, not at once when a file changes (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0070). The new REQ for changed docs therefore asks only for a note; the table changes only on F5.

### Task List

#### Phase 100: Requirements

- [x] Task 100.100: Write the two REQs. Done on 2026-12-16: REQ 87389da8-30de-42ef-929c-1fac77c9dea4 and REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d.
- [x] Task 100.110: The product owner confirms the two REQs. Done on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0010 to 1.0030; issue #33): REQ 87389da8 with the text that says "another doc" and "lower-case specmgr id", and the rules of 1.0040 to 1.0080 in its description; REQ d86aa7cc with SHOULD instead of MUST (no watcher at this time); priority 20 for both.
- [x] Task 100.120: Run `just validate` and `just commit-check`; open the pull request with the product owner as reviewer. Done on 2026-12-17: PR #54 (30795b9).

## Progress

### Current Status

**As of 2026-12-17**: The product owner confirmed both REQs with his changes (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0010 to 1.0030); the REQs are changed. The pull request waits for his review; PR #42 is merged after it.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-17 15:10:00.000Z - Answers of the product owner

The product owner answered issue #33 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0010 to 1.0030). REQ 87389da8 gets his text ("another doc", "lower-case specmgr id") and the rules of 1.0040 to 1.0080 in its description; REQ d86aa7cc becomes SHOULD, the first REQ with SHOULD; priority 20 for both. The branch is fast-forwarded to `dev` (d9e9656) before the first commit.

#### 2026-12-16 11:47:00.508Z - Created

Created for GitHub issue #33, requested by Irene on 2026-12-16.

### Related PRs / Commits

- GitHub issue #33
- PR #54
- 30795b9 docs(feat-33): requirements for complete references and for a note when the docs changed
