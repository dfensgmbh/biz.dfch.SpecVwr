---
classification: null
created: '2026-12-24T18:07:39.756+01:00'
id: feat-104-stricter-gates
status: done
type: feat
updated: '2026-12-25T14:49:23.847+01:00'
version: 1.0.0
---

# Feature: Gates check-sudo, check-pins and validate Find More; Pinned Architecture Export

## Plan

### Overview

Some gates pass on input that they should reject, and the export of the architecture views is pinned more weakly than the rendering of the diagrams. Found in the review of the repository on 2026-12-23, which Irene asked for. GitHub issue #104.

### Requirements

- REQ-001: `check-sudo` finds `sudo` also in quotes and checks `poc/` and `.pre-commit-config.yaml`; comment lines with `#` or `//` stay allowed.
- REQ-002: `check-pins` fails on a `uses` key in flow style, and without file arguments it fails when it finds no `uses:` at all.
- REQ-003: `validate` lints the specmgr svg documents in `docs/svg/`, not the rendered diagrams in `docs/img/`.
- REQ-004: `scripts/export-architecture-view.sh` pins both images by tag and digest, runs PlantUML with `PLANTUML_SECURITY_PROFILE=SANDBOX` and `-failfast2`, finds Docker with `scripts/lib/docker.sh`, and fails with a message when no Docker runs.
- REQ-005: The README says that the export needs Docker and has no fallback.
- REQ-006: `test-gates` has a good and a bad example for REQ-001 and REQ-002.

### Acceptance Criteria

- [ ] ACC-001: `just test-gates` passes with the new examples; each new bad example fails its gate.
- [ ] ACC-002: The export of VP01 gives the same SVG as before the change.
- [ ] ACC-003: The gates pass (`just validate`, `just reuse-lint`, `just check-sudo`, `just check-pins`, `just check-workflows`, `just commit-check`).
- [ ] ACC-004: The code owner has approved the pull request; it closes #104.

### Scope

#### Included

- `scripts/gates/check-sudo.sh`, `scripts/gates/check-pins.sh`, `scripts/gates/validate.sh`, `scripts/gates/test-gates.sh`, new examples in `scripts/gates/fixtures/`.
- `scripts/export-architecture-view.sh`, `justfile` (comment of `validate`), `README.md`.

#### Explicitly Out Of Scope

- `test-gates` examples for the gates that run in containers (diagrams, check-workflows, workflow-scan, secret-scan) and for validate, reuse-lint and check-reference-docs: they come with task 24 of the project plan (CI pipeline).
- The other findings of the review of 2026-12-23.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- The digest of `structurizr/structurizr:2026.10.26-noble` is the repository digest of the image on Irene's workstation (`docker image inspect`, 2026-12-24); the digest of `plantuml/plantuml:1.2026.10` is the one of `scripts/render-diagrams.sh`.
- A change to the gate scripts and the `justfile` needs the review of the code owner (`.github/CODEOWNERS`).

### Task List

#### Phase 100: Gates and export

- [x] Task 100.100: `check-sudo`: quotes, `poc/`, `.pre-commit-config.yaml`, `//` comments. Done on 2026-12-24 (27 files checked instead of 20).
- [x] Task 100.110: `check-pins`: flow style, no `uses:` found. Done on 2026-12-24.
- [x] Task 100.120: `validate`: `docs/svg/*.svg`. Done on 2026-12-24.
- [x] Task 100.130: Export script: digests, SANDBOX, `-failfast2`, `scripts/lib/docker.sh`; README. Done on 2026-12-24; the export of VP01 is byte for byte the same as before.
- [x] Task 100.140: Examples in `scripts/gates/fixtures/` (`pins-bad-flow.yml`, `sudo-bad-quoted.py`, `sudo-bad-quoted.yml`, `sudo-good.ts`) and loops in `test-gates.sh`. Done on 2026-12-24 (23 tests).

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #104). Done on 2026-12-24: commit cc22fda, PR #106.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #106 (merge commit cdf630e, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #104 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-24**: All tasks done. Commit cc22fda, PR #106 with the product owner as reviewer (code owner); CI passes. Next: the review of the product owner (ACC-004); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #106 (merge commit cdf630e, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #104 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-24 17:45:00.000Z - PR #106

Committed (cc22fda) and pushed with Irene's permission; PR #106 opened with the product owner as reviewer.

#### 2026-12-24 17:08:00.000Z - Created and changed

Work unit created: GitHub issue #104, this feature, the branch from `origin/dev`. Phase 100 done; `test-gates` (23 tests), `reuse-lint`, `check-sudo`, `check-pins` and `check-workflows` pass.
