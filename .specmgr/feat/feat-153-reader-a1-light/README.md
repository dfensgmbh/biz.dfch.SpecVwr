---
classification: null
created: '2026-12-28T14:08:09.492+01:00'
id: feat-153-reader-a1-light
status: planning
type: feat
updated: '2026-12-31T15:08:17.297+01:00'
version: 1.0.0
---

# Feature: WP-26.1 Reader A1 Light as Product Code

## Plan

### Overview

Work package WP-26.1 of the work breakdown (TXT 5b758a4f, PR #137; 6 h, iteration I1): the reader "A1 light" of spike B (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, PR #88) becomes the product code of the server part (task 26 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). The proof of concept is not the code of SpecVwr (spike B, Recommendation); this work unit takes over its rules and fixes the findings of spike B that belong to the reader. Started in P1 on 2026-12-28 (decided by the project lead); the work started early counts against the 106 h of P2 and P3. GitHub issue #153.

### Requirements

- REQ-001: The reader finds the docs folder like specmgr 0.40.0 (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f), with the differences of spike B, findings 10 and 11, fixed or named.
- REQ-002: The reader reads the frontmatter with a safe YAML parser and the static fields id, type, status, created, updated and version (REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7).
- REQ-003: The reader takes the title from the first H1 outside a fenced code block, and from the `<title>` of an SVG doc.
- REQ-004: The reader knows the static list of types (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3); an SVG without specmgr metadata is an invalid doc with a warning (spike B, finding 4).
- REQ-005: The reader finds the typed and untyped references; a line break inside a typed reference counts as a space within one block (REQ 87389da8-30de-42ef-929c-1fac77c9dea4; spike B, finding 9).
- REQ-006: The reader reads each file on its own, with a limited number of files at the same time, so that one file that cannot be read does not stop the others (spike B, findings 12 and 15).
- REQ-007: The reader never writes to the docs folder (REQ c2f70569-d631-49ed-8d81-060b5e4334f4).

### Acceptance Criteria

- [x] ACC-001: REQ-001 to REQ-007 have unit tests; the line coverage of the reader is at least 99 % (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c). Done on 2026-12-28: 55 tests, 100 % line coverage; the test of REQ-007 followed on 2026-12-31 (Task 110.160).
- [x] ACC-002: The type check, the unit tests and the lint of task 24 pass on Windows and in WSL 2. Done on 2026-12-28, with Node 24.19.0 on both.
- [x] ACC-003: The reader reads the test set of feat-8 without an error. Done on 2026-12-28 (test of `files.ts`; the large test set of 3,350 docs in the measurement of Task 110.110).
- [ ] ACC-004: The product owner reviews and merges the pull request, which closes #153.

### Scope

#### Included

- The reader of the server part: docs folder, frontmatter, title, types, references, the read of the files.

#### Explicitly Out Of Scope

- The docs index B1 (WP-26.2), the RPC methods and the path check (WP-26.3), the warnings and errors (WP-26.4), the protection against Markdown injection (WP-26.5) and the logs (WP-26.6).
- The id of a doc whose frontmatter cannot be read and the count of the incoming references per variant: the data model decides them (task 16; spike B, findings 13 and 14).

### Dependencies

#### Depends On

- WP-24.1, the gates of task 24 (feat-144-task-24-ci-code-gates, draft PR #150).
- The layer model and the module organisation of the realisation concept (task 19, TXT f66c44fd, PR #115, not reviewed yet).

#### Blocks

- WP-26.2, the docs index B1.

### Task List

#### Phase 100: Set-Up

- [x] Task 100.100: Irene decides where the product code goes (realisation concept, module organisation: one npm package with the TUI part and the server part). Done on 2026-12-28: a new folder `plugin/` with `src/server/` (and `src/tui/` later), apart from the proof of concept; the branch builds on feat-144 (draft PR #150), because both change the `justfile` and `ci.yml`; with the recipes and CI jobs `typecheck-plugin`, `test-plugin` (99 % line coverage from the start) and `lint-plugin`.

#### Phase 110: Reader

- [x] Task 110.100: Take over the reader of spike B with its tests (REQ-002 to REQ-005, REQ-007). Done on 2026-12-28: `plugin/src/server/reader.ts`, `references.ts` (with the line-break rule of REQ-005) and `types.ts`; 38 unit tests, 100 % line coverage.
- [x] Task 110.110: Read each file on its own and with a limited number at the same time (REQ-006). Done on 2026-12-28: `plugin/src/server/files.ts` lists the docs and reads at most 64 files at the same time (`READ_LIMIT`, measured on 2026-12-28 with the large test set of feat-8, 3,350 docs, warm, Node 24.19.0, median of 7 runs, in ms for the limits 1 / 4 / 16 / 64 / 256: Windows 988 / 492 / 398 / 401 / 415, WSL 2 Linux file system 1148 / 762 / 705 / 649 / 631, WSL 2 `/mnt/c` 15086 / 1710 / 1449 / 1475 / 1473; 64 chosen by Irene on 2026-12-28); a file that cannot be read is a row with the warning `not-readable`; 5 more tests, 43 in all, 100 % line coverage on Windows and in WSL 2.
- [x] Task 110.120: Find the docs folder like specmgr (REQ-001). Done on 2026-12-28: `plugin/src/server/docs-folder.ts`, after Irene's decisions on spike B: a set but empty SPECMGR_DOCS_DIR gives `docs` without reading the .env file, as in specmgr (finding 11, case 1); the .env file is read in the plain form, and an escape in double quotes, `${...}` or a value over several lines gives a setup warning (finding 10); the .env file is searched only upward from the location of OpenCode, as REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f says (finding 11, case 2); 12 tests, 55 in all.
- [x] Task 110.130: An SVG without specmgr metadata is an invalid doc (REQ-004). Done on 2026-12-28: a row with the warning `no-svg-metadata` and the title from `<title>`.
- [x] Task 110.140: Show an unquoted date as the date only, as specmgr shows it (REQ-002; spike B, finding 8; data model TXT 30490230-e764-49f3-acf1-45e597223d25, decided by the project lead on 2026-12-26, PR #56). Done on 2026-12-28 (3515530): `created: 2026-12-07` gives `2026-12-07`; an unquoted time stays a time in UTC; 55 tests, 100 % line coverage.

- [x] Task 110.150: A file that starts with a UTF-8 byte order mark is read without it and gets the warning `bom`, which says that specmgr lint does not accept the file (REQ e5afbfa8-8c8b-4a58-a047-e17275703744; product owner, 2026-12-25, GitHub issue #117; edge case `bom`). Done on 2026-12-28: the bytes are checked, because the TextDecoder drops the BOM; the test that expected no warning is corrected, and a test with the case `bom` is added (78 tests in the package).
- [x] Task 110.160: A test for REQ-007 (never writes), asked by the product owner on 2026-12-28 (D9 of his review of PR #150). Done on 2026-12-31: `plugin/src/server/never-writes.test.ts` with 2 tests: the plugin reads a copy of the test set of feat-8 in a temporary folder through its RPC handlers (`rows` for each language and `doc` for each row), and the kind, size, time of the last change, mode and SHA-256 of each file and folder are the same afterwards; and the modules of the server part import only `readdir`, `readFile` and `stat` from `node:fs/promises`, `node:path`, `yaml` and `@opencode/plugin` (no dynamic import). Both tests fail on a deliberate `writeFile` in `files.ts`. 80 tests in the package, 100 % line coverage on Windows and in WSL 2 (Node 24.19.0).

#### Phase 200: Close

- [ ] Task 200.100: Run the gates on Windows and in WSL 2, commit, push and open the pull request (closes #153).

## Progress

### Current Status

**As of 2026-12-31, 14:08Z**: Task 110.160 is done: the test of REQ-007 (never writes) in `plugin/src/server/never-writes.test.ts`, asked by the product owner (D9, 2026-12-28); 80 tests in the package, 100 % line coverage on Windows and in WSL 2. Since D9 the CI gates run on `plugin/` only (feat-144). Next: Task 200.100 and the review of the product owner (ACC-004).

**As of 2026-12-28, 13:57Z**: Phase 110 is done: the reader, the reference extractor, the read of the files and the docs folder resolver in `plugin/src/server/`, 55 tests, 100 % line coverage on Windows and in WSL 2; ACC-001 to ACC-003 are met. Next: Task 200.100 (PR #150 is open as a draft with feat-144), then the review of the product owner (ACC-004); after it, WP-26.2 (the docs index B1).

**As of 2026-12-28, 13:47Z**: Task 110.110 is done (`files.ts`, 43 tests, 100 % line coverage on Windows and in WSL 2); the limit of 64 files at the same time is measured and chosen by Irene (Task 110.110). Next: Task 110.120 (the docs folder like specmgr, spike B findings 10 and 11).

**As of 2026-12-28, 13:23Z**: Irene decided to put this work unit on the branch of feat-144 (`feat-144-task-24-ci-code-gates`, PR #150), because it needs the gates of task 24 and both change the `justfile` and `ci.yml` (AGENTS.md, "Work units"); the code is in commit 026443f. WSL 2 now has the pinned Node 24.19.0 (TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77): the type check, the 38 unit tests (100 % line coverage) and the lint pass there too. Next: Task 110.110 and Task 110.120.

**As of 2026-12-28, 13:17Z**: Tasks 100.100, 110.100 and 110.130 are done. The type check, the 38 unit tests (100 % line coverage) and the lint pass on Windows (Node 24.19.0). In WSL 2 the type check and the lint pass; the unit tests cannot run there, because WSL 2 has Node 22.22.1 from Ubuntu, which has no TypeScript support (`ERR_NO_TYPESCRIPT`); the CI runs them on Linux with Node 24.19.0. Next: Task 110.110 (read each file on its own, with a limit) and Task 110.120 (docs folder like specmgr).

**As of 2026-12-28**: Work unit created (GitHub issue #153, branch from `dev`). Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 14:08:17.240Z - Test of REQ-007

A subagent wrote the two tests of REQ-007 (Task 110.160) after D9 of the product owner (2026-12-28) and checked that they fail on a deliberate write. Not committed; Irene checks the change.

#### 2026-12-28 13:08:09.492Z - Created

Created for GitHub issue #153, after Irene decided to start the product code of iteration I1 in P1.

### Related PRs / Commits

- GitHub issue #153
- PR #150 (with feat-144-task-24-ci-code-gates)
