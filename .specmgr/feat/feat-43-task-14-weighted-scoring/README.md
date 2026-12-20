---
classification: null
created: '2026-12-16T18:35:44.266+01:00'
id: feat-43-task-14-weighted-scoring
status: progress
type: feat
updated: '2026-12-20T15:48:20.601+01:00'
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
- [ ] ACC-002: The scoring with the maintainer is recorded with the criteria, the weights and the points of each variant.
- [ ] ACC-003: The DEC is created with the specmgr tool `create_dec`.
- [ ] ACC-004: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`).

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

- [ ] Task 200.100: Score the variants with the maintainer in the session of Mon 21.12. and record the result.

#### Phase 300: Decision

- [ ] Task 300.100: Record the decision as a DEC.

## Progress

### Current Status

**As of 2026-12-17**: Phase 100 done (TXT b048e07f-429c-4cbb-81f0-70080b62c52c, reviewed by Irene). The maintainer reviewed the proposal on 2026-12-17 and changed it himself (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0120): A2 excluded with specmgr 0.40.0 and assessed again after the spike dfch/biz.dfch.SpecMgr#310; a reason for C4; weights K1 22 %, K2 34 %, K3 17 %, K4 22 %, K5 5 % (the freed points of K5 spread in proportion, decided by the maintainer on 2026-12-17); the criteria per group, a sensitivity check and a tie rule. Phase 200 (the scoring with the maintainer on Mon 21.12.) is next.

**As of 2026-12-20**: the maintainer reviewed PR #44 again and changed TXT b048e07f himself: weights as fractions (sums 1.00 to 5.00, the tie threshold 0.2 on this range), K5 at 0 in the sensitivity run is intended, `bun:sqlite` confirmed for K4, M5 with each next and previous page, the pinned specmgr of A3 in production. Groups B and C are scored on Mon 2026-12-21; group A after spikes A and B (for example Wed 2026-12-23). The pull request stays a draft until the scoring and the DECs are done.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-16T17:35:34.000Z - Feature created

GitHub issue #43 and branch `feat-43-task-14-weighted-scoring` from `dev`, in the main folder without a worktree (decided by Irene).
