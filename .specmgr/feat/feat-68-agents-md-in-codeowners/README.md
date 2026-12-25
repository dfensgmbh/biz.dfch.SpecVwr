---
classification: null
created: '2026-12-20T16:46:55.130+01:00'
id: feat-68-agents-md-in-codeowners
status: done
type: feat
updated: '2026-12-23T21:20:13.452+01:00'
version: 1.0.0
---

# Feature: AGENTS.md and CLAUDE.md in CODEOWNERS

## Plan

### Overview

The rules for agents (`AGENTS.md`, `CLAUDE.md`) get the same protection as the CI configuration, the `justfile`, the gate scripts and the decisions: a change needs the review of the code owner. Decided by the product owner in the review of PR #53 on 2026-12-20. GitHub issue #68.

### Requirements

- REQ-001: `.github/CODEOWNERS` names `/AGENTS.md` and `/CLAUDE.md` with the code owner.
- REQ-002: The list of AGENTS.md ("Git workflow") names the rules for agents.

### Acceptance Criteria

- [x] ACC-001: CODEOWNERS and AGENTS.md meet REQ-001 and REQ-002; `just validate`, `just reuse-lint` and `just commit-check` pass.
- [x] ACC-002: The code owner approved the change. Done on 2026-12-20: the product owner and code owner wrote it himself.

### Scope

#### Included

- `.github/CODEOWNERS` and AGENTS.md ("Git workflow").

#### Explicitly Out Of Scope

- A second code owner: chosen when branch protection is turned on (product owner, 2026-12-20). Until then, `dev` has no branch protection and the code owner reviews his own changes.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- A second code owner was considered: it makes branch protection with the review of a code owner possible, but it gives a second person the control of the rules for agents, CI and gates. The product owner decides it together with branch protection.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Change CODEOWNERS and AGENTS.md. Done on 2026-12-20.
- [x] Task 100.110: Run the gates and open the pull request. Done on 2026-12-20.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #73 was merged on 2026-12-20; issue #68 is closed.

**As of 2026-12-20**: the change is made by the product owner and code owner; the pull request is merged.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #73 was merged on 2026-12-20, and issue #68 is closed.

#### 2026-12-20 16:00:00.000Z - Created

Created by the product owner for GitHub issue #68, after his review of PR #53.

### Related PRs / Commits

- GitHub issue #68
