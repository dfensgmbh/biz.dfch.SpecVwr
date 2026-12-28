---
classification: null
created: '2026-12-16T18:39:21.467+01:00'
id: b048e07f-429c-4cbb-81f0-70080b62c52c
status: draft
type: txt
updated: '2026-12-26T11:38:23.494+01:00'
version: 1.0.0
---

# Proposal of the Criteria and Weights for the Weighted Scoring

<!-- Task 14 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g4.2, g4.3), feature feat-43-task-14-weighted-scoring, GitHub issue #43. Input for the session with the maintainer on Mon 2026-12-21; the decisions are recorded as DECs after the session. -->

Status: draft of 2026-12-16, reviewed by the project lead on 2026-12-16, changed by the maintainer on 2026-12-17 and 2026-12-20 (see Updates). Scored on 2026-12-25: the product owner (the maintainer) accepted the points of the project lead for groups B and C in writing and decided that group A is not scored (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 to 0.0040); the results are in DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (A), DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C). This TXT gives the must criteria, the criteria, the weights and the scale for the weighted scoring (Nutzwertanalyse) of the variants for SpecVwr. The variants and their assessment are in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 (task 12); the measurements are in TXT 57546c95-4db4-4221-abaf-336607ce7b5e (task 13). The weights come from a talk of the project lead with the maintainer.

## Method

1. At the start of the session, the maintainer confirms the must criteria and the criteria.
2. A variant that does not meet a must criterion is excluded and not scored.
3. All three groups (A, B, C) are scored, each on its own (decided by the project lead on 2026-12-16). Groups B and C are scored in the session on Mon 2026-12-21; group A is scored after spike A (task 45 of the project plan, 2026-12-21) and spike B (task 46, 2026-12-22), for example on Wed 2026-12-23, because both can change the facts of group A (decided by the maintainer on 2026-12-20). Each remaining variant gets points for each criterion on the scale below. Changed on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 to 0.0040): group A is not scored, because the decision on spike A ("A1 light") decides it; A2 stays excluded, and A3 moves to Vnext. Groups B and C were scored in writing: the project lead proposed the points on 2026-12-21, and the product owner accepted them on 2026-12-25.
4. The weighted sum of a variant is the sum of points × weight, with the weight as a fraction (0.22 for 22 %), so that a sum is between 1.00 and 5.00, like the scale (decided by the maintainer on 2026-12-20). The variant with the highest sum in a group is the result of the group.
5. Each group gets its own DEC with the scores (decided by the project lead on 2026-12-16): group A in DEC d2b567df-ca4d-499b-b1c5-b9420659df25 ("How SpecVwr Reads the SpecMgr Docs"), groups B and C in new DECs: DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f ("How SpecVwr Keeps the Docs Index in Memory") and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 ("How SpecVwr Shows the Table in the TUI").

## Must Criteria

| Id | Must criterion | Source |
|---|---|---|
| M1 | All data stays on the local computer. | REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 |
| M2 | The docs index is in memory only and is never written to the disk. | Product owner, 2026-12-07 (project plan, update of 2026-12-07 16:30Z) |
| M3 | SpecVwr runs as an OpenCode v2 plugin on Windows and Linux. | DEC 1c383064-b767-4329-b02b-6ce2159da815; QA 850d1d09-40af-480b-b716-33295a157159, 0.0030 |
| M4 | No second SpecMgr instance; short calls of the specmgr CLI are acceptable. | QA 850d1d09-40af-480b-b716-33295a157159, 3.0060 |
| M5 | The first page within 20 seconds; search, filter, sort and each next and previous page within 7 seconds. | REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ 10e41b79-c642-4adf-8fec-9f2060315680, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e |
| M6 | No Markdown injection in the table. | REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 |

Excluded before the scoring:

- A2, with specmgr 0.40.0 (M5: the check of 3,000 docs with `specmgr lint` takes about 296 s; no machine-readable output). A2 is assessed again after the spike of the maintainer on a JSON output of specmgr (dfch/biz.dfch.SpecMgr#310; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 3.0010). If the spike leads to a command that gives all docs in 5 s or less, group A is scored again with A2.
- C4 (Markdown table). The reason is not M6 alone, because escaping could meet M6, as the cleaning of each cell meets it for C1: in a Markdown table, every value of a doc becomes Markdown source, so SpecVwr would have to escape every Markdown construct (pipes, links, images, emphasis, HTML) in every cell. This set is open-ended and harder to get right than the cleaning of plain text cells of C1 to C3, and a mistake is a Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; dropped by the project lead on 2026-12-15, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1).

