---
classification: null
created: '2026-12-21T14:31:27.890+01:00'
id: feat-48-rpc-path-check
status: planning
type: feat
updated: '2026-12-21T14:31:27.890+01:00'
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

- [x] ACC-001: REQ-001 to REQ-003 are met; `node --test poc/specvwr-poc/src/paths.test.ts` passes on Windows (Node 24.19.0, 8 tests). Done on 2026-12-21.
- [ ] ACC-002: Irene starts the TUI in `poc/try` on Windows and in WSL 2: `/specvwr` shows the docs, `/specvwr ../..` shows "RPC failed" with "not in the docs folder".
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
- The TUI part retries a failed RPC five times; for a rejected path this only repeats the same message (accepted for the proof of concept).
- The Node.js of WSL 2 (22.22.1, a distribution package) has no TypeScript support (`ERR_NO_TYPESCRIPT`), so the unit tests run on Windows; the check on Linux is the start of the TUI in WSL 2 (ACC-002).
- Spike B measures the read with the time that `rows` returns (`ms`); the measurements of task 13 were made with `measure.ts` of 7a84992, which stays in git.

### Task List

#### Phase 100: Fix

- [x] Task 100.100: Path check in `paths.ts`, used by `rows`; `measure` removed; `parse.ts`. Done on 2026-12-21.
- [x] Task 100.110: Unit tests of the path check. Done on 2026-12-21: 8 tests pass on Windows.
- [ ] Task 100.120: Irene tests the TUI on Windows and in WSL 2 (ACC-002).
- [ ] Task 100.130: Run the gates and open the pull request.

## Progress

### Current Status

**As of 2026-12-21**: the fix and the unit tests are done. Next: the test of the TUI by Irene on Windows and in WSL 2 (ACC-002).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-21 13:55:00.000Z - Created, fix done

Created from GitHub issue #48 at the request of Irene, a day before task 18, so that spike B and task 18 build on the fixed code.

### Related PRs / Commits

- GitHub issue #48
- PR #39 (proof of concept)
