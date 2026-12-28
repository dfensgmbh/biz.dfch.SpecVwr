---
classification: null
created: '2026-12-28T21:04:07.538+01:00'
id: feat-155-rpc-methods
status: planning
type: feat
updated: '2026-12-28T21:18:59.835+01:00'
version: 1.0.0
---

# Feature: WP-26.3 RPC Methods and the Path Check

## Plan

### Overview

Work package WP-26.3 of the work breakdown (TXT 5b758a4f, PR #137; 3 h, iteration I1): the RPC methods of the server part (task 26 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) and the path check of GitHub issue #48. The server part reads the docs and builds the index each time the view is opened (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1) and sends all rows of the selected language to the TUI part once (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0040). It builds on the reader (feat-153-reader-a1-light) and the index (feat-154-docs-index-b1). Started in P1 on 2026-12-28 (decided by the project lead). GitHub issue #155.

### Requirements

- REQ-001: The method `rows` finds the docs folder, reads the docs, builds the index and returns all rows of the selected language, the setup warnings and the languages of the docs.
- REQ-002: An error of the setup (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd) is an answer with the message, not a crash of the server part.
- REQ-003: The method `doc` returns the body and the fields of one variant from the index of the last read; no path of the RPC reaches the file system, and an unknown path is rejected (GitHub issue #48).
- REQ-004: The plugin registers the RPC `specvwr` and removes it when OpenCode unloads the plugin.

### Acceptance Criteria

- [x] ACC-001: REQ-001 to REQ-004 have unit tests; the line coverage is at least 99 % (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c). Done on 2026-12-28: 6 tests (75 in the package), 100 % line coverage.
- [x] ACC-002: The type check, the unit tests and the lint pass on Windows and in WSL 2. Done on 2026-12-28.
- [ ] ACC-003: The plugin loads in OpenCode 2.6.6. The call of `rows` in OpenCode comes with WP-27.1, the TUI table, because without the TUI part nothing in OpenCode calls it (decided by Irene on 2026-12-28).
- [ ] ACC-004: The product owner reviews and merges the pull request, which closes #155.

### Scope

#### Included

- The docs service, the RPC definition and the plugin entry of the server part in `plugin/src/server/`.

#### Explicitly Out Of Scope

- The TUI part (task 27), the format version per type (WP-26.4), the cleaning of the values (WP-26.5), the logs (WP-26.6).

### Dependencies

#### Depends On

- WP-26.2, the index (feat-154-docs-index-b1, PR #150).

#### Blocks

- WP-27.1, the TUI table.

### Task List

#### Phase 100: Server Part

- [x] Task 100.100: The docs service with the methods `rows` and `doc` (REQ-001 to REQ-003). Done on 2026-12-28: `plugin/src/server/service.ts`; `doc` answers from the index of the last read, and the index is dropped after an error of the setup.
- [x] Task 100.110: The RPC definition and the plugin entry (REQ-004). Done on 2026-12-28: `plugin/src/server/rpc.ts` (no method takes a folder; `language` is two lower-case letters) and `plugin/src/server/plugin.ts`; `@opencode/plugin` 2.6.6 as a peer dependency and an exact devDependency (218 packages in the development install; npm warns about the deprecated `node-domexception` 1.0.0 and `glob` 13.0.5 in its tree, supply chain T11); `erasableSyntaxOnly` in `tsconfig.json`, so that the type check finds the syntax that the type stripping of Node does not read.
- [ ] Task 100.120: Load the plugin in OpenCode 2.6.6 (ACC-003).

#### Phase 200: Close

- [ ] Task 200.100: Run the gates on Windows and in WSL 2, commit and push on the branch of feat-144 (PR #150, which also closes #155).

## Progress

### Current Status

**As of 2026-12-28, 20:06Z**: Tasks 100.100 and 100.110 are done; 75 tests, 100 % line coverage on Windows and in WSL 2. Decided by Irene: the path check of issue #48 is a look-up in the index (the realpath check of the proof of concept is not taken over), and ACC-003 only checks that the plugin loads; the call of `rows` in OpenCode comes with WP-27.1. Open: Task 100.120.

**As of 2026-12-28**: Work unit created (GitHub issue #155), on the branch of feat-144 with feat-153 and feat-154 (PR #150). Proposal for Irene: the path check of issue #48 becomes a look-up in the index, because no path of the RPC reaches the file system. Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-28 20:03:54.000Z - Created

Created for GitHub issue #155.

### Related PRs / Commits

- GitHub issue #155
- PR #150
