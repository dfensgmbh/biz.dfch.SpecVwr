---
classification: null
created: '2026-12-18T19:35:54.774+01:00'
id: feat-58-spike-a-mcp-server
status: done
type: feat
updated: '2026-12-23T21:20:13.235+01:00'
version: 1.0.0
---

# Feature: Spike A - SpecVwr Talks to the SpecMgr MCP Server

## Plan

### Overview

Find out whether SpecVwr can call the SpecMgr MCP server that OpenCode runs, without the AI model, and take the docs folder (and maybe the docs) from it. Requested by the product owner in the meeting of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0040 and 1.0010); the spike may be split if it is too big (clarification to 0.0040). GitHub issue #58.

### Requirements

- REQ-001: Answer whether `experimental.mcp.app.call` of the OpenCode client works from the SpecVwr plugin on Windows and in WSL 2, and under which conditions (flag `mcp_apps`, session, permission prompt).
- REQ-002: Answer whether SpecVwr can get the docs folder of SpecMgr that way (QA 9b4d0dec, 1.0010).
- REQ-003: Answer whether SpecVwr can get the docs themselves that way, with a measurement for the test set of feat-8 (`--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`, TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
- REQ-004: Name the risk of the experimental API and the fallback (reading the files, variant A1 of TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1).
- REQ-005: SpecVwr does not start a second SpecMgr instance (QA 850d1d09-40af-480b-b716-33295a157159, 3.0060) and sends no doc content to the AI model.

### Acceptance Criteria

- [x] ACC-001: A TXT reports the answers to REQ-001 to REQ-004 with the evidence (source references and test runs) and a recommendation. Done on 2026-12-20: TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc.
- [x] ACC-002: The test runs are made on Windows and in WSL 2 with OpenCode 2.5.1, the version pinned in the install script of feat-31 (REQ c61eb452).
- [x] ACC-003: `just validate`, `just reuse-lint` and `just commit-check` pass. Done on 2026-12-20 (CI of PR #72).

### Scope

#### Included

- A minimal change of the proof of concept (`poc/specvwr-poc`) that calls a tool of the SpecMgr MCP server through the client.
- The report TXT.

#### Explicitly Out Of Scope

- `filesystem.changed`: checked in Vnext, because REQ d86aa7cc moved to Vnext (QA 9b4d0dec, 1.0020).
- The JSON output of specmgr: spike B, dfch/biz.dfch.SpecMgr#310.
- Code for SpecVwr itself.

### Dependencies

#### Depends On

- The proof of concept (task 13 of the project plan, `poc/specvwr-poc`, TXT 57546c95).

#### Blocks

- The answer to QA 9b4d0dec, 1.0010 (docs folder) and the decision how SpecVwr reads the docs (task 14 of the project plan, DEC d2b567df-ca4d-499b-b1c5-b9420659df25).

### Design Notes

- Starting point (check of 2026-12-18 in the source of OpenCode 2.5.1, tag v2.5.1, commit d98c6c18): the plugin API (`packages/plugin/src/promise/mcp.ts`, `MCPDomain`) has only `list`, `transform` and `reload`. The client has `experimental.mcp.app.call` (server route `/api/experimental/mcp/:server/app/call`); the server calls `mcp.callTool` directly (`packages/core/src/tool/mcp.ts`, `appCall`) when the flag `mcp_apps` is on, the tool is visible to apps (default when the tool has no UI metadata), a session exists, and the permission is granted.
- Origin of `experimental.mcp.app.call` (found on 2026-12-18 in the source of OpenCode 2.5.1): it is part of OpenCode itself (repository `anomalyco/opencode`), not of SpecMgr or of a third-party plugin. The route is in `packages/server/src/handlers/mcp.ts` (`mcp.app.call`), the logic in `packages/core/src/tool/mcp.ts` (`appCall`); both are behind the flag `mcp_apps` (`Flag.enabled("mcp_apps")`).
- Intended use: "MCP Apps", user interfaces that an MCP server provides and that OpenCode shows; such an app may call the tools of its own MCP server. The source says: "An app reaches only its own server's tools that the server lets it call." OpenCode did not build it for plugins; SpecVwr would use an interface that is meant for something else.
- Conditions in the code: the tool must exist on the named server and its visibility must include "app" (`_meta.ui.visibility`; the default is `["model", "app"]` when the tool has no UI metadata, so the tools of SpecMgr probably qualify); a session (`sessionID`) is needed; the user is asked for the permission (`ask`, the answer can be saved); errors of the tool come back as `isError: true`, not as an exception. With the flag on, a tool whose visibility is "app" only is not offered to the AI model.
- The flag `mcp_apps` is built for MCP Apps in the desktop app (`packages/schema/src/config/flag.ts`), and the desktop interface is not part of the first version (REQ c61eb452, product owner, 2026-12-20); the report names this.
- Risk: the API is experimental and meant for MCP Apps, not for plugins; a later OpenCode version can change or remove it. Together with the answer to 3.0010 (always the current OpenCode version, QA 9b4d0dec), each OpenCode update can break this way; the fallback is reading the files (variant A1).
- Open points for the spike: confirm that "MCP Apps" is an extension of the MCP protocol and that `_meta.ui.visibility` comes from it (known from general knowledge, not checked in a source on 2026-12-18); check how the flag `mcp_apps` is switched on and whether it changes other behaviour of OpenCode; check whether the permission prompt appears at each start or can be saved for SpecVwr.
- Findings of task 100.100 (2026-12-20, source of OpenCode v2.5.1, commit d98c6c18):
  - Flag: `OPENCODE_FLAGS=mcp_apps` (environment, outranks every config) or `"experimental": { "mcp_apps": true }` in a config; a project config outranks the global one (`packages/core/src/flag/resolve.ts`). `mcp_apps` is not in `localOnly` and not in `optInOnly` (`packages/schema/src/config/flag.ts`), so it works in the 2.5.1 release. The spike switches it on only in `poc/try/opencode.jsonc`, never globally.
  - Other effects of the flag: OpenCode announces the MCP extension `io.modelcontextprotocol/ui` to each MCP server (`packages/core/src/mcp/client.ts:456`), which confirms that MCP Apps is an MCP extension and that `_meta.ui.visibility` comes from it; a tool with the visibility "app" only is hidden from the model (the tools of SpecMgr have no UI metadata and stay visible); the desktop app shows MCP App views.
  - Caller: the server part of the plugin cannot call a tool (`ctx.mcp` has only `list`, `transform`, `reload`), but it can create a session (`ctx.session.create`). The TUI part has `ctx.client` (`OpenCodeClient`, `packages/plugin/src/tui/context.ts:557`) with `client.experimental.mcp.app.call({ server, sessionID, name, arguments })`. The session comes from the TUI route `{ type: "session", sessionID }`; on the home route there is no session.
  - Permission: `app.call` asks as the model's call of the same tool does, with the same action name and `save: ["*"]` (`packages/core/src/tool/mcp.ts:207`, `:238`). A saved "always" is stored per project (the git repository, `packages/core/src/project.ts:361`) and is not limited to the app (`packages/core/src/permission/saved.ts`, `sql.ts`), so it also lets the model call the tool without a prompt in every session of the repository. Test runs answer "once"; "always" is tested once at the end and the saved permission is removed again (`permission.saved.list`, `permission.saved.remove`).
  - Docs folder (input for task 100.120): SpecMgr 0.40.0 reports its base folders in the MCP resource `specmgr://config` (`general/resources/config.py`), not in a tool. The route `experimental.mcp.app.resource` reads resources other than `ui://` ones after the permission prompt `opencode_read_mcp_resource`.
  - SpecMgr in `poc/try`: the reading tools of SpecMgr 0.40.0 never create folders; only the `create_*` tools do (`general/tools/_doc_paths.py:418`). The docs root is `SPECMGR_DOCS_DIR` (default `docs`, relative to the working folder of the server), so the spike config sets it to the docs of this repository.
- Findings of tasks 100.110 and 100.120 (2026-12-20, Windows, OpenCode 2.5.1, SpecMgr 0.40.0; slash command `/specvwr-mcp` of the proof of concept, run by Irene in a session in `poc/try`):
  - `experimental.mcp.app.call` of `list_req` from the TUI part works: no error, `total` 55, pages of 25 (`truncated: true`), the result as text (9,066 characters) and as `structuredContent`. Time: 6,639 ms for the first call after the start (cold), 266 ms and 236 ms warm (two runs).
  - `experimental.mcp.app.resource` of `specmgr://config` works: 18 ms and 14 ms (two runs). It gives the absolute `base_dir` of each document type and whether its environment variable is set, for example `C:\Users\irene\src\biz.dfch.SpecVwr\docs\req\en` (`SPECMGR_DOCS_DIR`, not set) and `...\.specmgr\feat` (`SPECMGR_FEAT_DIR`). So SpecVwr gets the folders of the SpecMgr instance that OpenCode runs (REQ-002). The `base_dir` is the folder of the language `en`; the other languages are next to it.
  - No permission prompt: the default agent `build` allows `*` (`opencode2 debug agents`), and the app calls are checked with the same rules as the model's calls of the same tools; there was no saved permission (`opencode2 api permission.saved.list` returned an empty list). So SpecVwr has the same permissions as the model in the session: a rule that blocks or limits a SpecMgr tool for the model also blocks it for SpecVwr.
  - Slash commands of a plugin: a keymap layer has the mode `base` by default, and the open slash list switches to the mode `autocomplete` (`packages/tui/src/component/prompt/autocomplete.tsx:117`), so the list does not show the commands of a base layer. A slash command with `arguments: true` still runs when it is typed with an argument, because the list closes at the space; that is why `/specvwr <docsDir>` worked on 2026-12-16. The slash commands are now in a layer with `mode: "global"` (plugin API: "Use global to opt out").
  - The SpecMgr server did not always connect with the default protocol `auto` of OpenCode 2.5.1 ("Received a response for an unknown message ID", then "connection is serving the 2026-07-28 protocol; the initialize handshake is not accepted"); it connected at other starts. The spike config sets `"protocol": "2026-07-28"`. The global config of OpenCode is affected in the same way; this is outside the scope of the spike.
  - OpenCode reported version 2.6.6 as available (log of 2026-12-20); the spike stays on 2.5.1, the version pinned in the install script (REQ c61eb452).
- Findings of task 100.130 on Windows (2026-12-20, test set of feat-8 generated in a temporary folder outside the repository: 3,347 files; a temporary OpenCode config outside the repository starts specmgr with `SPECMGR_DOCS_DIR` on the test set; slash command `/specvwr-mcp-all`: `list_<type>` for 14 types and the languages `en` and `de`, 100 per page, one call after the other, the first call after the start of the server):
  - 2,419 docs in 42 calls, 475,351 ms in total, 11,318 ms per call on average, slowest call 79,486 ms. During the run, the specmgr server used about one CPU core all the time (about 130 to 150 MB of memory).
  - `list_req` for `en` failed as a whole: "'utf-8' codec can't decode byte 0xf6 in position 186: invalid start byte". The cause is the edge case `not-utf8` of the test set (`docs/req/en/7c/7cf7df9b-ced3-556b-a55e-7735f8918bd8-invalid-doc.md`, CASES.md), for which REQ e5afbfa8 expects one row with a warning. So one file that is not UTF-8 hides all English REQs; the other invalid docs only raise the `error_count` of their list (dec, txt and svg: 1 each).
  - For comparison, the direct read of the same files (variant A1, `/specvwr`, the RPC `rows`): 3,285 docs, server 3,472 ms, total 3,576 ms. On 2026-12-16 the same read took 302 to 436 ms (TXT 57546c95-4db4-4221-abaf-336607ce7b5e); the reason for the difference is not known (during the run, four specmgr servers ran, one of them used a full CPU core; the files were new in the temporary folder).
  - OpenCode starts one specmgr server for each location (folder), and the servers of earlier locations keep running in the background service: during the test, four specmgr servers ran (Claude Code, `poc/try`, the home folder with the global config, the test set). SpecVwr starts no SpecMgr instance itself (REQ-005), but each folder that OpenCode opens gets its own.
- Findings of task 100.130 in WSL 2 (2026-12-20, the same test set generated in the Linux file system of WSL 2, `~/feat58-testset`, and a temporary config in `~/feat58-try`; the plugin from the repository under `/mnt/c`):
  - First run (the first calls after the start of the server): 2,419 docs in 42 calls, 168,182 ms in total, 4,004 ms per call on average, slowest call 27,185 ms; the same error of `list_req` for `en` and the same `error_count` values as on Windows.
  - Second run (a new session, the same specmgr server, which belongs to the location and not to the session; one server process, checked with `ps`): 2,419 docs in 42 calls, 33,775 ms in total, 804 ms per call on average, slowest call 5,956 ms.
  - Direct read (A1, `/specvwr`): 3,285 docs, server 896 ms, total 957 ms (2026-12-16: 1,238 ms).
  - The PoC page goes to the home route on Esc, not back to the session; a new session needs a prompt to the model, an old one can be opened with `/sessions`.
- Time box: one day, Sat 2026-12-19 (decided by the project lead on 2026-12-18; the product owner asked to do it as soon as possible when nothing is more urgent, QA 9b4d0dec, 0.0040). The schedule of issue #5 plans Monday to Friday; the spike is an extra day, and the session plan of Mon 2026-12-21 does not change.

### Task List

#### Phase 100: Spike

- [x] Task 100.100: Find out how the flag `mcp_apps` is switched on and which session the plugin can use.
- [x] Task 100.110: Call a read-only tool of the SpecMgr MCP server from the proof of concept through `experimental.mcp.app.call`; record the permission prompt.
- [x] Task 100.120: Check whether a tool of the SpecMgr MCP server gives the docs folder; if not, name what is missing.
- [x] Task 100.130: Read the test set through the MCP server and measure it on Windows and in WSL 2.
- [x] Task 100.140: Write the report TXT with the answers, the risk, the fallback and a recommendation.
- [x] Task 100.150: Run the gates, commit, open the pull request with the product owner as reviewer.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #72 was merged on 2026-12-20; issue #58 is closed. The check of the lines cut to 120 characters is in feat-98-spike-a-cut-lines (issue #98, PR #99).

**As of 2026-12-20, evening**: the product owner reviewed PR #72 and made the changes of his review himself, then merged it. Decided: no MCP Apps API; the reader "A1 light" with four rules (TXT 7abbcc52, section Recommendation); REQ e5afbfa8 lists the invalid docs of the first version; REQ e445fab2 says where the docs folder comes from, after a check of the source of specmgr 0.40.0 and OpenCode 2.5.1, with two known limits; the system context (I4) has no open point; task 45 is ticked and task 46 (spike B) builds the reader. Issues in dfch/biz.dfch.SpecMgr: a comment on #279 (non-UTF-8 file) and #313 (the order of the .env search).

**As of 2026-12-20**: the spike was not done on Sat 2026-12-19; the product owner moved it to Mon 2026-12-21 (review of PR #60), and Irene decided on 2026-12-20 to do it the same day, before the W51 report. Tasks 100.100 to 100.140 are done: the report is TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc with the recommendation A (direct read of the files, no `mcp_apps`). Task 100.150 is done: the gates pass, and PR #72 waits for the review of the product owner. ACC-003 is ticked after the gates of the CI.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #72 was merged on 2026-12-20, and issue #58 is closed.

#### 2026-12-20 17:45:00.000Z - End of the session

PR #72 waits for the review of the product owner (ACC-003 after the CI, approval). The test runs used temporary folders outside the repository; they stay until the review, in case a run must be repeated, and are deleted after the merge: on Windows `%TEMP%\feat58-testset` (test set), `%TEMP%\feat58-try` (OpenCode config), `%TEMP%\feat58-bisect`, `%TEMP%\feat58-keymap` and `%TEMP%\oc-src` (source of OpenCode v2.5.1); in WSL 2 `~/feat58-testset` and `~/feat58-try`. To repeat a run: start `opencode2` in `feat58-try`, open a session (`/sessions` or a short prompt), then choose `/specvwr-mcp-all` from the slash list. The open points of TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc ("Open Points") wait for the product owner; the new risk is proposed in the W51 report (PR #18).

#### 2026-12-20 15:30:00.000Z - Tasks 100.110 to 100.140 done

Irene ran `/specvwr-mcp` and `/specvwr-mcp-all` on Windows and in WSL 2 (two runs in WSL 2) and `/specvwr` for comparison; the results are in the Design Notes and in TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc. Irene decided on recommendation A: SpecVwr reads the files directly (A1) and does not use the flag `mcp_apps`. She considered a viewer in a browser and kept the plugin: DEC 1c383064-b767-4329-b02b-6ce2159da815 already rejected a standalone application, and the spike showed a problem of the MCP way, not of the plugin.

#### 2026-12-20 14:00:00.000Z - Task 100.100 done

The product owner moved the spike from Sat 2026-12-19 to Mon 2026-12-21 in the review of PR #60 (task 45 of the project plan) and added spike B as task 46 on Tue 2026-12-22; Irene decided on 2026-12-20 to do spike A on that day, before the W51 report. The source of OpenCode v2.5.1 (commit d98c6c18) and of SpecMgr 0.40.0 is checked: how the flag `mcp_apps` is switched on, its other effects, which part of the plugin can call a tool and with which session, how a saved permission applies, and where SpecMgr reports the docs folder (Design Notes). Rules for the test runs, decided by Irene: the flag only in `poc/try/opencode.jsonc`, answer the permission prompt with "once".

#### 2026-12-18 18:45:00.000Z - Created

Created for GitHub issue #58, requested by Irene on 2026-12-18 after the meeting with the product owner.

### Related PRs / Commits

- GitHub issue #58
- PR #72
