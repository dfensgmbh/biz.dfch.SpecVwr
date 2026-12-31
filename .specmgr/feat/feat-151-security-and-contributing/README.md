---
classification: null
created: '2026-12-27T19:13:38.824+01:00'
id: feat-151-security-and-contributing
status: planning
type: feat
updated: '2026-12-31T14:57:48.000+01:00'
version: 1.0.0
---

# Feature: SECURITY.md and CONTRIBUTING.md

## Plan

### Overview

Part of task 43 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; work package WP-43.1 of the work breakdown, TXT 5b758a4f-6470-4e12-af12-00922f9f73de): adapt `SECURITY.md` and `CONTRIBUTING.md` from biz.dfch.SpecMgr (first biz.dfch.SpecMgrDemo, which has neither file; see Task 100.100), with security fixes for the current and the previous version (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5; QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0130). Started in P1 on 2026-12-27 (decided by the project lead). GitHub issue #151.

### Requirements

- REQ-001: `SECURITY.md` says how to report a vulnerability, which versions get security fixes (the current and the previous one), and how fast the project answers, adapted from biz.dfch.SpecMgr (biz.dfch.SpecMgrDemo has neither file; Task 100.100).
- REQ-002: `CONTRIBUTING.md` describes the rules of the repository from `AGENTS.md` for human contributors: branches, pull requests, Conventional Commits with the feature id, the hooks, the gates, the code owners, the SPDX headers.
- REQ-003: What depends on the open points of task 20 (versions, releases; TXT b097e48c-517f-407e-acda-cd40b83a20b4) is marked as open.

### Acceptance Criteria

- [x] ACC-001: Both files exist with SPDX headers (or a `REUSE.toml` annotation) and pass `just reuse-lint`; Irene checked them. Done on 2026-12-27.
- [ ] ACC-002: The product owner reviews and merges the pull request, which closes #151.

### Scope

#### Included

- `SECURITY.md` and `CONTRIBUTING.md` in the root of the repository.

#### Explicitly Out Of Scope

- The rest of task 43 (roles, backup, logs protection).

### Dependencies

#### Depends On

- The answers of the product owner on task 20 (2026-12-29) for the supported versions.

#### Blocks

- Task 32 (security review).

### Design Notes

- None yet.

### Task List

#### Phase 100: Draft

- [x] Task 100.100: Draft both files from biz.dfch.SpecMgrDemo. Done on 2026-12-27: biz.dfch.SpecMgrDemo has neither file on any branch, so both are adapted from biz.dfch.SpecMgr (the same maintainer) and from the rules of `AGENTS.md`; REQ 73056625 names biz.dfch.SpecMgr now (decided by Irene; the product owner informs the CISO).
- [x] Task 100.110: Irene checks them. Done on 2026-12-27, point by point: the supported versions (the current and the previous version); reports through GitHub private vulnerability reporting, until then a private message; a sixth example in scope (the logs without TLS, T15); a fix prepared in a private security advisory, for the previous version on a branch from its tag; in `CONTRIBUTING.md` the exception for the product owner and the release with a merge commit as open; the SPDX headers in the files.

#### Phase 200: Pull request

- [x] Task 200.100: Commit, push and open the pull request (closes #151). Done on 2026-12-27: draft PR #152.
- [x] Task 200.110: Put the decisions of the product owner of 2026-12-28 (D4 in PR #152) into the files. Done on 2026-12-31: in `SECURITY.md` the fallback "private message to dfch on GitHub" and the paragraph "Open for the product owner" are removed, and the reaction time is added (acknowledge within 5 working days, assessment within 14 days); `/SECURITY.md` is added to `.github/CODEOWNERS`.

## Progress

### Current Status

**As of 2026-12-31, 13:57Z**: The decisions of the product owner of 2026-12-28 (D4 in PR #152) are in the files (Task 200.110). Private vulnerability reporting is switched on (2026-12-28), so `SECURITY.md` has no fallback and no paragraph "Open for the product owner" any more; it gives the reaction time: acknowledge within 5 working days, assessment within 14 days. `/SECURITY.md` is in `.github/CODEOWNERS` (needs the review of the code owner). Private security advisories and the branches from the version tag for fixes of the previous version are accepted; `SECURITY.md` already says so, no change. The version scheme is SemVer; it is recorded in the session of task 20 (2026-12-29), not in this work unit. The product owner informs the CISO about the change of REQ 73056625. Next: the pull request ready for review (ACC-002).

**As of 2026-12-28**: Irene decided that both files stay as close to biz.dfch.SpecMgr as the REQs of SpecVwr allow. The notes on the version scheme and on the open release process in `SECURITY.md` and the note on the release with a merge commit in `CONTRIBUTING.md` are removed; they were not in biz.dfch.SpecMgr, and the merge commit was against the squash rule of `AGENTS.md`. After the session of task 20 (2026-12-29), only what the product owner decides is added. The open points for the product owner below stay. Task 200.100 is done (draft PR #152, 2026-12-27). Next: the answers of the product owner, then the pull request ready for review (ACC-002).

**As of 2026-12-27, 19:01Z**: Both files are drafted and checked by Irene, and REQ 73056625 names biz.dfch.SpecMgr as the model. Open for the product owner:
- the version scheme (task 20, 2026-12-29)
- switching on GitHub private vulnerability reporting, and a reaction time
- private security advisories and the release branches (task 20 and task 31)
- informing the CISO about the change of REQ 73056625

The requests go into the weekly report 2026-W53. Next: Task 200.100 (draft PR, closes #151).

**As of 2026-12-27**: Work unit created (GitHub issue #151). Next: the draft (Task 100.100).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 13:57:47.000Z - Decisions of the product owner in the files

A subagent put the decisions of the product owner of 2026-12-28 (D4 in PR #152) into `SECURITY.md` and `.github/CODEOWNERS` (Task 200.110). No change to `CONTRIBUTING.md`: D4 asks for none.

#### 2026-12-27 19:01:02.000Z - Drafted and checked

A subagent drafted both files in its own worktree; biz.dfch.SpecMgrDemo has neither file, so biz.dfch.SpecMgr is the model. Irene decided to change REQ 73056625 without a question to the product owner (he sees it in the review and informs the CISO), and checked both files point by point.

#### 2026-12-27 18:13:25.000Z - Created

Work unit created: GitHub issue #151 and this feature (decided by Irene on 2026-12-27: start in P1).
