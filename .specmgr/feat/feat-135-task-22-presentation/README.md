---
classification: null
created: '2026-12-27T08:49:49.063+01:00'
id: feat-135-task-22-presentation
status: planning
type: feat
updated: '2026-12-31T20:03:27.254+01:00'
version: 1.0.0
---

# Feature: Task 22 - Present the Variants and the Concept to the Maintainer and the Client

## Plan

### Overview

Task 22 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): present the variants (task 14: DEC d2b567df-ca4d-499b-b1c5-b9420659df25, DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f, DEC 1a22ba00-985c-4094-a65f-aa224ba28876) and the realisation concept (task 19: TXT f66c44fd-04ff-424d-8a9d-dd6726404988) to the maintainer and the client, and record their feedback (HK a5.1 to a5.4). GitHub issue #135. Shares the branch `feat-133-task-21-work-breakdown` and its pull request with feat-133 (task 21) and feat-134 (task 20) (decided by Irene on 2026-12-27).

### Requirements

- REQ-001: The presentation is planned for its audience: the goal, the content, the duration and the means.
- REQ-002: The presentation shows the variants, the decisions with their reasons, and the concept.
- REQ-003: The questions and the feedback of the maintainer and the client are recorded.

### Acceptance Criteria

- [x] ACC-001: The plan of the presentation is written; Irene checked it. Done on 2026-12-27 (Task 100.110).
- [ ] ACC-002: The presentation is held; the feedback is recorded.
- [ ] ACC-003: The gates pass; the product owner merges the pull request, which closes #135; task 22 of the project plan is ticked after the merge.

### Scope

#### Included

- The plan, the material and the record of the presentation.

#### Explicitly Out Of Scope

- Changes to the DECs or the concept that the feedback asks for: they get their own work units.

### Dependencies

#### Depends On

- Task 14 (PR #44) and task 19 (PR #115), merged.

#### Blocks

- None.

### Design Notes

- The format of the material (for example a specmgr TXT with PlantUML diagrams) is open; Irene decides it. The draft is a specmgr TXT with a slide outline and speaker notes; it shows the existing SVG views of the architecture model and adds no new diagram.
- Slide 8 "Ethical and Legal Points" gives the evidence for HK g4.3 (decided by Irene on 2026-12-27): local only (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4), read-only (REQ c2f70569-d631-49ed-8d81-060b5e4334f4), classified docs and the AI model provider (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0070; task 38), no doc content in the logs (REQ 3d8e233b-3b28-4210-be16-974a0ca703e8, PR #46), the licence AGPL-3.0-only, and the Grundschutz and the Cyber Security Weisung of the Kanton Bern (QA f1070db2, 6.0040).

### Task List

#### Phase 100: Preparation

- [x] Task 100.100: Plan the presentation and prepare the material. Done on 2026-12-27: TXT 37bba807-6ad3-42d5-b953-85e0774109a8.
- [x] Task 100.110: Irene checks the plan and the material, and sets a date with the maintainer and the client. Done on 2026-12-27: Irene checked TXT 37bba807 point by point; the maintainer and the client confirmed Thu 2026-12-31.

#### Phase 200: Presentation

- [ ] Task 200.100: Hold the presentation and record the feedback.

#### Phase 300: Pull request

- [ ] Task 300.100: Run the gates; the shared pull request of the branch `feat-133-task-21-work-breakdown` closes #135.

## Progress

### Current Status

**As of 2026-12-31, 19:00Z**: The PR states and the numbers of task 21 are checked: TXT 37bba807 says 102 h with a reserve of about 10 h after D6 of the product owner (TXT 5b758a4f). Next: the presentation today (Task 200.100).

**As of 2026-12-27, 11:17Z**: Task 100.110 done: Irene checked the presentation (TXT 37bba807), and the date of Thu 2026-12-31 is confirmed by the maintainer and the client. Added: slide 5a (the changes after the session with the client), slide 9 with the plan as of 2026-12-27, a sentence for the client on slides 4 and 5, five more questions to expect. Next: on the morning of 2026-12-31, check the PR states and the numbers of task 21; then the presentation (Task 200.100).

**As of 2026-12-27, 09:53Z**: TXT 37bba807 has a Part 2: the time jump with the maintainer (task 40, about 15 minutes), because the client did her part on 2026-12-27 (QA eee0d81d); the presentation takes about 60 minutes. Next: Task 100.110.

**As of 2026-12-27, 08:43Z**: Task 100.100 done: the plan and the material are in TXT 37bba807-6ad3-42d5-b953-85e0774109a8 (ten slides with speaker notes, slide 8 for HK g4.3, the questions to expect, a section for the feedback). Next: Irene checks the plan and the material and confirms the date (Thu 2026-12-31, issue #5) with the maintainer and the client (Task 100.110). The figures of slide 9 come from TXT 5b758a4f after the session of 2026-12-30.

**As of 2026-12-27**: Work unit created (GitHub issue #135). Next: the plan, after PR #44 and PR #115 are merged.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 08:43:01.000Z - Plan and material drafted

TXT 37bba807-6ad3-42d5-b953-85e0774109a8 has the plan of the presentation (goal, audience, date, duration, means, result) and ten slides with speaker notes: the groups A, B and C with the scores and reasons (DEC d2b567df, DEC 8237ddad, DEC 1a22ba00), spikes A and B, the layer model and the views, the threat model, the ethical and legal points (HK g4.3, decided by Irene on 2026-12-27), and the plan for P2 and P3 without copied hours. The sources of the slide on ethical and legal points were checked.

#### 2026-12-27 07:50:00.000Z - Created

Work unit created: GitHub issue #135 and this feature (decided by Irene on 2026-12-27).
