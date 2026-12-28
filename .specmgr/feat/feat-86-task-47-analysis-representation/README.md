---
classification: null
created: '2026-12-21T14:36:58.707+01:00'
id: feat-86-task-47-analysis-representation
status: done
type: feat
updated: '2026-12-25T14:49:19.679+01:00'
version: 1.0.0
---

# Feature: Task 47, a Representation for the Results of the Docs Analysis

## Plan

### Overview

The analysis of the docs folder (task 15 of the project plan, TXT d11e959d-9b19-4147-974f-eb2d8966d910, `scripts/analyse-docs.py`) shows its results only as tables and text. The project lead compares 3 to 4 established representations of the data, chooses one and uses it (task 47 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK c4.3 and c4.4). GitHub issue #86.

### Requirements

- REQ-001: TXT d11e959d has a comparison of 3 to 4 established representations of the results: what each shows well, what it hides, how it scales to 3,000 docs, the effort, and the fit for the product owner, the client (business analyst) and the architect, with sources for the methods.
- REQ-002: The project lead evaluates the options and chooses one. TXT d11e959d records her decision in her words: who, when, why, and the alternatives she did not choose.
- REQ-003: The chosen representation is in TXT d11e959d; a diagram is a PlantUML block with its SVG in `docs/img/` (`scripts/render-diagrams.sh`).
- REQ-004: The project plan has task 47.

### Acceptance Criteria

- [x] ACC-001: TXT d11e959d meets REQ-001 to REQ-003 and has an entry under `## Updates`.
- [x] ACC-002: The decision is the decision of the project lead, not of an AI tool. Done on 2026-12-21: she chose option C and agreed with the reasons of the suggestion; the TXT says so.
- [ ] ACC-003: `just validate`, `just reuse-lint`, `scripts/render-diagrams.sh --check` and `just commit-check` pass.
- [ ] ACC-004: The product owner reviewed the pull request.

### Scope

#### Included

- TXT d11e959d: the comparison, the decision, the representation, an update entry.
- The project plan: task 47 and an update entry.
- A change of `scripts/analyse-docs.py` only if the project lead decides it (who writes it is her decision).

#### Explicitly Out Of Scope

- A new analysis of other docs folders.
- The representation in SpecVwr itself.

### Dependencies

#### Depends On

- Task 15 of the project plan (done 2026-12-14).

#### Blocks

- None.

### Design Notes

- The data is the state of `dev` on 2026-12-21 (commit f96e6be): 107 docs, 870 UUID references. The analysis of 2026-12-14 (92 docs, 656 references) stays in the TXT as the result of task 15.
- All four options can be made with the pinned PlantUML 1.2026.10: the graph as a diagram, the matrix as a table with coloured cells, the bar chart with `@startchart` (checked on 2026-12-21).

### Task List

#### Phase 100: Compare

- [x] Task 100.100: Add task 47 to the project plan. Done on 2026-12-21.
- [x] Task 100.110: Write the comparison as a draft section in TXT d11e959d. Done on 2026-12-21.
- [x] Task 100.120: The project lead evaluates the options and chooses one; record her decision. Done on 2026-12-21: option C, the matrix.

#### Phase 200: Make and Review

- [x] Task 200.100: Make the chosen representation and render it. Done on 2026-12-21: option `--plantuml-matrix` of `scripts/analyse-docs.py`.
- [x] Task 200.110: Update TXT d11e959d. Done on 2026-12-21.
- [ ] Task 200.120: Run the gates and open the pull request.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #87 (merge commit 34e09d9, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #86 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-21**: the project lead chose option C, the matrix of type × type (2026-12-21). The matrix is in TXT d11e959d, made by the new option `--plantuml-matrix` of `scripts/analyse-docs.py`. Open: the review of the product owner (ACC-004). For the evidence journal, the reflection of the project lead is still open.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #87 (merge commit 34e09d9, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #86 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-21 14:00:00.000Z - Created

Created for GitHub issue #86 (task 47 of the project plan).

### Related PRs / Commits

- GitHub issue #86
- PR #87
