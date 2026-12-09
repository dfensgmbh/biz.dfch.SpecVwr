---
classification: null
created: '2026-12-06T13:03:22.879+01:00'
id: 77136291-c264-4a44-9e09-e00e7d3a711f
status: open
type: rsk
updated: '2026-12-09T13:30:00.000+01:00'
version: 1.0.0
---

# No Scope Buffer Before the Fixed Deadline

<!-- Probability and impact were proposed by the project lead and confirmed by the product owner on 2026-12-07 with one change: the residual probability is 3, not 2, because the mitigation mainly finds delays early but does not make them less probable. When the project plan has a checkpoint at the end of P1 (review of the effort estimate against the quality targets before P2, requested in the review of PR #1), the residual probability can go down to 2. The checkpoint is task 42; the product owner confirmed the residual probability 2 on 2026-12-07. -->

## Cause

The deadline 2027-02-20 is fixed and has priority over the scope (DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9), but all requirements stay MUST (QA 850d1d09-40af-480b-b716-33295a157159, 0.0062). New quality requirements (99 % line coverage, architecture model with seven viewpoints, all CI gates from the start of P2) add effort.

## Trigger

An iteration does not finish its MUST requirements, or the proof of concept shows that the load times are difficult to reach.

## Consequence

The release 1.0.0 is late or incomplete; the product owner must decide at short notice what is dropped or whether the deadline moves.

## Scope

- Phase P2 (realisation) and P3 (delivery and acceptance)
- All MUST requirements

## Initial Assessment

### Probability 3

### Impact 4

## Strategy

reduce

## Mitigation

The weekly report to the product owner shows delays early (QA 0.0100). The proof of concept in P1 tests the load times before the realisation (tasks 12 and 13 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). The project lead informs the product owner at once when the deadline is at risk, and the product owner decides at that time (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, section Communication). The work breakdown (task 21) orders the MUST requirements by priority. A fixed checkpoint at the end of P1 (task 42 of the project plan): after the proof of concept and the work breakdown, the project lead and the product owner compare the effort estimate with the quality targets, and the product owner decides before P2 starts whether a target changes (for example the coverage, the number of viewpoints, or the gates from iteration 1). This reduces the probability, because a change of scope is decided early and not at short notice in P3.

## Residual Assessment

### Probability 2

### Impact 4

## Owner

The specmgr maintainer (product owner)

## Tags

- planning
- deadline

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0062, 0.0110 and 7.0010 (maintainer, meeting of 2026-12-06)

## More Information

2026-12-07: the product owner confirmed the residual assessment 3 x 4 and said that the residual probability can go down to 2 when the project plan has a checkpoint at the end of P1 (review of PR #1, issue #3). The checkpoint is now task 42 of the project plan, so the residual probability is 2. The product owner confirmed the residual probability 2 on 2026-12-07 in the second review of PR #1: task 42 reduces the probability, because he decides a change of scope before P2 and not at short notice in P3.

2026-12-09: the superior of the project lead approved full time for the project lead from 2026-12-10 to 2026-12-31 (about 43 h more until the release, project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Cost). This gives P1 time for the proof of concept and the estimates before the checkpoint (task 42), and with it some of the buffer that this risk is about. The project lead told the product owner, and he agrees. The assessment stays as it is until the checkpoint.
