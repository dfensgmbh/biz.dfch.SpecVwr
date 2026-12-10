---
classification: null
created: '2026-12-06T13:03:22.647+01:00'
id: 4d714447-4ab2-484f-9d81-995a01ad2046
status: open
type: rsk
updated: '2026-12-07T16:33:12.261+01:00'
version: 1.0.0
---

# Pull Requests Wait for the Only Reviewer

<!-- Probability and impact were proposed by the project lead and confirmed by the product owner on 2026-12-07 without changes (strategy accept). -->

## Cause

The maintainer is the product owner, the only reviewer and the code owner of SpecVwr. There is no backup reviewer (QA 850d1d09-40af-480b-b716-33295a157159, 0.0090). Since 2026-12-07, the maintainer is also the team member for the team tasks in P1 (tasks 7, 17, 20 and 21 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, about 8 h), which adds to his load.

## Trigger

The maintainer is not available for some days, for example because of holidays, illness or other work, while pull requests are open.

## Consequence

Pull requests wait. In P2, an iteration can stop, and the fixed deadline 2027-02-20 comes at risk.

## Scope

- Pull requests in all phases, mainly in the three iterations of P2
- Changes to the CI configuration, the justfile, the gate scripts and the decisions (code owner)

## Initial Assessment

### Probability 3

### Impact 3

## Strategy

accept

## Mitigation

None (strategy accept); the product owner accepted the risk on 2026-12-06 (QA 0.0090). Monitoring: the weekly report lists the open pull requests. The team sessions in P1 are planned early, so that they do not come together with the reviews of P2. The assessment does not change: the extra load is in P1, and the risk is mainly in the iterations of P2.

## Residual Assessment

### Probability 3

### Impact 3

## Owner

The specmgr maintainer (product owner)

## Tags

- planning
- review

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 0.0090 (maintainer, meeting of 2026-12-06)
