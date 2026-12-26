---
classification: null
created: '2026-12-16T15:40:54.319+01:00'
id: 57546c95-4db4-4221-abaf-336607ce7b5e
status: draft
type: txt
updated: '2026-12-21T14:31:27.655+01:00'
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

### Limits of the Measurements

Added after the review of the product owner (2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 2.0010). None of these limits changes a result of this TXT, because all times are far below the limits of the REQs; they say what the numbers do not show.

- Warm file cache: the times are measured with `performance.now()` in the server part, after one call to warm up. The files are then in the cache of the operating system. A cold first start (after a reboot) is not measured. The time of the RPC and of the JSON transfer to the TUI part is not in the table.
- Few calls: the median is of three calls on Windows and of two calls in WSL 2. No raw output and no script of the runs is committed. The numbers show the order of magnitude, not a precise value.
- A1 reads the files in parallel (`Promise.all`, `measure.ts`). The RPC `rows` that fills the table reads them one after another (`index.ts`); its time is in the answer to question 5 (C1), not in the table.
- A1 parses only the id, the type, the status, the H1 title and the UUIDs in the free text. The validation of a doc (REQ e5afbfa8-8c8b-4a58-a047-e17275703744) and the structured references are not measured.
- B1 and B2 are not built the same way: the search of B1 converts each body to lower case for each query; B2 kept 2,987 of 3,285 docs, because the id is its primary key (see Findings). The times are comparable in their order of magnitude only.
- A3 calls `uvx --from biz-dfch-specmgr[mcp]==0.40.0 specmgr lint`. The time includes the start of `uvx` and of Python, not only the lint of the doc.
- C1: the load of all rows took longer in WSL 2 (1,238 ms) than on Windows (302 and 436 ms), although WSL 2 is faster in all other steps. The reason is not known.
- `bun:sqlite` works because OpenCode 2.5.1 runs plugins in the Bun runtime. This is a detail of the runtime, not a promise of the plugin API; a later OpenCode version can change it. This is a platform risk for B2 (criterion K4 of the weighted scoring, TXT b048e07f-429c-4cbb-81f0-70080b62c52c).

## Answers to the Questions of TXT 6eeeb7ec

1. A1 parses 3,285 docs and finds the UUIDs in the free text in about 190 ms on Windows and 25 ms in WSL 2.
2. Not measured: the specmgr CLI has no JSON command; the question to the maintainer is in GitHub issue #37 (P1 schedule check, GitHub issue #5: A2 is not measured again).
3. A3: one `specmgr lint` call takes about 5.4 s on Windows (12.5 s for the first call) and 1.3 s in WSL 2.
4. B1 and B2: see the table. `bun:sqlite` is part of the Bun runtime of OpenCode and works in the plugin on Windows and Linux without a native build; this answers the open point of B2.
5. C1 (OpenTUI TextTable) shows the 3,285 docs on Windows and in WSL 2, with paging (PageDown, PageUp) and Esc; Irene checked it on 2026-12-16 (slash command `/specvwr <docsDir>`). Load of all rows through the RPC: 302 ms and 436 ms on Windows, 1,238 ms in WSL 2 (two runs on Windows, one in WSL 2; the times vary between runs); building one page: 0.2 ms. TextTable does not filter escape sequences: the title of the edge case `inj-title` reaches the terminal with its escape sequence, so SpecVwr must clean each cell (the proof of concept removes CSI and OSC sequences, C0 and C1 control characters, bidi and zero-width characters, and cuts titles to 120 characters, and marks a changed cell with `!`). The other injection cases of feat-8 have their content in the body, not in the title; they are a test for the doc view, not for the table.

## Findings

- A private server for the measurements (`opencode2 serve`) needs the environment variable `OPENCODE_PASSWORD` (feature plan of feat-38, notes). Whether the server of a normal OpenCode session accepts calls from other local processes without a password is not checked (threat T10 of TXT 1d93c08a-effd-4bda-9277-385b80143147).
- On Windows, `specmgr lint` fails with `UnicodeEncodeError` when its output goes to a pipe and it prints a symbol (for example ✗). SpecVwr must set `PYTHONUTF8=1` when it calls specmgr.
- The specmgr CLI needs the extra `[mcp]` (`biz-dfch-specmgr[mcp]==0.40.0`); without it, `typer` is missing. specmgr finds the docs folder from its working folder; SpecVwr must call it in the parent folder of the docs folder.
- The id of a doc is not unique: the language variants have the same id. A table with the id as primary key loses docs (B2 kept 2,987 of 3,285). The data model (task 16) needs the id and the language as the key.
- The lint calls of the measurement report a validation error, because the first REQ doc of the sorted list is an edge case (`invalid-doc`, a REQ in the DEC folder). This is a correct result of `specmgr lint`, not a failure of the call.
- The search of B1 (title contains "lorem" or body contains "postgresql") and the full-text search of B2 (`lorem OR postgresql` in title and body) are not the same query; only the times are comparable, not the number of hits.
- On Windows, the times of 2026-12-16 vary between runs (A1 from 78 ms with a smaller set to 190 ms with this set); the reason is not known (for example the virus protection on new files).
- The measurements of 2026-12-14 in TXT 6eeeb7ec do not record the options of the generator; from now on, the command above is the reference.
- The table (C1): TextTable is not a Solid element; it is registered with `extend()` from `@opentui/solid`. The page must fit the terminal: with the full grid (frame, column lines and a line between the rows; chosen by Irene), a row needs two lines, so the rows per page follow the height of the terminal (173 pages for 3,285 docs in the window of the test). A page that is higher than the terminal hides the first line. TextTable has no option for column lines without lines between the rows (like a Markdown table); this is a question for the mockups (task 18).
- OpenCode binds PageDown and PageUp itself; the key layer of the plugin needs a higher priority. Esc does not go back by itself; the plugin binds it.
- Rows with empty cells in the table are edge cases of feat-8: no H1 title (`no-title`), no frontmatter (`no-frontmatter`) and `docs/README.md` (`not-a-doc`). The proof of concept shows them without a warning; SpecVwr shows a warning (REQ e5afbfa8-8c8b-4a58-a047-e17275703744) and does not show files that are not docs (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3).
- The table shows the language variants as separate rows with the same id (for example `64657945`, DE and EN); this confirms the finding on the key of the data model.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-21 13:55:00.000Z - Measurements removed from the code, path check of the RPC

The method `measure` of the RPC and `measure.ts` are removed from the proof of concept, because the method started `uvx` and the code is the base of the prototype (task 18); the measurements of this TXT were made with `measure.ts` of 7a84992 (PR #39), which stays in git. The parser moved to `parse.ts`. The method `rows` accepts only the docs folder of the configuration or a folder inside it (GitHub issue #48, feature feat-48-rpc-path-check); it still returns the time of the read (`ms`).

### 2026-12-17 11:56:00.000Z - Limits of the measurements

New section "Limits of the Measurements" and a finding on `OPENCODE_PASSWORD`, after the review of PR #39 by the product owner (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 2.0010 and 6.0050). The results do not change. The check of the path in the RPC of the proof of concept is GitHub issue #48.

### 2026-12-16 15:20:19.000Z - Table C1 checked

Question 5 answered: the TextTable with 3,285 docs, paging, the cleaning of the cells and the full grid, checked by Irene on Windows and in WSL 2. All five questions are answered.

### 2026-12-16 14:40:54.319Z - Created

Created with the plugin API, the measurements of A1, A3, B1 and B2 on Windows and in WSL 2, and the findings. The table C1 is open.
