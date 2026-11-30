---
classification: null
created: '2026-11-30T20:12:37.335+01:00'
id: d7a57676-d5e3-48f2-88ba-c8673ad181af
status: draft
type: txt
updated: '2026-11-30T22:20:00.000+01:00'
version: 1.0.0
---

# SpecVwr Project Charter

<!-- Draft of the project charter (competency a1.1: goals, cost, time, quality, scope, responsibilities and method). The roles are suggestions. Open points are marked "Open" and are asked in QA 850d1d09-40af-480b-b716-33295a157159 (0.0070 to 0.0120 and 1.0080). -->

This charter states the goals, the scope, the time, the cost, the quality, the roles and the method of the SpecVwr project. It is a draft made from the interviews; the roles are suggestions that the maintainer must confirm.

## Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find and Navigate SpecMgr Docs in OpenCode
- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly
- GOL d637f63d-b85e-4898-845c-578a38e19c1b: Deliver the First Version by 2027-02-20
- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens

## Scope

In scope: a read-only OpenCode v2 plugin with a terminal user interface that shows the SpecMgr docs in a table with search, filter, sort, paging, references in both directions (the docs that a doc refers to and the docs that refer to it), languages and warnings (REQ artifacts in docs/req/, use cases in docs/uc/, system context in TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).

Out of scope:

- Changes to the docs: SpecVwr only reads them (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053).
- Showing ADRs and FEATs in the first version (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a).
- A diagram view of the artifacts (DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b).
- The OpenCode desktop and web interfaces in the first version (DEC 31ec07ed-0384-4379-94a2-9bafd9cc291a).
- Other tools than OpenCode v2 (DEC 1c383064-b767-4329-b02b-6ce2159da815).
- A filter by classification: SpecVwr shows all docs (DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17).
- New artifact types without a code change (DEC d3449452-ae91-4f67-b9c8-821a92985add).

## Constraints

These conditions limit the solution; they are not goals.

- SpecVwr is an OpenCode v2 terminal plugin and follows the OpenCode v2 plugin conventions (REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ 555544de-a3a9-40bd-b066-eefef50b410a).
- The technology is Node.js with TypeScript, as given by OpenCode (DEC 1c383064-b767-4329-b02b-6ce2159da815, QA 0.0030).
- SpecVwr runs on Linux and Windows (REQ 055b79d7-6787-4607-a178-c9b59f8c527d).
- The licence is AGPL-3.0-only (REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f).
- SpecVwr does not change the docs (REQ c2f70569-d631-49ed-8d81-060b5e4334f4, DEC 55a9631b-a606-4bcb-9c98-964b47fb3053).
- All data stays on the local computer (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17).
- The user interface is in English (REQ 884270b0-5c16-4827-acd5-2e72f3835012).

## Time

| Milestone | Date |
|---|---|
| Requirements reviewed (end of P0) | 2026-12-18 |
| Concept and proof of concept (end of P1) | 2027-01-08 |
| Three iterations of two weeks (P2) | 2027-01-11 to 2027-02-12 |
| Release 1.0.0 accepted (P3) | 2027-02-20 (fixed) |
| Operation and support (P4) | 2027-02-22 to 2027-06-11 |

P0 ends on 2026-12-18 only with the work that the concept needs: the CISO interview, the charter, the system context, the goal conflicts, the requirements management rules, the REQ and UC artifacts, their review and the process model (tasks 3, 4, 5, 6, 41, 9, 10 and 11). The personas, the BPMN model, the shadowing and the time jump (tasks 7, 8, 39 and 40) run in P1 together with the concept. Reason: twelve P0 tasks were open on 2026-11-30, several need appointments with other people, and the deadline has priority over the scope (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9). The end of P0 on 2026-12-18 stays realistic because the project lead and the stakeholders have much time for the project in December 2026.

P4 lasts until 2027-06-11 because the business analyst needs SpecVwr in early June 2027 (QA 0.0061).

Project plan: TSK f7468942-1f7e-4f56-ae74-a143c498b8e3.

## Cost

Effort of the project lead and developer (estimate by Irene Hofstetter, 8 hours per day, no holidays planned):

| Period | Days per week | Days | Hours |
|---|---|---|---|
| 2026-11-30 to 2026-12-31 (about 4.5 weeks) | 3 | about 13 | about 105 |
| 2027-01-01 to 2027-02-20 (about 7 weeks) | 2 | about 14 | about 115 |
| Until the release (P0 to P3) | | about 27 | about 220 |
| 2027-02-22 to 2027-06-11, P4 (16 weeks) | 2 | 32 | 256 |
| Total | | about 59 | about 475 |

Open (QA 0.0080): the maintainer confirms this budget; the effort of the stakeholders (interviews, reviews, acceptance); other costs (licences, AI model subscription, a Linux test computer) and who pays them.

## Quality

### Product

- The acceptance criteria of the first version: a user can search, filter and sort the docs, follow the references between them (QA 1.0070), and see the docs that refer to a doc (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62; the maintainer confirms in QA 1.0080).
- The measurable criteria of GOL b81c9c0c-8f80-4265-b117-971533c5abb0 and GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9.
- The load-time limits (REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e).
- All functions work with the keyboard only (REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7).
- SpecVwr runs on Linux and Windows (REQ 055b79d7-6787-4607-a178-c9b59f8c527d).
- No data leaves the local computer (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).

### Process

- The CI gates pass for each pull request (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024).
- A person other than the developer approves each pull request (AGENTS.md; who: see Roles).
- A test concept with test cases from the use cases (task 25 of the project plan).
- A security review of the implementation against the security concept before the release (task 32).
- An acceptance test with a written record (task 35).

Open (QA 0.0110): other quality goals of the maintainer.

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

### 2026-11-30 21:20:00.000Z - Block 2 reviewed (cost, quality)

Reviewed by Irene Hofstetter. Cost: effort estimate of the project lead (2 days per week, 3 days per week in December 2026, about 220 hours until the release and 256 hours in P4); the maintainer confirms it in QA 0.0080. Quality is split into Product and Process: the incoming references are in the acceptance criteria, the GOL criteria and three testable REQs are added, and the process checks (second reviewer, test concept, security review, acceptance test) are named.

### 2026-11-30 21:00:24.000Z - Block 1 reviewed (goals, scope, time)

Reviewed by Irene Hofstetter. GOL b81c9c0c and GOL fcb3a8e1 now have measurable criteria; the incoming references are the new REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 (MUST; the maintainer confirms in QA 1.0080). Out of Scope is a list with one decision per point; the new section Constraints lists the given conditions. P0 ends on 2026-12-18 with tasks 3, 4, 5, 6, 41, 9, 10 and 11; tasks 7, 8, 39 and 40 move to P1. P4 lasts until 2027-06-11 (the BA needs SpecVwr in early June 2027). The incoming references are in scope: they show which docs are impacted by a change, one of the main reasons for SpecVwr. Cost, quality, roles, method and communication are not yet reviewed.

### 2026-11-30 19:25:00.000Z - Created

Draft made from the interviews. The roles are suggestions; cost, method and the reviewer and code owner are open.
