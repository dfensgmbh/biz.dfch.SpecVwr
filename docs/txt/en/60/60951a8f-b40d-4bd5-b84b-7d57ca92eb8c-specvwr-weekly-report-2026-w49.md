---
classification: null
created: '2026-12-06T13:14:03.331+01:00'
id: 60951a8f-b40d-4bd5-b84b-7d57ca92eb8c
status: draft
type: txt
updated: '2026-12-09T09:33:03.856+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W49

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. -->

Report for the week from 2026-11-30 to 2026-12-06, phase P0 (initiation and elicitation, until 2026-12-18). Author: Irene Hofstetter (project lead and developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: on track. The project charter and the goals are reviewed, the maintainer meeting of 2026-12-06 answered all open questions, and eleven decisions are accepted. P0 has five open tasks before the milestone of 2026-12-18; all meetings for them will take place before that date.

## Done This Week

- Project charter reviewed in three blocks (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af): goals, scope, time, cost, quality, roles, method, communication; Gantt chart of the project plan; P2 starts on 2027-01-04.
- The four goals reviewed for measurability and consistency (GOL 7ce2584e-06f3-48de-8d7e-100c04963d54, GOL b81c9c0c-8f80-4265-b117-971533c5abb0, GOL d637f63d-b85e-4898-845c-578a38e19c1b, GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9).
- Budget of the project lead approved by the client (2026-12-05); effort of all roles confirmed by the client (2026-12-06).
- Maintainer meeting on 2026-12-06: all questions of the agenda answered (QA 850d1d09-40af-480b-b716-33295a157159) and carried over into the decisions, requirements, goals, risks and the charter.
- Process model selected and accepted: HERMES 2022 with Scrum-style iterations (DEC d1e56d63-ef11-4b24-b226-8b2be1047175); task 11 of the project plan is done.
- The separate QA for the requirements management rules was cancelled; the specmgr templates already define most attributes.

## Decisions This Week

- Eleven decisions accepted by the product owner (QA 0.0130).
- All requirements stay MUST; when the deadline is at risk, the product owner decides at that time (QA 0.0062, DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9).
- Supported types: all except ADR, FEAT and SYSRS; references are structured references and UUIDs in the free text; incoming references are MUST (QA 1.0010, 1.0080).
- Quality: all CI gates of biz.dfch.SpecMgrDemo except Java, 99 % line coverage (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c), architecture model after Rozanski and Woods in Structurizr (REQ 37f868d0-a671-4a02-8316-0a46c52b3007).
- First a proof of concept for how SpecVwr reads the docs; no second SpecMgr instance; specmgr CLI calls are acceptable (QA 3.0060).
- Delivery as a public npm package (QA 7.0020).

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Requirements reviewed (end of P0) | 2026-12-18 | open, on track |
| Concept and proof of concept (end of P1) | 2027-01-01 | planned |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | planned |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open P0 tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): task 3 (CISO interview), task 5 (system context, after the proof of concept), task 41 (requirements management rules), task 9 (REQ and UC review), task 10 (requirements walkthrough with the maintainer and the business analyst).

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | 8 h | not recorded before this week | about 220 h |

From this report on, the hours are recorded every week, so that the estimate and the actual effort can be compared.

## Risks and Issues

- RSK 77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer before the fixed deadline): open; the new quality requirements add effort.
- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer): accepted by the product owner.
- P1 has three weeks over Christmas and New Year for sixteen tasks; the work breakdown (task 21) checks this.

## Requests to the Product Owner

- Review and approve PR #1 by 2026-12-11 (QA 0.0150).
- Confirm the probability and impact of the two risks above (task 22 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9).
- An appointment for the requirements walkthrough with the business analyst before 2026-12-18 (task 10).

## Plan for Next Week (2026-12-07 to 2026-12-13)

- Review the REQ and UC artifacts and prepare the walkthrough (tasks 9 and 10).
- Interview the CISO (task 3).
- Write the requirements management rules as a DEC or SOP (task 41).
- Prepare the proof of concept for P1 (tasks 12 and 13).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-09 08:35:00.000Z - Correction

Corrected by Irene Hofstetter; the text above stays as it was sent to the product owner:

- Summary and Done This Week: the maintainer meeting of 2026-12-06 did not answer all open questions. The CISO questions (QA 850d1d09-40af-480b-b716-33295a157159, 6.0040 to 6.0150) were open until the CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48).
- Done This Week: "the client" who approved the budget (2026-12-05) and confirmed the effort of all roles (2026-12-06) is the superior of the project lead. The client is the key user at the customer of d-fens (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles, made clear on 2026-12-09).
- Header: the role of the author is project lead, business analyst and requirements engineer, and developer.

The weekly report 2026-W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5) also names these corrections.

### 2026-12-06 12:25:00.000Z - Created

Draft of the first weekly report. The project lead checked the content and gave the effort (8 h this week); the GitHub issue for the product owner is created.
