---
classification: null
created: '2026-12-16T15:40:54.319+01:00'
id: 57546c95-4db4-4221-abaf-336607ce7b5e
status: draft
type: txt
updated: '2026-12-16T15:40:54.319+01:00'
version: 1.0.0
---

# Proof of Concept: Results and Measurements

<!-- Results of the proof of concept of SpecVwr as an OpenCode 2 plugin (task 13 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, feature feat-38-task-13-proof-of-concept, GitHub issue #38). Facts only; the assessment of the variants is in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 (task 12, feat-37). -->

This TXT records what the proof of concept showed and the measurements for the questions of the comparison of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, "Questions for the Proof of Concept"). The code is in `poc/specvwr-poc/` (branch `feat-38-task-13-proof-of-concept`).

## Plugin API of OpenCode 2.5.1

Checked on 2026-12-16 against the published types of `@opencode/plugin`, `@opencode/client` and `@opencode/schema` 2.5.1, the source at tag v2.5.1 (commit d98c6c1) and the official guides `opencode.ai/docs/build/plugins/cli`, `opencode.ai/docs/build/plugins/rpc` and `opencode.ai/docs/cli/plugins`. The official guide exists; TXT 5830083d-28ff-4b1e-a2de-262646870225 says that it returned 404.

- A plugin package exports its server part as `.` and its TUI part as `./tui`; both use `Plugin.define({ id, setup })` (`@opencode/plugin` and `@opencode/plugin/tui`). A plugin in `opencode.json(c)` with a TUI part is loaded by the TUI too; a local folder is a relative path from the configuration file.
- The server part registers an RPC (`Rpc.define`, `ctx.rpc.register`, JSON Schema); the TUI part calls it with `context.client.rpc(Definition)`. RPC events arrive as `rpc.<id>.<event>`.
- The event `filesystem.changed` exists; it is a candidate for the note when the docs on disk changed (REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d, draft, feat-33).
- An RPC is registered per location (folder). A call without a location goes to the home folder and fails; the TUI part must pass its location.
- OpenCode loads the server part lazily, after the services of a location start; the first call after a start can fail with `rpc.unavailable`. The TUI part must retry.
- The TUI `setup` must not wait (for example for a dialog); OpenCode then warns "plugin operation stalled".
- After a change of the server part, the background service can keep an old version; `opencode2 service restart` helps. OpenCode must be started in the folder of the configuration.

Irene saw the hello plugin (a toast) and the dialog "SpecVwr PoC: 10 of 96 docs" (server part reads the docs of this repository, TUI part shows them through RPC) on Windows and in WSL 2 on 2026-12-16.

## Measurements of 2026-12-16

- Machine: the development computer (TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77): Windows 11 on ARM64, and WSL 2 (aarch64) on the same computer. OpenCode 2.5.1, a private server (`opencode2 serve`) for each run, called with `opencode2 api rpc.call`; one call to warm up, then three calls.
- Test set: generated with the script of feat-8 (`.specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py`, branch `feat-8-reference-doc-generator`) into a temporary folder outside the repository: `--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`. Result: 3,285 Markdown docs (2,985 EN, 298 DE, 2 outside the layout), 14,489 references, 349 references to missing docs, 5 docs without an id, 45 edge cases. In WSL 2, the set was copied to the Linux file system (not read through `/mnt/c`).
- The numbers are the median of three calls, in milliseconds, except where noted.

| Step | Windows | WSL 2 |
|---|---|---|
| A1: list the files | 85 | 8 |
| A1: read the files | 87 | 9 |
| A1: parse (id, type, status, H1 title, UUIDs in the free text) | 17 | 7 |
| B1: build the index (own data structures, incoming references) | 10 | 4 |
| B1: search / filter / sort | 16 / 0.6 / 3.3 | 8 / 0.4 / 1.0 |
| B2: build the index (`bun:sqlite` in memory, FTS5) | 177 | 92 |
| B2: search / filter / sort | 5.9 / 0.7 / 2.4 | 2.5 / 0.3 / 1.2 |
| All steps of A1, B1 and B2 | 395 | 134 |
| A3: one `specmgr lint` call for one doc | about 5,400 (the first call 12,500) | about 1,300 |

WSL 2 shows two calls in the output of the run; the median is of these two.

The limits are 20 seconds for the first page (REQ 316a93c5-4a82-4ebf-8937-36d731c36924) and 7 seconds for a search, a filter or a sort (REQ 10e41b79-c642-4adf-8fec-9f2060315680).

## Answers to the Questions of TXT 6eeeb7ec

1. A1 parses 3,285 docs and finds the UUIDs in the free text in about 190 ms on Windows and 25 ms in WSL 2.
2. Not measured: the specmgr CLI has no JSON command; the question to the maintainer is in GitHub issue #37 (P1 schedule check, GitHub issue #5: A2 is not measured again).
3. A3: one `specmgr lint` call takes about 5.4 s on Windows (12.5 s for the first call) and 1.3 s in WSL 2.
4. B1 and B2: see the table. `bun:sqlite` is part of the Bun runtime of OpenCode and works in the plugin on Windows and Linux without a native build; this answers the open point of B2.
5. Open: the TUI table (C1) with 3,285 rows and the injection cases follows in the next step.

## Findings

- On Windows, `specmgr lint` fails with `UnicodeEncodeError` when its output goes to a pipe and it prints a symbol (for example ✗). SpecVwr must set `PYTHONUTF8=1` when it calls specmgr.
- The specmgr CLI needs the extra `[mcp]` (`biz-dfch-specmgr[mcp]==0.40.0`); without it, `typer` is missing. specmgr finds the docs folder from its working folder; SpecVwr must call it in the parent folder of the docs folder.
- The id of a doc is not unique: the language variants have the same id. A table with the id as primary key loses docs (B2 kept 2,987 of 3,285). The data model (task 16) needs the id and the language as the key.
- The lint calls of the measurement report a validation error, because the first REQ doc of the sorted list is an edge case (`invalid-doc`, a REQ in the DEC folder). This is a correct result of `specmgr lint`, not a failure of the call.
- The search of B1 (title contains "lorem" or body contains "postgresql") and the full-text search of B2 (`lorem OR postgresql` in title and body) are not the same query; only the times are comparable, not the number of hits.
- On Windows, the times of 2026-12-16 vary between runs (A1 from 78 ms with a smaller set to 190 ms with this set); the reason is not known (for example the virus protection on new files).
- The measurements of 2026-12-14 in TXT 6eeeb7ec do not record the options of the generator; from now on, the command above is the reference.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-16 14:40:54.319Z - Created

Created with the plugin API, the measurements of A1, A3, B1 and B2 on Windows and in WSL 2, and the findings. The table C1 is open.
