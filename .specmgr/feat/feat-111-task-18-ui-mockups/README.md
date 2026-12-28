---
classification: null
created: '2026-12-25T09:58:01.448+01:00'
id: feat-111-task-18-ui-mockups
status: done
type: feat
updated: '2026-12-25T14:49:24.715+01:00'
version: 1.0.0
---

# Feature: Task 18, UI Mockups of the Table and the Doc View

## Plan

### Overview

Task 18 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) asks for UI mockups and a clickable prototype of the table and the artifact view, reviewed with the client. The session with the client is on Mon 2026-12-28 (GitHub issue #5). This unit makes the first part: the UI mockups as PlantUML Salt diagrams in TXT 9d185645-99f7-482f-b0c7-66e1b116da60, at the minimum terminal size of 113 columns and 19 rows (REQ a01a22dc-2a00-4301-b8ce-287302ffc76a), from the REQs of the first version. The mockup of the table in QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (1.0060) is the starting point. GitHub issue #111.

### Requirements

- REQ-001: TXT 9d185645 has mockups of the table, the search and the filter, the references of a doc, the doc view, an empty docs folder and an unusable setup.
- REQ-002: Each element of a mockup names its REQ; the mockups decide nothing that the REQs do not say.
- REQ-003: The name of the command and the keys other than the arrow keys, Enter, Esc and F5 are shown as open (task 19).
- REQ-004: The mockups use no full UUID as an example (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0080).

### Acceptance Criteria

- [x] ACC-001: Irene has checked the mockups against the REQs.
- [ ] ACC-002: The gates pass (`just validate`, `just reuse-lint`, `just diagrams`, `just commit-check`).
- [ ] ACC-003: The pull request closes #111.

### Scope

#### Included

- TXT 9d185645 with six PlantUML Salt blocks and their SVGs in `docs/img/`.

#### Explicitly Out Of Scope

- The clickable prototype: it builds on the code of the proof of concept after the merge of PR #88 and PR #85; the fixes of the proof of concept are its first step (product owner, issue #48, 2026-12-17).
- The review with the client and the changes from it (a later step of task 18).
- The name of the command and the key bindings (task 19).
- The project plan (it changes only after the merge of the open pull requests that change it, decided by Irene on 2026-12-22).

### Dependencies

#### Depends On

- None.

#### Blocks

- The review with the client on Mon 2026-12-28 (task 18, task 40).

### Design Notes

- In PlantUML Salt, `{S` starts a scroll area and a line that starts with "Title" is the title of the diagram; the headers start with `{ <b>SpecVwr</b>` for this reason.
- The mockups were checked as temporary PNG previews outside the repository, which were deleted afterwards (AGENTS.md).

### Task List

#### Phase 100: Mockups

- [x] Task 100.100: Collect from the REQs and UCs what the screens show, and agree on the list with Irene. Done on 2026-12-25.
- [x] Task 100.110: Write TXT 9d185645 with the mockups, render the SVGs with `scripts/render-diagrams.sh` and check them. Done on 2026-12-25.
- [x] Task 100.120: Irene checks the mockups. Done on 2026-12-25: the order of line 2, the filter panel and the trail are right; "→ n" counts all references (decided by Irene).

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #111). Done on 2026-12-25: commit 4a742e1, PR #112.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #112 (merge commit 51f275e, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #111 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-25**: All tasks done. Commit 4a742e1, PR #112 with the product owner as reviewer. Next: the review with the client on Mon 2026-12-28 (its changes are a later step of task 18), the review of the product owner; then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #112 (merge commit 51f275e, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #111 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-25 09:21:00.000Z - PR #112

Committed (4a742e1) and pushed with Irene's permission; PR #112 opened with the product owner as reviewer.

#### 2026-12-25 09:13:00.000Z - Checked by Irene

Irene checked the mockups: the order of line 2 is right for now, the filter stays a panel above the table, the trail is clear. She decided that "→ n" counts all references, also those to ADR, FEAT and SYSRS with a neutral marker (option A, so that the number and the list match); mockups 1 and 3 show "→ 3".

#### 2026-12-25 08:58:00.000Z - Created and drafted

Work unit created: GitHub issue #111, this feature, the branch from `origin/dev`. TXT 9d185645 has six mockups. In the first draft, 16 full UUIDs of REQs were wrong (only the first 8 characters were right); all UUIDs were checked against the docs and corrected.
