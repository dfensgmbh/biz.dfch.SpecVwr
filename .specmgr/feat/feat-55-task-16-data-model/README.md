---
classification: null
created: '2026-12-18T17:08:13.727+01:00'
id: feat-55-task-16-data-model
status: progress
type: feat
updated: '2026-12-28T22:40:09.863+01:00'
version: 1.0.0
---

# Feature: Data Model of the Docs Index (Task 16 of the Project Plan)

## Plan

### Overview

Define the data model of the docs index of SpecVwr: the artifacts, the references and the language variants, and how the index is kept in memory. This is task 16 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK c1.5 to c1.7, c2.1), not task 16 of TSK 99136108. Planned for Mon 2026-12-21 (issue #5). GitHub issue #55, requested by Irene on 2026-12-18.

### Requirements

- REQ-001: A TXT describes the data model: the entities (artifact, language variant, reference, finding for invalid docs and missing references), their attributes, keys and relations, as a PlantUML class or entity diagram with its SVG.
- REQ-002: The key of a doc is its id together with its language, because the language variants have the same id; the proof of concept with a table keyed by the id lost docs (B2 kept 2,987 of 3,285; TXT 57546c95-4db4-4221-abaf-336607ce7b5e). Changed by the product owner on 2026-12-20 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040): the key of a variant is its path, because two files can have the same id and language (TXT 30490230-e764-49f3-acf1-45e597223d25, Entities).
- REQ-003: The model holds references in both directions: outgoing and incoming references (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62), complete and correct references (REQ 87389da8-30de-42ef-929c-1fac77c9dea4, feat-33, PR #54), also the UUIDs in the free text (537 of 656 references; TXT d11e959d-9b19-4147-974f-eb2d8966d910) and references to docs that do not exist.
- REQ-004: The model holds the invalid docs and the missing data, so that SpecVwr can show the warnings (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061).
- REQ-005: The model is described for both variants of the index, B1 (own data structures in memory) and B2 (SQLite in memory), so that the scoring (task 14 of the project plan) on 2026-12-21 can decide between them. For B2: a normalised schema with referential integrity and the import of the docs at each start; no schema migration is necessary, because the index is built again at each start (task 16 of the project plan).
- REQ-006: The index is in memory only and is never written to the disk (decided by the product owner on 2026-12-07, task 12 of the project plan).

### Acceptance Criteria

- [x] ACC-001: The TXT with the data model and its diagram exists; `scripts/render-diagrams.sh --check` passes.
- [ ] ACC-002: Each entity and attribute names its source (REQ, DEC, QA or TXT).
- [x] ACC-003: The project lead reviewed the draft before the session of 2026-12-21. Done on 2026-12-18; the product owner changed it on 2026-12-20.
- [x] ACC-004: The product owner reviewed the data model in the session of 2026-12-21, and the selected variant (B1 or B2) is recorded. Done on 2026-12-26: there was no session; the product owner reviewed the model on 2026-12-20 (review of PR #56) and chose B1 in writing on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010; DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f); recorded in TXT 30490230.
- [x] ACC-005: `just validate`, `just reuse-lint`, `just diagrams` and `just commit-check` pass. Done on 2026-12-28 (also `just check-reference-docs`).

### Scope

#### Included

- A TXT "Data Model of the SpecVwr Docs Index" with the diagram.
- The update of the TXT after the scoring of 2026-12-21.

#### Explicitly Out Of Scope

- The scoring and the DEC on B1 or B2 (task 14 of the project plan, issue #43, PR #44).
- The code of the index (task 26 of the project plan, P2).
- The realisation concept (task 19 of the project plan); it refers to this TXT.

### Dependencies

#### Depends On

- Task 15 of the project plan (analysis of a docs folder, TXT d11e959d-9b19-4147-974f-eb2d8966d910), done.
- Task 13 of the project plan (proof of concept, TXT 57546c95-4db4-4221-abaf-336607ce7b5e), done.
- feat-33 (REQ 87389da8 and REQ d86aa7cc, PR #54), merged on 2026-12-20.
- feat-57 (QA 9b4d0dec, PR #65) and feat-61 (the Vnext REQs, PR #62), merged on 2026-12-20.
- feat-43 (TXT b048e07f, DEC 8237ddad, PR #44): the scoring of B1 and B2 on 2026-12-21.

#### Blocks

- Task 19 of the project plan (realisation concept).
- Task 26 of the project plan (server part).

### Design Notes

- The proof of concept measured B1 and B2 with the test set of feat-8 (3,285 docs); reading, index and search took about 0.4 s on Windows and 0.13 s in WSL 2 (TXT 57546c95).
- `bun:sqlite` works because OpenCode 2.5.1 runs plugins in the Bun runtime; this is a platform risk for B2 (criterion K4 of the scoring, TXT b048e07f-429c-4cbb-81f0-70080b62c52c).
- Task numbers name their list: "task N of the project plan" or "task N of TSK 99136108", because both lists use the numbers 1 to 23 for different tasks (issue #2).

### Task List

#### Phase 100: Draft

- [x] Task 100.100: Collect the facts from TXT d11e959d, TXT 57546c95, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 and the REQs of REQ-003 and REQ-004. Done on 2026-12-18.
- [x] Task 100.110: Write the TXT with the entities, keys, relations and the diagram, for B1 and B2. Done on 2026-12-18: TXT 30490230-e764-49f3-acf1-45e597223d25 with four entities (Doc, Variant, Reference, Finding), B1 and B2, and four open questions for the product owner.
- [x] Task 100.120: The project lead reviews the draft. Done on 2026-12-18: reviewed section by section; her decisions are in the update entry of TXT 30490230 of 2026-12-18 16:50Z.
- [x] Task 100.130: Run the gates, commit, open a draft pull request with the product owner as reviewer. Done on 2026-12-18.

#### Phase 200: Review and Decision

- [x] Task 200.100: Review the data model with the product owner in the session of 2026-12-21; record his feedback and the selected variant. Done on 2026-12-26: no session; his review of 2026-12-20 and his choice of B1 of 2026-12-25 (QA 04c20099, 0.0030 and 1.0010) are recorded in TXT 30490230.
- [ ] Task 200.110: Update the TXT after the decision; tick task 16 in the project plan. TXT updated on 2026-12-26: B1 chosen, B2 "not chosen" with the reason (1.0010); typed references (rule 3 of "A1 light", 1.0020); no finding for a variant with another type (REQ e5afbfa8); a date without quotes shown as specmgr shows it (spike B, finding 8). Open: tick task 16 in the project plan after the merge of PR #56.

## Progress

### Current Status

**As of 2026-12-28, 21:39Z**: D1 of the review of the product owner (comment on PR #56, 2026-12-28) is done in 05b0363: TXT 30490230 says again, in Entities (Doc) and in open question 4, that a variant whose type differs from the type of the EN variant is an invalid doc; the change of 2026-12-26 is taken back. The REQ change and the test case are GitHub issue #156 (feature feat-156-variant-type-differs-from-en, PR #150, 9d03ac1); the index gives the finding (feat-154, 0535877). Also in b5fec5e: a UUID followed by a `-` is still a reference (QA 1e1a7781, 1.0070). The gates pass. Next: the merge by the product owner; after it, task 16 is ticked in the project plan.

**As of 2026-12-26**: B1 is chosen (the product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010; DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f, PR #44). TXT 30490230 is updated after his answers and the decisions of the project lead of 2026-12-26 (see Updates). The branch is rebased on `dev` (7e36b7a). The gates pass (ACC-005), and PR #56 is ready for the review of the product owner; task 16 of the project plan is ticked after the merge. DEC 8237ddad resolves after PR #44 is merged.

**As of 2026-12-20**: the product owner reviewed PR #56 and changed TXT 30490230 himself after his answers 1.0040 to 1.0080 (duplicate ids, docs outside the folder layout, the rules of a reference, UUID only): the key of a Variant is its path, a Reference has a column, a Finding has a detail, B2 has an import plan, and open question 4 is answered. The product owner also answered the open questions (each referring doc once; the references of the variant that the row shows; the `updated` field; the decisions of the project lead of 2026-12-18; the language `en` outside the folder layout). Only B1 or B2 stays for the session of 2026-12-21 (ACC-004). PR #54 is merged; TXT b048e07f resolves after PR #44.

**As of 2026-12-18**: the draft is in TXT 30490230-e764-49f3-acf1-45e597223d25, reviewed by the project lead; the draft pull request is open. Next: the session with the product owner on 2026-12-21 (Phase 200). REQ 87389da8 (feat-33, PR #54) and TXT b048e07f (feat-43, PR #44) are cited and resolve after those pull requests are merged.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-28 20:10:00.000Z - Feature plan agrees with the TXT

The review of the open pull requests found parts of this plan that were out of date: REQ-002 names the key of a variant after the change of the product owner of 2026-12-20 (its path); ACC-005 is ticked, because the gates pass; the current status is newest first; PR #44 and PR #56 are no longer drafts. The rule of commit b5fec5e (a `-` after a UUID does not make it a UUID inside a word) is in TXT 30490230, update of 2026-12-28.

#### 2026-12-26 18:01:01.000Z - 1.0030 and 1.0040 in the data model

The comment of the product owner on PR #56 of 2026-12-25 also names 1.0030 and 1.0040; they were not in TXT 30490230 when the pull request was marked ready. Added: the section "Server Part and TUI Part" (1.0040) and the format version as a finding "invalid doc" (1.0030).

#### 2026-12-26 17:45:05.000Z - B1 chosen and TXT updated

The branch is rebased on `dev` (7e36b7a). TXT 30490230 after the answers of the product owner of 2026-12-25 (QA 04c20099, 0.0030, 1.0010, 1.0020): B1 chosen, B2 "not chosen" with the reason, typed references. Decided by Irene on 2026-12-26: the later list of problems of REQ e5afbfa8 (review of PR #72) applies, so a variant with another type gets no finding (the pull request names this for the product owner); a date without quotes is shown as specmgr shows it (spike B, finding 8).

#### 2026-12-18 19:55:00.000Z - First version without Vnext

TXT 30490230 adapted to the decision of the product owner of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020): no fingerprints and no refresh in the first version; the fingerprint design is kept in the section Vnext; open question 3 is only about the date in the table.

#### 2026-12-18 16:50:00.000Z - Draft written and reviewed

Draft TXT 30490230-e764-49f3-acf1-45e597223d25 with the logical model (Doc, Variant, Reference, Finding), B1 and B2, and four open questions; reviewed by the project lead section by section. Her review found that the search of REQ 80be3836 does not look in the body, which removes FTS5 on the body and makes the part-of-a-word search a risk of B2 for the scoring.

#### 2026-12-18 16:00:00.000Z - Created

Created for GitHub issue #55, requested by Irene on 2026-12-18.

### Related PRs / Commits

- GitHub issue #55
- PR #56
