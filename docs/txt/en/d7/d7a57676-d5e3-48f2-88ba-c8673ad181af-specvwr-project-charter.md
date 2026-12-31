---
classification: null
created: '2026-11-30T20:12:37.335+01:00'
id: d7a57676-d5e3-48f2-88ba-c8673ad181af
status: draft
type: txt
updated: '2026-12-28T23:22:35.000+01:00'
version: 1.0.0
---

# SpecVwr Project Charter

<!-- Project charter (competency a1.1: goals, cost, time, quality, scope, responsibilities and method). The roles and the effort were confirmed in the meeting of 2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0070 to 0.0120 and 1.0080). -->

This charter states the goals, the scope, the time, the cost, the quality, the roles and the method of the SpecVwr project. It is made from the interviews. In the meeting of 2026-12-06, the maintainer confirmed the roles (QA 0.0070, 0.0090), and the superior of the project lead confirmed the effort of all roles (QA 0.0080). On 2026-12-09 the roles were made clear: the client is the key user, the project lead is also the business analyst and requirements engineer of the project, and the superior of the project lead is not the client (see Roles).

## Goals

- GOL 7ce2584e-06f3-48de-8d7e-100c04963d54: Find SpecMgr Docs in OpenCode
- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly
- GOL d637f63d-b85e-4898-845c-578a38e19c1b: Deliver the First Version by 2027-02-20
- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens

## Scope

In scope: a read-only OpenCode v2 plugin with a terminal user interface that shows the SpecMgr docs in a table with search, filter, sort, paging, references in both directions (the docs that a doc refers to and the docs that refer to it), languages and warnings (REQ artifacts in docs/req/, use cases in docs/uc/, system context in TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).

Out of scope:

- Changes to the docs: SpecVwr only reads them (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053).
- Showing ADRs, FEATs and SYSRSs in the first version (DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a).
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
- All data stays on the local computer, except the logs over the network when the user switches this on (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17; CISO, 2026-12-08).
- The user interface is in English (REQ 884270b0-5c16-4827-acd5-2e72f3835012).

## Time

| Milestone | Date |
|---|---|
| Requirements reviewed (end of P0) | 2026-12-18 |
| Concept and proof of concept (end of P1), with the checkpoint on effort and quality targets (task 42) | 2027-01-01 |
| Three iterations of two weeks (P2) | 2027-01-04 to 2027-02-12 |
| Release 1.0.0 accepted (P3) | 2027-02-20 (fixed) |
| Operation and support (P4) | 2027-02-22 to 2027-06-11 |

P0 ends on 2026-12-18 only with the work that the concept needs: the CISO interview, the charter, the system context, the goal conflicts, the requirements management rules, the REQ and UC artifacts, their review and the process model (tasks 3, 4, 5, 6, 41, 9, 10 and 11). The personas, the process model as UML activity diagrams, the shadowing and the time jump (tasks 7, 8, 39 and 40) run in P1 together with the concept. Reason: twelve P0 tasks were open on 2026-11-30, several need appointments with other people, and the deadline has priority over the scope (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9). The end of P0 on 2026-12-18 stays realistic because the project lead and the stakeholders have much time for the project in December 2026.

P4 lasts until 2027-06-11 because the client needs SpecVwr in early June 2027 (QA 0.0061).

Project plan: TSK f7468942-1f7e-4f56-ae74-a143c498b8e3.

Gantt chart of the project plan. Each task is shown over its whole phase,
because the plan gives only the phase of each task; the start and the
duration of each task follow from the work breakdown (task 21 of the
project plan).

