---
classification: null
created: '2026-12-21T14:31:27.890+01:00'
id: feat-48-rpc-path-check
status: done
type: feat
updated: '2026-12-25T14:49:12.720+01:00'
version: 1.0.0
---

# Feature: Path Check of the RPC of the Proof of Concept

## Plan

### Overview

Finding of the review of PR #39 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0020): the RPC of the proof of concept (`poc/specvwr-poc/src/index.ts`) resolves the `docsDir` of the input against the location and does not check that the result stays in that folder, so a caller of the RPC can list and read `.md` files anywhere; the method `measure` starts `uvx`. The product owner decided that this fix is the first step of task 18 of the project plan, before the prototype is built on the code of the proof of concept, and that it is tested on Windows and in WSL 2 (comment on issue #48, 2026-12-17). Done as its own work unit, so that it can be reviewed on its own (AGENTS.md, "Work units"). GitHub issue #48.

### Requirements

- REQ-001: The method `rows` accepts only the docs folder of the configuration (option `docsDir`) or a folder inside it; both are compared after `realpath`, so that a link cannot lead out of the docs folder.
- REQ-002: The method `measure` is not in the RPC, and no code of the proof of concept starts `uvx`.
- REQ-003: The path check has unit tests: inside, outside, `..`, a sibling with the same prefix, a link to a folder outside, a folder that does not exist.

### Acceptance Criteria

- [x] ACC-001: REQ-001 to REQ-003 are met; `node --test poc/specvwr-poc/src/paths.test.ts` passes on Windows (Node 24.19.0, 9 tests). Done on 2026-12-21.
- [x] ACC-002: Irene starts the TUI in `poc/try` on Windows and in WSL 2, after `opencode2 service stop` and `opencode2 service start`: `/specvwr` shows the docs; `/specvwr ../..` and `/specvwr ../...` show "RPC failed" with "not in the docs folder" once, without retries, and an empty table.
- [ ] ACC-003: `just validate`, `just reuse-lint`, `just check-sudo` and `just commit-check` pass; the product owner approves the pull request.

### Scope

#### Included

- `poc/specvwr-poc/src/paths.ts` and its tests, `index.ts`, `rpc.ts`, the comment of `tui.tsx`; `measure.ts` removed, its parser moved to `parse.ts`.
- An update entry in TXT 57546c95-4db4-4221-abaf-336607ce7b5e.

#### Explicitly Out Of Scope

- The rest of task 18 (mockups, prototype, review with the client): its own work unit.
- The reader "A1 light" (spike B, feat-83-spike-b-reader-a1-light).
- A CI job for the tests of the proof of concept: the code gates come with task 24.

### Dependencies

#### Depends On

- The proof of concept (task 13, PR #39).

#### Blocks

- Task 18 of the project plan (the prototype on the code of the proof of concept).
- Spike B (feat-83) changes the same files; it is based on this branch.

### Design Notes

- The input folder is resolved against the location directory, as before; then both paths go through `realpath`. A relative path that starts with `..` and a path on another drive (Windows: `relative` gives an absolute path) are outside; a folder named `..x` inside the docs folder is inside.
- First test by Irene on Windows (2026-12-21): the open TUI and the background server still ran the plugin code of 13:57 UTC after the branch switch (the same run ids in the log, no new "loading plugin"), so `/specvwr ../..` loaded a table. After `opencode2 service stop` and `start`, the new code ran: the server rejected the call (HTTP 500, "rpc handler failed"), but (1) with `ENOENT` instead of "not in the docs folder", because the path `../...` (poc/...) does not exist and `realpath` failed before the check; (2) the TUI kept the old table on the screen; (3) the TUI retried the rejected call five times. Fixed: the path is checked as text first and then with `realpath`; a folder inside that does not exist is `FolderNotFound`; a failed call clears the table; only `rpc.unavailable` is retried.
- Test steps after a change of the plugin code: quit the TUI, then `opencode2 service stop` and `opencode2 service start`; the log (`~/.local/share/opencode/log/opencode.log`) shows a new "loading plugin" entry.
- The Node.js of WSL 2 (22.22.1, a distribution package) has no TypeScript support (`ERR_NO_TYPESCRIPT`), so the unit tests run on Windows; the check on Linux is the start of the TUI in WSL 2 (ACC-002).
- Spike B measures the read with the time that `rows` returns (`ms`); the measurements of task 13 were made with `measure.ts` of 7a84992, which stays in git.

### Task List

#### Phase 100: Fix

- [x] Task 100.100: Path check in `paths.ts`, used by `rows`; `measure` removed; `parse.ts`. Done on 2026-12-21.
- [x] Task 100.110: Unit tests of the path check. Done on 2026-12-21: 9 tests pass on Windows (8 before the fixes of the first TUI test).
- [x] Task 100.120: Irene tests the TUI on Windows and in WSL 2 (ACC-002). Done on 2026-12-21: as expected on both (told by Irene); in WSL 2, OpenCode must be started in `poc/try` (the first start in `/home/user` had no plugin).
- [x] Task 100.130: Run the gates and open the pull request. Done on 2026-12-21: PR #85.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #85 (merge commit db0532d, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #48 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-21**: the fix, the unit tests and the TUI tests on Windows and in WSL 2 are done. Next: the review of the product owner (ACC-003).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #85 (merge commit db0532d, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #48 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-21 14:30:00.000Z - TUI tested on Windows and in WSL 2

Irene repeated the test after `opencode2 service stop` and `start`: on Windows and in WSL 2, `/specvwr` shows the docs, and `/specvwr ../..` and `/specvwr ../...` show "RPC failed … not in the docs folder" once with an empty table. PR #85 is ready for review.

#### 2026-12-21 14:23:00.000Z - Findings of the first TUI test fixed

Irene's first test on Windows showed that OpenCode kept the old plugin code until a full stop and start of the background server, and that a path outside the docs folder that does not exist gave `ENOENT`, the old table stayed on the screen, and the call was retried five times. All three are fixed (see Design Notes); 9 tests pass. The TUI test is repeated (ACC-002).

#### 2026-12-21 13:55:00.000Z - Created, fix done

Created from GitHub issue #48 at the request of Irene, a day before task 18, so that spike B and task 18 build on the fixed code.

### Related PRs / Commits

- GitHub issue #48
- PR #39 (proof of concept)
