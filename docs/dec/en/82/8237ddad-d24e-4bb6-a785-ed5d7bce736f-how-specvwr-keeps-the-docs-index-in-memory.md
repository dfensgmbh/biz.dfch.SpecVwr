---
classification: null
created: '2026-12-26T11:37:22.340+01:00'
id: 8237ddad-d24e-4bb6-a785-ed5d7bce736f
status: accepted
type: dec
updated: '2026-12-26T11:37:46.136+01:00'
version: 1.0.0
---

# How SpecVwr Keeps the Docs Index in Memory

## Context and Problem Statement

SpecVwr builds an index of the docs each time its view is opened: the
docs, their language variants, the references in both directions and the
warnings (TXT 30490230-e764-49f3-acf1-45e597223d25). The index is in
memory only and is never written to the disk (decided by the product
owner on 2026-12-07). Group B of the weighted scoring of task 14 (TXT
b048e07f-429c-4cbb-81f0-70080b62c52c) compares two ways to keep it: own
data structures in memory (B1) or SQLite in memory (B2). Which one does
SpecVwr use?

## Decision Drivers

- The must criteria M1 to M6 of TXT b048e07f-429c-4cbb-81f0-70080b62c52c;
  both variants meet them (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
- The criteria and weights, confirmed by the product owner on 2026-12-25
  (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0020): K1 maintainability
  0.22, K2 functionality 0.34, K3 effort until the deadline 0.17, K4
  dependencies and platform risk 0.22, K5 performance reserve 0.05.
- The search finds a part of a word and ignores the case, also for
  umlauts (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad).

## Considered Options

B1: own data structures in memory (maps and one builder; own search,
filter and sort). B2: SQLite in memory with full-text search
(`bun:sqlite`, part of the Bun runtime of OpenCode).

## Decision Outcome

B1: SpecVwr keeps the docs index in its own data structures in memory
(QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010).

| Criterion | Weight | B1 | B2 | Reason |
|---|---|---|---|---|
| K1 maintainability | 0.22 | 4 | 3 | B1: plain maps and one builder; the search code is own code. B2: SQL schema, import transaction and SQL queries in addition to the TypeScript code; the case folding for umlauts may still be needed in the code. |
| K2 functionality | 0.34 | 5 | 3 | B1 covers search, filter, sort, incoming references and warnings (shown in the proof of concept). B2 meets the search of REQ 80be3836-6781-4659-b3c1-d66bb3f51cad only with extra work or an unchecked feature (trigram, case folding). |
| K3 effort until the deadline | 0.17 | 4 | 3 | B1: own search and tests. B2: the schema, the import and a check of the search features in `bun:sqlite`. |
| K4 dependencies and platform risk | 0.22 | 5 | 2 | B1: no dependency. B2: depends on `bun:sqlite`, a detail of the runtime of OpenCode that the plugin API does not promise. |
| K5 performance reserve | 0.05 | 5 | 5 | Both are more than 400 times below the 7 s. |
| Weighted sum | | 4.61 | 2.88 | |

Sensitivity (each weight +0.05 and -0.05, the others in proportion): B1
between 4.57 and 4.65, B2 between 2.77 and 2.99; the result does not
change. The difference is more than the tie threshold of 0.2.

### Consequences

- SpecVwr writes and tests its own search, filter and sort (task 26).
- SpecVwr does not depend on `bun:sqlite`.
- TXT 30490230-e764-49f3-acf1-45e597223d25 keeps the section of B2 as
  the variant that was not chosen, with the reason (1.0010).

### Confirmation

The points were proposed by the project lead on 2026-12-21 and accepted
by the product owner (the specmgr maintainer) on 2026-12-25 (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

## Tags

- architecture
- data

## Source

TXT b048e07f-429c-4cbb-81f0-70080b62c52c (criteria and weights); TXT 57546c95-4db4-4221-abaf-336607ce7b5e (proof of concept); TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 (assessment of the variants); TXT 30490230-e764-49f3-acf1-45e597223d25 (data model); QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0020, 0.0030, 1.0010).

## Pros and Cons

### Option 1: B1, own data structures in memory

Pro: builds the index with the incoming references in 4 to 10 ms and
searches in 8 to 16 ms; no dependency; covers the search of REQ
80be3836-6781-4659-b3c1-d66bb3f51cad. Con: the search, the filter and the
sort are own code.

### Option 2: B2, SQLite in memory

Pro: full-text search and queries from SQLite; searches in 2.5 to 6 ms.
Con: builds in 92 to 177 ms; depends on `bun:sqlite`; FTS5 with the
default tokenizer finds only whole words and the start of a word, the
`trigram` tokenizer is not checked in `bun:sqlite`, and `LIKE` folds the
case of ASCII letters only.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-26 10:37:22.000Z - Created

Created from the answers of the product owner of 2026-12-25 (QA
04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010) with the points
of group B of task 14.
