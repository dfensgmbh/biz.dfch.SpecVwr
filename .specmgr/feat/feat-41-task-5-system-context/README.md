---
classification: null
created: '2026-12-16T17:20:28.086+01:00'
id: feat-41-task-5-system-context
status: done
type: feat
updated: '2026-12-23T21:19:36.786+01:00'
version: 1.0.0
---

# Feature: Task 5 - System Context after the Proof of Concept

## Plan

### Overview

Task 5 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P0, HK a1.3, h1.1, due 2026-12-17): update the system context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d) with the results of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e, feat-38, PR #39) and of the assessment of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, feat-37, PR #40). The review with the maintainer follows (task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9, GitHub issue #2). GitHub issue #41.

### Requirements

- REQ-001: The diagram and the interfaces of TXT 096aa39b show the facts of the proof of concept: the server part and the TUI part of the plugin talk through RPC, per location; how the server part reads the docs folder; the optional call of the specmgr CLI.
- REQ-002: What is not decided yet (DEC d2b567df-ca4d-499b-b1c5-b9420659df25 is a draft; the weighted scoring of task 14 decides B) is shown as a recommendation or an open point, not as a decision.
- REQ-003: The rendered SVG in `docs/img/` matches the PlantUML block. Obsolete since 2026-12-17: the PlantUML diagram is removed (see REQ-004).
- REQ-004: The system context is also a C4 system context view in the Structurizr DSL (Context viewpoint VP01, REQ 37f868d0-a671-4a02-8316-0a46c52b3007), exported locally without network and stored as a specmgr svg document; the PlantUML diagram stays (decided by Irene, 2026-12-16). Changed by the product owner on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0040 and 7.0050): the C4 view is the only context diagram; the model is at `architecture/workspace.dsl`, the export script is `scripts/export-architecture-view.sh`.

### Acceptance Criteria

