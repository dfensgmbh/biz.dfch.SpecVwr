---
classification: null
created: '2026-12-21T13:43:40.140+01:00'
id: 04c20099-b200-46ad-a919-2e82f8b10f70
status: draft
type: qa
updated: '2026-12-24T19:14:09.583+01:00'
version: 1.0.0
---

# Meeting With the Product Owner 2026-12-21

## General

### Introduction

This QA holds the open points for the session of the project lead with the product owner (the specmgr maintainer, GitHub `dfch`) on Mon 2026-12-21: the weighted scoring of groups B and C (task 14 of the project plan, TXT b048e07f-429c-4cbb-81f0-70080b62c52c, PR #44), the choice of B1 or B2 for the docs index (task 16, TXT 30490230-e764-49f3-acf1-45e597223d25, PR #56) and the threat model (task 17, TXT 1d93c08a-effd-4bda-9277-385b80143147, PR #46). It also asks what the decision on spike A ("A1 light", PR #72, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc) changes for group A and for the threat model. GitHub issue #78, feature feat-78-meeting-2026-12-21.

Order of the session: first the scoring (0.0010 to 0.0040), because the result of group B decides the data model (1.0010); then the data model and the reader of spike B (1.0010 to 1.0040); then the threat model (6.0010 to 6.0040); last the branch protection (0.0050).

Each question gives the facts and a proposal. The answer is written below the question, in place of `TODO: answer pending`. A short answer ("as proposed", "no, because ...") is enough.

Task numbers are tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

The points in the scoring sheets of 0.0030 and 0.0040 come from the facts of the proof of concept (TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and of the assessment of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1); the project lead checked them and the proposals on 2026-12-21 and accepted them without changes. They are her proposal.

For information, no decision needed:

- PR #72 (spike A) is merged; task 45 is ticked. Decided by the product owner: no MCP Apps API; SpecVwr reads the files directly in the form "A1 light"; spike B (task 46, Tue 2026-12-22) builds and measures this reader.
- Task 42, first step: on 2026-12-21, the project lead showed the client the to-be process of the first version and the difference to the process of 2026-12-15; the client is happy with it as it is (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c; issue #76, draft PR #77).
- PR #18 (weekly report 2026-W51): the final burndown value of W51 is 29 (`dev` at f96e6be, the merge of PR #72); the pull request waits for the approval of the product owner.
- TXT 1d93c08a still says "low (open point Q3)" for T10, although question 3 was answered on 2026-12-18; the work unit of task 17 removes the note.

### Raw Requirements

None. The sources are named in each question.

## Elicitation Context

<!-- Audience: product owner; task 14 (PR #44), spike A (PR #72) -->

> **0.0010**: Is group A (how SpecVwr reads the docs) still scored, or does the decision on spike A decide it?
>
> Facts: the method scores group A after spikes A and B, for example on Wed 2026-12-23, with the variants A1 and "A1 with A3 in the background" (TXT b048e07f-429c-4cbb-81f0-70080b62c52c, Method, step 3; decided by the maintainer on 2026-12-20). A2 is excluded with specmgr 0.40.0. With the merge of PR #72, the product owner decided that SpecVwr reads the files directly, but only a fixed part of the format ("A1 light"), and that the schema is checked by specmgr; REQ e5afbfa8-8c8b-4a58-a047-e17275703744 lists the invalid docs that SpecVwr shows (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, Recommendation). A3 calls `specmgr lint` in the background for the doc that the user opened (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1); in production it needs a pinned specmgr installed beforehand (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080).
>
> Proposal: group A is decided by the decision on spike A and is not scored: DEC d2b567df-ca4d-499b-b1c5-b9420659df25 records "A1 light" with the reasons of spike A. A3 is not in the first version, because the schema check stays with specmgr. The scoring of group A on 2026-12-23 is dropped. Alternative: score A1 light against A1 light with A3 on 2026-12-23, after spike B.

TODO: answer pending

<!-- Audience: product owner; task 14 (PR #44), Method, step 1 -->

> **0.0020**: Do you confirm the must criteria M1 to M6 and the criteria K1 to K5 with their weights for groups B and C?
>
> Facts: M1 (data local), M2 (index in memory only), M3 (OpenCode v2 plugin on Windows and Linux), M4 (no second SpecMgr instance), M5 (20 s and 7 s), M6 (no Markdown injection); K1 maintainability 0.22, K2 functionality 0.34, K3 effort until the deadline 0.17, K4 dependencies and platform risk 0.22, K5 performance reserve 0.05 (TXT b048e07f-429c-4cbb-81f0-70080b62c52c; changed by the maintainer on 2026-12-17 and 2026-12-20). C4 is excluded before the scoring (Markdown injection). B1, B2 and C1 to C3 meet all must criteria (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
>
> Proposal: confirm them as they are.

TODO: answer pending

<!-- Audience: product owner; task 14 (PR #44), group B -->

> **0.0030**: Do you agree with the points for group B (docs index: B1 own data structures in memory, B2 SQLite in memory)?
>
> Facts: B1 builds the index with the incoming references in 4 to 10 ms and searches in 8 to 16 ms; SpecVwr writes its own search, filter and sort (TXT 57546c95-4db4-4221-abaf-336607ce7b5e; TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). B2 builds in 92 to 177 ms and searches in 2.5 to 6 ms; it needs `bun:sqlite`, which works only because OpenCode 2.5.1 runs plugins in Bun (a detail that the plugin API does not promise, K4; confirmed by the maintainer on 2026-12-20). The search must find a part of a word and ignore the case also for umlauts (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad): FTS5 with the default tokenizer finds only whole words and the start of a word; the `trigram` tokenizer is not checked in `bun:sqlite`; `LIKE` folds the case of ASCII letters only (TXT 30490230-e764-49f3-acf1-45e597223d25, B2). Not checked on 2026-12-21 either: Bun is not installed on the development computer outside OpenCode.
>
> Points proposed by the project lead (2026-12-21):
>
> | Criterion | Weight | B1 | B2 | Reason |
> |---|---|---|---|---|
> | K1 maintainability | 0.22 | 4 | 3 | B1: plain maps and one builder; the search code is own code. B2: SQL schema, import transaction and SQL queries in addition to the TypeScript code; the case folding for umlauts may still be needed in the code. |
> | K2 functionality | 0.34 | 5 | 3 | B1 covers search, filter, sort, incoming references and warnings (shown in the proof of concept). B2 meets the search of REQ 80be3836 only with extra work or an unchecked feature (trigram, case folding). |
> | K3 effort until the deadline | 0.17 | 4 | 3 | B1: own search and tests. B2: the schema, the import and a check of the search features in `bun:sqlite`. |
> | K4 dependencies and platform risk | 0.22 | 5 | 2 | B1: no dependency. B2: depends on `bun:sqlite`, a detail of the runtime of OpenCode. |
> | K5 performance reserve | 0.05 | 5 | 5 | Both are more than 400 times below the 7 s. |
> | Weighted sum | | 4.61 | 2.88 | |
>
> Sensitivity (each weight +0.05 and -0.05, the others in proportion): B1 between 4.57 and 4.65, B2 between 2.77 and 2.99; the result does not change. The difference is more than the tie threshold of 0.2.
>
> Proposal: B1; a new DEC for group B records the scores.

TODO: answer pending

<!-- Audience: product owner; task 14 (PR #44), group C -->

> **0.0040**: Do you agree with the points for group C (TUI table: C1 OpenTUI TextTable, C2 own table from boxes and texts, C3 OpenTUI Select or `ui.dialog.select`)?
>
> Facts: C1 has columns, column widths, wrapping and a colour for each cell, but no selected row, no paging and no filter of escape sequences; SpecVwr adds the selected row, the paging and the cleaning of each cell. C2: SpecVwr builds all of it and tests it. C3: no real columns (values padded in one string) and one colour for each line. All need SpecVwr's own cleaning of each cell (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, section C; TXT 57546c95-4db4-4221-abaf-336607ce7b5e, edge case `inj-title`). K5 does not separate the variants of group C (TXT b048e07f-429c-4cbb-81f0-70080b62c52c).
>
> Points proposed by the project lead (2026-12-21):
>
> | Criterion | Weight | C1 | C2 | C3 | Reason |
> |---|---|---|---|---|---|
> | K1 maintainability | 0.22 | 4 | 2 | 3 | C1: own code only for the selected row and the paging. C2: the most own code. C3: little code, but the padding of the columns is a workaround. |
> | K2 functionality | 0.34 | 4 | 4 | 2 | C1 and C2 can show real columns and a colour for ⚠ and ✖ in each cell. C3 has no real columns and one colour for each line. |
> | K3 effort until the deadline | 0.17 | 4 | 2 | 3 | C2 builds and tests the whole table. |
> | K4 dependencies and platform risk | 0.22 | 4 | 4 | 4 | All use OpenTUI, which the TUI part needs anyway; C1 also depends on the API of TextTable, a small risk inside the same library. |
> | K5 performance reserve | 0.05 | 5 | 5 | 5 | Does not separate. |
> | Weighted sum | | 4.05 | 3.27 | 2.98 | |
>
> Sensitivity: C1 between 4.00 and 4.10, C2 between 3.18 and 3.36, C3 between 2.87 and 3.09; the result does not change.
>
> Proposal: C1 with SpecVwr's own cleaning of each cell; C2 stays the fallback; a new DEC for group C records the scores.

TODO: answer pending

<!-- Audience: product owner; branch protection of `dev` and `main` (added by the project lead on 2026-12-21) -->

> **0.0050**: Do we turn on branch protection for `dev` and `main` now, and with which rules?
>
> Facts: `dev` and `main` are not protected (GitHub API: "Branch not protected"; no rulesets), the repository is public. AGENTS.md says "never commit or push directly to `dev`", but nothing enforces it. The CI gates run on each pull request and each push to `dev` and `main` (PR #16, merged by the product owner as code owner on 2026-12-15); the plan of 2026-12-13 was to agree on branch protection after that merge. CODEOWNERS (issue #68, PR #73, 2026-12-20): the review of the code owner is required only once branch protection requires it; the product owner asked to consider a second code owner, so that a change of the code owner can get a code-owner approval when branch protection is turned on (issue #68), and decides it together with branch protection. RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer): pull requests waited three to four days in W51.
>
> Options: (A) protect `dev` and `main` now: pull request required, CI checks required, review of a code owner required; (B) protect now with pull request and CI checks required, and the review of a code owner only when a second code owner is chosen; (C) not now; decide at the checkpoint at the end of P1 (task 42, 2026-12-31).
>
> Proposal: B. It enforces the rule of AGENTS.md and the gates at once, without making the only reviewer a hard block (RSK 4d714447); A follows with the second code owner.

TODO: answer pending

## Functional Suitability

<!-- Audience: product owner; task 16 (PR #56) -->

> **1.0010**: Does the docs index use B1 or B2?
>
> Facts: only this choice is open in TXT 30490230-e764-49f3-acf1-45e597223d25; the product owner answered its open questions 1 to 5 on 2026-12-20. The logical model (Doc, Variant, Reference, Finding) is the same for B1 and B2. The choice follows from the scoring of group B (0.0030).
>
> Proposal: B1, as the result of 0.0030. TXT 30490230 keeps the section of B2 as the variant that was not chosen, with the reason, and the risk of B2 for the search is not checked further.

TODO: answer pending

<!-- Audience: product owner; task 46 (spike B, PR #88), task 26 -->

> **1.0020**: Is `<TYPE>` followed by a line break and the UUID a typed reference?
>
> Facts: REQ 87389da8-30de-42ef-929c-1fac77c9dea4 says that `<TYPE> <uuid>` is a typed reference, but not whether the space can be a line break. In the docs of this repository, 292 typed references in 54 docs have a line break between the type and the UUID, because the paragraphs are hard-wrapped (spike B, TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 9). In Markdown, a line break in a paragraph counts as a space. The reader of the proof of concept finds them as untyped references.
>
> Options: (A) yes: a line break in a paragraph counts as a space, and the server part (task 26) finds the typed reference across the line break; REQ 87389da8 gets a note. (B) no: only a space on the same line; the docs keep the type and the UUID on one line.
>
> Proposal: A. The docs are hard-wrapped, and option B would mean changing 54 docs and watching for it in every new doc.

TODO: answer pending

<!-- Audience: product owner; task 46 (spike B, PR #88), finding 4 -->

> **1.0030**: Is an SVG file without specmgr metadata a doc?
>
> Facts: the rendered diagrams in `docs/img/*.svg` have a file name that starts with a UUID but no `<metadata id="specmgr">` (they are made by `scripts/render-diagrams.sh`, AGENTS.md). REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3 says that the frontmatter of an SVG doc is inside the `.svg` file; REQ e5afbfa8-8c8b-4a58-a047-e17275703744 says that a file without frontmatter is an invalid doc, and answer 1.0050 of QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d says that a doc outside the folder layout gets a row with a warning. Under these rules, the docs of this repository get 13 rows with warnings for the rendered diagrams. The reader of spike B treats an SVG without specmgr metadata as not a doc (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 4); this rule is a proposal of the spike.
>
> Options: (A) an `.svg` file without specmgr metadata is not a doc and gets no row; REQ e5afbfa8 gets a note. (B) it is an invalid doc and gets a row with a warning, as the REQs say now.
>
> Proposal: A. The rendered diagrams are not docs, and the warnings would show in every repository that follows the diagram rule of AGENTS.md.

TODO: answer pending

<!-- Audience: product owner; task 46 (spike B, PR #88), finding 5 -->

> **1.0040**: Is an unsupported format version a warning of one doc or an error of the setup?
>
> Facts: REQ e5afbfa8-8c8b-4a58-a047-e17275703744 (changed by the product owner on 2026-12-20) lists "the format version (`version`) is not a supported one" as a problem of one doc, which gets a warning (⚠). REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd says that SpecVwr shows an error (✖) when "the docs have a format version that SpecVwr does not support", and that problems with single docs stay warnings. The setup case `unsupported-version` of the test set expects the error. The reader of spike B gives the warning (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 5).
>
> Options: (A) a doc with an unsupported version gets a warning; the error of REQ 31d2ae86 is shown only when no doc in the folder has a supported version; REQ 31d2ae86 says so. (B) any doc with an unsupported version is an error of the setup; REQ e5afbfa8 drops the item. (C) only warnings; REQ 31d2ae86 drops the format version.
>
> Proposal: A. It keeps the other docs visible (REQ e5afbfa8) and keeps the error for a folder that SpecVwr cannot read at all.

TODO: answer pending

## Performance Efficiency

## Compatibility

## Interaction Capability

## Reliability

## Security

<!-- Audience: product owner; task 17 (PR #46) -->

> **6.0010**: Do you accept the remaining risks of the new threats T17 to T22?
>
> Facts: the product owner added T17 to T22 on 2026-12-20 from his points of QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080; their remaining risks are proposals for this session (TXT 1d93c08a-effd-4bda-9277-385b80143147, update of 2026-12-20). Proposed: T17 (log server from `.env`) low, T18 (`SPECVWR_LOG_DIR` from `.env`) low, T19 (another account reaches the OpenCode server) low, T20 (remote images and PlantUML URLs) low, T21 (many `specmgr lint` calls) low, T22 (output of specmgr and error messages) low.
>
> Proposal: accept all six as low.

TODO: answer pending

<!-- Audience: product owner; task 17 (PR #46), spike A (PR #72) -->

> **6.0020**: What does the decision on spike A change in the threat model?
>
> Facts: the scope of TXT 1d93c08a-effd-4bda-9277-385b80143147 says that the model gets an element for the SpecMgr MCP server if SpecVwr calls it; with "A1 light", SpecVwr does not call it (PR #72). E5 (the specmgr CLI call, A3) is the source of T09, T21 and part of T22, of the new REQ for the specmgr call and of the RSK candidate T09.
>
> Proposal: (1) no new element; the scope says that SpecVwr does not call the MCP server (PR #72). (2) If A3 is not in the first version (0.0010): E5, T09 and T21 move to a section "Not in the first version", T22 keeps only the error messages, and the REQ for the specmgr call is not written.

TODO: answer pending

<!-- Audience: product owner; task 17 (PR #46), Proposed Changes of the REQ Artifacts -->

> **6.0030**: Do you agree with the proposed changes of the REQ artifacts?
>
> Facts: TXT 1d93c08a-effd-4bda-9277-385b80143147, section "Proposed Changes of the REQ Artifacts": REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 (the table cells, the characters that are removed, links, raw Markdown, the mark for a changed value; no remote resource, T20; the output of specmgr and error messages, T22); REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0 or a new REQ (no doc content in the logs, T13, T14); REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b (TLS, switch and address not from `.env`, T15, T17); REQ 83ba66d1-a64a-4537-96b7-93f862930d1b (`SPECVWR_LOG_DIR` not from `.env`, T18); a new REQ for the safe parsing of the frontmatter (T05); a new REQ for the specmgr call (T09, T21), only if A3 stays.
>
> Proposal: as listed, without the REQ for the specmgr call if A3 is not in the first version; the changes are made in Phase 300 of feat-45 and reviewed in its pull request.

TODO: answer pending

<!-- Audience: product owner; task 17 (PR #46), RSK candidates -->

> **6.0040**: Which threats become RSK artifacts?
>
> Facts: T09 (the specmgr call runs another program) and T11 (supply chain of the package and its dependencies) have the remaining risk medium; the product owner decided on 2026-12-20 that both become RSKs in Phase 300 (TXT 1d93c08a-effd-4bda-9277-385b80143147, update of 2026-12-20).
>
> Proposal: T11 becomes an RSK; T09 only if A3 stays in the first version (0.0010, 6.0020).

TODO: answer pending

## Maintainability

## Flexibility

## Safety

## More Information

The answers are recorded in the documents that they change, in the work units of their tasks: the scoring and the DECs of groups A, B and C (feat-43-task-14-weighted-scoring, PR #44), the data model (feat-55-task-16-data-model, PR #56) and the threat model with its REQs and RSKs (feat-45-task-17-threat-model, PR #46). This QA records only the questions and the answers (feature feat-78-meeting-2026-12-21, GitHub issue #78).
