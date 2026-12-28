---
classification: null
created: '2026-12-25T13:45:20.751+01:00'
id: feat-114-opencode-2-6-6-leftovers
status: done
type: feat
updated: '2026-12-25T14:49:25.102+01:00'
version: 1.0.0
---

# Feature: OpenCode 2.6.6 in the Places That Still Name 2.5.1

## Plan

### Overview

The install script pins OpenCode 2.6.6 since 2026-12-21 (PR #84), and spike B ran with 2.6.6 (TXT 7b899d46-8d99-465b-bbd2-f060d635b532). Some places still named 2.5.1 as the current version. Found in the review of PR #84 on 2026-12-25. GitHub issue #114.

### Requirements

- REQ-001: The places that describe the current OpenCode version name 2.6.6.
- REQ-002: The records of what was checked against 2.5.1 (spike A, the proof of concept of task 13, the QAs) stay as they are.

### Acceptance Criteria

- [x] ACC-001: TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77 shows 2.6.6 for the workstation and the test machine.
- [x] ACC-002: `architecture/workspace.dsl` says "Tested with 2.6.6", the C4 view VP01 (SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1) is exported again, and interface I2 of TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d names both versions.
- [x] ACC-003: The proof of concept names `@opencode/plugin` 2.6.6 as peer dependency.
- [x] ACC-004: The gates pass, and a person other than the developer approves the pull request; it closes #114. Done on 2026-12-25: the gates pass in CI; the product owner is the developer and merged the pull request without a second approval (exception of 2026-12-25, GitHub issue #119).

### Scope

#### Included

- TXT bbf7604b, TXT 096aa39b, `architecture/workspace.dsl`, SVG fb7905c6, `poc/specvwr-poc/package.json`.

#### Explicitly Out Of Scope

- The records of 2.5.1 in spike A, the PoC results (TXT 57546c95-4db4-4221-abaf-336607ce7b5e), the QAs, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f and the code comments of the PoC: they describe what was checked with 2.5.1.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- Spike B already ran with OpenCode 2.6.6, which gives the plugin `@opencode/plugin` itself (finding 1 of TXT 7b899d46). The peer dependency therefore names 2.6.6; this records what was tested and changes no code.
- The view is exported with `scripts/export-architecture-view.sh VP01-SystemContext` and stored again with `adopt_svg` under the same id.
- A change to `architecture/` is not code-owned, but the change of the PoC and the model is reviewed together.

### Task List

#### Phase 100: Changes

- [x] Task 100.100: Change TXT bbf7604b and TXT 096aa39b with the specmgr tools. Done on 2026-12-25.
- [x] Task 100.110: Change `architecture/workspace.dsl`, export VP01 again and store it with `adopt_svg`. Done on 2026-12-25.
- [x] Task 100.120: Raise the peer dependency of the PoC to 2.6.6. Done on 2026-12-25.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #114). Done on 2026-12-25: PR #116.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #116 (merge commit 0faeb8a, 2026-12-25) was merged by the product owner under the exception of 2026-12-25 (GitHub issue #119); issue #114 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-25**: All tasks done; PR #116. Next: the review by a person other than the developer (ACC-004); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #116 (merge commit 0faeb8a, 2026-12-25) was merged by the product owner under the exception of 2026-12-25 (GitHub issue #119); issue #114 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-25 13:00:00.000Z - PR #116

The gates pass locally (`validate`, `reuse-lint`, `check-sudo`, `render-diagrams.sh --check`); committed, pushed and PR #116 opened.

#### 2026-12-25 12:58:00.000Z - Created and changed

Work unit created: GitHub issue #114, this feature, the branch from `origin/dev`. The product owner asked the AI to do this unit on 2026-12-25.
