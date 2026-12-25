---
classification: null
created: '2026-12-17T15:26:41.519+01:00'
id: feat-50-agents-md-architecture-model
status: done
type: feat
updated: '2026-12-23T21:20:13.143+01:00'
version: 1.0.0
---

# Feature: AGENTS.md: Export and Place of the Architecture Model

## Plan

### Overview

AGENTS.md describes the export of the architecture model (C4, Structurizr DSL) "directly to SVG, or to C4-PlantUML". PR #42 exports through `plantuml/structurizr`, because the Structurizr CLI 2026.10.26 cannot export SVG without network and `c4plantuml` drops the styles; the code owner accepted this (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0030). PR #42 also moves the model to `architecture/workspace.dsl` and the export script to `scripts/export-architecture-view.sh` (7.0040), and keeps only the C4 view as the system context (7.0050). GitHub issue #50.

### Requirements

- REQ-001: AGENTS.md names the export through `plantuml/structurizr` without network, the path of the model and of the export script, and how the SVG is stored (`adopt_svg`, `docs/svg/`).
- REQ-002: AGENTS.md no longer names the system context as an example of a PlantUML diagram.
- REQ-003: AGENTS.md records that a gate for the exported views comes with task 24 of the project plan.

### Acceptance Criteria

- [x] ACC-001: The paragraph on the architecture model in AGENTS.md meets REQ-001 to REQ-003.
- [x] ACC-002: The code owner approves the pull request; it is merged right after PR #42, so that AGENTS.md never names paths that are not on `dev`. Done on 2026-12-20: the product owner and code owner wrote and reviewed the change; `dev` has no rule that needs a second approval.

### Scope

#### Included

- AGENTS.md: the paragraph on the architecture model and the example list of PlantUML diagrams.

#### Explicitly Out Of Scope

- The gate for the exported views (task 24).
- The move of the model and the script (PR #42).

### Dependencies

#### Depends On

- PR #42: the paths `architecture/workspace.dsl` and `scripts/export-architecture-view.sh`.

#### Blocks

- None.

### Design Notes

Decided by the product owner on 2026-12-17 (review of the open items, item 10): its own pull request, reviewed now, merged right after PR #42.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change AGENTS.md (REQ-001 to REQ-003). Done on 2026-12-17.
- [x] Task 100.110: Open the pull request; merge it right after PR #42. Done on 2026-12-20: PR #53.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #53 was merged on 2026-12-20; issue #50 is closed.

**As of 2026-12-20**: AGENTS.md is changed; the pull request is merged right after PR #42.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #53 was merged on 2026-12-20, and issue #50 is closed.

#### 2026-12-20 14:35:00.000Z - Review

The product owner reviewed PR #53 together with PR #42 on 2026-12-20. AGENTS.md now says that the export of the architecture model needs Docker, because the Java fallback of the PlantUML diagrams does not cover the Structurizr CLI. AGENTS.md is not in CODEOWNERS; that is a work unit of its own.

#### 2026-12-17 14:27:00.000Z - Created

Created for GitHub issue #50 by the product owner (review of the open items, item 10).

### Related PRs / Commits

- GitHub issue #50
- PR #53
