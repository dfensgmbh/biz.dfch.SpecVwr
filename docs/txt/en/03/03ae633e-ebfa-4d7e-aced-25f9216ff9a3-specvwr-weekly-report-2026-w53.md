---
classification: null
created: '2026-12-27T09:18:13.175+01:00'
id: 03ae633e-ebfa-4d7e-aced-25f9216ff9a3
status: draft
type: txt
updated: '2026-12-27T20:05:37.872+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report 2026-W53

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. GitHub issue #138 links to this report. Made from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d. DRAFT: TODO marks what is still open. -->

Report for the week from 2026-12-28 to 2027-01-03, phase P1 (research and concept, until 2027-01-01; project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Time). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: TODO. TODO: two to four sentences with the most important results, each with a source.

## Done This Week

- TODO.

## Decisions This Week

- 2026-12-27, the project lead: tasks 20, 21 and 22 share the branch `feat-133-task-21-work-breakdown` and one pull request, because the work breakdown estimates the platform and deployment work and the presentation shows both (draft PR #137, which closes #133, #134 and #135; AGENTS.md, "Work units").
- 2026-12-27, the project lead: issues #23, #49, #108 and #136 (gates and test set) keep a feature each and share the branch `feat-23-burndown-ci-jobs` and one pull request, because AGENTS.md asks for a feature for each work unit.
- TODO: the decisions of the week.

## Milestones

| Milestone | Date | Status |
|---|---|---|
| Concept and proof of concept (end of P1), with the checkpoint (task 42) | 2027-01-01 | TODO |
| Three iterations (P2) | 2027-01-04 to 2027-02-12 | TODO |
| Release 1.0.0 accepted (P3) | 2027-02-20 | planned (fixed) |

Open tasks of P1 in the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): TODO.

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | TODO | TODO | about 263 h (project charter, Cost) |
| All roles | | | about 329 h (project charter, Cost) |

## Risks and Issues

- TODO.

## Requests to the Product Owner

- Logs over the network (GitHub issue #145, feature feat-145-opentelemetry-library): the view of the project lead of 2026-12-27 is OTLP/HTTP with JSON over HTTPS only, no gRPC, so that the dependencies stay small (threat T11) and TLS works as standard (T15); a log server that accepts only gRPC gets an OpenTelemetry Collector in between. Do you agree (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b)?
- The test concept (TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b, PR #147), section "Open for the Product Owner": the raw Markdown of a doc of an unknown type in the doc view only (UC 88392659, extension 4c); the end-to-end tool `@microsoft/tui-test`; the type of the folder in the case `type-mismatch`. Each has the view of the project lead.
- REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f still names references to a FEAT, which REQ 87389da8-30de-42ef-929c-1fac77c9dea4 no longer allows (GitHub issue #148): narrow it to ADR and SYSRS (view of the project lead), or name where a reference to a FEAT can still appear?
- SECURITY.md and CONTRIBUTING.md (GitHub issue #151, PR #152): please inform the CISO that REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480 now names biz.dfch.SpecMgr instead of biz.dfch.SpecMgrDemo, which has neither file; switch on GitHub private vulnerability reporting for the repository and set a reaction time for reports; decide on private security advisories and the release branches for fixes of the previous version (task 20, task 31).
- TODO: the requests of the rest of the week.

## Plan for Next Week (2027-01-04 to 2027-01-10)

- TODO.

## Checklist Before Publishing

- [ ] Status: the overall status agrees with the milestones and the risks.
- [ ] Hours: the hours of this week and since the start are entered and added up correctly.
- [ ] Milestones: the dates and the status agree with the project plan; no open task is reported as done.
- [ ] Open questions: the open questions in the interview guides and in the pull requests are compared with the report.
- [ ] Sources: every statement has a source.
- [ ] References: a commit is cited by its pull request or by the squash commit on `dev`, not by a commit of a branch (decided by the product owner on 2026-12-20).

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-27 19:05:22.000Z - Requests for SECURITY.md and CONTRIBUTING.md

Added the requests of PR #152: inform the CISO about REQ 73056625, private vulnerability reporting and a reaction time, private security advisories and the release branches.

### 2026-12-27 16:23:13.000Z - First requests to the product owner

Added three requests: OTLP/HTTP only for the logs over the network (issue #145), the open questions of the test concept (PR #147), and the FEAT clause of REQ 8cc825b6 (issue #148).

### 2026-12-27 08:35:00.000Z - Created, decisions of 2026-12-27

Created from the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d, with the checklist item on references. The two decisions of 2026-12-27 on the shared branches are recorded here, because the report 2026-W52 was already pushed (decided by Irene on 2026-12-27).
