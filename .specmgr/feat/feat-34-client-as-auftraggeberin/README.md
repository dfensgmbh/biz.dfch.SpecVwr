---
classification: null
created: '2026-12-16T13:06:45.055+01:00'
id: feat-34-client-as-auftraggeberin
status: done
type: feat
updated: '2026-12-23T21:20:13.080+01:00'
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

**As of 2026-12-23**: Done. PR #35 was merged on 2026-12-17; issue #34 is closed.

**As of 2026-12-17**: The charter is changed and checked by Irene; PR #35 is reviewed by the product owner, who changed the role model himself: the Auftraggeber in the sense of HERMES 2022 is two co-leads, the client and a second person of the customer (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0050). Next: the merge of PR #35 after PR #25.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #35 was merged on 2026-12-17, and issue #34 is closed.

#### 2026-12-17 12:03:00.000Z - Review of the product owner

The product owner found that the client, named alone as the Auftraggeberin, had none of the duties of the role. Decided by the product owner (QA 1e1a7781, 0.0050): the client and a second person of the customer are co-leads and hold the role of the Auftraggeber together; the product owner is in contact with both and brings their decisions into the project. Changed in the charter (Roles table, text, org chart, Communication table) by the product owner (QA 0.0130).

#### 2026-12-16 12:05:00.000Z - Created

Created for GitHub issue #34, requested by Irene on 2026-12-16.

### Related PRs / Commits

- GitHub issue #34
- PR #35
