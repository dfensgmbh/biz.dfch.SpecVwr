---
classification: null
created: '2026-12-09T09:28:17.994+01:00'
id: 42c04dbb-56e5-4275-af0e-ca6f405b75b5
status: draft
type: txt
updated: '2026-12-12T22:04:04.261+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W50

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. -->

Report for the week from 2026-12-07 to 2026-12-13, phase P0 (initiation and elicitation, until 2026-12-18). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: on track. The CISO meeting took place, the product owner decided on its results, and the roles of the project are now clear. The requirements walkthrough with the client took place on 2026-12-10 and 2026-12-11: the client confirmed the goals and requirements, with changes, and the product owner decided all open points on 2026-12-11. On 2026-12-12, all findings of the walkthrough were worked into the docs; five questions to the product owner are open. P0 has two open tasks before the milestone of 2026-12-18 (tasks 5 and 9). The budget of all roles until the release went up from about 278 h to about 329 h (approved changes, see Effort): about 8 h for the product owner as team member, and about 43 h because the project lead works full time from 2026-12-10 to 2026-12-31 (approved by her superior).

Correction to W49 (TXT 60951a8f-b40d-4bd5-b84b-7d57ca92eb8c): W49 said that the maintainer meeting answered all open questions; the CISO questions (QA 6.0040 to 6.0150) were open until 2026-12-08. W49 also called the superior of the project lead "the client"; the client is the key user at the customer of d-fens (see Done This Week).

## Done This Week

- Two reviews of PR #1 by the product owner worked in: seven new MUST REQs and a checkpoint at the end of P1 (task 42 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).
- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 and RSK 77136291-c264-4a44-9e09-e00e7d3a711f confirmed by the product owner (task 22 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9).
- System context updated to the P0 version (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).
- CISO meeting on 2026-12-08 (task 3 done; QA f1070db2-2f12-4885-99ae-ad067904eb48): the CISO overrules the classification column; logs are the only data that SpecVwr writes or sends. Seven new REQs; REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 and REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 changed.
- Project plan updated: new task 43 (data security and roles concept); advice (task 38) and support (task 37) start earlier, in P3; b1.6 and g1.8 are part of tasks 23 and 10.
- CI check of the commit messages added; code owner review OK.
- Roles made clear (2026-12-09, project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles, with an org chart): the client (key user) and the users work for a customer of d-fens; the project lead is also the business analyst and requirements engineer; the superior of the project lead approves the working time and decides on changes to the effort or the deadline.
- Shadowing of the client on 2026-12-09 (task 39, planned for P1, done early; TXT 848751d0-747b-499b-be16-07df1f32af06): the client finds docs in the file tree of VS Code and must read the names after the UUID; with many REQs this is slow. This confirms the table with visible titles and filters.
- Requirements management rules accepted (task 41 done; DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9, PR #6).
- Requirements walkthrough with the client on 2026-12-10 and 2026-12-11 (task 10 done; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7). Nothing is missing and no requirement is unnecessary. Changed on 2026-12-11 (decisions of the product owner): REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd (columns, two lines for each doc), REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0 (languages), REQ 316a93c5-4a82-4ebf-8937-36d731c36924 and REQ f37bc57a-0585-42ef-aab2-69d1e418fb58 (reference set), REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b (logging default), REQ c61eb452-905b-4133-87f2-ce2aca714e52 (OpenCode 2.0), new REQ a01a22dc-2a00-4301-b8ce-287302ffc76a (minimum terminal size); UC 88392659-e2a7-4aff-9071-ebc40d7dbafb, UC a16bd780-5710-4082-b4c7-68b71c4075d0 and GOL b81c9c0c-8f80-4265-b117-971533c5abb0. The other findings (search, filter, copy, history, refresh, keys, warnings) are worked in on 2026-12-12 (see below).
- Own review of all 67 DEC, GOL, REQ, RSK and UC of PR #1 (13 DEC, 4 GOL, 43 REQ, 2 RSK, 5 UC), with 10 findings; changes in commits 934ba92 and 62ea06b.
- All findings of the walkthrough worked into the docs: 10 new REQs (draft), 14 changed REQs, 5 UCs and GOL 7ce2584e-06f3-48de-8d7e-100c04963d54; the list is in PR #1 (comment of 2026-12-12).
- Sequence diagrams for the 5 UCs (TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5); the UCs now follow ASD-STE100 and the specmgr sequence skeleton.
- Generator for the reference set of docs added (feat-8, GitHub issue #8).

## Decisions This Week

- The docs index is kept in memory only and never written to the disk (product owner, 2026-12-07).
- The product owner is the team member for tasks 7, 17, 20 and 21 (about 8 h in P1); the superior of the project lead confirmed the effort.
- The project lead works full time from 2026-12-10 to 2026-12-31, approved by her superior on 2026-12-09 (project charter, Cost); the product owner agrees (RSK 77136291-c264-4a44-9e09-e00e7d3a711f, task 42).
- Classification: the decision of the CISO applies; SpecVwr shows the classification nowhere (product owner, 2026-12-09).
- REQ c4c064eb-3d97-442d-9d6a-a98790091728 rejected: SpecVwr is an OpenCode plugin and cannot register MCP tools.
- The logging REQs are accepted; task 21 also estimates the work from the CISO meeting.
- Walkthrough (product owner, 2026-12-11): the reference set is the real docs of the project plus synthetic docs up to 3,000 docs (2.0010); the log file is on and the logging over the network is off by default (6.0020); the lowest OpenCode version is 2.0 and the minimum terminal size is 113 columns and 19 rows (3.0020); a missing selected language is a warning, and the table shows two lines for each doc (1.0060).

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Requirements reviewed (end of P0) | 2026-12-18 | open, on track |
| Concept and proof of concept (end of P1) | 2027-01-01 | planned |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | planned |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open P0 tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): task 5 (system context, final version after the proof of concept) and task 9 (REQ and UC artifacts: all answered questions are in the docs; five questions to the product owner in PR #1 are open). Tasks 41, 10 and 39 are done.

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | 42 h | 50 h | about 263 h (was about 220 h) |
| All roles | | | about 329 h (was about 278 h) |

## Risks and Issues

- RSK 77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer before the fixed deadline): open; the CISO meeting added work (OpenTelemetry with network export, protection against Markdown injection, SECURITY.md and CONTRIBUTING.md, fixes for two versions). Task 21 estimates it; the checkpoint (task 42) decides.
- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer): accepted; the team member tasks add load in P1.
- P1 has three weeks over Christmas and New Year.

