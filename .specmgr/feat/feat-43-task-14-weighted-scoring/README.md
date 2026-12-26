---
classification: null
created: '2026-12-16T18:35:44.266+01:00'
id: feat-43-task-14-weighted-scoring
status: progress
type: feat
updated: '2026-12-26T11:56:48.073+01:00'
version: 1.0.0
---

# Feature: Task 14 - Weighted Scoring of the Variants

## Plan

### Overview

Task 14 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P1, HK g4.2, g4.3): a weighted scoring (Nutzwertanalyse) of the variants for SpecVwr with the maintainer, and the decision recorded as a DEC (TSK 99136108-dccf-45ba-a974-ded247d4a2c9 task 16). The input is the assessment of the variants (task 12, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, PR #40) and the results of the proof of concept (task 13, TXT 57546c95-4db4-4221-abaf-336607ce7b5e, PR #39). The session with the maintainer is on Mon 21.12. GitHub issue #43.

### Requirements

- REQ-001: A proposal of the criteria and their weights is ready for the session with the maintainer on Mon 21.12.
- REQ-002: The variants are scored with the maintainer against the agreed criteria and weights.
- REQ-003: The decision is recorded as a DEC.

### Acceptance Criteria

- [x] ACC-001: Irene reviewed the proposal of the criteria and weights before the session.
- [x] ACC-002: The scoring with the maintainer is recorded with the criteria, the weights and the points of each variant. Done on 2026-12-26: the scoring sheet of TXT b048e07f-429c-4cbb-81f0-70080b62c52c (groups B and C; group A is not scored, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010).
- [x] ACC-003: The DEC is created with the specmgr tool `create_dec`. Done on 2026-12-26: DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C) with `create_dec`; DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (A) updated.
- [x] ACC-004: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`). Done on 2026-12-26, also `just check-reference-docs`.

### Scope

#### Included

- The proposal of the criteria and weights, the scoring and the DEC.

#### Explicitly Out Of Scope

- The assessment of the variants (task 12, feat-37) and the proof of concept (task 13, feat-38).
- The threat model (task 17), which is its own work unit.

### Dependencies

#### Depends On

- feat-37-task-12-assessment-of-the-variants (PR #40).
- feat-38-task-13-proof-of-concept (PR #39).
- Group A only: spike A (task 45 of the project plan, issue #58) and spike B (task 46, dfch/biz.dfch.SpecMgr#310).

#### Blocks

- Task 18 and the later tasks that build on the chosen variant.

### Design Notes

The work is done in the main folder on the branch of this feature, without a worktree (decided by Irene on 2026-12-16).

### Task List

#### Phase 100: Proposal for the session

- [x] Task 100.100: Collect the candidate criteria from TXT 6eeeb7ec and TXT 57546c95 and write a proposal of the criteria and weights for the maintainer. Done on 2026-12-16: draft in TXT b048e07f-429c-4cbb-81f0-70080b62c52c (must criteria M1 to M6, criteria K1 to K5 with weights, scale 1 to 5, scoring sheet, three open points for Irene).
- [x] Task 100.110: Irene reviews the proposal. Done on 2026-12-16: the weights come from Irene's talk with the maintainer (K1 20 %, K2 30 %, K3 15 %, K4 20 %, K5 15 %); all three groups are scored; one DEC for each group (A in DEC d2b567df-ca4d-499b-b1c5-b9420659df25, new DECs for B and C); the TXT is not sent before the session.

#### Phase 200: Scoring with the maintainer

- [x] Task 200.100: Score the variants with the maintainer in the session of Mon 21.12. and record the result. Done on 2026-12-26: there was no session; the product owner (the maintainer) answered in writing on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 to 0.0040, PR #79): group A is not scored, the criteria and weights stay, B1 (4.61) and C1 (4.05) as proposed by the project lead. Recorded in TXT b048e07f-429c-4cbb-81f0-70080b62c52c.

#### Phase 300: Decision

- [x] Task 300.100: Record the decision as a DEC. Done on 2026-12-26: DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (A: "A1 light", decided on 2026-12-20 in the review of PR #72; A2 stays excluded, A3 in Vnext), DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B: B1) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C: C1, C2 the fallback), all three `accepted`, as the other DECs that an answer of the maintainer confirmed (decided by Irene on 2026-12-26).

## Progress

### Current Status

**As of 2026-12-17**: Phase 100 done (TXT b048e07f-429c-4cbb-81f0-70080b62c52c, reviewed by Irene). The maintainer reviewed the proposal on 2026-12-17 and changed it himself (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0120): A2 excluded with specmgr 0.40.0 and assessed again after the spike dfch/biz.dfch.SpecMgr#310; a reason for C4; weights K1 22 %, K2 34 %, K3 17 %, K4 22 %, K5 5 % (the freed points of K5 spread in proportion, decided by the maintainer on 2026-12-17); the criteria per group, a sensitivity check and a tie rule. Phase 200 (the scoring with the maintainer on Mon 21.12.) is next.

**As of 2026-12-26**: Phases 200 and 300 done from the written answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 to 0.0040): the scoring sheet in TXT b048e07f-429c-4cbb-81f0-70080b62c52c, DEC d2b567df-ca4d-499b-b1c5-b9420659df25 (A1 light) updated, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f (B1) and DEC 1a22ba00-985c-4094-a65f-aa224ba28876 (C1) new. The branch is rebased on `dev` (7e36b7a). Next: ACC-004 (the gates), the commit and the push, then PR #44 ready for the review of the product owner. Task 14 of the project plan is ticked after the merge (decided by the project lead on 2026-12-22, feat-92); TXT 30490230 (feat-55, PR #56) and the architecture model (feat-110, PR #115) cite the new DECs in their own work units.

**As of 2026-12-20**: the maintainer reviewed PR #44 again and changed TXT b048e07f himself: weights as fractions (sums 1.00 to 5.00, the tie threshold 0.2 on this range), K5 at 0 in the sensitivity run is intended, `bun:sqlite` confirmed for K4, M5 with each next and previous page, the pinned specmgr of A3 in production. Groups B and C are scored on Mon 2026-12-21; group A after spikes A and B (for example Wed 2026-12-23). The pull request stays a draft until the scoring and the DECs are done.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-26T10:38:30.000Z - Scored and decided

The branch is rebased on `dev` (7e36b7a). From the answers of the product owner of 2026-12-25 (QA 04c20099, 0.0010 to 0.0040) and his decision of 2026-12-20 on spike A (PR #72): the scoring sheet of TXT b048e07f, DEC d2b567df updated (A1 light), DEC 8237ddad (B1) and DEC 1a22ba00 (C1) created; all three DECs `accepted`. Decided by Irene: A2 stays excluded, because group A is not scored (0.0010); the DECs are `accepted`, as the other DECs that an answer of the maintainer confirmed.

#### 2026-12-16T17:35:34.000Z - Feature created

GitHub issue #43 and branch `feat-43-task-14-weighted-scoring` from `dev`, in the main folder without a worktree (decided by Irene).
