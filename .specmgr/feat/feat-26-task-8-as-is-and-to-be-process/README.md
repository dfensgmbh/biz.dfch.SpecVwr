---
classification: null
created: '2026-12-15T20:55:21.640+01:00'
id: feat-26-task-8-as-is-and-to-be-process
status: done
type: feat
updated: '2026-12-23T21:20:12.961+01:00'
version: 1.0.0
---

# Feature: Task 8: As-Is and To-Be Process of the Business Analyst

## Plan

### Overview

Task 8 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK b4.1 to b4.4): model the elicitation process of the business analysts (users) as-is and to-be with SpecVwr as UML activity diagrams in PlantUML (SVG), with triggers, results, roles as swimlanes, tools and outputs. The as-is process is in TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3 (draft of 2026-12-14). GitHub issue #26.

### Requirements

- REQ-001: The as-is process records that the client agreed with the assumptions A1 to A5 (2026-12-15, told by Irene).
- REQ-002: The to-be process with SpecVwr is a UML activity diagram in PlantUML with the same roles, trigger and result as the as-is process, and each step names its source (UC, REQ or QA).
- REQ-003: The to-be process shows which problems of the as-is process SpecVwr solves.

### Acceptance Criteria

- [x] ACC-001: TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3 shows A1 to A5 as confirmed by the client on 2026-12-15.
- [x] ACC-002: A TXT with the to-be process exists, with the diagram, its sources and a comparison with the as-is process; checked by Irene.
- [x] ACC-003: `scripts/render-diagrams.sh --check`, `just validate` and `just commit-check` pass.
- [x] ACC-004: The client has seen the to-be process (task 8 of the project plan says: give the diagrams to the client).

### Scope

#### Included

- TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3 (as-is process): the confirmation of the client.
- A new TXT for the to-be process and its SVG.

#### Explicitly Out Of Scope

- Changes to the UC and REQ artifacts. A finding about them gets a new issue.

### Dependencies

#### Depends On

- The five UC artifacts and the as-is process.

#### Blocks

- Task 8 of the project plan.

### Design Notes

The to-be process keeps the swimlanes of the as-is process (business analyst, stakeholder, architect). The interview and the creation of the artifacts with the SpecMgr MCP server stay the same; SpecVwr replaces the search in the file tree of the code editor (UC 88392659, UC 54fc7288, UC a16bd780, UC a788d4f7, UC abfa2eb2). Planned for 2026-12-28 in the project plan; Irene asked on 2026-12-15 to make it today.

### Task List

#### Phase 100: As-is process

- [x] Task 100.100: Record in TXT 20ef9e72 that the client agreed with A1 to A5 on 2026-12-15. Done on 2026-12-15 (status line, assumptions, update entry).

#### Phase 110: To-be process

- [x] Task 110.100: Draft the to-be process as a TXT with the diagram, the sources of the steps and the comparison with the as-is process; render the SVG. Done on 2026-12-15: TXT b2f03546-0ead-40e9-8dea-b175e5791c7c; `just validate`, `just diagrams` and `just reuse-lint` pass.
- [x] Task 110.110: Irene checks the draft. Done on 2026-12-15: correct.
- [x] Task 110.120: Give the as-is and the to-be process to the client. Done on 2026-12-15: the client saw the to-be process, and the as-is process again for the differences; she was satisfied and had no further remarks (told by Irene, 2026-12-16).
- [x] Task 110.130: Open the pull request with the product owner as reviewer; tick task 8 in the project plan after the client has seen the to-be process. Done: PR #27 (2026-12-15); task 8 ticked on 2026-12-16.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #27 was merged on 2026-12-17; issue #26 is closed.

**As of 2026-12-17**: All tasks are done. The client saw the as-is and the to-be process on 2026-12-15 (task 110.120); task 8 is ticked in the project plan. The product owner reviewed PR #27 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0060); the status line of TXT b2f03546 is corrected. Next: the merge of PR #27.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #27 was merged on 2026-12-17, and issue #26 is closed.

#### 2026-12-17 11:55:00.000Z - Review of the product owner

The product owner reviewed PR #27 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0060): approve after the status line of TXT b2f03546 is corrected; the client saw the to-be process on 2026-12-15. Corrected by the product owner (QA 0.0130).

#### 2026-12-15 21:10:00.000Z - Confirmation recorded, to-be process drafted

Irene told on 2026-12-15 that she showed the assumptions A1 to A5 to the client the same day and that the client agreed. Recorded in TXT 20ef9e72. The to-be process is drafted in TXT b2f03546 from the five UC artifacts, at the request of Irene (planned for 2026-12-28).

#### 2026-12-15 21:00:00.000Z - Created

Created for GitHub issue #26, requested by Irene on 2026-12-15.

### Related PRs / Commits

- GitHub issue #26
- PR #27
- 3eb65d7 docs(feat-26): record the confirmation of the client and draft the to-be process
