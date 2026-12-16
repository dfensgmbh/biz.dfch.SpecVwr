---
classification: null
created: '2026-12-16T18:39:21.467+01:00'
id: b048e07f-429c-4cbb-81f0-70080b62c52c
status: draft
type: txt
updated: '2026-12-16T18:53:15.368+01:00'
version: 1.0.0
---

# Proposal of the Criteria and Weights for the Weighted Scoring

<!-- Task 14 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g4.2, g4.3), feature feat-43-task-14-weighted-scoring, GitHub issue #43. Input for the session with the maintainer on Mon 2026-12-21; the decisions are recorded as DECs after the session. -->

Status: draft of 2026-12-16, reviewed by the project lead on 2026-12-16. This TXT gives the must criteria, the criteria, the weights and the scale for the weighted scoring (Nutzwertanalyse) of the variants for SpecVwr. The variants and their assessment are in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 (task 12); the measurements are in TXT 57546c95-4db4-4221-abaf-336607ce7b5e (task 13). The weights come from a talk of the project lead with the maintainer; the project lead did not send this TXT to him before the session.

## Method

1. At the start of the session, the maintainer confirms the must criteria and the criteria.
2. A variant that does not meet a must criterion is excluded and not scored.
3. All three groups (A, B, C) are scored, each on its own (decided by the project lead on 2026-12-16). Each remaining variant gets points for each criterion on the scale below.
4. The weighted sum of a variant is the sum of points × weight. The variant with the highest sum in a group is the result of the group.
5. Each group gets its own DEC with the scores (decided by the project lead on 2026-12-16): group A in DEC d2b567df-ca4d-499b-b1c5-b9420659df25 ("How SpecVwr Reads the SpecMgr Docs"), groups B and C in new DECs.

## Must Criteria

| Id | Must criterion | Source |
|---|---|---|
| M1 | All data stays on the local computer. | REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 |
| M2 | The docs index is in memory only and is never written to the disk. | Product owner, 2026-12-07 (project plan, update of 2026-12-07 16:30Z) |
| M3 | SpecVwr runs as an OpenCode v2 plugin on Windows and Linux. | DEC 1c383064-b767-4329-b02b-6ce2159da815; QA 850d1d09-40af-480b-b716-33295a157159, 0.0030 |
| M4 | No second SpecMgr instance; short calls of the specmgr CLI are acceptable. | QA 850d1d09-40af-480b-b716-33295a157159, 3.0060 |
| M5 | The first page within 20 seconds; search, filter and sort within 7 seconds. | REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ 10e41b79-c642-4adf-8fec-9f2060315680, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e |
| M6 | No Markdown injection in the table. | REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 |

Excluded before the scoring: A2 (M5: the check of 3,000 docs with `specmgr lint` takes about 296 s; no machine-readable output in specmgr 0.40.0) and C4 (M6).

## Criteria and Weights

The weights come from the talk of the project lead with the maintainer.

| Id | Criterion | What gets high points | Weight | Source |
|---|---|---|---|---|
| K1 | Maintainability | Little own code, few concepts, rules not kept twice | 20 % | GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9; QA 850d1d09-40af-480b-b716-33295a157159, 0.0030 |
| K2 | Functionality | Covers search, multi-column filter, sort, incoming references and the warnings without extra work | 30 % | REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62, REQ e5afbfa8-8c8b-4a58-a047-e17275703744 |
| K3 | Effort until the deadline | Little work and little risk to finish by 2027-02-20 | 15 % | QA 850d1d09-40af-480b-b716-33295a157159, 0.0030 |
| K4 | Dependencies and platform risk | Few dependencies; works the same on Windows and Linux without extra setup | 20 % | QA 850d1d09-40af-480b-b716-33295a157159, 0.0030; TXT 57546c95-4db4-4221-abaf-336607ce7b5e (Findings) |
| K5 | Performance reserve | Far below the limits of M5, also on Windows | 15 % | TXT 57546c95-4db4-4221-abaf-336607ce7b5e |

## Scale

| Points | Meaning |
|---|---|
| 5 | Very good: meets the criterion fully, no known risk |
| 4 | Good: meets the criterion, small risk |
| 3 | Satisfactory: meets the criterion with extra work or a known risk |
| 2 | Weak: meets the criterion only in part |
| 1 | Poor: hardly meets the criterion |

## Variants to Score

| Group | Variants | Main facts |
|---|---|---|
| A: read the docs | A1; A1 with A3 in the background | A1 parses 3,285 docs in about 190 ms (Windows) and 25 ms (WSL 2); the rules of specmgr exist twice. A3: one `specmgr lint` call takes about 5.4 s on Windows (12.5 s the first) and 1.3 s in WSL 2; needs `PYTHONUTF8=1`, the extra `[mcp]` and the right working folder. |
| B: docs index | B1; B2 | B1: build 4 to 10 ms, search 8 to 16 ms; own search code. B2: build 92 to 177 ms, search 2.5 to 6 ms; full-text search and queries from SQLite (`bun:sqlite`, part of the Bun runtime of OpenCode); SQL schema with the id and the language as the key. |
| C: TUI table | C1; C2; C3 | C1: TextTable has columns, widths, wrapping and coloured cells, but no selected row or paging, and no filter of escape sequences. C2: own table, more own code. C3: no real columns, one colour for each line. All need SpecVwr's own cleaning of each cell. |

## Scoring Sheet

One sheet for each group; the points are filled in with the maintainer. Weighted = points × the weight of the criterion (see "Criteria and Weights").

| Criterion | Variant 1 points | Variant 1 weighted | Variant 2 points | Variant 2 weighted | Variant 3 points | Variant 3 weighted |
|---|---|---|---|---|---|---|
| K1 | | | | | | |
| K2 | | | | | | |
| K3 | | | | | | |
| K4 | | | | | | |
| K5 | | | | | | |
| Sum | | | | | | |

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-16 17:52:53.000Z - Reviewed by the project lead

The project lead reviewed the draft: the weights come from her talk with the maintainer (K1 20 %, K2 30 %, K3 15 %, K4 20 %, K5 15 %); all three groups are scored; each group gets its own DEC; the TXT is not sent to the maintainer before the session. The weights are now in the criteria table only, the open points are in the method, and the scoring sheet has a column for the third variant of group C.

### 2026-12-16 17:39:00.000Z - Draft created

Draft of the must criteria, criteria, weights, scale and scoring sheet, from TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 and TXT 57546c95-4db4-4221-abaf-336607ce7b5e. To be reviewed by the project lead.
