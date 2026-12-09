---
classification: null
created: '2026-12-09T09:28:17.994+01:00'
id: 42c04dbb-56e5-4275-af0e-ca6f405b75b5
status: draft
type: txt
updated: '2026-12-09T13:30:00.000+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W50

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. DRAFT: published at the end of the week; TODO marks what is still open. -->

Report for the week from 2026-12-07 to 2026-12-13, phase P0 (initiation and elicitation, until 2026-12-18). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: on track, with more effort than planned. The CISO meeting took place, the product owner decided on its results, and the roles of the project are now clear. The requirements walkthrough with the client took place on 2026-12-09 (TODO: result). P0 has four open tasks before the milestone of 2026-12-18. The effort of all roles until the release went up from about 278 h to about 329 h: about 8 h for the product owner as team member, and about 43 h because the project lead works full time from 2026-12-10 to 2026-12-31 (approved by her superior).

Correction to W49 (TXT 60951a8f-b40d-4bd5-b84b-7d57ca92eb8c): W49 said that the maintainer meeting answered all open questions; the CISO questions (QA 6.0040 to 6.0150) were open until 2026-12-08. W49 also called the superior of the project lead "the client"; the client is the key user at the customer of d-fens (see Done This Week).

## Done This Week

- Two reviews of PR #1 by the product owner worked in: seven new MUST REQs and a checkpoint at the end of P1 (task 42 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).
- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 and RSK 77136291-c264-4a44-9e09-e00e7d3a711f confirmed by the product owner (task 22 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9).
- System context updated to the P0 version (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).
- CISO meeting on 2026-12-08 (task 3 done; QA f1070db2-2f12-4885-99ae-ad067904eb48): the CISO overrules the classification column; logs are the only data that SpecVwr writes or sends. Seven new REQs; REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 and REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 changed.
- Project plan updated: new task 43 (data security and roles concept); advice (task 38) and support (task 37) start earlier, in P3; b1.6 and g1.8 are part of tasks 23 and 10.
- CI check of the commit messages added; code owner review OK.
- Roles made clear (2026-12-09, project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles, with an org chart): the client (key user) and the users work for a customer of d-fens; the project lead is also the business analyst and requirements engineer; the superior of the project lead approves the working time and decides on changes to the effort or the deadline.
- Requirements walkthrough with the client on 2026-12-09 (task 10; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7). TODO: result and changed REQs.

## Decisions This Week

- The docs index is kept in memory only and never written to the disk (product owner, 2026-12-07).
- The product owner is the team member for tasks 7, 17, 20 and 21 (about 8 h in P1); the superior of the project lead confirmed the effort.
- The project lead works full time from 2026-12-10 to 2026-12-31, approved by her superior on 2026-12-09 (project charter, Cost); the product owner agrees (RSK 77136291-c264-4a44-9e09-e00e7d3a711f, task 42).
- Classification: the decision of the CISO applies; SpecVwr shows the classification nowhere (product owner, 2026-12-09).
- REQ c4c064eb-3d97-442d-9d6a-a98790091728 rejected: SpecVwr is an OpenCode plugin and cannot register MCP tools.
- The logging REQs are accepted; task 21 also estimates the work from the CISO meeting.

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Requirements reviewed (end of P0) | 2026-12-18 | open, on track |
| Concept and proof of concept (end of P1) | 2027-01-01 | planned |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | planned |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open P0 tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): task 5 (system context, final version after the proof of concept), task 41 (requirements management rules), task 9 (REQ and UC artifacts), task 10 (walkthrough; TODO: status after 2026-12-09).

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | TODO | TODO (8 h in W49 plus this week) | about 263 h (was about 220 h) |
| All roles | | | about 329 h (was about 278 h) |

## Risks and Issues

- RSK 77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer before the fixed deadline): open; the CISO meeting added work (OpenTelemetry with network export, protection against Markdown injection, SECURITY.md and CONTRIBUTING.md, fixes for two versions). Task 21 estimates it; the checkpoint (task 42) decides.
- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer): accepted; the team member tasks add load in P1.
- P1 has three weeks over Christmas and New Year.

## Requests to the Product Owner

- Approve PR #1 by 2026-12-11, after the list of the REQs that the walkthrough changed.
- Plan the team sessions early in P1 (tasks 7, 17, 20 and 21).

## Plan for Next Week (2026-12-14 to 2026-12-20)

- Work in the findings of the walkthrough (tasks 9 and 10).
- Write the requirements management rules (task 41).
- Reach the milestone at the end of P0 on 2026-12-18.
- Start P1: shadowing of the client (task 39), preparation of the proof of concept (tasks 12 and 13).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-09 12:30:00.000Z - Full time in December

Effort updated: full time of the project lead from 2026-12-10 to 2026-12-31 (about 43 h more until the release).

### 2026-12-09 08:30:00.000Z - Draft created

Draft made from the facts of the week until 2026-12-09. Open until the end of the week: the result of the walkthrough, the hours of the project lead, the GitHub issue for the product owner.