## Criteria and Weights

The weights come from the talk of the project lead with the maintainer, changed by the maintainer on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0120, option B): K2 counts only the coverage of the requirements, so that "little own work" is not counted in K1, K2 and K3 at the same time; K5 gets 5 %, because all variants are 40 to 1,000 times below the limits and K5 hardly separates them. The 10 freed points go to K1 to K4 in proportion to their weights, so that the order of K1 to K4 stays as before and no criterion gains on its own (decided by the maintainer on 2026-12-17; a first proposal gave the points to K1 and K4 only, which favoured B1 over B2 before the scoring). Before: K1 20 %, K2 30 %, K3 15 %, K4 20 %, K5 15 %.

| Id | Criterion | What gets high points | Weight | Source |
|---|---|---|---|---|
| K1 | Maintainability | Little own code, few concepts, rules not kept twice | 0.22 (22 %) | GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9; QA 850d1d09-40af-480b-b716-33295a157159, 0.0030 |
| K2 | Functionality | Covers the requirements: search, multi-column filter, sort, incoming references and the warnings (the effort is in K1 and K3) | 0.34 (34 %) | REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62, REQ e5afbfa8-8c8b-4a58-a047-e17275703744 |
| K3 | Effort until the deadline | Little work and little risk to finish by 2027-02-20 | 0.17 (17 %) | QA 850d1d09-40af-480b-b716-33295a157159, 0.0030 |
| K4 | Dependencies and platform risk | Few dependencies; works the same on Windows and Linux without extra setup; no dependency on details of the runtime of OpenCode that the plugin API does not promise (for example `bun:sqlite`, confirmed by the maintainer on 2026-12-20) | 0.22 (22 %) | QA 850d1d09-40af-480b-b716-33295a157159, 0.0030; TXT 57546c95-4db4-4221-abaf-336607ce7b5e (Findings) |
| K5 | Performance reserve | Far below the limits of M5, also on Windows | 0.05 (5 %) | TXT 57546c95-4db4-4221-abaf-336607ce7b5e |

Which criteria separate the variants of a group (added by the maintainer on 2026-12-17):

| Group | K1 | K2 | K3 | K4 | K5 |
|---|---|---|---|---|---|
| A | yes | yes (the warnings of `specmgr lint`) | yes | yes | little |
| B | yes | yes | yes | yes | little |
| C | yes | yes | yes | yes | no |

A criterion that does not separate the variants of a group gets the same points for all of them; it then has no effect on the result of the group.

Rules for a close result (added by the maintainer on 2026-12-17):

- Sensitivity: after the scoring, each weight is changed by +5 and -5 percentage points (0.05), and the other weights in proportion. For K5, -5 gives 0: K5 then has no effect, which is intended, because the run shows whether the result depends on K5 at all (decided by the maintainer on 2026-12-20). If the result of a group changes, the DEC of the group says so and gives the reason for the choice. This matters for B1 and B2, which are close.
- Tie: if the weighted sums of two variants differ by less than 0.2 (on the range of 1.00 to 5.00), the variant with more points in K1 wins; if they are still equal, the maintainer decides, and the DEC records the reason.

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
| A: read the docs | A1; A1 with A3 in the background | A1 parses 3,285 docs in about 190 ms (Windows) and 25 ms (WSL 2); the rules of specmgr exist twice. A3: one `specmgr lint` call takes about 5.4 s on Windows (12.5 s the first) and 1.3 s in WSL 2; needs `PYTHONUTF8=1`, the extra `[mcp]` and the right working folder; in production, a pinned specmgr must be installed beforehand, because `uvx` cannot download behind the network isolation (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). |
| B: docs index | B1; B2 | B1: build 4 to 10 ms, search 8 to 16 ms; own search code. B2: build 92 to 177 ms, search 2.5 to 6 ms; full-text search and queries from SQLite (`bun:sqlite`, part of the Bun runtime of OpenCode); SQL schema with the id and the language as the key. |
| C: TUI table | C1; C2; C3 | C1: TextTable has columns, widths, wrapping and coloured cells, but no selected row or paging, and no filter of escape sequences. C2: own table, more own code. C3: no real columns, one colour for each line. All need SpecVwr's own cleaning of each cell. |