- [x] ACC-001: Irene has checked the updated diagram, the interfaces, the boundary and the open points.
- [x] ACC-002: `scripts/render-diagrams.sh --check` passes.
- [x] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`).
- [x] ACC-004: The Structurizr workspace passes `validate`; the findings of `inspect` are fixed or recorded as expected.

### Scope

#### Included

- TXT 096aa39b: diagram, interfaces, system boundary, open points, update entry; the rendered SVG.
- The Structurizr workspace and the export script, since 2026-12-17 at `architecture/workspace.dsl` and `scripts/export-architecture-view.sh` (before in this feature folder); the exported SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 in `docs/svg/`; its annotation in `REUSE.toml`.

#### Explicitly Out Of Scope

- The review with the maintainer itself (task 21) and its results.
- The decision of DEC d2b567df and the weighted scoring (task 14).
- The other viewpoints (VP02 to VP07) of the architecture model (task 19).
- Ticking task 5 in the project plan (after the review, together with tasks 12 and 13; decided by Irene).

### Dependencies

#### Depends On

- feat-38-task-13-proof-of-concept (PR #39) and feat-37-task-12-assessment-of-the-variants (PR #40): the facts.
- feat-33-complete-references-and-drift (PR #54, merged 2026-12-20): REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d.
- feat-57-meeting-2026-12-18 (PR #65, merged 2026-12-20): QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, the review of 2026-12-18.
- feat-61-reqs-vnext-and-opencode-version (PR #62, merged 2026-12-20): REQ d86aa7cc in Vnext, REQ c61eb452.
- All references of this pull request are on `dev`. PR #53 (feat-50) is merged right after this pull request.

#### Blocks

- Task 21 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9 (review with the maintainer).

### Design Notes

The system context refers to the TXTs 57546c95 (PR #39) and 6eeeb7ec (PR #40) by their UUID; both are on `dev`.

C4 view (VP01), following the Structurizr mapping of the "Architecture Model" of the specmgr repository (document 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr, section 8.1, branch feat-267-arch-rvw: <https://github.com/dfch/biz.dfch.SpecMgr/blob/feat-267-arch-rvw/docs/txt/en/30/30983f27-f5aa-4d42-972e-5593f0c3ba09-architecture-model-viewpoints-perspectives-and-structurizr-m.md>) and the C4 skills of specmgr feat-250 (branch feat-250-c4-structurizr-skills of biz.dfch.SpecMgr):

- The Structurizr CLI 2026.10.26 exports an SVG directly only from a diagram page (`-url`); the offline path is the export to PlantUML and the local PlantUML container. The format `plantuml/structurizr` keeps the styles of the model; `plantuml/c4plantuml` drops them (all elements blue, no dashed lines).
- In this Structurizr version a relationship style is `style solid` or `style dashed`; `dashed true` is ignored.
- The relationships of the software systems are defined before those of the containers, so that Structurizr adds no implied relationships with other descriptions.
- The view has the property `viewpoint` = `VP01` (convention proposed in the Architecture Model of specmgr, section 8.4).
- `inspect`, expected findings: no documentation and no decisions for SpecVwr, and the containers are on no view yet (container view with VP02, task 19).

### Task List

#### Phase 100: Update the system context

- [x] Task 100.100: Update the diagram, the interfaces, the boundary and the open points of TXT 096aa39b; render the SVG. Done on 2026-12-16: SpecVwr with its TUI part and server part (option A, decided by Irene); `--check`, `just validate` and `just reuse-lint` pass.
- [x] Task 100.120: Add the C4 system context view (VP01) in the Structurizr DSL, export it to SVG and store it with `adopt_svg`; link it in TXT 096aa39b. Done on 2026-12-16: `validate` passes, `inspect` has four expected findings (Design Notes); SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1.
- [x] Task 100.110: Irene checks the result. Done on 2026-12-16: review OK (Irene checked the SVG).

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #41). Done on 2026-12-16: the gates pass; pushed; pull request opened with the product owner as reviewer.

#### Phase 300: Review with the maintainer

- [x] Task 300.100: Review the system context with the product owner and record the result in TXT 096aa39b. Done on 2026-12-18: meeting of 2026-12-18, answers in QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6 (feat-57); interfaces I2, I4, I8 and I9 and the open points updated; the C4 view does not change.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #42 was merged on 2026-12-20; issue #41 is closed. Task 5 of the project plan is ticked in feat-90-gantt-chart-2026-12-22 (PR #91).

**As of 2026-12-20**: Phases 100 to 300 done. The review with the maintainer was held on 2026-12-18 and is recorded in TXT 096aa39b; the product owner reviewed the pull request on 2026-12-20, made the changes of his review himself, approved and merged it. One point stays open: the source of the docs folder (spike A, task 45 of the project plan, GitHub issue #58); its result changes I4 in its own work unit. Task 5 of the project plan is ticked in the follow-up unit after 2026-12-21 (comment of the product owner on PR #42, 2026-12-17 14:16Z).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #42 was merged on 2026-12-20, and issue #41 is closed. Task 5 of the project plan is ticked in feat-90-gantt-chart-2026-12-22 (PR #91).

#### 2026-12-20 14:30:00.000Z - Review of the product owner

Changes of the product owner in the review of PR #42: the C4 view VP01 no longer shows the event `filesystem.changed` (Vnext, QA 9b4d0dec 1.0020) and says that the log file is on by default (QA a3dbc7a1 6.0020); the view is exported again with `scripts/export-architecture-view.sh` and stored with `adopt_svg` (SVG fb7905c6). TXT 096aa39b: the note on the C4 view, and for I5 that a pinned specmgr is installed beforehand in production. REUSE.toml: the comment names the architecture model. `dev` is merged into this branch. Decided: merge now, before spike A; the source of the docs folder stays an open point.

#### 2026-12-18 19:35:00.000Z - Review with the maintainer recorded

The project lead recorded the review of 2026-12-18 in TXT 096aa39b (Task 300.100): the server part reads everything and writes the logs; containers on the same computer, RPC over 127.0.0.1; `filesystem.changed` and REQ d86aa7cc in Vnext; the current OpenCode version at the release; `SPECVWR_LOG_DIR`.

#### 2026-12-17 12:05:00.000Z - Review of the product owner

Changed by the product owner (QA 1e1a7781, 0.0130): the PlantUML diagram of TXT 096aa39b and its SVG are removed, the C4 view is the only context diagram (7.0050); `workspace.dsl` moved to `architecture/workspace.dsl` and the export script to `scripts/export-architecture-view.sh`, which takes the view key as an argument (7.0040); the export with `plantuml/structurizr` is accepted, AGENTS.md follows in GitHub issue #50 (7.0030). The export from the new path was tested; a `--check` gate for the model comes with task 24.

#### 2026-12-16 17:10:18.000Z - Pull request

`just commit-check` passes (ACC-003). Pushed and pull request opened against `dev` with the product owner as reviewer (Task 200.100).

#### 2026-12-16 17:07:53.000Z - Reviewed by Irene, committed

Irene checked the SVG and the TXT: review OK (Task 100.110, ACC-001). The specmgr docs were checked with the specmgr MCP server in the worktree: all parse; two references wait for PR #39 and feat-33 (Depends On). Committed on the branch; not pushed yet.

#### 2026-12-16 16:53:00.000Z - C4 system context view (VP01)

Irene asked for a new version of the system context with the Structurizr C4 method (specmgr feat-250 and feat-267) and decided: in this work unit, keep the PlantUML diagram, the SVG in the specmgr default path (`docs/svg/`, `adopt_svg`), the other files in this feature folder. Workspace, export script and SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 added; `REUSE.toml` covers `docs/svg/`.

#### 2026-12-16 16:28:00.000Z - System context updated

TXT 096aa39b updated and the SVG rendered (Task 100.100). Irene chose to show the TUI part and the server part (option A); the arrows to .env, the log files and the log server stay at SpecVwr, because the proof of concept did not show which part uses them (open point).

#### 2026-12-16 16:20:18.000Z - Created

Work unit of task 5 created: GitHub issue #41, this feature, the branch from `origin/dev`.
