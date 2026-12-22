---
classification: null
created: '2026-12-16T14:35:13.928+01:00'
id: feat-38-task-13-proof-of-concept
status: done
type: feat
updated: '2026-12-22T17:11:34.105+01:00'
version: 1.0.0
---

# Feature: Task 13 - Proof of Concept of SpecVwr as an OpenCode 2 Plugin

## Plan

### Overview

Task 13 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P1, HK a3.5, g4.5): a proof of concept (spike) of SpecVwr as an OpenCode v2 plugin, on Windows and Linux (WSL 2), with OpenCode 2.5.1 (TXT 5830083d-28ff-4b1e-a2de-262646870225). It confirms the plugin API and gives the measurements for the assessment of the variants (task 12, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). GitHub issue #38.

### Requirements

- REQ-001: A TUI plugin with `Plugin.define({ id, setup })` shows one line in OpenCode 2.5.1, on Windows and in WSL 2.
- REQ-002: The server part reads docs and the TUI part shows them.
- REQ-003: The proof of concept measures A1 and the one `specmgr lint` call of A3 (P1 schedule check, issue #5), B1 against B2, and the TUI table C1 with the injection cases of feat-8, on Windows and in WSL 2.
- REQ-004: The versions of `@opencode/plugin`, `@opencode/client` and all other dependencies are pinned exactly.

### Acceptance Criteria

- [x] ACC-001: Irene saw the line of the hello plugin in OpenCode 2.5.1 on Windows and in WSL 2.
- [x] ACC-002: The answers to the five questions of TXT 6eeeb7ec are recorded with the measurements.
- [x] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just check-pins`, `just commit-check`).

### Scope

#### Included

- The code of the proof of concept in `poc/`, with SPDX headers.
- A TXT with the results and the measurements.

#### Explicitly Out Of Scope

- Production code of SpecVwr (P2).
- The assessment of the variants (task 12, feat-37) and the weighted scoring (task 14).

### Dependencies

#### Depends On

- feat-31-install-opencode-2 (OpenCode 2.5.1 installed; PR #32).
- feat-8-reference-doc-generator (the test set; PR #21) for step 3.

#### Blocks

- Task 12 Phase 200 (feat-37), task 14, task 5, task 18.

### Design Notes

Steps that Irene can check one by one. The plugin API facts in TXT 5830083d come from community sources; the first step confirms them against the installed packages.

Learned in Phase 200 (2026-12-16, from the OpenCode log and a private local server):

- OpenCode loads the server part of a plugin lazily, after the services of a location (folder) start; the first RPC call after a start can fail with `rpc.unavailable`. The TUI part retries.
- An RPC is registered per location. A call without a location goes to the home folder and fails; the TUI part passes its location (`context.location`, else the working folder).
- The TUI `setup` must not wait for a dialog; OpenCode warns "plugin operation stalled".
- After a change of the server part, the background service can keep a broken version; `opencode2 service restart` helps.
- Test without the TUI: `opencode2 api rpc.call --param rpcID=specvwr --param method=docs --param directory=<folder> -d '{"input":{"limit":3}}'`; a private server (`opencode2 serve`) needs `OPENCODE_PASSWORD`.

### Task List

#### Phase 100: Hello plugin

- [x] Task 100.100: Read the types of the installed `@opencode/plugin` 2.5.1 and confirm the TUI plugin API. Done on 2026-12-16 from the published types of `@opencode/plugin`, `@opencode/client` and `@opencode/schema` 2.5.1 (read in a temporary folder, not installed), the source at tag v2.5.1 (d98c6c1) and the official guides `opencode.ai/docs/build/plugins/cli`, `/build/plugins/rpc` and `/docs/cli/plugins` (they exist; TXT 5830083d says that the guide returned 404). Confirmed: `Plugin.define({ id, setup })` for the server part (`@opencode/plugin`) and the TUI part (`@opencode/plugin/tui`); the package exposes the TUI part as `./tui`; a plugin in `opencode.json(c)` with a TUI part is loaded by the CLI too; local folders are allowed as relative paths. Server to TUI: the server part registers an RPC (`Rpc.define`, `ctx.rpc.register`), the TUI part calls it with `context.client.rpc(Definition)`; RPC events arrive as `rpc.<id>.<event>`. The event `filesystem.changed` exists (input for REQ d86aa7cc, feat-33).
- [x] Task 100.110: Write the hello TUI plugin in `poc/` and load it in OpenCode 2.5.1 on Windows and in WSL 2. Done on 2026-12-16: Irene saw the toast in WSL 2 and on Windows. The first try on Windows started OpenCode in the home folder (the log shows the home folder as the directory), so `poc/try/opencode.jsonc` was not read; OpenCode must be started in `poc/try`.

#### Phase 200: Server part and TUI part

- [x] Task 200.100: The server part reads 10 docs; the TUI part shows them. Done on 2026-12-16: the RPC `specvwr` (method `docs`, JSON Schema) in `src/rpc.ts`; the server part reads the docs folder of the repository (option `docsDir`, relative to the location; decided by Irene) with variant A1 (id and type from the frontmatter, the H1 title) and returns 96 docs in total; the TUI part shows the first 10 in a dialog list. Irene saw the dialog on Windows and in WSL 2.

#### Phase 300: Measurements

- [x] Task 300.100: Measure the questions of TXT 6eeeb7ec with the test set of feat-8 on Windows and in WSL 2; record the results. Done on 2026-12-16: A1, A3, B1 and B2 with the RPC method `measure` (`src/measure.ts`); C1 with the RPC method `rows` and the table page `/specvwr` (`src/tui.tsx`), checked by Irene; results in TXT 57546c95-4db4-4221-abaf-336607ce7b5e.

## Progress

### Current Status

**As of 2026-12-16**: Phases 100 to 300 done; all five questions of TXT 6eeeb7ec are answered on Windows and in WSL 2 (TXT 57546c95-4db4-4221-abaf-336607ce7b5e). PR #39 waits for the review of the product owner; task 13 is ticked in the project plan after the review. Review of 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 2.0010, 6.0020, 6.0050): the product owner added the limits of the measurements and the finding on `OPENCODE_PASSWORD` to TXT 57546c95; the check of the path in the RPC is GitHub issue #48. Next: the merge of PR #39; task 13 is ticked with task 12 in the follow-up unit after the merges.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-22 16:05:00.000Z - Task 13 ticked

PR #39 was merged on 2026-12-17. Status `done`. Task 13 is ticked in the project plan with the done date 2026-12-17 in the follow-up unit feat-92-tick-tasks-12-and-13 (issue #92, PR #93), after the merge of PR #88 and PR #91.

#### 2026-12-16 15:21:59.000Z - PR #39

Committed (b400d2d) and pushed; the gates pass. PR #39 opened with the product owner as reviewer.

#### 2026-12-16 15:20:19.000Z - Table C1 checked by Irene

The TextTable shows the 3,285 docs on Windows and in WSL 2. Four tries were needed: the first page was higher than the terminal (borders not counted) and PageDown and PageUp did not reach the plugin (OpenCode binds them; fixed with a higher priority); the empty rows were edge cases of feat-8, not a fault of the table (Irene's screenshot). Irene chose the full grid (option A). The text "Esc goes back" was on the page before Esc was bound; fixed.

#### 2026-12-16 14:41:06.000Z - A1, A3, B1 and B2 measured

Measured on Windows and in WSL 2 with the test set of feat-8 (`--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`, 3,285 docs). A first run used only `--total 3000 --seed 42 --cases` without asking Irene and without looking for the set of 2026-12-14 (which is not stored, feat-8 REQ-008); Irene decided to generate the set again with all options and to measure again. Results and findings in TXT 57546c95-4db4-4221-abaf-336607ce7b5e.

#### 2026-12-16 14:25:38.000Z - Server part and TUI part work through RPC

Irene saw the dialog "SpecVwr PoC: 10 of 96 docs" on Windows and in WSL 2 (Task 200.100). Two fixes were needed: the TUI part no longer waits in `setup`, and it passes its location with the RPC call (see Design Notes).

#### 2026-12-16 14:13:13.000Z - Hello plugin works on Windows and in WSL 2

Irene started OpenCode 2.5.1 in `poc/try` and saw the toast of the hello plugin in WSL 2 and on Windows (ACC-001). On the first try on Windows, OpenCode ran in the home folder and did not read `poc/try/opencode.jsonc`.

#### 2026-12-16 13:38:00.000Z - Plugin API confirmed, hello plugin written

Task 100.100 done (see the task). The hello plugin shows a toast from its TUI part; its server part is empty. `poc/try/opencode.jsonc` loads it with a relative path; `opencode2 debug config` in `poc/try` lists it. `package.json` is annotated in `REUSE.toml`. `just reuse-lint`, `just validate` and `just check-pins` pass. Not committed yet.

#### 2026-12-16 13:35:13.928Z - Created

Created for GitHub issue #38, requested by Irene on 2026-12-16.

### Related PRs / Commits

- GitHub issue #38
- PR #39
- 9b0c97e, 24d5cfb, 776245a, b400d2d
