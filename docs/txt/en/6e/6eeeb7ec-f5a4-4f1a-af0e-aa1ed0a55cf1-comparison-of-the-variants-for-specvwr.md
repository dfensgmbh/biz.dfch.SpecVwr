---
classification: null
created: '2026-12-14T21:55:11.452+01:00'
id: 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1
status: draft
type: txt
updated: '2026-12-14T21:56:04.042+01:00'
version: 1.0.0
---

# Comparison of the Variants for SpecVwr

<!-- Task 12 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK a3.3, a3.4, g4.1). DRAFT: facts and open points only; the assessment and the recommendation are TODO for the project lead. The proof of concept (task 13) measures the variants; the weighted scoring (task 14) decides with the maintainer (DEC d2b567df-ca4d-499b-b1c5-b9420659df25). -->

Status: draft of 2026-12-14. This TXT compares the variants of task 12 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): how SpecVwr reads the docs, how it keeps the docs index, and how it shows the table. It lists the potentials and the risks of each variant with their sources. The assessment and the recommendation are TODO.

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
- TODO (project lead): assessment.

### A2: Call the specmgr CLI

- Potentials: specmgr parses and validates with its own rules (DEC d2b567df-ca4d-499b-b1c5-b9420659df25).
- Risks: the specmgr CLI 0.40.0 has no command that gives the content of the docs in a machine-readable form; it has `lint` (valid or not, with the error), `req-parse` (one REQ, printed for the terminal) and `schema` (JSON Schema) (`specmgr --help`, 2026-12-14). One start takes about 3 s; `lint` takes about 0.1 s per doc, so a check of 3,000 docs at the start does not fit into 20 seconds (see above). `lint` 0.40.0 does not detect three kinds of invalid docs (feat-8).
- Open: would the maintainer add a command that prints all docs as JSON in one call? Then one call could replace the parsing in SpecVwr; task 13 would measure it.
- TODO (project lead): assessment.

### A3: Mixed

- A possible combination: SpecVwr parses the files itself for the table (A1), and calls `specmgr lint` only for one doc when the user opens it, or in the background. Not in the project plan; named here as an option.
- TODO (project lead): keep or drop.

## B: The Docs Index

### B1: Own Data Structures in Memory

- Potentials: no dependency; simple to test.
- Risks: SpecVwr must build the search, the multi-column filter, the sort and the incoming references itself (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62).
- TODO (project lead): assessment.

### B2: SQLite in Memory With Full-Text Search

- Potentials: search, filter and sort as queries; full-text search.
- Risks: a native dependency in an OpenCode plugin on Windows and Linux; which SQLite binding the runtime of OpenCode offers is not checked. The index must stay in memory (product owner, 2026-12-07).
- Open: which SQLite is available in the plugin runtime of OpenCode v2 without a native build? Task 13 checks it.
- TODO (project lead): assessment.

## C: The TUI Table

- Known: the TUI part of the plugin gets the data from the server part through RPC (`context.client.rpc`; research note of 2026-11-29, QA 850d1d09-40af-480b-b716-33295a157159, 3.0060).
- Open: which components the OpenCode v2 TUI offers for a table with paging, a selected row and colours, and whether a table must be built from lower-level components. Not checked yet; this is the first step of task 12 on 2026-12-15.
- Requirements for the table: two lines for each doc, warnings marked with ⚠, errors with ✖ (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, DEC f2633a37-873f-4ed7-b7d6-eb3d68986061); at least 113 columns and 19 rows (REQ a01a22dc-2a00-4301-b8ce-287302ffc76a); no Markdown injection in the cells (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
- TODO (project lead): variants and assessment.

## Questions for the Proof of Concept (Task 13)

1. How long does A1 take to parse 3,000 docs and to find the UUIDs in the free text, on Windows and Linux?
2. If the maintainer adds a JSON command to the specmgr CLI: how long does one call take for 3,000 docs?
3. B1 against B2: time to build the index, and time for a search, a filter and a sort with 3,000 docs.
4. How does the TUI table behave with 3,000 rows and with the injection cases of feat-8?

## Assessment and Recommendation

TODO (project lead).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-14 21:00:00.000Z - Draft created

Draft with the inputs, the first measurements and the open points; the assessment is open.
