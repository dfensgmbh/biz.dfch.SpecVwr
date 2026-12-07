---
classification: null
created: '2026-12-06T13:03:22.647+01:00'
id: 4d714447-4ab2-484f-9d81-995a01ad2046
status: open
type: rsk
updated: '2026-12-07T13:29:13.000+01:00'
version: 1.0.0
---

# Pull Requests Wait for the Only Reviewer

<!-- Probability and impact were proposed by the project lead and confirmed by the product owner on 2026-12-07 without changes (strategy accept). -->

## Cause

The maintainer is the product owner, the only reviewer and the code owner of SpecVwr. There is no backup reviewer (QA 850d1d09-40af-480b-b716-33295a157159, 0.0090).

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

None (strategy accept); the product owner accepted the risk on 2026-12-06 (QA 0.0090). Monitoring: the weekly report lists the open pull requests.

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
