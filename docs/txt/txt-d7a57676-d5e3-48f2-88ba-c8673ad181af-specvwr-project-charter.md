---
classification: null
created: '2026-11-30T20:12:37.335+01:00'
id: d7a57676-d5e3-48f2-88ba-c8673ad181af
status: draft
type: txt
updated: '2026-11-30T20:12:37.335+01:00'
version: 1.0.0
---

# SpecVwr Project Charter

<!-- Draft of the project charter (competency a1.1: goals, cost, time, quality, scope, responsibilities and method). The roles are suggestions. Open points are marked "Open" and are asked in QA 850d1d09-40af-480b-b716-33295a157159 (0.0070 to 0.0120). -->

This charter states the goals, the scope, the time, the cost, the quality, the roles and the method of the SpecVwr project. It is a draft made from the interviews; the roles are suggestions that the maintainer must confirm.

## Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find and Navigate SpecMgr Docs in OpenCode
- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly
- GOL d637f63d-b85e-4898-845c-578a38e19c1b: Deliver the First Version by 2027-02-20
- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens

## Scope

In scope: a read-only OpenCode v2 plugin with a terminal user interface that shows the SpecMgr docs in a table with search, filter, sort, paging, references, languages and warnings (REQ artifacts in docs/req/, use cases in docs/uc/, system context in TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).

Out of scope: changes to docs, ADRs, FEATs, the OpenCode desktop interface, other tools than OpenCode v2 (see docs/dec/).

## Time

| Milestone | Date |
|---|---|
| Requirements reviewed (end of P0) | 2026-12-18 |
| Concept and proof of concept (end of P1) | 2027-01-08 |
| Three iterations of two weeks (P2) | 2027-01-11 to 2027-02-12 |
| Release 1.0.0 accepted (P3) | 2027-02-20 (fixed) |
| Operation and support (P4) | 2027-02-22 to 2027-06 |

Project plan: TSK f7468942-1f7e-4f56-ae74-a143c498b8e3.

## Cost

Open (QA 0.0080): the effort budget in hours until 2027-02-20 and until June 2027, and other costs (licences, AI model subscription, a Linux test computer).

## Quality

- The acceptance criteria of the first version: a user can search, filter and sort the docs and follow the references between them (QA 1.0070).
- The CI gates for each pull request (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024).
- The load-time limits (REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e).
- Open (QA 0.0110): other quality goals.

## Roles (Suggestion)

| Role | Person | Responsibilities |
|---|---|---|
| Client and product owner | specmgr maintainer (architect) | sets the goals and priorities, decides on scope changes, accepts the release |
| Project lead and developer | Irene Hofstetter | plans, elicits and documents the requirements, designs, builds, tests and delivers SpecVwr, reports the progress |
| Key user | business analyst | gives requirements, reviews prototypes and requirements, takes part in the acceptance |
| Users | architects, testers | give feedback, use SpecVwr after the delivery |
| Security advisor | CISO | gives the security requirements, reviews the security concept |
| Reviewer | Open: a person other than the developer | approves each pull request (AGENTS.md) |
| Code owner | Open (suggestion: the maintainer) | reviews changes to CI, justfile, gate scripts and decisions |
| Maintainers after the project | d-fens employees | maintain SpecVwr after the handover (QA 7.0010) |

Open (QA 0.0070 and 0.0090): who is the client for d-fens, who approves pull requests, who is the code owner.

## Method

Open: the process model is selected in task 11 of the project plan (comparison of HERMES, Scrum and Kanban, then tailoring). Open (QA 0.0120): does d-fens require a method?

## Communication

Suggestion: a short progress report to the maintainer after each iteration and at each milestone. Open (QA 0.0100).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-11-30 19:25:00.000Z - Created

Draft made from the interviews. The roles are suggestions; cost, method and the reviewer and code owner are open.