```plantuml
@startgantt
title SpecVwr Project Plan
printscale weekly
Project starts 2026-11-22
today is 2026-12-28 and is colored in Orange

-- P0 Initiation and elicitation --
[P0 Initiation and elicitation] as [P0] starts 2026-11-22 and ends 2026-12-18
[P0] is colored in SteelBlue
[T1 Interviews: maintainer and client] as [T1] starts 2026-11-22 and ends 2026-11-29
[T3 CISO interview] as [T3] starts 2026-11-22 and ends 2026-12-18
[T4 Project charter] as [T4] starts 2026-11-22 and ends 2026-12-18
[T5 System context] as [T5] starts 2026-11-22 and ends 2026-12-18
[T6 Goal conflicts as DEC] as [T6] starts 2026-11-22 and ends 2026-12-18
[T41 Requirements management rules] as [T41] starts 2026-11-22 and ends 2026-12-18
[T9 REQ and UC artifacts] as [T9] starts 2026-11-22 and ends 2026-12-18
[T10 Requirements walkthrough] as [T10] starts 2026-11-22 and ends 2026-12-18
[T11 Process model (DEC)] as [T11] starts 2026-11-22 and ends 2026-12-18
[Maintainer meeting] happens 2026-12-06
[Requirements reviewed (end of P0)] happens 2026-12-18

-- P1 Research and concept --
[P1 Research and concept] as [P1] starts 2026-12-14 and ends 2027-01-01
[P1] is colored in SteelBlue
[T2 Research OpenCode plugin API] as [T2] starts 2026-11-22 and ends 2026-11-29
[T7 Personas] as [T7] starts 2026-12-14 and ends 2027-01-01
[T8 Activity diagrams as-is and to-be] as [T8] starts 2026-12-14 and ends 2027-01-01
[T39 Shadowing of the client] as [T39] starts 2026-12-14 and ends 2027-01-01
[T40 Time jump with mockup] as [T40] starts 2026-12-14 and ends 2027-01-01
[T12 Variants: reading the docs, TUI table] as [T12] starts 2026-12-14 and ends 2027-01-01
[T13 Proof of concept] as [T13] starts 2026-12-14 and ends 2027-01-01
[T45 Spike A: SpecMgr MCP server] as [T45] starts 2026-12-20 and ends 2026-12-20
[T46 Spike B: reader A1 light] as [T46] starts 2026-12-22 and ends 2026-12-22
[T47 Representation of the docs analysis] as [T47] starts 2026-12-21 and ends 2026-12-21
[T14 Weighted scoring and DEC] as [T14] starts 2026-12-14 and ends 2027-01-01
[T15 Analyse a docs folder] as [T15] starts 2026-12-14 and ends 2027-01-01
[T16 Data model of the index] as [T16] starts 2026-12-14 and ends 2027-01-01
[T17 Threat model and RSK] as [T17] starts 2026-12-14 and ends 2027-01-01
[T18 Mockups and prototype] as [T18] starts 2026-12-14 and ends 2027-01-01
[T19 Realisation concept] as [T19] starts 2026-12-14 and ends 2027-01-01
[T20 Platform and deployment] as [T20] starts 2026-12-14 and ends 2027-01-01
[T21 Work breakdown] as [T21] starts 2026-12-14 and ends 2027-01-01
[T22 Present the concept] as [T22] starts 2026-12-14 and ends 2027-01-01
[T23 Workstation and Linux test machine] as [T23] starts 2026-12-14 and ends 2027-01-01
[T42 Checkpoint: effort and quality targets] happens 2027-01-01
[Concept and proof of concept (end of P1)] happens 2027-01-01

-- P2 Realisation --
[P2 Realisation] as [P2] starts 2027-01-04 and ends 2027-02-12
[P2] is colored in SteelBlue
[Iteration 1] as [I1] starts 2027-01-04 and ends 2027-01-15
[Iteration 2] as [I2] starts 2027-01-18 and ends 2027-01-29
[Iteration 3] as [I3] starts 2027-02-01 and ends 2027-02-12
[I1] is colored in LightSteelBlue
[I2] is colored in LightSteelBlue
[I3] is colored in LightSteelBlue
[T24 CI pipeline and gates] as [T24] starts 2027-01-04 and ends 2027-02-12
[T44 Doc versions before the specmgr pin goes above 0.40.0] as [T44] starts 2027-01-04 and ends 2027-02-12
[T25 Test concept] as [T25] starts 2027-01-04 and ends 2027-02-12
[T26 Server part] as [T26] starts 2027-01-04 and ends 2027-02-12
[T27 TUI part] as [T27] starts 2027-01-04 and ends 2027-02-12
[T28 Automated and performance tests] as [T28] starts 2027-01-04 and ends 2027-02-12
[T29 Iteration reviews] as [T29] starts 2027-01-04 and ends 2027-02-12
[T30 Changes to the concept] as [T30] starts 2027-01-04 and ends 2027-02-12
[T31 Package and version] as [T31] starts 2027-01-04 and ends 2027-02-12
[T43 Data security and roles concept] as [T43] starts 2027-01-04 and ends 2027-02-12

-- P3 Delivery and acceptance --
[P3 Delivery and acceptance] as [P3] starts 2027-02-15 and ends 2027-02-20
[P3] is colored in SteelBlue
[T32 Security review] as [T32] starts 2027-02-15 and ends 2027-02-20
[T33 Deliver release 1.0.0] as [T33] starts 2027-02-15 and ends 2027-02-20
[T34 Training for the client] as [T34] starts 2027-02-15 and ends 2027-02-20
[T38 Advice on classified docs] as [T38] starts 2027-02-15 and ends 2027-02-20
[T35 Acceptance test] as [T35] starts 2027-02-15 and ends 2027-02-20
[Release 1.0.0 accepted (fixed)] happens 2027-02-20

-- P4 Operation and support --
[P4 Operation and support] as [P4] starts 2027-02-22 and ends 2027-06-11
[P4] is colored in SteelBlue
[T36 Monitor dependencies] as [T36] starts 2027-02-22 and ends 2027-06-11
[T37 Support] as [T37] starts 2027-02-15 and ends 2027-06-11
[End of operation and support] happens 2027-06-11

' Progress: state of the project plan (TSK f7468942) on the "today" date.
' Done: ticked in the project plan.
[T1] is 100% completed
[T2] is 100% completed
[T3] is 100% completed
[T4] is 100% completed
[T6] is 100% completed
[T9] is 100% completed
[T10] is 100% completed
[T11] is 100% completed
[T15] is 100% completed
[T39] is 100% completed
[T41] is 100% completed
[T46] is 100% completed
[T47] is 100% completed
[T1] is colored in LightGreen
[T2] is colored in LightGreen
[T3] is colored in LightGreen
[T4] is colored in LightGreen
[T6] is colored in LightGreen
[T9] is colored in LightGreen
[T10] is colored in LightGreen
[T11] is colored in LightGreen
[T15] is colored in LightGreen
[T39] is colored in LightGreen
[T41] is colored in LightGreen
[T46] is colored in LightGreen
[T47] is colored in LightGreen
' Done late: ticked in the project plan, but after the first day for which
' the project plan planned it.
[T5] is 100% completed
[T7] is 100% completed
[T8] is 100% completed
[T23] is 100% completed
[T45] is 100% completed
[T12] is 100% completed
[T13] is 100% completed
[T14] is 100% completed
[T17] is 100% completed
[T18] is 100% completed
[T19] is 100% completed
[T5] is colored in Gold
[T7] is colored in Gold
[T8] is colored in Gold
[T45] is colored in Gold
[T23] is colored in Gold
[T12] is colored in Gold
[T13] is colored in Gold
[T14] is colored in Gold
[T17] is colored in Gold
[T18] is colored in Gold
[T19] is colored in Gold
' Late: open after the first day for which the project plan planned it
' (the schedule of GitHub issue #5).
[T16] is colored in Tomato
' The legend in the image, so that the colours are clear without the text
' below the chart (requested by Irene on 2026-12-28).
<style>
legend {
  BackGroundColor White
}
</style>
legend right
  <back:LightGreen>    </back> done
  <back:Gold>    </back> done late (after the planned day)
  <back:Tomato>    </back> late, still open
  <back:#E2E2F0>    </back> open, not late
  <back:SteelBlue>    </back> phase
  <back:LightSteelBlue>    </back> iteration
  <color:Orange>|</color> today (the last update of the progress)
endlegend
@endgantt
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![Gantt chart of the SpecVwr project plan](../../../img/d7a57676-d5e3-48f2-88ba-c8673ad181af-specvwr-project-charter-1.svg)

Legend (also in the image): green = done (ticked in the project plan); gold = done late (ticked, but after the first day for which the project plan planned it, so that the slip stays visible after the task is done; decided by the product owner on 2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0040); red = late (open after the first day for which the project plan planned it; a task that was planned again stays red, so that the slip stays visible); light purple = open and not late; dark blue = phase; light blue = iteration; orange line = the day of the last update of the progress. A task without a planned day is late only when its phase has ended. Change the progress when a task is ticked or becomes late.

## Cost

Effort of the project lead, business analyst and requirements engineer, and developer (estimate by Irene Hofstetter, 8 hours per day, no holidays planned):

| Period | Days per week | Days | Hours |
|---|---|---|---|
| 2026-11-30 to 2026-12-09 (about 1.5 weeks) | 3 | about 4.5 | about 36 |
| 2026-12-10 to 2026-12-31 (full time; 24 and 31 December half days, 25 December free) | 5 | 14 | 112 |
| 2027-01-01 to 2027-02-20 (about 7 weeks) | 2 | about 14 | about 115 |
| Until the release (P0 to P3) | | about 32.5 | about 263 |
| 2027-02-22 to 2027-06-11, P4 (16 weeks) | 2 | 32 | 256 |
| Total | | about 64.5 | about 519 |

The superior of the project lead approved this budget on 2026-12-05. On 2026-12-09 the superior approved full time for the project lead from 2026-12-10 to 2026-12-31 (before: 3 days per week in December); from 2027-01-01 the project lead works 2 days per week again. This adds about 43 h until the release.

Effort of all roles (estimate from the tasks of the project plan, reviewed by the project lead; confirmed by the superior of the project lead on 2026-12-06, QA 0.0080):

| Role | Until the release (P0 to P3) | P4 | Total |
|---|---|---|---|
| Project lead, business analyst and requirements engineer, developer | about 263 h | 256 h | about 519 h |
| Maintainer (product owner, reviewer, code owner, team member) | about 48 h | about 16 h | about 64 h |
| Client (key user) | about 14 h | about 8 h | about 22 h |
| CISO (security advisor) | about 3.5 h | none | about 3.5 h |
| Total | about 329 h | about 280 h | about 608 h |

2026-12-07: the hours of the maintainer until the release include about 8 h as team member in P1 (personas about 2 h, security measures about 1 h, platform check about 1 h, estimates about 3 h, preparation about 1 h). The superior of the project lead confirmed this change of the effort on 2026-12-07.

Other costs: none. The equipment (for example a Linux test computer) and the subscriptions are available (QA 0.0080).

## Quality

### Product

- The acceptance criteria of the first version: a user can search, filter and sort the docs, follow the references between them (QA 1.0070), and see the docs that refer to a doc (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62; confirmed in QA 1.0080).
- The measurable criteria of GOL b81c9c0c-8f80-4265-b117-971533c5abb0 and GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9.
- The load-time limits (REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e).
- All functions work with the keyboard only (REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7).
- SpecVwr runs on Linux and Windows (REQ 055b79d7-6787-4607-a178-c9b59f8c527d).
- No data leaves the local computer, except the logs over the network when the user switches this on (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).

### Process

- The CI gates pass for each pull request (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024).
- A person other than the developer approves each pull request (AGENTS.md; who: see Roles).
- A test concept with test cases from the use cases (task 25 of the project plan).
- A security review of the implementation against the security concept before the release (task 32).
- An acceptance test with a written record (task 35).
- Unit tests with at least 99 % line coverage (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c).
- An architecture model with all seven viewpoints of Rozanski and Woods, as a C4 model in the Structurizr DSL (REQ 37f868d0-a671-4a02-8316-0a46c52b3007).

The maintainer confirmed these quality goals on 2026-12-06 (QA 0.0110).

## Roles

| Role | Person | Responsibilities |
|---|---|---|
| Auftraggeber in the sense of HERMES 2022 (two co-leads) | the client and a second person of the customer of d-fens, together | decide at the milestones; give their decisions to the product owner, who brings them into the project |
| Client (key user; co-lead of the Auftraggeber) | an employee of a customer of d-fens who will use SpecVwr; her job is business analyst | gives requirements, reviews prototypes and requirements, takes part in the acceptance, is informed at each milestone |
| Product owner | specmgr maintainer (architect) | sets the goals and priorities, decides on the scope within the available time, accepts the release |
| Project lead, business analyst and requirements engineer, developer | Irene Hofstetter | plans and leads the project; elicits, analyses, documents and validates the requirements; designs, builds, tests and delivers SpecVwr; reports the progress |
| Users | business analysts, architects, testers at the customer of d-fens | give feedback, use SpecVwr after the delivery |
| Security advisor | CISO | gives the security requirements, reviews the security concept |
| Reviewer | specmgr maintainer | approves each pull request (AGENTS.md); agreed to review PR #1 |
| Code owner | specmgr maintainer | reviews changes to CI, justfile, gate scripts and decisions |
| Team member | specmgr maintainer | works with the project lead on the tasks that need a team: personas (task 7), the explanation of the security measures (task 17), the check of the platform (task 20) and the estimates (task 21) |
| Maintainers after the project | d-fens employees | maintain SpecVwr after the handover (QA 7.0010) |
| Superior of the project lead | line manager of the project lead (d-fens); not a project role | approves the working time of the project lead, decides on changes to the effort or the deadline, is informed at each milestone |

The client is the person who will use SpecVwr (key user). The role of the Auftraggeber in the sense of HERMES 2022 is held by two co-leads together: the client and a second person of the customer of d-fens (decided by the product owner on 2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0050). By HERMES, the Auftraggeber comes from the permanent organisation, which is the side of the customer (Irene Hofstetter, 2026-12-09). The second co-lead has no direct access to the systems of the project: the product owner is in contact with both co-leads, brings their decisions into the project and records them. The client is informed at each milestone (decided by Irene Hofstetter on 2026-12-16). Within the project, the product owner sets the goals and the scope and accepts the release; the superior of the project lead approves the working time of the project lead and decides on changes to the effort or the deadline. She and the other users work for a customer of d-fens, not for d-fens. Her job at the customer is business analyst, but she is not the business analyst of this project: the project lead does the business analysis and the requirements engineering for SpecVwr. The product owner is not the client. The superior of the project lead is not a project role: as line manager, the superior approves the working time of the project lead and decides on changes to the effort or the deadline (decided by Irene Hofstetter on 2026-12-09).

The maintainer confirmed the role of product owner on 2026-12-06 (QA 0.0070). There is no backup reviewer (QA 0.0090): each pull request waits for the maintainer. The product owner accepts this risk (RSK 4d714447-4ab2-484f-9d81-995a01ad2046, strategy accept).

There is no second developer. On 2026-12-07 the product owner decided that he takes the role of the team member for the tasks that need a team, instead of a second team mate.

Org chart: the roles, their tasks and what goes between them (decided by Irene Hofstetter on 2026-12-09).

```plantuml
@startuml
title Roles in the SpecVwr Project (2026-12-17)
top to bottom direction
skinparam defaultTextAlignment left
skinparam rectangle {
  RoundCorner 10
}

