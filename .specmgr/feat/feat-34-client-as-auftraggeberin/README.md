---
classification: null
created: '2026-12-16T13:06:45.055+01:00'
id: feat-34-client-as-auftraggeberin
status: planning
type: feat
updated: '2026-12-16T13:14:51.392+01:00'
version: 1.0.0
---

# Feature: Client as Auftraggeberin in the Project Charter

## Plan

### Overview

Name the client (key user) as the Auftraggeberin of the project in the sense of HERMES 2022 in the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af). The project lead decided on 2026-12-09 that the client is the Auftraggeberin, because by HERMES the Auftraggeber comes from the permanent organisation, the side of the customer. On 2026-12-16, the project lead decided to keep this and to add that the client is informed at each milestone. GitHub issue #34.

### Requirements

- REQ-001: The Roles table and the text below it name the client as the Auftraggeberin in the sense of HERMES 2022, with the source (decided by Irene, 2026-12-09).
- REQ-002: The client is informed at each milestone: in the Roles table, in the org chart and in the Communication table (decided by Irene, 2026-12-16).
- REQ-003: The text says which duties of the Auftraggeber other roles have: the superior of the project lead approves the working time and decides on changes to the effort or the deadline; the product owner sets the goals and the scope and accepts the release.

### Acceptance Criteria

- [x] ACC-001: The charter shows REQ-001 to REQ-003; the org chart SVG is rendered again (`scripts/render-diagrams.sh`).
- [x] ACC-002: `just validate`, `just diagrams`, `just reuse-lint` and `just commit-check` pass.

### Scope

#### Included

- The sections Roles and Communication of the project charter, and an update entry.

#### Explicitly Out Of Scope

- Other duties of the client as Auftraggeberin (for example decisions at the milestones); they need a new decision.
- The EFZ documents (another repository).

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

PR #25 (feat-24) also changes the charter (the Gantt chart in the section Time and an update entry). Whichever pull request is merged second can have a conflict in the section Updates; keep both entries, newest first.

### Task List

#### Phase 100: Charter

- [x] Task 100.100: Change the Roles table, the text, the org chart and the Communication table; render the SVG. Done on 2026-12-16; `just diagrams`, `just validate` and `just reuse-lint` pass.
- [x] Task 100.110: Irene checks the change. Done on 2026-12-16: correct; only the milestones, no other duties. The org chart was checked as an image; its title has the date 2026-12-16.
- [x] Task 100.120: Run the gates, commit, open the pull request with the product owner as reviewer. Done on 2026-12-16: PR #35.

## Progress

### Current Status

**As of 2026-12-16**: The charter is changed and checked by Irene; PR #35 is open. Next: the review by the product owner.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-16 12:05:00.000Z - Created

Created for GitHub issue #34, requested by Irene on 2026-12-16.

### Related PRs / Commits

- GitHub issue #34
- PR #35
