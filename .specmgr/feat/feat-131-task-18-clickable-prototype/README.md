---
classification: null
created: '2026-12-26T21:35:48.956+01:00'
id: feat-131-task-18-clickable-prototype
status: progress
type: feat
updated: '2026-12-27T11:13:23.910+01:00'
version: 1.0.0
---

# Feature: Task 18 - Clickable Prototype of the Table and the Doc View

## Plan

### Overview

Task 18 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g2.1 to g2.5), second part: a clickable prototype of the table and the doc view on the code of the proof of concept (`poc/specvwr-poc`; decided by the project lead on 2026-12-16, GitHub issue #5), for the session with the client on Sun 2026-12-27 (moved from Mon 2026-12-28 by the project lead on 2026-12-27; QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, PR #129). It follows the UI mockups TXT 9d185645-99f7-482f-b0c7-66e1b116da60 (PR #112) and checks that SpecVwr reads the docs again each time its view is opened, also when OpenCode keeps the server part loaded (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1). GitHub issue #131.

### Requirements

- REQ-001: The table of mockup 1: two lines per doc (type and title; status, updated, languages, references, warning, UUID), the header with the docs folder, "n of m docs" and the number of warnings, the selected row, sorted by Updated, one page that fits the terminal, the footer with the page and the keys.
- REQ-002: The references of mockup 3: the outgoing references of the selected doc (with a warning for a missing doc and a neutral marker for ADR, FEAT and SYSRS) and the docs that refer to it; Enter opens a referenced doc.
- REQ-003: The doc view of mockup 4: the frontmatter fields without the classification, the title and the body as cleaned plain text with the headings marked, the trail at the top, Esc one step back up to the table, and the copy of the UUID; when the copy is not possible, the UUID is shown.
- REQ-004: The special states of mockups 5a and 5b: an empty docs folder, and a docs folder that is not found.
- REQ-005: A simple search over the values of all columns (a part of a word, upper and lower case ignored; REQ 80be3836-6781-4659-b3c1-d66bb3f51cad); the header shows "n of m docs".
- REQ-006: Only the arrows, Enter and Esc (and PgUp and PgDn for the pages); ← and → select a cell of the selected row: Enter on the title opens the doc, on the references opens their list, on the UUID copies it (decided by the project lead on 2026-12-26).
- REQ-007: Each time the view is opened, the server part reads the docs again; the header shows the time of the read, so that the client and the tester see it.
- REQ-008: Every value that the prototype shows is cleaned (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; the cleaning of the proof of concept).

### Acceptance Criteria

- [x] ACC-001: The logic (rows, search, references, trail) has unit tests with `node --test`; they pass. Done on 2026-12-26: 65 pass, 1 skipped (Linux only).
- [x] ACC-002: Irene tried the prototype in OpenCode 2.6.6 (`poc/try`) on Windows: the table, the search, the references, the doc view, the way back and the copy of the UUID work, and the read time changes each time the view is opened.
- [x] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`). Done on 2026-12-27: all 11 CI checks of PR #132 pass.

### Scope

#### Included

- The prototype in `poc/specvwr-poc` (TUI part and RPC of the server part).
- Unit tests of the logic.

#### Explicitly Out Of Scope

- The filter panel (mockup 2 stays a mockup).
- F5 "read again" of mockups 1 and 5: the refresh is in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020).
- A formatted Markdown view (task 27) and the choice of the language (EN, with the first variant as fallback, DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd).
- The code of SpecVwr itself (tasks 26 and 27, P2).
- The changes after the review with the client (a later step of task 18).

### Dependencies

#### Depends On

- feat-111-task-18-ui-mockups (PR #112, merged): the mockups.
- feat-83-spike-b-reader-a1-light (PR #88, merged) and feat-48-rpc-path-check (PR #85, merged): the reader and the path check.

#### Blocks

- Task 40 of the project plan (time jump with the prototype) in the session of 2026-12-27.

### Design Notes

- Time box: about half a day to one day (project lead, 2026-12-16, issue #5).
- The logic is in plain TypeScript modules without OpenTUI, so that `node --test` tests it; the TUI part only draws.
- The OpenCode install has no type definitions of OpenTUI; the TUI part uses only what the proof of concept used (TextTable, text, box, the keymap) plus colours of the cells.

### Task List

#### Phase 100: Server part

- [x] Task 100.100: The RPC method `rows` gives each row its updated date, its languages, its outgoing references (target, type, missing or hidden) and the docs that refer to it, and the read time; rows in EN, with the first variant when there is no EN variant. Done on 2026-12-26: `src/rows.ts` (buildRows) and `src/index.ts`; an error of the setup is an answer with `setupError` (mockup 5b).
- [x] Task 100.110: A new RPC method `doc` gives the frontmatter fields and the body of one doc by its path, after the path check. Done on 2026-12-26: `src/rpc.ts`, `src/index.ts`.

#### Phase 110: Logic and tests

- [x] Task 110.100: Modules for the search, the references of a doc, the trail and the lines of the table; unit tests. Done on 2026-12-26: `src/view.ts`; `src/rows.test.ts` (7 tests) and `src/view.test.ts` (9 tests); `node --test src/*.test.ts`: 60 pass, 1 skipped (Linux only). A smoke run over `docs/` of this repository: 133 files, 112 rows, 14 ms.

#### Phase 120: TUI part

- [ ] Task 120.100: The table, the selected row and cell, the pages, the header and the footer (mockup 1).
- [ ] Task 120.110: The search (REQ-005).
- [ ] Task 120.120: The references (mockup 3) and the doc view with the trail and the copy of the UUID (mockup 4).
- [ ] Task 120.130: The special states (mockups 5a and 5b).

#### Phase 125: Changes after the first try

- [x] Task 125.100: References (mockup 3): the section headings in the title column, so that the note "⚠ no doc with this UUID" is not cut; scroll a list that is longer than the screen.
- [x] Task 125.110: Doc view (mockup 4): long lines wrap instead of being cut; the bar of the references is one line with the label "Choose with ← →".
- [x] Task 125.120: Orientation (Irene, 2026-12-26: "I find it very hard to orientate myself"): the trail as its own line "You are here:" with a short entry for each step (type and the first 8 characters of the UUID), the current step in brackets and in colour and "step n of n"; a title bar with the coloured type and the title in bold; separator lines between the trail, the title area and the text. Agreed by Irene on 2026-12-26.

#### Phase 127: Changes after the session with the client

- [x] Task 127.100: Irene decides which answers of the client of 2026-12-27 (QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, feat-113, PR #129) the prototype gets before the pull request; the rest goes to task 27 of the project plan or to the product owner. Done on 2026-12-27: all of Tasks 127.110 to 127.160 (decided by Irene).
- [x] Task 127.110: Colours: a calmer, pastel palette for what is coloured now (0.0020, 4.0020). Done on 2026-12-27 in `src/tui.tsx`: pastel backgrounds with dark text, a soft red for warnings, a pale yellow for the selected cell.
- [x] Task 127.120: Space between the docs in the table (4.0010), checked against the minimum size of 113 × 19 (REQ a01a22dc-2a00-4301-b8ce-287302ffc76a). Done on 2026-12-27: an empty line between the docs; each doc takes 3 lines, so 113 × 19 shows 3 docs per page instead of 5.
- [x] Task 127.130: The trail "You are here" with the type and the title of each doc instead of the UUID (4.0040); a key "back to the table" (0.0010). Done on 2026-12-27: `trailEntries` in `src/view.ts` shows the type and the first 24 characters of the title (unit test); Home goes straight back to the table.
- [x] Task 127.140: Labels for ← and → (4.0050). Done on 2026-12-27: the table shows "← n in  → n out" (unit test); the bar of the doc view says "Keys ← → choose".
- [x] Task 127.150: The search field: Backspace deletes the search text, and it is clear how to go back into the field (0.0010). Done on 2026-12-27: Backspace on the search line clears the search; the search line names ↑, Enter, Backspace and ↓.
- [x] Task 127.160: Mockup 5b (folder not found): text that says what to do (5.0010; TXT 9d185645-99f7-482f-b0c7-66e1b116da60). Done on 2026-12-27: three steps (check the folder in the Explorer, set SPECMGR_DOCS_DIR in the .env file, open the view again).
- [x] Task 127.165: Irene tries the changes of Tasks 127.110 to 127.160 in OpenCode on Windows: the colours, 3 docs per page at 113 × 19, the trail with titles, Home, the labels, Backspace on the search line, and mockup 5b with a wrong SPECMGR_DOCS_DIR (undo the change of `poc/try/.env` afterwards). Done on 2026-12-27: all changes work (told by Irene); Home is the key "Pos1" on a Swiss keyboard.
- [ ] Task 127.170: Wishes outside the prototype, for the product owner: search on every screen, also inside a doc (0.0010; REQ 80be3836-6781-4659-b3c1-d66bb3f51cad covers the columns only); an optional graphical view of where she is (0.0010, 4.0040), which touches DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b (table instead of a diagram). Sort by the columns is already REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c (task 27); F5 is in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020).

#### Phase 130: Try and pull request

- [x] Task 130.100: Irene tries the prototype in OpenCode (ACC-002). Done on 2026-12-26: two tries on Windows (see Updates).
- [x] Task 130.110: Run the gates, commit, push and open the pull request (closes #131). Done on 2026-12-27: all 11 CI checks of PR #132 pass; PR #132 is ready for the review of the product owner.

## Progress

### Current Status

**As of 2026-12-27, 10:10Z**: Phase 127 done: Irene tried all changes in OpenCode on Windows, and they work (Task 127.165). PR #132 is ready for the review of the product owner (10:12Z). Next: his review and merge; then task 18 of the project plan can be ticked together with PR #129.

**As of 2026-12-27, 09:57Z**: Tasks 127.100 to 127.160 done in the code (`src/view.ts`, `src/view.test.ts`, `src/tui.tsx`); `node --test src/*.test.ts`: 66 pass, 1 skipped (Linux only); `just test-gates` and `just reuse-lint` pass. `src/tui.tsx` compiles only in OpenCode, so the try is the test (Task 127.165). Next: Irene tries the prototype.

**As of 2026-12-27, 09:33Z**: The session with the client was held on 2026-12-27, 10:04 to 10:30, with this prototype; her answers are in QA eee0d81d (feat-113, PR #129). Phase 127 lists the changes. Next: Irene decides which of them the prototype gets (Task 127.100).

**As of 2026-12-27**: The session with the client moves to today, Sun 2026-12-27 (decided by Irene; guide QA eee0d81d, PR #129). The prototype is shown in it; mockups 2, 5a and 5b are shown as mockups. Not tried yet: scrolling a references list that is longer than the screen. Next: the session; then her changes on this branch as a new phase.

**As of 2026-12-26, evening**: Both tries by Irene passed (ACC-001, ACC-002); the prototype is ready for the session with the client on 2026-12-28. Committed (2bbacf9) and pushed; draft PR #132 (decided by Irene: draft until the review with the client, whose changes may come on this branch). Next: the session on 2026-12-28. To start the prototype: check out this branch, then in `poc/try`: `opencode2 service stop`, `opencode2 service start`, `opencode2`, then `/specvwr` (the message "MCP server failed: asdste100" comes from the global configuration and does not matter). After the session: the answers of the client in QA eee0d81d (PR #129), her changes on this branch (a new phase), a short note in this plan; then PR #132 for the review of the product owner. Not tried yet: the scroll of a references list that is longer than the screen.

**As of 2026-12-26**: Phases 100 and 110 done. Phase 120 is written in `src/tui.tsx` but not compiled yet: this computer has no TypeScript compiler, esbuild or Bun outside OpenCode, so the first compile is the try in OpenCode (Task 130.100). The command `/specvwr-raw` of the proof of concept is removed; the search text is the argument of `/specvwr` (the argument was the docs folder before). Next: Irene tries the prototype in `poc/try`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 10:12:53.000Z - PR #132 ready for review

All 11 CI checks pass. PR #132 is ready for the review of the product owner (decided by Irene).

#### 2026-12-27 10:10:41.000Z - Third try by Irene

Irene tried the changes of Phase 127 in OpenCode on Windows: all work. Home (the key "Pos1" on her Swiss keyboard) goes back to the table.

#### 2026-12-27 09:57:22.000Z - Changes after the session with the client

Irene decided that the prototype gets all changes of Tasks 127.110 to 127.160. The AI changed the code: pastel colours; an empty line between the docs; the trail with the type and the title; Home back to the table; labels "← n in  → n out" and "Keys ← → choose"; Backspace clears the search; three steps in the message when the folder is not found. Two new or changed unit tests; 66 pass. Not tried in OpenCode yet (Task 127.165).

#### 2026-12-27 09:33:29.000Z - Session with the client held; Phase 127

The client used the prototype in the session of 2026-12-27 (QA eee0d81d). Her answers became Phase 127: the colours, the space between the docs, the trail with titles, a key back to the table, labels for ← and →, the search field, and the text of mockup 5b; the wishes outside the prototype go to the product owner (Task 127.170).

#### 2026-12-27 08:53:59.000Z - Session moved to 2026-12-27

Decided by Irene: the session with the client is today, not on Mon 2026-12-28. The dates in this plan are changed.

#### 2026-12-26 22:10:50.000Z - Second try by Irene

After the changes of Phase 125, Irene tried again on Windows: the "You are here" line with the current step in yellow and "step n of n", the title bar with the coloured type, the separators, the references list with the headings in the title column and the complete note, the doc view with the wrapped text and the one-line bar with "…" at the edges (QA 04c20099, 22 references). Irene: "much easier" to orientate. The scrolling of the references list is not tried: the lists of the test (25 and 35 lines) fit on her screen.

#### 2026-12-26 21:53:55.000Z - First try by Irene

Irene tried the prototype in OpenCode 2.6.6 on Windows (`poc/try`), step by step. First start: the table needed two screen lines for each row (the table kept the space of the inner lines), so the search line and the footer were not visible; fixed with a table without frame and the page size for one line per row. Then all 11 steps worked: the table (112 of 112 docs, 10 warnings, colours), ↑ ↓ ← → and the cells, PgUp PgDn, the search (`table`: 10 docs), the references of QA 04c20099 (27 out, 5 missing on unmerged pull requests, 6 in), the doc view and opening a reference, the copy of the UUID (pasted in Notepad), Esc back to the table at the same position and cell, reading again when the view is opened again (read at 21:08:08, then 21:45:41 UTC, without a restart), and mockups 5a and 5b with a changed `poc/try/.env` (restored with git). Findings: Phase 125.

#### 2026-12-26 20:35:24.000Z - Created

Created at Irene's request. Decided by Irene on 2026-12-26: the scope (table, references, doc view, special states, simple search; no filter panel); the body as cleaned plain text; only the arrows, Enter and Esc.
