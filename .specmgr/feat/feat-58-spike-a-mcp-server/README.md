---
classification: null
created: '2026-12-18T19:35:54.774+01:00'
id: feat-58-spike-a-mcp-server
status: planning
type: feat
updated: '2026-12-18T20:01:22.171+01:00'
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

- [ ] ACC-001: A TXT reports the answers to REQ-001 to REQ-004 with the evidence (source references and test runs) and a recommendation.
- [ ] ACC-002: The test runs are made on Windows and in WSL 2 with OpenCode 2.5.1.
- [ ] ACC-003: `just validate`, `just reuse-lint` and `just commit-check` pass.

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
- Risk: the API is experimental and meant for MCP Apps, not for plugins; a later OpenCode version can change or remove it. Together with the answer to 3.0010 (always the current OpenCode version, QA 9b4d0dec), each OpenCode update can break this way; the fallback is reading the files (variant A1).
- Open points for the spike: confirm that "MCP Apps" is an extension of the MCP protocol and that `_meta.ui.visibility` comes from it (known from general knowledge, not checked in a source on 2026-12-18); check how the flag `mcp_apps` is switched on and whether it changes other behaviour of OpenCode; check whether the permission prompt appears at each start or can be saved for SpecVwr.
- Time box: one day, Sat 2026-12-19 (decided by the project lead on 2026-12-18; the product owner asked to do it as soon as possible when nothing is more urgent, QA 9b4d0dec, 0.0040). The schedule of issue #5 plans Monday to Friday; the spike is an extra day, and the session plan of Mon 2026-12-21 does not change.

### Task List

#### Phase 100: Spike

- [ ] Task 100.100: Find out how the flag `mcp_apps` is switched on and which session the plugin can use.
- [ ] Task 100.110: Call a read-only tool of the SpecMgr MCP server from the proof of concept through `experimental.mcp.app.call`; record the permission prompt.
- [ ] Task 100.120: Check whether a tool of the SpecMgr MCP server gives the docs folder; if not, name what is missing.
- [ ] Task 100.130: Read the test set through the MCP server and measure it on Windows and in WSL 2.
- [ ] Task 100.140: Write the report TXT with the answers, the risk, the fallback and a recommendation.
- [ ] Task 100.150: Run the gates, commit, open the pull request with the product owner as reviewer.

## Progress

### Current Status

**As of 2026-12-18**: the feature is created with the findings of the source check (Design Notes); the spike is on Sat 2026-12-19, time box one day.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-18 18:45:00.000Z - Created

Created for GitHub issue #58, requested by Irene on 2026-12-18 after the meeting with the product owner.

### Related PRs / Commits

- GitHub issue #58
