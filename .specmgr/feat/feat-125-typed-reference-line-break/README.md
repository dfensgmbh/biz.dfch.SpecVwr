---
classification: null
created: '2026-12-25T15:04:17.919+01:00'
id: feat-125-typed-reference-line-break
status: done
type: feat
updated: '2026-12-25T15:05:49.688+01:00'
version: 1.0.0
---

# Feature: Typed Reference Across a Line Break: the Rule and Its Boundaries

## Plan

### Overview

The product owner decided on 2026-12-25 that a line break between the type and the UUID of a typed reference counts as a space (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020), and on the same day where the rule stops: only inside one paragraph or one list item. The docs are hard-wrapped, and 292 typed references in 54 docs have such a line break (spike B, TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 9). specmgr 0.40.0 does not count them as typed; the difference is accepted. GitHub issue #125.

### Requirements

- REQ-001: REQ 87389da8-30de-42ef-929c-1fac77c9dea4 states the rule and its boundaries, with a dated note.
- REQ-002: The test set of feat-8 has a case that must give typed references across a line break, and a case that must not.

### Acceptance Criteria

- [x] ACC-001: REQ 87389da8 has the rule in its description and a note, changed with the specmgr tool `edit`.
- [x] ACC-002: The generator has the cases `ref-linebreak` and `ref-linebreak-boundary` with their own random generator; `just reference-docs` adds only their two docs and two rows of `CASES.md`, and `just check-reference-docs` shows no difference.
- [x] ACC-003: The README of the test set has the new counts and a row for REQ 87389da8.
- [x] ACC-004: The gates pass in CI; the product owner merges the pull request, which closes #125. Done on 2026-12-25.

### Scope

#### Included

- REQ 87389da8, the generator of feat-8, the test set (`CASES.md`, two new docs, README).

#### Explicitly Out Of Scope

- The reader: the proof of concept finds these references as untyped; the rule is implemented in the server part (task 26 of the project plan).
- The other differences to the typed references of specmgr (a dash as separator, the tag in lower case, the list of tags); not decided.

### Dependencies

#### Depends On

- PR #79 (the answer to 1.0020), merged.

#### Blocks

- None.

### Design Notes

- Boundaries, as decided: a blank line, a heading, a table row, the start of the next list item, and the start or end of a fenced code block. An indented continuation line of a list item belongs to the item.
- `ref-linebreak-boundary` names a type that does not match the UUID that follows (GOL before a REQ, RSK before a GOL), so a reader that joins the blocks shows a wrong type, which a test can see.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Write the rule and the note into REQ 87389da8. Done on 2026-12-25.
- [x] Task 100.110: Add the two cases to the generator, make the test set again and change its README. Done on 2026-12-25.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push, open the pull request (closes #125) and merge it after CI. Done on 2026-12-25: PR #126, merged by the product owner after CI.

## Progress

### Current Status

**As of 2026-12-25**: Done. PR #126 is merged by the product owner without a second approval (exception of AGENTS.md, GitHub issue #119). Next, outside this unit: the rule is implemented in the server part (task 26 of the project plan).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 14:05:00.000Z - Created and changed

Work unit created: GitHub issue #125, this feature, the branch from `origin/dev`. The product owner accepted the boundaries on 2026-12-25 and asked the AI to do this unit.
