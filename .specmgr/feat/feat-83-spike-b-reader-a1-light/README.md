---
classification: null
created: '2026-12-21T14:02:41.901+01:00'
id: feat-83-spike-b-reader-a1-light
status: review
type: feat
updated: '2026-12-25T09:15:49.189+01:00'
version: 1.0.0
---

# Feature: Spike B - Build and Measure the Reader A1 Light

## Plan

### Overview

Spike B, task 46 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): build and measure the reader "A1 light" in the proof of concept, after the decision of the product owner on spike A (2026-12-20, review of PR #72, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, section Recommendation). Time box one day on Tue 2026-12-22; assigned to the project lead. GitHub issue #83; issue #37 (task 12) closes with this task.

### Requirements

- REQ-001: The reader takes the frontmatter with a safe YAML parser (threat T05 of TXT 1d93c08a-effd-4bda-9277-385b80143147) and only the static set of fields `id`, `type`, `status`, `created`, `updated`, `version`.
- REQ-002: The title is the first H1 outside a fenced code block.
- REQ-003: References: every `<TYPE> <uuid>` is a typed reference, every other UUID in lower case is an untyped reference, the entries of `## Related Artifacts` are typed references (REQ 87389da8-30de-42ef-929c-1fac77c9dea4); a UUID in a fenced block counts like any other (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0080).
- REQ-004: The types are a static list (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3).
- REQ-005: A doc is invalid only for the problems that the reader finds while it reads it (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, changed on 2026-12-20).
- REQ-006: The docs folder is `SPECMGR_DOCS_DIR` from the environment, else from the first `.env` file upward from the location directory of OpenCode, else `docs`, resolved against the location directory (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, note of 2026-12-20).
- REQ-007: Test with the test set of feat-8 (`--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`, the reference of TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and measure the read on Windows again without other SpecMgr servers.

### Acceptance Criteria

- [x] ACC-001: The reader of the proof of concept meets REQ-001 to REQ-006; the edge cases of feat-8 give the expected references and findings. The differences to CASES.md are findings 2 and 3 of TXT 7b899d46-8d99-465b-bbd2-f060d635b532.
- [x] ACC-002: A TXT reports the measurements (Windows without other SpecMgr servers; WSL 2 for comparison) and the findings, with a recommendation for task 14 (group A, DEC d2b567df-ca4d-499b-b1c5-b9420659df25) and task 16.
- [x] ACC-003: Task 46 is ticked in the project plan; `just validate`, `just reuse-lint` and `just commit-check` pass; the pull request closes #83 and #37.

### Scope

#### Included

- The reader in `poc/specvwr-poc` and its measurement.
- The report TXT.

#### Explicitly Out Of Scope

- The JSON output of specmgr (dfch/biz.dfch.SpecMgr#310): not needed for the first version (product owner, 2026-12-20).
- The MCP Apps API of OpenCode (spike A, PR #72).
- The background call of `specmgr lint` (A3): open in QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010.
- The path check of the RPC (issue #48): the first step of task 18, before the prototype is built on the code of the proof of concept (product owner, 2026-12-17).
- Code for SpecVwr itself; Vnext (the types from SpecMgr, the refresh).

### Dependencies

#### Depends On

- The proof of concept (task 13, `poc/specvwr-poc`, TXT 57546c95) and spike A (task 45, PR #72).
- The test set of feat-8: the generator `.specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py` and the fixed edge cases in `tests/fixtures/reference-docs/`.

#### Blocks

- The DEC of group A (task 14, DEC d2b567df) and the data model (task 16, TXT 30490230-e764-49f3-acf1-45e597223d25).

### Design Notes

- The answers of the session of 2026-12-21 (QA 04c20099) can change the scope: if group A is scored, the score follows this spike; if A3 is not in the first version, the spike does not measure it.
- The measurement of spike A on Windows ran with other SpecMgr servers open (TXT 7abbcc52); this spike measures without them, as task 46 asks.
- Code (2026-12-21): `src/reader.ts` (the reader), `src/docsdir.ts` (the docs folder), `src/index.ts` (the RPC `rows` with the warnings and the counts of the references), `src/tui.tsx` (the columns Refs and Warning). The old parser (`parse.ts`) and the unused RPC method `docs` are removed. Based on the branch of feat-48 (path check).
- YAML: the npm package `yaml` 2.9.1, pinned exactly, with `{ version: "1.1", uniqueKeys: true, maxAliasCount: 100 }` (decided by Irene on 2026-12-21). specmgr 0.40.0 reads the frontmatter with python-frontmatter 1.3.0 and PyYAML 6.0.5 `SafeLoader`, so YAML 1.1 gives the same values (an unquoted date is a date); no custom tags, no code.
- Dependencies: OpenCode gives the plugin `@opencode/plugin` (and the TUI packages) itself; the Bun cache `~/.bun/install/cache` holds only the compiled sources of the plugin. A plain `npm install` also installed `@opencode/plugin` 2.5.1 with 296 packages, which would give the plugin a second copy of the API and of Solid. So `@opencode/plugin` is a peer dependency now, and the install is `npm install --ignore-scripts --omit=peer --no-package-lock` in `poc/specvwr-poc`: only `yaml` (no dependencies, no install script). No lockfile, because npm writes the 304 packages of the peer tree into it. How the release ships its own dependencies is a question for task 31 and threat T11.
- The docs folder comes from `SPECMGR_DOCS_DIR` (environment, else the first `.env` upward from the location, else `docs`); `poc/try/.env` sets `../../docs`, and the plugin option `docsDir` is removed (REQ e445fab2). An empty value counts as not set.
- Tests (`node --test src/*.test.ts` in `poc/specvwr-poc`, Node 24.19.0 on Windows): 44 tests, 43 pass, 1 skipped on Windows (an unreadable `.env` needs Linux); the Node.js of WSL 2 has no TypeScript support (see feat-48).
- First measurement with Node.js outside OpenCode (Windows, warm cache): the test set of feat-8 (`tests/fixtures/reference-docs/docs`, 195 files) in 74 to 98 ms, the docs of this repository (122 files) in 58 to 76 ms. The measurement in OpenCode without other SpecMgr servers is task 110.100.
- Findings for the report and the product owner:
  1. CASES.md of feat-8 was generated before REQ e5afbfa8 changed on 2026-12-20: it still expects a warning for `bad-status`, `type-mismatch`, `de-invalid`, `inj-html` and `inj-svg`, which the reader does not give any more (no schema check).
  2. CASES.md expects a neutral marker for `FEAT feat-99-lorem-ipsum`; with "only a UUID is a specmgr id" (product owner, 2026-12-20) a FEAT id is not a reference.
  3. The rendered diagrams in `docs/img/*.svg` have file names that start with a UUID but no specmgr metadata block; the reader treats an SVG without `<metadata id="specmgr">` as "not a doc" (proposal of the spike). Before, they gave 13 rows with warnings in the docs of this repository. Not taken over: the project lead decided on 2026-12-24 that the REQs stay, so such an SVG is an invalid doc with a warning (REQ e5afbfa8).
  4. An unsupported format version is a warning of one doc in REQ e5afbfa8 but an error ✖ of the setup in REQ 31d2ae86 (and in the setup case `unsupported-version`); the reader gives a finding, and the rule for the error is open.
  5. `poc/specvwr-poc/package.json` pins `@opencode/plugin` 2.5.1; OpenCode 2.6.6 works with it (feat-69).

### Task List

#### Phase 100: Reader

- [x] Task 100.100: Build the reader in the proof of concept after REQ-001 to REQ-006. Done on 2026-12-21 (see Design Notes).
- [x] Task 100.110: Test it with the edge cases of feat-8. Done on 2026-12-21: 44 unit tests with the edge cases and the setup cases.
- [x] Task 100.120: Irene starts the TUI in `poc/try` on Windows and in WSL 2 (after `npm install --ignore-scripts --omit=peer --no-package-lock` in `poc/specvwr-poc` and `opencode2 service restart`) and checks `/specvwr`: the docs with the columns Refs and Warning. Windows done on 2026-12-21 (told by Irene): 109 docs of 122 files, 0 hidden, 8 with ⚠ (missing referenced docs); server 21.5 ms (read 16.2 ms, index 0.7 ms), total 28 ms; OpenCode must be started in `poc/try`. WSL 2 done on 2026-12-21 (told by Irene): the same 109 docs, 8 with ⚠ and the same references; server 115.4 ms (read 56.5 ms, index 1.2 ms), total 128 ms, reading the Windows disk through `/mnt/c`.

#### Phase 110: Measurement and Report

- [x] Task 110.100: Measure on Windows without other SpecMgr servers, and in WSL 2. Done on 2026-12-22 (told by Irene), with the test set of feat-8 and no other session: Windows first run (cold cache) server 2,442.6 ms, runs 2 and 3 261.4 to 273.5 ms; WSL 2 (`/mnt/c`) 3 runs server 3,175.4 to 3,471.5 ms (read 2,163.1 to 2,238.8 ms, index 10 to 12.8 ms), total 3,223 to 3,510 ms; each run 3,343 rows, 2 hidden, 279 with ⚠. In the table "REQ-007" of TXT 7b899d46.
- [x] Task 110.110: Write the report TXT with the findings and the recommendation. Done on 2026-12-22: TXT 7b899d46-8d99-465b-bbd2-f060d635b532 with the measurements in OpenCode, findings 1 to 16 and the recommendation of the project lead.
- [x] Task 110.115: Irene reviews the code of the reader (`src/reader.ts`, `src/docsdir.ts`, `src/index.ts`, `src/tui.tsx`). Done on 2026-12-22 in a walkthrough of the four files: no code change; findings 8 to 16 and the end of finding 4 in TXT 7b899d46; question 1.0020 in QA 04c20099.
- [x] Task 110.120: Tick task 46, run the gates and open the pull request. Done on 2026-12-22: task 46 ticked in the project plan; `just validate`, `just reuse-lint` and `just commit-check` pass; PR #88 ready for review, closes #83 and #37.

## Progress

### Current Status

**As of 2026-12-22**: the reader, its 44 unit tests and the TUI test with the docs of this repository on Windows and in WSL 2 are done (Phase 100). The missing references are explained (finding 6). The measurements in OpenCode (task 110.100), the review of the code (task 110.115) and the report with the recommendation (task 110.110, TXT 7b899d46-8d99-465b-bbd2-f060d635b532, no TODO left) are done. Task 46 is ticked in the project plan, and PR #88 is ready for review; the branch is based on feat-48 (PR #85), so #88 shows the commits of feat-48 until PR #85 is merged.

Next steps:

1. Task 110.100 is done (2026-12-22): the measurement in OpenCode on Windows and in WSL 2 is in TXT 7b899d46; `poc/try/.env` points to `../../docs` again.
2. Task 110.115 is done (2026-12-22): the walkthrough of the four files gave findings 8 to 16 and the end of finding 4 in TXT 7b899d46, and question 1.0020 in QA 04c20099 on the branch of feat-78.
3. Task 110.110 is done (2026-12-22): the recommendation of the project lead is in TXT 7b899d46.
4. Task 110.120 is done (2026-12-22): PR #88 is ready for review. Next: the review of the product owner; PR #85 (feat-48) is merged first.

Before the next start of the TUI after a change of the plugin code: quit the TUI, `opencode2 service stop` and `start`, and start OpenCode in `poc/try` (else there is no `/specvwr`). After a checkout of this branch: `npm install --ignore-scripts --omit=peer --no-package-lock` in `poc/specvwr-poc` (only `yaml`; `node_modules` is not in git).

### Updates

#### 2026-12-25 09:00:00.000Z - The SVG rule is not taken over

Irene decided on 2026-12-24 not to ask the product owner about the SVG rule of finding 4 (more warnings do not matter; the REQs stay). TXT 7b899d46 is changed: finding 4, the recommendation (3 and 6) and the open points; findings 2 and 3 go to issue #108, finding 5 is question 1.0030 of QA 04c20099 (feat-78, PR #79). The body of PR #88 still names the SVG rule as a point for the product owner.

#### 2026-12-22 11:15:00.000Z - Measurements in OpenCode, review points 1 to 6

Task 110.100 done: the test set in OpenCode on Windows and in WSL 2, with no other session (TXT 7b899d46, table "REQ-007"). Review of the code, points 1 to 6, with Irene: no code change; new findings 8 (unquoted YAML dates), 9 (typed references across a line break: 292 in 54 docs of this repository), 10 (the subset of the `.env` format), 11 (an empty `SPECMGR_DOCS_DIR` in the environment, and specmgr looks for `.env` from its installation folder first); finding 4 says that the SVG rule is a proposal and that the reader reads no references from an SVG doc. Irene asks the product owner about the line break (question 1.0020 in QA 04c20099, commit 21592b5 on feat-78). Commit 7632767 on this branch. Then the walkthrough of `index.ts` and `tui.tsx`: findings 12 (one unreadable file stops the table), 13 (a doc with broken YAML counts as missing), 14 (language variants count twice in `←`), 15 (all files open at once; `EMFILE` with a limit of 1,024), 16 (cutting by UTF-16 code units), and a sentence in the WSL 2 note: about 1 s of the server time is the list of the files through `/mnt/c`, which the header does not show. Task 110.115 done.

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-22 09:15:00.000Z - Missing references, test set, report draft

The 26 missing references in 8 docs of this repository are not broken: docs on the branches of the draft pull requests #44, #46 and #56, docs in efz-validation-2027, and the example UUID of PR #80 (finding 6 of the report). The test set of feat-8 is generated (3,347 files); with Node.js outside OpenCode, the reader reads 3,345 files in 1.55 to 1.73 s on Windows (3 runs, read 1.23 to 1.41 s, index 14 to 20 ms; 3,343 rows, 2 hidden, 10 with findings). Two SpecMgr servers were running at 08:20 local time, both of Claude Code sessions; one of them is to be closed before the measurement in OpenCode. The report draft TXT 7b899d46 has seven findings. Points for the review of the code: a YAML date becomes ISO text (`2026-12-07T00:00:00.000Z`), unlike the text of specmgr; an open and a missing frontmatter have the same finding kind; `TYPED` expects exactly one space between the type and the UUID; `readVariable` reads a subset of the `.env` format; an empty `SPECMGR_DOCS_DIR` counts as not set; an SVG without specmgr metadata is not a doc (finding 4).

#### 2026-12-21 14:20:00.000Z - Reader built and tested

The reader "A1 light", the docs folder and the columns Refs and Warning are built in the proof of concept, with 44 unit tests (43 pass, 1 skipped on Windows). Irene decided the YAML parser: the npm package `yaml` in YAML 1.1 mode, as specmgr reads the frontmatter with PyYAML `SafeLoader`. Five findings for the report are in the Design Notes.

#### 2026-12-21 13:25:00.000Z - Created

Created from GitHub issue #83 for task 46 of the project plan, a day before the spike, at the request of Irene.

### Related PRs / Commits

- GitHub issue #83
- PR #88 (draft)
- GitHub issue #37 (task 12, closes with this task)
- PR #72 (spike A)