## Requests to the Product Owner

- PR #1: the condition for your approval is met (the changes from the walkthrough are listed in the PR comments of 2026-12-11 and 2026-12-12). I suggest that you approve PR #1 now and that the answers to the five questions go into a new pull request. Do you agree, or do you want the answers in PR #1 before you approve?
- Answer the five questions in PR #1 (comment of 2026-12-12): an own symbol for errors (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061), paging (UC 88392659-e2a7-4aff-9071-ebc40d7dbafb), "the same position" (REQ 0890636c-5b70-4ffa-ac48-ebeb312744a4), search in the body and sort by more than one column (UC 54fc7288-f870-4b0d-93dc-a4c200f35429), other ways to find contradictions (UC abfa2eb2-c1f0-4043-8edc-f91969ca891e).
- Plan the team sessions early in P1 (tasks 7, 17, 20 and 21).

## Plan for Next Week (2026-12-14 to 2026-12-20)

- Work in the answers of the product owner to the five questions (task 9), in PR #1 or in a new pull request, as the product owner decides.
- Reach the milestone at the end of P0 on 2026-12-18.
- Start P1: preparation of the proof of concept (tasks 12 and 13).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-12 21:05:00.000Z - Completed and published

Added the work of 2026-12-12 (own review, all walkthrough findings in the
docs, sequence diagrams) and the shadowing of 2026-12-09; updated the open
tasks, the requests and the plan; the summary states the budget change
neutrally. Published with a GitHub issue for the product owner.

### 2026-12-09 12:30:00.000Z - Full time in December

Effort updated: full time of the project lead from 2026-12-10 to 2026-12-31 (about 43 h more until the release).

### 2026-12-09 08:30:00.000Z - Draft created

Draft made from the facts of the week until 2026-12-09. Open until the end of the week: the result of the walkthrough, the hours of the project lead, the GitHub issue for the product owner.