rectangle "d-fens" {
  rectangle "**Superior of the project lead**\nline manager, not a project role\n- approves the working time of the project lead\n- decides on changes to the effort or the deadline\n- is informed at each milestone" as SUP

  rectangle "SpecVwr project" {
    rectangle "**Product owner**\nspecmgr maintainer (architect)\n- sets the goals and priorities\n- decides on the scope within the available time\n- accepts the release\n**also reviewer:** approves each pull request\n**also code owner:** reviews CI, justfile, gate scripts, decisions\n**also team member:** tasks 7, 17, 20 and 21 of the plan" as PO
    rectangle "**Project lead, business analyst and**\n**requirements engineer, developer**\nIrene Hofstetter\n- plans and leads the project, reports the progress\n- elicits, analyses, documents and validates the requirements\n- designs, builds, tests and delivers SpecVwr" as PL
    rectangle "**Security advisor**\nCISO of d-fens\n- gives the security requirements\n- reviews the security concept" as CISO
  }

  rectangle "**Maintainers after the project**\nd-fens employees\n- maintain SpecVwr after the handover" as MA
}

rectangle "Customer of d-fens" {
  rectangle "**Auftraggeber (HERMES 2022), two co-leads**" as AG {
    rectangle "**Client (key user, co-lead)**\nemployee of the customer who will use SpecVwr\njob: business analyst (not the business analyst of this project)\n- gives requirements\n- reviews prototypes and requirements\n- takes part in the acceptance\n- is informed at each milestone" as CL
    rectangle "**Second co-lead**\nperson of the customer\n- decides at the milestones, with the client\n- no direct access to the project systems" as CO
  }
  rectangle "**Users**\nbusiness analysts, architects, testers\n- give feedback\n- use SpecVwr after the delivery" as US
}

