---
classification: null
created: '2026-12-09T13:50:14.068+01:00'
id: 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9
status: draft
type: dec
updated: '2026-12-10T07:46:19.736+01:00'
version: 1.0.0
---

# Use the specmgr Properties to Manage the Goals and Requirements

## Context and Problem Statement

The goals (GOL), requirements (REQ) and use cases (UC) of SpecVwr need defined properties so that each one can be identified, referenced, traced to its source and prioritised (task 41 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). Which properties does the project use, and does it need rules in addition to specmgr?

## Decision Drivers

- The specmgr templates and schemas already define the structure of GOL, REQ and UC artifacts.
- The specmgr templates did not say what the priority means for the first version.
- The deadline has priority over the scope (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9), so it must be clear which requirements are in the first version.
- Rules that no stakeholder asked for add work and must be maintained.

## Considered Options

1. Ask the maintainer twelve questions about the properties (QA a3356be2-3423-4433-9ba8-435d2f9f1b7c).
2. Use the properties of specmgr and the existing project rules, and ask only about the meaning of the priority.
3. Write a procedure (SOP) with more project rules, for example a tag for the criticality and a meaning for each status.

## Decision Outcome

Option 2: the project uses the properties of specmgr and the existing project rules (see the table in More Information), and adds only the meaning of the obligation and the priority that the maintainer gave: the obligation of a requirement (the RFC 2119 keyword in its statement, for example MUST) decides whether it is in the first version; the priority does not (QA 850d1d09-40af-480b-b716-33295a157159, 0.0063).

### Consequences

- The project has no requirements management rules outside specmgr, AGENTS.md and this decision.
- The GOL, REQ and UC artifacts need no change because of this decision.
- Which requirements are dropped when the deadline is at risk is decided by the obligation and DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9, not by priority ranges.

### Confirmation

The product owner approves this decision in the review of the pull request.

## Roles and Responsibilities

### Accountable

The product owner (maintainer). He decided the meaning of the obligation and the priority (QA 850d1d09-40af-480b-b716-33295a157159, 0.0063) and approves this decision in the pull request.

### Responsible

- The project lead and requirements engineer: defines the properties of the goals and requirements, maps them to specmgr, git and AGENTS.md, and applies them to the GOL, REQ and UC artifacts.

### Consulted

- The product owner (maintainer): meaning of the priority (QA 850d1d09-40af-480b-b716-33295a157159, 0.0063).

## Tags

- requirements-management

## Source

Task 41 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; QA 850d1d09-40af-480b-b716-33295a157159, 0.0063 (maintainer, meeting of 2026-12-06); decision of the project lead on 2026-12-05 to cancel QA a3356be2-3423-4433-9ba8-435d2f9f1b7c, and on 2026-12-09 not to write an SOP with more rules

## Related Artifacts

### Decisions

- DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9: Give the Deadline Priority over the Scope

## Pros and Cons

### Option 1: Ask the maintainer twelve questions

Pro: the maintainer confirms each property. Con: specmgr already answers most of the questions, so the maintainer spends time on known answers.

### Option 2: Use the specmgr properties and ask only about the priority

Pro: no duplicate rules; the only open point is answered by the product owner. Con: the properties are in several places (specmgr, git, AGENTS.md); this decision lists them.

### Option 3: Write an SOP with more rules

Pro: one document with all rules. Con: the additional rules (for example a criticality tag or a meaning for each status) have no source in a stakeholder request, and part of the SOP repeats specmgr and AGENTS.md.

## More Information

Where each property is defined:

| Property | Where it is defined |
|---|---|
| Identifier | specmgr: the UUID in the frontmatter (`id`); references use the type and the full UUID, for example `REQ <UUID>` |
| Description | specmgr: the statement below the title and the section Description |
| Source | specmgr: the mandatory section Source of GOL and REQ |
| Obligation | the RFC 2119 keyword in the statement of a REQ (MUST, MUST NOT, SHOULD, ...) |
| Level | specmgr 0.39.0: the ISO 29148 kind in the mandatory section Level of a REQ; SRS for product requirements, StRS for project and process requirements |
| Priority | specmgr: 0 to 99, a lower number is more important (GOL, REQ) |
| Meaning of obligation and priority | QA 850d1d09-40af-480b-b716-33295a157159, 0.0063: a MUST requirement is a MUST regardless of its priority, and the priority does not decide whether a requirement is in the first version. How the priority orders the work is decided in task 21 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3 |
| Criticality | specmgr: the probability and the impact of a risk (RSK); a REQ or GOL refers to its risks in Related Artifacts, Risks |
| Status | specmgr: the allowed status values in the frontmatter |
| Version and author | git: the history and the author of each commit; the frontmatter field `updated` gives the date of the last change. The frontmatter field `version` is the specmgr schema version, not the version of the requirement |
| Change rules | AGENTS.md: changes only on a topic branch and through a pull request that a person other than the developer approves |

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-10 07:00:00.000Z - specmgr 0.39.0

Changed by the product owner: specmgr 0.39.0 uses the section Level of a
REQ for the ISO 29148 kind (SRS, StRS), not for the RFC 2119 keyword. The
rule of QA 850d1d09-40af-480b-b716-33295a157159, 0.0063 now names the
obligation (the keyword in the statement) instead of the level, and the
table has a row for each. The doc moved to the sharded layout
(`docs/dec/en/31/`).

### 2026-12-09 15:22:00.000+01:00 - Roles set

Decided by the project lead: the product owner is accountable and approves this decision in the pull request; the project lead and requirements engineer is responsible. The client is not informed.

### 2026-12-09 13:50:00.000+01:00 - Created

Created for task 41 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, in place of a draft SOP that had rules without a source.
