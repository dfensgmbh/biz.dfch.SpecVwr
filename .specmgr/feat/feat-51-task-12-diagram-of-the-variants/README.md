---
classification: null
created: '2026-12-17T13:53:54.795+01:00'
id: feat-51-task-12-diagram-of-the-variants
status: done
type: feat
updated: '2026-12-23T21:20:13.113+01:00'
version: 1.0.0
---

# Feature: Task 12 - Diagram of the Assessment of the Variants

## Plan

### Overview

Task 12 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P1, HK a3.3, a3.4, g4.1): show the assessment of the variants for SpecVwr (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1) as a diagram, as evidence of task 12. GitHub issue #51. The assessment itself was merged with PR #40 (feat-37-task-12-assessment-of-the-variants).

### Requirements

- REQ-001: A PlantUML diagram in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 shows the variants A1 to C4 with the assessment of the project lead and the main numbers of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
- REQ-002: The text of each box gives the result, so the diagram can be read without the colours.
- REQ-003: No assessment changes.

### Acceptance Criteria

- [x] ACC-001: The diagram is in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 and its SVG is in `docs/img/`; `scripts/render-diagrams.sh --check` and `just validate` pass.

### Scope

#### Included

- The diagram, its SVG and an update entry in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1.

#### Explicitly Out Of Scope

- Changes to the assessments (feat-37) and the weighted scoring (task 14, feat-43).

### Dependencies

#### Depends On

- PR #40 (feat-37), merged on 2026-12-17.

#### Blocks

- None.

### Design Notes

A WBS diagram (`@startwbs`) with one branch for each question (A, B, C). Colours: green recommended or suitable, yellow optional or fallback, grey not chosen, red not suitable or dropped. The diagram was first made on the branch of feat-37 (3fbb419) after PR #40 was merged; it is taken over here, because each work unit has its own branch and pull request (AGENTS.md).

### Task List

#### Phase 100: Diagram

- [x] Task 100.100: Write the diagram in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 and render it with `scripts/render-diagrams.sh`. Done on 2026-12-17 (requested by Irene as evidence of task 12).
- [x] Task 100.110: Open the pull request with the product owner as reviewer. Done on 2026-12-17: PR #52 (48a1afc).

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #52 was merged on 2026-12-17; issue #51 is closed.

**As of 2026-12-17**: The diagram is written and rendered; PR #52 waits for the review of the product owner.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #52 was merged on 2026-12-17, and issue #51 is closed.

#### 2026-12-17 12:30:00.000Z - Created

Created for GitHub issue #51, requested by Irene on 2026-12-17. The diagram of 3fbb419 (feat-37 branch, made after the merge of PR #40) is taken over; the A2 box names the numbers of 2026-12-14 as first numbers, after the review of the product owner on PR #40.

### Related PRs / Commits

- GitHub issue #51
- PR #52
- 48a1afc docs(feat-51): add a diagram of the assessment of the variants
- PR #40 (feat-37)