SUP --> PL : line manager:\nworking time, effort, deadline
SUP <-- PL : progress, used effort,\nrisks (each milestone)
PO --> PL : goals, priorities, scope;\nreviews and approves pull requests
PL --> PO : weekly report, pull requests,\ndecisions for review
PL --> CL : walkthrough, prototypes,\nprogress (each milestone),\nacceptance test
CL --> PL : requirements, feedback
AG --> PO : decisions of the Auftraggeber
PO --> AG : progress, decisions needed
CISO --> PL : security requirements,\nreview of the security concept
PL --> US : release notes, user guide
PL --> MA : handover
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![Org chart of the SpecVwr project](../../../img/d7a57676-d5e3-48f2-88ba-c8673ad181af-specvwr-project-charter-2.svg)

## Method

HERMES 2022 as the frame (phases P0 to P4 with milestones, see Time) with three Scrum-style iterations of two weeks in P2 (DEC d1e56d63-ef11-4b24-b226-8b2be1047175, accepted on 2026-12-06). d-fens does not require a method; the project chose its own (QA 0.0120). The phases give fixed milestones for the deadline; the iterations give early feedback from the users and let the requirements change between the iterations. The tailoring (roles, no daily stand-up, written retrospective, definition of done, weekly reports) is in the DEC.

