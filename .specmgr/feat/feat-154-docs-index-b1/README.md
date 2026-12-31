---
classification: null
created: '2026-12-28T20:53:35.900+01:00'
id: feat-154-docs-index-b1
status: planning
type: feat
updated: '2026-12-28T22:09:24.293+01:00'
version: 1.0.0
---

# Feature: WP-26.2 Docs Index B1 in Memory

## Plan

### Overview

Work package WP-26.2 of the work breakdown (TXT 5b758a4f, PR #137; 5 h, iteration I1): the docs index of the server part (task 26 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3), with own data structures in memory (B1, chosen by the product owner on 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010; DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f). It follows the data model of task 16 (TXT 30490230-e764-49f3-acf1-45e597223d25, PR #56) and builds on the reader of WP-26.1 (feat-153-reader-a1-light). Started in P1 on 2026-12-28 (decided by the project lead). GitHub issue #154.

### Requirements

- REQ-001: One builder fills all maps of B1 from one read: docs by UUID, variants by path, variants by UUID and language, outgoing and incoming references, findings (TXT 30490230, B1).
- REQ-002: A doc whose frontmatter has no id gets the UUID of its file name (spike B, TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 13).
- REQ-003: The type of a doc is the type of its EN variant, else of its first variant; a doc of a hidden type has no rows (TXT 30490230, Entities; REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f).
- REQ-004: The rows of a language: one row per variant of a doc in the selected language; without such a variant, the EN variant, else the first one, with a finding "missing selected language" (DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0).
- REQ-005: Two files with the same UUID and language are both rows, each with a finding "duplicate id" (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040).
- REQ-006: A reference to a UUID that is not in the docs gives a finding "missing referenced doc" with the UUID as detail (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937).
- REQ-007: The numbers ← and → count each doc once, and the references are those of the variant that the row shows (TXT 30490230, open questions 1 and 2).

### Acceptance Criteria

- [x] ACC-001: REQ-001 to REQ-007 have unit tests, also with the edge cases of the test set of feat-8; no reference or finding points to a variant that is not in the index; the line coverage is at least 99 % (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c). Done on 2026-12-28: 14 tests (69 in the package), 100 % line coverage.
- [x] ACC-002: The type check, the unit tests and the lint pass on Windows and in WSL 2. Done on 2026-12-28.
- [ ] ACC-003: The product owner reviews and merges the pull request, which closes #154.

### Scope

#### Included

- The index builder and the rows of a language in `plugin/src/server/`.

#### Explicitly Out Of Scope

- The RPC methods and the path check (WP-26.3), the format version per type and the other warnings of WP-26.4, the cleaning of the values (WP-26.5), the search, filter and sort in the TUI part (WP-27.2).

### Dependencies

#### Depends On

- WP-26.1, the reader (feat-153-reader-a1-light, PR #150).
- The data model of task 16 (TXT 30490230, PR #56, not reviewed yet).

#### Blocks

- WP-26.3, the RPC methods.

### Task List

#### Phase 100: Index

- [x] Task 100.100: The index builder (REQ-001 to REQ-003, REQ-005, REQ-006). Done on 2026-12-28: `plugin/src/server/index-builder.ts`; a typed reference to an ADR, a FEAT or a SYSRS is not a missing reference, also when the doc is not in the folder (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f, edge case unsupported-refs); the reader keeps the body for the doc view.
- [x] Task 100.110: The rows of a language (REQ-004, REQ-007). Done on 2026-12-28: `plugin/src/server/rows.ts`; decided by Irene on 2026-12-28: the incoming references count only docs with rows (a hidden ADR, FEAT or SYSRS cannot be opened), and the two rows of a duplicate id each show the type of their own file.

- [x] Task 100.120: A variant whose type differs from the type of the EN variant is an invalid doc, with the finding `type-differs-from-en` on the type cell (decided by the product owner on 2026-12-28, D1 of the review of PR #56; data model TXT 30490230; GitHub issue #156). Done on 2026-12-28: one more test, 76 in the package; the test with the new case of the test set follows with #156.

#### Phase 200: Close

- [ ] Task 200.100: Run the gates on Windows and in WSL 2, commit and push on the branch of feat-144 (PR #150, which also closes #154).

## Progress

### Current Status

**As of 2026-12-28, 19:57Z**: Phase 100 is done: the index builder and the rows of a language, 14 tests with the edge cases of feat-8, 100 % line coverage on Windows and in WSL 2. Irene confirmed the two decisions in Task 100.110. Not in this work package: the warning for a reference to a duplicate id, which offers both docs (QA 1e1a7781, 1.0040), belongs to the references in the TUI part (WP-27.3). Next: Task 200.100, then WP-26.3 (the RPC methods).

**As of 2026-12-28**: Work unit created (GitHub issue #154). Irene decided to put it on the branch of feat-144 with feat-153 (PR #150), because it builds directly on the reader. Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-28 19:53:35.900Z - Created

Created for GitHub issue #154.

### Related PRs / Commits

- GitHub issue #154
- PR #150
