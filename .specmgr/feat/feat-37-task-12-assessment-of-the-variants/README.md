---
classification: null
created: '2026-12-16T14:23:55.885+01:00'
id: feat-37-task-12-assessment-of-the-variants
status: done
type: feat
updated: '2026-12-26T20:51:41.163+01:00'
version: 1.0.0
---

# Feature: Task 12 - Assessment of the Variants for SpecVwr

## Plan

### Overview

Task 12 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P1, HK a3.3, a3.4, g4.1): the project lead assesses the variants in the comparison of the variants (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1) and gives a recommendation. GitHub issue #37. From the P1 schedule check of 2026-12-16 (issue #5): the assessment of A1 and A2 is written now in a time box of 2 h; A3 and B1/B2 follow after the proof of concept (task 13).

### Requirements

- REQ-001: The variants A1 and A2 have an assessment of the project lead.
- REQ-002: The variants A3, B1 and B2 have an assessment of the project lead after the measurements of task 13.
- REQ-003: The section "Assessment and Recommendation" gives a recommendation for A, B and C as input for the weighted scoring (task 14).
- REQ-004: The section C (TUI table) of 2026-12-15 (739d048 on feat-14) is on this branch.

### Acceptance Criteria

- [x] ACC-001: A1 and A2 have an assessment; `just validate` passes.
- [x] ACC-002: A3, B1 and B2 have an assessment and the recommendation is written.
- [ ] ACC-003: Task 12 is ticked in the project plan.

### Scope

#### Included

- The assessments and the recommendation in TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1.
- The tick of task 12 in the project plan.

#### Explicitly Out Of Scope

- The measurements (task 13) and the weighted scoring (task 14).

### Dependencies

#### Depends On

- Task 13 (proof of concept) for A3, B1 and B2.

#### Blocks

- Task 14 (weighted scoring).

### Design Notes

The section C was researched on the branch of the weekly report (feat-14, 739d048, before the rule "Work units"); it is taken over with `git cherry-pick -n` and a commit with the scope of this feature. When both branches are merged, the change is the same on both and merges without a conflict.

### Task List

#### Phase 100: A1 and A2 (time box 2 h)

- [x] Task 100.100: Take over the section C from feat-14 (739d048). Done on 2026-12-16.
- [x] Task 100.110: Assess A1 and A2. Done on 2026-12-16: A1 suitable, A2 not suitable with specmgr 0.40.0; question to the maintainer on issue #37 (JSON command).

#### Phase 200: After the proof of concept

- [x] Task 200.100: Assess A3, B1 and B2 with the measurements of task 13. Done on 2026-12-16 with TXT 57546c95-4db4-4221-abaf-336607ce7b5e (feat-38): A3 background only and optional, B1 and B2 suitable.
- [x] Task 200.110: Write the assessment and the recommendation; tick task 12 in the project plan; open the pull request with the product owner as reviewer. Done on 2026-12-16: PR #40 (40ba7e4). Task 12 is ticked in the project plan after the reviews (decided by Irene, to avoid more conflicts).

## Progress

### Current Status

**As of 2026-12-26**: Done. PR #40 was merged on 2026-12-17; GitHub issue #37 closed with the merge of PR #88 (spike B) on 2026-12-25. Task 12 is ticked in the project plan with the done date 2026-12-25 (feat-92, PR #93).

**As of 2026-12-16**: All variants are assessed and the recommendation is written (Irene accepted the suggested texts). PR #40 waits for the review of the product owner; task 12 is ticked in the project plan after the reviews. Review of 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0110 and 3.0010): the product owner changed the texts of TXT 6eeeb7ec (A2 on preliminary data, the spike dfch/biz.dfch.SpecMgr#310, a conformance test for A1, answered open points); PR #40 no longer closes issue #37, which stays open until the spike. Next: the merge of PR #40 after PR #39; task 12 is ticked with task 13 in the follow-up unit after the merges.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-26 19:48:42.000Z - Done

PR #40 merged on 2026-12-17 (TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1); issue #37 closed with PR #88 on 2026-12-25. Status `done`; task 12 ticked in the project plan by feat-92 (PR #93).

#### 2026-12-16 16:10:20.000Z - PR #40

Committed (40ba7e4) and pushed; PR #40 opened with the product owner as reviewer.

#### 2026-12-16 16:07:06.000Z - A3, B1 and B2 assessed, recommendation

Irene accepted the suggested assessments of A3, B1 and B2 and the recommendation (A1; the scoring on 21.12. decides B; C1 with own cleaning of the cells).

#### 2026-12-16 13:26:00.000Z - A1 and A2 assessed

Irene agreed with the assessments of A1 (suitable) and A2 (not suitable with specmgr 0.40.0) and asked to put the question about a JSON command to the maintainer (issue #37).

#### 2026-12-16 13:23:55.885Z - Created

Created for GitHub issue #37, requested by Irene on 2026-12-16.

### Related PRs / Commits

- GitHub issue #37
- PR #40
- 3b75cdd docs(feat-37): take over the section C of the comparison of the variants from 739d048
- 85d9623, 40ba7e4