## Communication

| Receiver | What | Channel | When |
|---|---|---|---|
| Superior of the project lead | progress, used effort, risks for the deadline | short meeting or mail | at each milestone (see Time) |
| Product owner (maintainer) | progress, open questions, decisions for review | weekly report as a SpecMgr TXT document, with a GitHub issue that links to the TXT and is assigned to the product owner; pull requests; DEC artifacts | every week (QA 0.0100) |
| Client (key user, co-lead of the Auftraggeber) | requirements and prototypes for review, progress, acceptance test | meeting or mail | requirements walkthrough in P0, at each milestone (see Time), end of each iteration, acceptance |
| Auftraggeber (both co-leads) | progress, decisions at the milestones | through the product owner, who records the decisions | at each milestone (see Time) and when a decision is needed |
| Security advisor (CISO) | security requirements, security concept | meeting or mail | interview in P0, review of the security concept, security review before the release |
| Users (business analysts, architects, testers) | release notes, user documentation | mail | at the release |

Escalation: when the deadline is at risk, the project lead informs the product owner at once, with a proposal for the scope that is dropped (the deadline has priority over the scope, DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9). All requirements are MUST (QA 0.0062), so no scope is dropped in advance; the product owner decides at that time what is dropped or whether the deadline moves. When the effort must change, the superior of the project lead decides.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-28 22:22:35.000Z - Gantt chart: a legend in the image