## Scoring Sheet

One sheet for each group. Weighted = points × the weight of the criterion as a fraction (see "Criteria and Weights"); the sum is between 1.00 and 5.00. The points were proposed by the project lead on 2026-12-21 and accepted by the product owner on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 0.0040); the reasons for each point are in the DECs. Group A is not scored (0.0010).

Group B (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f):

| Criterion | Weight | B1 points | B1 weighted | B2 points | B2 weighted |
|---|---|---|---|---|---|
| K1 | 0.22 | 4 | 0.88 | 3 | 0.66 |
| K2 | 0.34 | 5 | 1.70 | 3 | 1.02 |
| K3 | 0.17 | 4 | 0.68 | 3 | 0.51 |
| K4 | 0.22 | 5 | 1.10 | 2 | 0.44 |
| K5 | 0.05 | 5 | 0.25 | 5 | 0.25 |
| Sum | | | 4.61 | | 2.88 |

Sensitivity: B1 between 4.57 and 4.65, B2 between 2.77 and 2.99; the result does not change. Result: B1.

Group C (DEC 1a22ba00-985c-4094-a65f-aa224ba28876):

| Criterion | Weight | C1 points | C1 weighted | C2 points | C2 weighted | C3 points | C3 weighted |
|---|---|---|---|---|---|---|---|
| K1 | 0.22 | 4 | 0.88 | 2 | 0.44 | 3 | 0.66 |
| K2 | 0.34 | 4 | 1.36 | 4 | 1.36 | 2 | 0.68 |
| K3 | 0.17 | 4 | 0.68 | 2 | 0.34 | 3 | 0.51 |
| K4 | 0.22 | 4 | 0.88 | 4 | 0.88 | 4 | 0.88 |
| K5 | 0.05 | 5 | 0.25 | 5 | 0.25 | 5 | 0.25 |
| Sum | | | 4.05 | | 3.27 | | 2.98 |

Sensitivity: C1 between 4.00 and 4.10, C2 between 3.18 and 3.36, C3 between 2.87 and 3.09; the result does not change. Result: C1 with SpecVwr's own cleaning of each cell; C2 stays the fallback.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-26 10:38:08.000Z - Scored

Recorded the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 to 0.0040): group A is not scored (A2 stays excluded, A3 in Vnext); the criteria and weights stay as they are; the points of the project lead for groups B and C are accepted. The scoring sheet has the points of B1, B2 and C1 to C3; the results are in DEC d2b567df-ca4d-499b-b1c5-b9420659df25, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f and DEC 1a22ba00-985c-4094-a65f-aa224ba28876.

### 2026-12-20 14:55:00.000Z - Changed by the maintainer before the session

The maintainer reviewed PR #44 again and changed it himself: the weights are fractions, so that a weighted sum is between 1.00 and 5.00 and the tie threshold of 0.2 has a unit; K5 at 0 in the sensitivity run is intended; groups B and C are scored on 2026-12-21, group A after spikes A and B; `bun:sqlite` is confirmed as an example of K4. M5 names each next and previous page (REQ a3ad3ca0); group A names the pinned specmgr in production. The status line no longer says that the TXT was not sent to the maintainer.

### 2026-12-17 12:01:00.000Z - Changed by the maintainer

The maintainer reviewed the draft (PR #44; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0120 and 3.0010) and changed it himself: A2 is excluded with specmgr 0.40.0 and assessed again after the spike dfch/biz.dfch.SpecMgr#310; C4 is excluded with its own reason, not with M6 alone; new weights K1 22 %, K2 34 % (only the coverage of the requirements), K3 17 %, K4 22 %, K5 5 % (the freed points of K5 in proportion); a table of the criteria that separate the variants of each group; a sensitivity check and a rule for a tie.

### 2026-12-16 17:52:53.000Z - Reviewed by the project lead

The project lead reviewed the draft: the weights come from her talk with the maintainer (K1 20 %, K2 30 %, K3 15 %, K4 20 %, K5 15 %); all three groups are scored; each group gets its own DEC; the TXT is not sent to the maintainer before the session. The weights are now in the criteria table only, the open points are in the method, and the scoring sheet has a column for the third variant of group C.

### 2026-12-16 17:39:00.000Z - Draft created

Draft of the must criteria, criteria, weights, scale and scoring sheet, from TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 and TXT 57546c95-4db4-4221-abaf-336607ce7b5e. To be reviewed by the project lead.
