---
classification: null
created: '2026-12-20T16:30:40.481+01:00'
id: 7abbcc52-a11b-41d8-9a4f-296feaf528dc
status: draft
type: txt
updated: '2026-12-23T20:56:35.177+01:00'
version: 1.0.0
---

# Spike A: SpecVwr and the SpecMgr MCP Server

This TXT reports the results of spike A (task 45 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; GitHub issue #58; feature feat-58-spike-a-mcp-server). The spike checked whether SpecVwr can call the SpecMgr MCP server that OpenCode runs, without the AI model, and take the docs folder and the docs from it (product owner, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0040 and 1.0010). The event `filesystem.changed` is not part of the spike; it is checked in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020).

The spike was planned for Sat 2026-12-19 and moved to Mon 2026-12-21 by the product owner (review of PR #60); the project lead did it on Sun 2026-12-20. The details, with the source references, are in the Design Notes of the feature plan.

## Set-Up

- OpenCode 2.5.1 (the version pinned in the install script of feat-31, REQ c61eb452-905b-4133-87f2-ce2aca714e52), on Windows (arm64) and in WSL 2; SpecMgr 0.40.0 (the pin of `.mcp.json`).
- Source checked: OpenCode tag v2.5.1 (commit d98c6c18), the package of SpecMgr 0.40.0, `@opentui/keymap` 0.9.13.
- The proof of concept of task 13 (`poc/specvwr-poc`, TXT 57546c95-4db4-4221-abaf-336607ce7b5e) with two new slash commands in its TUI part: `/specvwr-mcp` calls the tool `list_req` and reads the resource `specmgr://config`; `/specvwr-mcp-all` calls `list_<type>` for 14 types and the languages `en` and `de`, 100 docs per page (the maximum of specmgr), one call after the other.
- `poc/try/opencode.jsonc` starts the SpecMgr server in the root of the repository and switches on the flag `mcp_apps` for this folder only. For the measurements, a temporary configuration outside the repository starts the server on the test set of feat-8 (`--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`, 3,347 files), generated in a temporary folder on Windows and in the Linux file system of WSL 2.
- The project lead ran the commands in a session of OpenCode and copied the results.

## Answers

### REQ-001: Does the Call Work From the Plugin?

Yes, on Windows and in WSL 2, with these conditions:

- The call `experimental.mcp.app.call` is part of the HTTP client of OpenCode. Only the TUI part of a plugin has this client (`context.client`); the server part cannot call an MCP tool (its `mcp` has only `list`, `transform` and `reload`).
- The flag `mcp_apps` must be on: `"experimental": { "mcp_apps": true }` in a config or `OPENCODE_FLAGS=mcp_apps`. It works in the release build. The flag is built for MCP Apps in the desktop app; it also tells each MCP server that OpenCode can show MCP Apps.
- The call needs a session: the plugin takes it from the route of the TUI. On the home screen there is no session.
- The call is checked with the same permission rules as the model's call of the same tool. With the default agent `build` (which allows `*`), no prompt appeared. A saved "always" answer is stored per project (the git repository) and is not limited to SpecVwr. So SpecVwr always has the same permissions as the model: a rule that blocks a SpecMgr tool for the model also blocks it for SpecVwr.
- A slash command of a plugin must be in a keymap layer with `mode: "global"`; in the default mode `base`, the open slash list does not show it.

### REQ-002: Can SpecVwr Get the Docs Folder?

Yes. The resource `specmgr://config`, read with `experimental.mcp.app.resource`, gives the absolute folder of each document type of the running SpecMgr instance and whether its environment variable is set (14 to 19 ms). The folder is the one of the language `en`; the other languages are next to it.

### REQ-003: Can SpecVwr Get the Docs?

Technically yes, but not in a usable way. The `list_<type>` tools give one page of summaries (at most 100 per call). The table shows the times for the test set:

| Run | Docs | Calls | Total | Per call (average) | Slowest call |
| --- | --- | --- | --- | --- | --- |
| Windows, MCP, first run | 2,419 | 42 | 475,351 ms | 11,318 ms | 79,486 ms |
| WSL 2, MCP, first run | 2,419 | 42 | 168,182 ms | 4,004 ms | 27,185 ms |
| WSL 2, MCP, second run (same server) | 2,419 | 42 | 33,775 ms | 804 ms | 5,956 ms |
| Windows, direct read (A1) | 3,285 | - | 3,576 ms | - | - |
| WSL 2, direct read (A1) | 3,285 | - | 957 ms | - | - |

- The MCP way is about 35 times (warm, WSL 2) to 135 times (first run, Windows) slower than the direct read, and it misses docs.
- `list_req` for `en` failed as a whole on one file that is not UTF-8 (the edge case `not-utf8` of the test set). So all English REQs were missing, where REQ e5afbfa8-8c8b-4a58-a047-e17275703744 expects one row with a warning (and REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8 a filter for the rows with warnings). The other invalid docs only raised the `error_count` of their list.
- The first read of a type is slow because the SpecMgr server parses all its files; during the runs the server used about one CPU core all the time.
- The direct read on Windows took 3,576 ms, against 302 to 436 ms on 2026-12-16 (TXT 57546c95-4db4-4221-abaf-336607ce7b5e); the reason is not known (four SpecMgr servers ran during the test, one of them used a full CPU core; the files were new).

### REQ-004: Risk and Fallback

- The API is experimental ("may change without compatibility guarantees") and built for MCP Apps, not for plugins. The project always uses the current OpenCode version (REQ c61eb452-905b-4133-87f2-ce2aca714e52), so each update can break this way; OpenCode 2.6.6 was already available on 2026-12-20.
- The flag `mcp_apps` serves the desktop app, and the desktop interface is not part of the first version (REQ c61eb452-905b-4133-87f2-ce2aca714e52).
- The fallback is the direct read of the files (variant A1 of TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1), which the proof of concept of task 13 already uses.

### REQ-005: No Second SpecMgr Instance, No Doc Content to the Model

- SpecVwr starts no SpecMgr instance itself. But OpenCode starts one SpecMgr server for each folder (location) that it opens, and the servers of earlier folders keep running in its background service: during the test, four SpecMgr servers ran.
- The calls go from the plugin through OpenCode to SpecMgr; the results are shown only on the page of the plugin, not in the session, and no doc content goes to the model. Opening a new session needs a prompt to the model.

## Recommendation

Recommendation A (project lead, 2026-12-20): SpecVwr reads the docs directly from the files (variant A1) and takes the docs folder from its own option, as in the proof of concept. SpecVwr does not use `experimental.mcp.app.call`, `experimental.mcp.app.resource` or the flag `mcp_apps`.

Decision of the product owner (2026-12-20, review of PR #72): SpecVwr does not use the MCP Apps API, as recommended. It reads the files directly, but only a fixed part of the format ("A1 light"), so that it does not repeat the parsing and the validation of specmgr and a change of the schemas in specmgr does not break it:

1. Read the frontmatter with a safe YAML parser (threat T05 of TXT 1d93c08a-effd-4bda-9277-385b80143147) and take a static set of fields: `id`, `type`, `status`, `created`, `updated`, `version`.
2. The title is the first H1 outside a fenced code block.
3. References: every `<TYPE> <uuid>` (for example `REQ 87389da8-30de-42ef-929c-1fac77c9dea4`) is a typed reference; every other UUID in lower case is an untyped reference; the entries of `## Related Artifacts` are typed references (REQ 87389da8-30de-42ef-929c-1fac77c9dea4, unchanged).
4. The types that SpecVwr recognises are a static list in the first version (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3); in Vnext, SpecVwr learns them from SpecMgr (from a stable interface, not from the experimental MCP Apps API).

SpecVwr shows a doc as invalid only for the problems it finds while it reads it (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, changed on 2026-12-20); the schema is checked by specmgr. The docs folder is `SPECMGR_DOCS_DIR` from the environment, else from the first .env file upward from the location directory of OpenCode (the working directory that OpenCode gives a local MCP server), else `docs`, resolved against the location directory, as SpecMgr does it; there is no plugin option (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, note of 2026-12-20, with the known limits; checked in the source of specmgr 0.40.0 and OpenCode 2.5.1). Spike B (task 46 of the project plan) builds and measures this reader with its checks in the proof of concept; the JSON output of specmgr (dfch/biz.dfch.SpecMgr#310) is not needed for the first version.

Reasons:

- The direct read is 35 to 135 times faster than the MCP way and complete; it already meets the 20 seconds of task 12 (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). It also fits the data model, in which the index is built each time the SpecVwr view is opened (feat-55, PR #56).
- It does not depend on an experimental API that is built for the desktop app, and an OpenCode update cannot break it in the same way.
- It does not need the flag, a session or the permissions of the model.

Options that were not chosen:

- B: read the docs directly, and also take the docs folder from `specmgr://config` when the flag is on. Not chosen: it adds a second way and the experimental API for one value.
- C: read all docs through the MCP server. Not chosen: too slow, incomplete with one invalid file, and experimental.

## Open Points

These points are for the product owner; they are outside the scope of the spike, and each one needs its own issue if it is to be done:

- SpecMgr: the `list_<type>` tools fail as a whole on one file that is not UTF-8 (possible issue for dfch/biz.dfch.SpecMgr).
- OpenCode 2.5.1 did not always connect to SpecMgr 0.40.0 with the default protocol `auto` ("Received a response for an unknown message ID"); the spike config sets `"protocol": "2026-07-28"`. The global OpenCode config has the same problem.
- OpenCode 2.6.6 is available; GitHub issue #69 raises the pin of the install script (REQ c61eb452-905b-4133-87f2-ce2aca714e52). Issue #69 asks whether spike A needs a feature of 2.6.6: with recommendation A it does not, because SpecVwr uses no MCP Apps API. The spike was not repeated with 2.6.6; the findings on the slash commands (`mode: "global"`) and on the protocol `auto` can be different there.
- Spike B (task 46 of the project plan) is planned for Tue 2026-12-22; after the decision of 2026-12-20 it builds the reader "A1 light" instead of the JSON output of specmgr.
- The direct read took 3,576 ms on Windows in this spike, against 302 to 436 ms on 2026-12-16. Spike B measures it again without other SpecMgr servers in the background (decided by the product owner on 2026-12-20).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-23 19:55:00.000Z - Lines cut to 120 characters

The page of `/specvwr-mcp` and `/specvwr-mcp-all` in the proof of concept cut each line to 120 characters (`clean()` in `poc/specvwr-poc/src/tui.tsx`; GitHub issue #98, found in the review of the repository on 2026-12-23). Checked which results rest on cut lines:

- REQ-003, the table: not affected. The summary line of `/specvwr-mcp-all` with the docs, calls and times has at most about 113 characters, so all values in the table were shown in full.
- REQ-003, the failure of `list_req` for `en` on the file that is not UTF-8: the fact is not affected; the error message itself was shown cut.
- REQ-002: the text of `specmgr://config` was shown in pieces of 150 characters, each cut to 120, so 30 of every 150 characters were not shown. The answer "yes" holds; the details (the folder of each type, whether its environment variable is set, the other languages next to the folder of `en`) were read from cut lines and are not confirmed in full.
- The recommendation and the decision of the product owner are not affected: SpecVwr does not use `specmgr://config` and takes the docs folder from the environment and the .env file (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f). If the MCP way is taken up again (Vnext), the details of REQ-002 are to be checked again with the full text.

### 2026-12-20 17:30:00.000Z - Decision of the product owner

The product owner reviewed PR #72: no MCP Apps API; the reader "A1 light" with four rules instead of a full copy of the parsing and the validation of specmgr; the invalid docs of the first version are listed in REQ e5afbfa8; the docs folder comes from the .env file in the folder from which OpenCode was started (REQ e445fab2), not from a plugin option; spike B builds and measures the reader.

### 2026-12-20 15:30:00.000Z - Created

Created with the results of spike A on Windows and in WSL 2 and the recommendation A of the project lead (feature feat-58-spike-a-mcp-server, GitHub issue #58).
