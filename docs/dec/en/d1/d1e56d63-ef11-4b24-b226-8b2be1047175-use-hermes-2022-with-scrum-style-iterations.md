---
classification: null
created: '2026-12-06T12:15:00.000+01:00'
id: d1e56d63-ef11-4b24-b226-8b2be1047175
status: accepted
type: dec
updated: '2026-12-13T13:36:31.356+01:00'
version: 1.0.0
---

# Use HERMES 2022 with Scrum-Style Iterations

## Context and Problem Statement

The project needs a process model (task 11 of the project plan, TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3). d-fens does not require a method;
the project can choose its own (QA 0.0120). The conditions are:

- One developer works on the project, 2 days per week (3 days per week in
  December 2026) (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af,
  section Cost).
- The superior of the developer approves the working time; the superior
  is not the client (the client is the key user, project charter, section
  Roles). The maintainer is the product owner, reviewer and code owner, with
  no backup reviewer (QA 0.0070, 0.0090).
- The deadline 2027-02-20 is fixed and has priority over the scope (DEC
  59fa2ac3-762a-45df-844f-a211fde6a2c9).
- The requirements still change: several questions in QA
  850d1d09-40af-480b-b716-33295a157159 are open, and a proof of concept
  must answer how SpecVwr reads the docs (QA 3.0060).
- The product owner wants a weekly written report (QA 0.0100).

Which process model fits these conditions, and how must it be tailored?

## Decision Drivers

- A fixed deadline with milestones that the superior of the developer can
  follow.
- Requirements that change during the project.
- A team of one developer.
- A clear start (goals, variants, decisions) and a clear end (acceptance,
  handover, closing).
- Early feedback from the users on tested increments.

## Considered Options

Pure Scrum; Kanban; pure HERMES 2022 (classic approach); HERMES 2022 as
the frame with Scrum-style iterations in the realization (hybrid).

## Decision Outcome

HERMES 2022 as the frame with Scrum-style iterations in the realization
(hybrid). The maintainer agreed to this method and its reasons on
2026-12-06 (QA 0.0120). The tailoring is described under More
Information.

### Consequences

- The milestones of the charter stay valid; the plan for the full project
  and the deadline are visible to the superior of the developer.
- Requirements can change between the iterations without a change of the
  project plan.
- The product owner must have time for the planning and the review of each
  iteration and for the pull requests (no backup reviewer).
- The section Method of the project charter is updated to this decision
  (2026-12-06).

### Confirmation

The maintainer agreed to the method and its reasons on 2026-12-06 (QA
850d1d09-40af-480b-b716-33295a157159, 0.0120). The product owner accepted
the tailoring as written on 2026-12-06 (0.0130).

## Roles and Responsibilities

### Accountable

The specmgr maintainer (product owner).

### Responsible

- Irene Hofstetter (project lead, business analyst and requirements
  engineer, developer)

### Consulted

- The superior of the developer

### Informed

- The client (key user)

## Tags

- process-model
- planning

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (0.0070, 0.0090, 0.0100, 0.0120);
project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af (sections Time,
Cost, Method); task 11 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3.

## Related Artifacts

### Decisions

- DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9: Give the Deadline Priority over the Scope

### Risks

- RSK 4d714447-4ab2-484f-9d81-995a01ad2046: Pull Requests Wait for the Only Reviewer

## Pros and Cons

### Option 1: Pure Scrum

Pro: short feedback cycles; changing requirements are normal. Con: Scrum
needs a team and three roles; one person cannot fill them in a useful way.
No clear project start and handover, and no milestones for the superior
of the developer.

### Option 2: Kanban

Pro: little overhead; good for a continuous flow of small tasks, for
example in P4. Con: no iteration planning and no estimates, and no
milestones for the reports and the acceptance before the fixed deadline.

### Option 3: Pure HERMES 2022 (classic approach)

Pro: clear phases, milestones and roles; well known in Swiss
organisations. Con: no iterative development; changed requirements are
more difficult to include, and the users see the product only late.

### Option 4: HERMES 2022 frame with Scrum-style iterations (hybrid)

Pro: the milestones and the plan for the full project of HERMES, and the
early feedback and the changing requirements of Scrum. HERMES 2022
supports tailoring and an agile approach. Con: two sets of rules; the
tailoring must be clear so that the method stays simple for one developer.

## More Information

Tailoring (accepted by the product owner on 2026-12-06, QA 0.0130):

- Phases and milestones as in the project charter (section Time): P0
  initiation and elicitation, P1 research and concept, P2 realization, P3
  delivery and acceptance, P4 operation and support. Each phase ends with
  a milestone; the superior of the developer is informed at each
  milestone.
- P2 has three iterations of two weeks (2027-01-04 to 2027-02-12). Each
  iteration starts with a planning with the product owner and ends with a
  review of the tested increment with the product owner and the business
  analyst.
- Roles: the product owner is the maintainer. The developer is the whole
  development team and also leads the project; there is no separate Scrum
  Master.
- Not used: daily stand-up meetings (one developer). The retrospective is
  a short written note by the developer at the end of each iteration.
- Backlog: the REQ and UC artifacts with their priority; the iteration
  backlog is a list of tasks in a TSK artifact.
- Done: a change is done when the CI gates pass (QA 7.0010) and the
  product owner approved the pull request.
- Changes to the requirements are made between the iterations and need the
  approval of the product owner.
- Reports: a weekly report as a TXT artifact with a GitHub issue assigned
  to the product owner (QA 0.0100).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-06 12:00:00.000Z - Accepted

The product owner (the maintainer) accepted the method and the tailoring
as written in the meeting of 2026-12-06 (QA
850d1d09-40af-480b-b716-33295a157159, 0.0120 and 0.0130).

### 2026-12-06 11:15:00.000Z - Created

Recorded from the answer of the maintainer in QA
850d1d09-40af-480b-b716-33295a157159, 0.0120. The tailoring is a
proposal.
