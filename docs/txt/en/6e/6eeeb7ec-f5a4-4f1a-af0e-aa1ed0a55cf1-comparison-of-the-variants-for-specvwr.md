---
classification: null
created: '2026-12-14T21:55:11.452+01:00'
id: 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1
status: draft
type: txt
updated: '2026-12-17T15:35:29.815+01:00'
version: 1.0.0
---

# Comparison of the Variants for SpecVwr

<!-- Task 12 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK a3.3, a3.4, g4.1). Facts, the assessment of the project lead (2026-12-16) and her recommendation. The proof of concept (task 13) measures the variants; the weighted scoring (task 14) decides with the maintainer (DEC d2b567df-ca4d-499b-b1c5-b9420659df25). -->

Status: draft of 2026-12-14, section C researched on 2026-12-15, all variants assessed on 2026-12-16. This TXT compares the variants of task 12 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): how SpecVwr reads the docs, how it keeps the docs index, and how it shows the table. It lists the potentials and the risks of each variant with their sources, the assessment of the project lead and her recommendation.

## Inputs

- Requirements: the first page within 20 seconds (REQ 316a93c5-4a82-4ebf-8937-36d731c36924); each next and previous page within 7 seconds (REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e); search, filter and sort within 7 seconds (REQ 10e41b79-c642-4adf-8fec-9f2060315680); a warning for an invalid doc (REQ e5afbfa8-8c8b-4a58-a047-e17275703744) and for a missing referenced doc (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937); incoming references (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62); do not change the docs (REQ c2f70569-d631-49ed-8d81-060b5e4334f4); all data on the local computer (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).
- Constraints: no second SpecMgr instance; short calls of the specmgr CLI are acceptable; Python is always available (QA 850d1d09-40af-480b-b716-33295a157159, 3.0060). The index is in memory only and is never written to the disk (product owner, 2026-12-07; project plan, task 12). SpecVwr is an OpenCode v2 plugin (DEC 1c383064-b767-4329-b02b-6ce2159da815); its server part can give data to its TUI part through RPC (QA 850d1d09-40af-480b-b716-33295a157159, research note of 2026-11-29 under 3.0060).
- Data: the analysis of the docs folder of this repository (TXT d11e959d-9b19-4147-974f-eb2d8966d910): 537 of 656 references are in the free text; the largest doc has 61,430 bytes and 1,147 lines. The test set of feat-8 (`tests/fixtures/reference-docs/`, GitHub issue #8): 45 edge cases and a large set of 3,000 generated docs.

## Measurements of 2026-12-14

First numbers on the development computer (Windows 11, specmgr 0.40.0 through `uvx`), with the large set of feat-8 (3,000 docs, seed 42). They are not the measurement of task 13.

| What | Time |
|---|---|
| One start of the specmgr CLI (`specmgr version`) | 3.0 s |
| `specmgr lint` over the 3,000 docs (20 calls of 150 files) | 296 s, about 0.1 s per doc |
| Read the 2,940 Markdown files from the disk (Python, no parsing) | 0.38 s |

## A: How SpecVwr Reads the Docs

### A1: Parse the Markdown Files in SpecVwr

- Potentials: no extra process; reading the files is fast (0.38 s for 2,940 files, see above); SpecVwr can detect the problems that `specmgr lint` 0.40.0 does not detect (no frontmatter, no id, id differs from the file name; feat-8, `CASES.md`).
- Risks: SpecVwr must copy the parse and validation rules of specmgr in TypeScript and keep them up to date (DEC d2b567df-ca4d-499b-b1c5-b9420659df25); the format version decides which rules apply (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd).
- Assessment (project lead, 2026-12-16): suitable. A1 is the only variant that reaches the 20 seconds with the specmgr of today. The main risk is the maintenance, because the rules exist twice. It is acceptable, because the specmgr format is stable (QA 850d1d09-40af-480b-b716-33295a157159, 3.0020) and the test set of feat-8 detects a deviation. The proof of concept measured A1 for the parsing only (id, type, status, title, UUIDs in the free text); the validation and the structured references are not measured (TXT 57546c95-4db4-4221-abaf-336607ce7b5e, Limits of the Measurements). To find a drift from the rules of specmgr, SpecVwr needs a conformance test in P2 that compares its result with specmgr as the reference (`specmgr lint`, or the JSON output if the spike leads to one) (review of the product owner, 2026-12-17). SpecVwr checks the format version of a doc (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd) and shows an error for an unknown version, instead of guessing.

### A2: Call the specmgr CLI

- Potentials: specmgr parses and validates with its own rules (DEC d2b567df-ca4d-499b-b1c5-b9420659df25).
- Risks: the specmgr CLI 0.40.0 has no command that gives the content of the docs in a machine-readable form; it has `lint` (valid or not, with the error), `req-parse` (one REQ, printed for the terminal) and `schema` (JSON Schema) (`specmgr --help`, 2026-12-14). One start takes about 3 s; `lint` takes about 0.1 s per doc, so a check of 3,000 docs at the start does not fit into 20 seconds (see above). `lint` 0.40.0 does not detect three kinds of invalid docs (feat-8).
- Asked: would the maintainer add a command that prints all docs as JSON in one call? Then one call could replace the parsing in SpecVwr. Answer of the maintainer (2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 3.0010): not decided; a spike in specmgr finds out first how a JSON output works best (dfch/biz.dfch.SpecMgr#310). GitHub issue #37 stays open until then.
- Assessment (project lead, 2026-12-16): not suitable as the only way to read the docs with specmgr 0.40.0: there is no machine-readable output, and the check takes about 15 times longer than the 20 seconds allow. This assessment rests on the first numbers of 2026-12-14 (above; the options of the generator are not recorded), not on a measurement of task 13: the proof of concept did not measure A2, because of the schedule (GitHub issue #5). The result is clear enough for this decision (about 15 times the limit), but it is a decision on preliminary data. A2 becomes an option again only if the spike of the maintainer leads to a command that gives all docs as JSON in one call; then it is measured again. Until then, A2 is not followed further, and the proof of concept does not measure it (P1 schedule check, GitHub issue #5). The question to the maintainer is in GitHub issue #37 (https://github.com/dfensgmbh/biz.dfch.SpecVwr/issues/37#issuecomment-7772265038).

### A3: Mixed

- A possible combination: SpecVwr parses the files itself for the table (A1), and calls `specmgr lint` only for one doc when the user opens it, or in the background. Not in the project plan; named here as an option.
- Kept by the project lead on 2026-12-15: task 13 also measures one `specmgr lint` call when a doc is opened.
- Assessment (project lead, 2026-12-16): suitable only in the background: SpecVwr shows the doc at once (A1) and adds the result of `specmgr lint` as a warning when it arrives. Waiting for lint before the doc is shown is not acceptable: one call takes about 1.3 s in WSL 2 and about 5.4 s on Windows, the first call 12.5 s (TXT 57546c95-4db4-4221-abaf-336607ce7b5e). Because of the extra setup on Windows (`PYTHONUTF8=1`, the extra `[mcp]`, the working folder), A3 is optional for the first version.

## B: The Docs Index

### B1: Own Data Structures in Memory

- Potentials: no dependency; simple to test.
- Risks: SpecVwr must build the search, the multi-column filter, the sort and the incoming references itself (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62).
- Assessment (project lead, 2026-12-16): suitable. Far below the limits: build 4 to 10 ms, search 8 to 16 ms, filter and sort under 4 ms with 3,285 docs (TXT 57546c95-4db4-4221-abaf-336607ce7b5e), more than 400 times faster than the 7 seconds. Simplest to maintain (GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9). SpecVwr must write and test its own search.

### B2: SQLite in Memory With Full-Text Search

- Potentials: search, filter and sort as queries; full-text search.
- Risks: a native dependency in an OpenCode plugin on Windows and Linux; which SQLite binding the runtime of OpenCode offers was not checked before task 13. The index must stay in memory (product owner, 2026-12-07).
- Answered by task 13: which SQLite is available in the plugin runtime of OpenCode v2 without a native build? `bun:sqlite` (see the assessment).
- Assessment (project lead, 2026-12-16): suitable. Also far below the limits: build 92 to 177 ms, search 2.5 to 6 ms (TXT 57546c95-4db4-4221-abaf-336607ce7b5e); full-text search and queries come with SQLite. The open point is answered: `bun:sqlite` is part of the Bun runtime of OpenCode and works in the plugin on Windows and Linux without a native build. Risk: SpecVwr depends on the Bun runtime of OpenCode; if OpenCode changes it, the index must change. More code concepts (SQL schema, with the id and the language as the key) than B1.

## C: The TUI Table

- Known: the TUI part of the plugin gets the data from the server part through RPC (`context.client.rpc`; research note of 2026-11-29, QA 850d1d09-40af-480b-b716-33295a157159, 3.0060).
- Requirements for the table: two lines for each doc, warnings marked with ⚠, errors with ✖ (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, DEC f2633a37-873f-4ed7-b7d6-eb3d68986061); at least 113 columns and 19 rows (REQ a01a22dc-2a00-4301-b8ce-287302ffc76a); no Markdown injection in the cells (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
- Sources (research of 2026-12-15): the TUI plugin API of OpenCode, `packages/plugin/src/tui/context.ts` in [anomalyco/opencode 25b19ca](https://github.com/anomalyco/opencode/blob/25b19ca9a3cf66ab8db3b3b444260a538d41db6e/packages/plugin/src/tui/context.ts) (branch `dev`, plugin package 2.5.1); OpenCode pins OpenTUI 0.9.13 and Solid 1.9.17 (`package.json`, catalog); the OpenTUI components in [anomalyco/opentui v0.9.13](https://github.com/anomalyco/opentui/tree/v0.9.13/packages/core/src/renderables) and the OpenTUI documentation (`packages/web/src/content/docs/`, `main` at 514532a).
- The plugin API has no table component. A TUI plugin draws its own user interface with OpenTUI and Solid JSX (`@opentui/core`, `@opentui/solid`). It can show it as its own page (`ui.router.register`, route type `plugin`), in the session panel (`ui.panel.open`, as a panel or full screen; the slot gives the width), or as a dialog (`ui.dialog.show`). It gets keys through `keymap.layer`, the colours of the theme through `theme`, and it can keep state in memory only (`storage.memory`, gone when the TUI stops).
- The host has a ready list dialog: `ui.dialog.select` with options (title, description, footer, category) and actions on keys. It has no columns.

### C1: OpenTUI TextTable

- Potentials: a component of OpenTUI for tables (`TextTableRenderable`, in 0.9.13): columns with a width from the content or the full width, wrap or no wrap, borders, padding, and styled cells (for example a colour for ⚠ and ✖). The cells are styled text (`TextChunk`), not Markdown; for Markdown source the documentation names the Markdown component.
- Risks: no selected row, no keyboard navigation and no paging; "selection" means selecting text with the mouse. SpecVwr must mark the selected row itself (for example with a background colour) and change the content for each page. Not available as a Solid element: SpecVwr must register it with `extend()` (`@opentui/solid`); Solid gives the constructor only the id and sets the other values as properties afterwards. Two lines for each doc: two table rows for each doc, or one row with wrapped text.
- Answered by task 13: does `TextTable` remove control characters and escape sequences from a cell? No: the title of the edge case `inj-title` reaches the terminal with its escape sequence (TXT 57546c95-4db4-4221-abaf-336607ce7b5e), so SpecVwr cleans each cell itself.
- Assessment (project lead, 2026-12-15): the best of C1 to C3. Reason: TextTable already does the columns, the column widths, the wrapping and the coloured cells; with C2, SpecVwr must build all of that and test it, with C1 it only adds the selected row and the paging. C3 has no columns: SpecVwr would have to pad all values to fixed widths in one string, and each line has only one colour; C1 shows real columns, and each cell can have its own colour for ⚠ and ✖. Open on 2026-12-15: it was not known whether TextTable removes control characters from a cell. Task 13 showed that it does not; C1 stays the choice, with SpecVwr's own cleaning of each cell, and C2 stays the fallback (see Assessment and Recommendation).

### C2: Own Table From Boxes and Texts

- Potentials: `<box>` and `<text>` are Solid elements without registration. SpecVwr controls everything: two lines for each doc, the selected row, paging, column widths and cutting of long values. Only the rows of one page are drawn (19 rows, so about 9 docs).
- Risks: more own code: column widths, cutting with an ellipsis, wide characters (for example CJK and emoji in titles), and the tests for them.
- Assessment (project lead, 2026-12-15): not chosen: more own code than C1 (see C1).

### C3: OpenTUI Select or the Host Dialog `ui.dialog.select`

- Potentials: a ready list with keyboard selection. Each option of `Select` has a name and a description, so two lines for each doc; colours for the selected item; scroll indicator. The host dialog adds actions on keys.
- Risks: no columns; SpecVwr must pad the values to fixed widths in one string. One colour for each line, not for each cell; the symbols ⚠ and ✖ work without colour (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061). `ui.dialog.select` is a dialog (medium, large or extra large), not a page of its own.
- Assessment (project lead, 2026-12-15): not chosen: no real columns and one colour for each line (see C1).

### C4: Markdown Table

- Named for completeness: the Markdown component of OpenTUI can show a Markdown table.
- Risks: the values of the docs would become Markdown source, which is the Markdown injection that REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 excludes; every value would have to be escaped.
- Dropped by the project lead on 2026-12-15 because of the Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65); not part of the assessment.

## Questions for the Proof of Concept (Task 13)

1. How long does A1 take to parse 3,000 docs and to find the UUIDs in the free text, on Windows and Linux?
2. If the maintainer adds a JSON command to the specmgr CLI: how long does one call take for 3,000 docs?
3. A3: how long does one `specmgr lint` call take for one doc when the user opens it, on Windows and Linux?
4. B1 against B2: time to build the index, and time for a search, a filter and a sort with 3,000 docs.
5. How does the TUI table behave with 3,000 rows and with the injection cases of feat-8? For the chosen variant of C: the time to show the next page, and whether control characters and escape sequences in a value reach the terminal.

## Assessment and Recommendation

Recommendation of the project lead (2026-12-16), as input for the weighted scoring with the maintainer (task 14, DEC d2b567df-ca4d-499b-b1c5-b9420659df25):

- A (read the docs): A1; A3 optional, in the background only. A2 is not suitable with specmgr 0.40.0 (question to the maintainer in GitHub issue #37).
- B (docs index): B1 and B2 are both suitable; the weighted scoring with the maintainer on 2026-12-21 decides.
- C (TUI table): C1 with SpecVwr's own cleaning of each cell (the proof of concept showed that TextTable does not filter escape sequences, TXT 57546c95-4db4-4221-abaf-336607ce7b5e); C2 stays the fallback.

The measurements of the proof of concept (task 13) are in TXT 57546c95-4db4-4221-abaf-336607ce7b5e.

The diagram shows the variants of the three questions with the assessment of the project lead. The text of each box gives the result, so the diagram can be read without the colours.

```plantuml
@startwbs
title Variants for SpecVwr: Assessment of the Project Lead (2026-12-16)
<style>
wbsDiagram {
  node {
    MaximumWidth 260
  }
}
</style>
* SpecVwr\n(OpenCode 2 plugin)
** A: How SpecVwr reads the docs
***[#PaleGreen] A1: parse the Markdown files in SpecVwr\n<b>recommended</b>\nreaches the 20 s: parse 3,285 docs in about 190 ms (Windows)
***[#Moccasin] A3: mixed, A1 and specmgr lint\n<b>optional, in the background only</b>\none lint call takes 1.3 s (WSL 2) to 5.4 s (Windows)\nin production: a pinned specmgr installed beforehand\n(no download through uvx)
***[#LightSalmon] A2: call the specmgr CLI\n<b>not suitable with specmgr 0.40.0</b>\nno JSON output; lint of 3,000 docs takes 296 s\n(first numbers of 2026-12-14; issue #37)\nassessed again after the spike dfch/biz.dfch.SpecMgr#310
** B: The docs index
***[#LightGreen] B1: own data structures in memory\n<b>suitable</b>\nbuild 4 to 10 ms, search 8 to 16 ms
***[#LightGreen] B2: SQLite in memory (bun:sqlite, FTS5)\n<b>suitable</b>\nbuild 92 to 177 ms, search 2.5 to 6 ms
***[#White] B1 or B2:\n<b>the weighted scoring decides (2026-12-21)</b>
** C: The TUI table
***[#PaleGreen] C1: OpenTUI TextTable\n<b>recommended</b>\nwith own cleaning of each cell
***[#Moccasin] C2: own table from boxes and texts\n<b>fallback</b>\nmore own code than C1
***[#LightGray] C3: OpenTUI Select or ui.dialog.select\n<b>not chosen</b>\nno columns, one colour for each line
***[#LightSalmon] C4: Markdown table\n<b>dropped</b>\nMarkdown injection (REQ 6d2bb968)
legend right
  Green: recommended or suitable
  Yellow: optional or fallback
  Grey: not chosen
  Red: not suitable or dropped
endlegend
@endwbs
```

![Variants for SpecVwr: assessment of the project lead](../../../img/6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1-comparison-of-the-variants-for-specvwr.svg)

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-17 14:35:00.000Z - Diagram: A2 and A3 after the review

Changed by the product owner in the review of PR #52: the box A2 says that A2 is assessed again after the spike dfch/biz.dfch.SpecMgr#310 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 3.0010); the box A3 says that in production SpecVwr needs a pinned specmgr installed beforehand, because the network is isolated and `uvx` cannot download (product owner, 2026-12-17; TXT 1d93c08a-effd-4bda-9277-385b80143147).

### 2026-12-17 12:30:00.000Z - Diagram of the assessment

A PlantUML diagram shows the variants A1 to C4 with the assessment of the project lead and the main numbers; no assessment is changed (feat-51-task-12-diagram-of-the-variants, GitHub issue #51).

### 2026-12-17 11:57:00.000Z - Review of the product owner

Changed by the product owner after the review of PR #40 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0110 and 3.0010): the answer of the maintainer on the JSON command (a spike first, dfch/biz.dfch.SpecMgr#310); A2 is rejected on preliminary data and for the schedule; A1 is measured for the parsing only, and a conformance test with specmgr as the reference is needed; the open points of B2 and C1 that task 13 answered are marked as answered. The assessments do not change.

### 2026-12-16 16:06:53.000Z - A3, B1 and B2 assessed, recommendation

The project lead assessed A3 (background only, optional), B1 and B2 (both suitable) with the measurements of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and wrote the recommendation: A1, the scoring decides B, C1 with own cleaning of the cells.

### 2026-12-16 13:26:00.000Z - A1 and A2 assessed

The project lead assessed A1 (suitable) and A2 (not suitable with specmgr 0.40.0) in the time box of the P1 schedule check (GitHub issue #5). The maintainer is asked in GitHub issue #37 whether he adds a JSON command to the specmgr CLI. A3, B1 and B2 follow after the proof of concept (task 13).

### 2026-12-15 18:45:00.000Z - Variant C4 dropped

The project lead dropped C4 (Markdown table) on 2026-12-15 because of the Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65). C1 to C3 stay for the assessment; the project lead assesses C1 as the best of them (less own code than C2, real columns unlike C3; see C1). The project lead keeps A3 (mixed); question 3 for task 13 measures it. Questions 4 and 5 were 3 and 4 before.

### 2026-12-15 18:30:00.000Z - Section C researched

Researched the TUI plugin API of OpenCode and the components of OpenTUI 0.9.13 (sources in section C): the plugin API has no table component. Added the variants C1 (OpenTUI TextTable), C2 (own table from boxes and texts), C3 (Select or the host dialog) and C4 (Markdown table) with potentials and risks, and extended question 4 for task 13. The assessment and the recommendation are open.

### 2026-12-14 21:00:00.000Z - Draft created

Draft with the inputs, the first measurements and the open points; the assessment is open.