Requested by Irene on 2026-12-28: the Gantt chart has a legend in the image, so that the colours are clear without the text below the chart (for example in a pull request). The text below the chart now says gold, not yellow, for "done late", and light purple, not light grey, for "open and not late", as the chart shows them.

### 2026-12-28 21:43:44.000Z - Gantt chart: progress on 2026-12-28

Today line 2026-12-28. Tasks 14, 17, 18 and 19 are done late (gold) on 2026-12-28, with the merges of PR #44, PR #46, PR #132 (with PR #112 and PR #129) and PR #115 by the product owner; they were planned for 2026-12-21 to 2026-12-23 (GitHub issue #5). Task 16 stays late (red) until PR #56 is merged. Feature feat-76-task-42-checkpoint-p1, GitHub issue #76.

### 2026-12-26 19:48:42.000Z - Gantt chart: progress on 2026-12-26

Today line 2026-12-26. Tasks 12 and 13 are done late (gold): task 13 on 2026-12-17 (PR #39), task 12 on 2026-12-25 (PR #40, issue #37 closed with PR #88); task 46 (spike B) is done on its planned day, 2026-12-22 (green; PR #88). Task 47 (the representation of the docs analysis, PR #87) gets its row and is done on the day it was planned, 2026-12-21 (green). Late (red) by the schedule of GitHub issue #5: task 14 (planned for 2026-12-21), tasks 16 and 17 (2026-12-21), task 18 (2026-12-22) and task 19 (2026-12-23); the work of tasks 14, 16, 17 and 19 is in PR #44, #56, #46 and #115, which wait for the review of the product owner, and a task is done with the merge. Feature feat-92-tick-tasks-12-and-13, GitHub issue #92.

### 2026-12-22 10:50:00.000Z - Gantt chart: progress on 2026-12-22

The progress of the Gantt chart is updated to 2026-12-22 with the state of the project plan on `dev` (GitHub issue #90): task 5 is ticked (done on 2026-12-20, PR #42) and is shown as done late, because P0 ended on 2026-12-18; task 14 was planned for 2026-12-18 and is open, so it is shown as late. Tasks 12 and 13 stay late. Task 46 (planned for 2026-12-22) and the new task 47 (PR #87) follow when their pull requests are on `dev`. The other dates and colours are unchanged.

### 2026-12-18 19:15:00.000Z - Gantt chart: tasks 44 and 45

The Gantt chart shows the new tasks of the project plan: T45 (spike A; planned for Sat 2026-12-19, done late on Sun 2026-12-20, PR #72) and T46 (spike B, the reader "A1 light", Tue 2026-12-22) in P1 and T44 (the doc versions before the specmgr pin goes above 0.40.0, task 23 of TSK 99136108) in P2 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0020 and 0.0040; GitHub issue #59). The other dates and colours are unchanged.

### 2026-12-17 12:10:00.000Z - Gantt chart: done late

The progress of the Gantt chart is updated to 2026-12-17: tasks 7, 8 and 23 are ticked in the project plan (PR #36, #27, #29) and are shown as done late, in a new colour (yellow), so that the slip stays visible (decided by the product owner on 2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0040). Tasks 12 and 13 are open after their first planned day (15.12.) and are shown as late; they are ticked after the merge of PR #39 and PR #40.

### 2026-12-17 12:03:00.000Z - Auftraggeber: two co-leads

The role of the Auftraggeber in the sense of HERMES 2022 is held by two co-leads together: the client (key user) and a second person of the customer of d-fens; the product owner is in contact with both and brings their decisions into the project (decided by the product owner on 2026-12-17 in the review of PR #35, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0050). Changed by the product owner: the Roles table, the text below it, the org chart (with the date 2026-12-17 in its title) and the Communication table.

### 2026-12-16 12:05:00.000Z - Client as Auftraggeberin

The client is named as the Auftraggeberin in the sense of HERMES 2022 (decided by Irene Hofstetter on 2026-12-09; kept on 2026-12-16), and she is informed at each milestone (decided by Irene Hofstetter on 2026-12-16). Changed: the Roles table, the text below it (with the duties of the Auftraggeber that other roles have), the org chart (with the date 2026-12-16 in its title) and the Communication table. Feature feat-34-client-as-auftraggeberin, GitHub issue #34.

### 2026-12-15 20:45:00.000Z - Progress in the Gantt chart

Requested by Irene Hofstetter on 2026-12-15 (GitHub issue #24, feature feat-24-gantt-progress): the Gantt chart shows the progress of the project plan. Done tasks are completed and green (T1, T2, T3, T4, T6, T9, T10, T11, T15, T39, T41); late tasks are red (T7, T8 and T23, planned for 10 and 11 December, update of the project plan of 2026-12-14); today is 2026-12-15. A legend is below the chart. Dates are unchanged.

### 2026-12-12 21:56:00.000Z - Task 8 as UML activity diagrams

Decided by Irene Hofstetter and agreed with the product owner on 2026-12-12: task 8 models the as-is and to-be process as UML activity diagrams in PlantUML instead of BPMN (PlantUML has no BPMN notation; all diagrams of the project are PlantUML and SVG). Time: the text and the label of T8 in the Gantt chart changed; the SVG is rendered again. Dates are unchanged.

### 2026-12-09 12:30:00.000Z - Full time in December

On request of Irene Hofstetter: the superior of the project lead approved full time from 2026-12-10 to 2026-12-31 (before: 3 days per week in December). Cost: the effort of the project lead until the release goes up from about 220 h to about 263 h, the total from about 475 h to about 519 h; the effort of all roles until the release from about 286 h to about 329 h, the total from about 565 h to about 608 h. The product owner knows of the change and agrees (effect on RSK 77136291-c264-4a44-9e09-e00e7d3a711f and the checkpoint, task 42).

### 2026-12-09 08:05:00.000Z - Org chart added

On request of Irene Hofstetter: Roles has an org chart (PlantUML) with every role, its tasks and what goes between the roles, and the roles table has a row for the superior of the project lead. The Gantt chart is now the first image of the charter (`-1.svg`), the org chart the second (`-2.svg`). Corrected by Irene Hofstetter: the client and the users work for a customer of d-fens, not for d-fens; the CISO and the maintainers after the project are at d-fens.

### 2026-12-09 07:45:00.000Z - Roles made clear

Decided by Irene Hofstetter (the product owner knows of the change): the client is the person who will use SpecVwr (key user). Her job is business analyst, but the project lead is the business analyst and requirements engineer of this project. The superior of the project lead is not the client: as line manager, the superior approves the working time and decides on changes to the effort or the deadline. The project lead stays the developer. Changed: Roles, Cost, Communication, the escalation and the Gantt labels; the other documents now say "client" where they meant this person. The entries below keep their original words: there, "client" means the superior of the project lead and "business analyst" means the client.

### 2026-12-08 10:30:00.000Z - CISO meeting carried over

From the CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): the constraint "all data stays local" and the product quality now name the only exception, the logs over the network when the user switches this on (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4). SpecVwr does not show the classification (REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772).

### 2026-12-07 16:45:00.000Z - Effort of the team member confirmed by the client

Irene Hofstetter asked the client (her superior) to confirm the about 8 h of the product owner as team member in P1. The client confirmed the change on 2026-12-07. The effort until the release is now about 286 h, in total about 565 h.

### 2026-12-07 16:30:00.000Z - Effort of the team member

The product owner confirmed his role as team member (review of PR #1). The effort table now includes about 8 h for the team tasks in P1 (tasks 7, 17, 20 and 21); the client confirms this change.

### 2026-12-07 15:45:00.000Z - Product owner is also the team member

Irene Hofstetter asked the product owner whether a second team mate joins the project as a developer. The product owner decided that he does the tasks that need a team together with the project lead (personas, security measures, platform check, estimates). New role "Team member" in Roles.

### 2026-12-07 14:40:00.000Z - Advice and support earlier

Decided by Irene Hofstetter: the advice on classified docs (task 38) is now in P3 together with the training, and the support (task 37) starts at the acceptance in P3 (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). The Gantt chart shows the new dates. The new task 43 (data security and roles concept, P2) is also in the chart.

### 2026-12-07 13:45:00.000Z - Corrections from the review of PR #1

From the review of PR #1 by the product owner: the header no longer calls the roles suggestions (confirmed on 2026-12-06); SYSRS is out of scope as in DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a; the Gantt chart shows the maintainer meeting on 2026-12-06 (not 2026-12-05) and today as 2026-12-07.

### 2026-12-07 10:30:00.000Z - Checkpoint at the end of P1

On request of the product owner (review of PR #1): the end of P1 includes a checkpoint on the effort and the quality targets (task 42 of the project plan); the Gantt chart shows it as a milestone.

### 2026-12-06 12:00:00.000Z - Maintainer meeting carried over

From the meeting of 2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159): Cost has the effort of all roles, confirmed by the client, and no other costs; Quality has 99 % line coverage and the architecture model (Rozanski and Woods, Structurizr); Roles: the maintainer is product owner, no backup reviewer (risk accepted); Method is final (DEC d1e56d63-ef11-4b24-b226-8b2be1047175); Communication has the weekly report; the escalation reflects that all requirements stay MUST.

### 2026-12-05 18:10:00.000Z - Budget approved

Irene Hofstetter got the approval of the budget (section Cost) from her superior, the client.

### 2026-12-05 17:50:00.000Z - Gantt chart added

A Gantt chart of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) is in the section Time, as a PlantUML block with a rendered SVG. Each task is shown over its whole phase; the dates of each task follow from the work breakdown (task 21). The chart showed that three iterations of two weeks did not fit into P2 (2027-01-11 to 2027-02-12, five weeks). Decided by Irene Hofstetter: P2 starts one week earlier, on 2027-01-04; P1 ends on 2027-01-01 and is one week shorter.

### 2026-12-05 12:40:43.000Z - Block 3 reviewed (roles, method, communication)

Reviewed by Irene Hofstetter. Roles: the superior of the project lead approves the working time and is the client; the maintainer is the product owner, the reviewer and the code owner (the maintainer agreed to review PR #1). The backup reviewer is a new open point in QA 0.0090. Method: provisional phase model with three iterations in P2; the final choice is task 11 of the project plan. Communication: receivers, channels, frequency and the escalation path are added. Cost: the client, not the maintainer, approves the budget; QA 0.0080 now asks the maintainer only for the stakeholder effort and the other costs.

### 2026-11-30 21:20:00.000Z - Block 2 reviewed (cost, quality)

Reviewed by Irene Hofstetter. Cost: effort estimate of the project lead (2 days per week, 3 days per week in December 2026, about 220 hours until the release and 256 hours in P4); the maintainer confirms it in QA 0.0080. Quality is split into Product and Process: the incoming references are in the acceptance criteria, the GOL criteria and three testable REQs are added, and the process checks (second reviewer, test concept, security review, acceptance test) are named.

### 2026-11-30 21:00:24.000Z - Block 1 reviewed (goals, scope, time)

Reviewed by Irene Hofstetter. GOL b81c9c0c and GOL fcb3a8e1 now have measurable criteria; the incoming references are the new REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 (MUST; the maintainer confirms in QA 1.0080). Out of Scope is a list with one decision per point; the new section Constraints lists the given conditions. P0 ends on 2026-12-18 with tasks 3, 4, 5, 6, 41, 9, 10 and 11; tasks 7, 8, 39 and 40 move to P1. P4 lasts until 2027-06-11 (the BA needs SpecVwr in early June 2027). The incoming references are in scope: they show which docs are impacted by a change, one of the main reasons for SpecVwr. Cost, quality, roles, method and communication are not yet reviewed.

### 2026-11-30 19:25:00.000Z - Created

Draft made from the interviews. The roles are suggestions; cost, method and the reviewer and code owner are open.
