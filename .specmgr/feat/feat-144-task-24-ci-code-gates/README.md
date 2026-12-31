---
classification: null
created: '2026-12-27T14:18:22.022+01:00'
id: feat-144-task-24-ci-code-gates
status: planning
type: feat
updated: '2026-12-31T15:08:17.297+01:00'
version: 1.0.0
---

# Feature: Task 24 - Prepare the CI Pipeline With the Code Gates of P2

## Plan

### Overview

Task 24 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK h3.1, h3.2, g5.5): prepare the CI jobs for the code gates that are active from the start of P2 (QA 850d1d09-40af-480b-b716-33295a157159, 7.0010; REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024; 99 % line coverage, REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c), on the code of the prototype (`poc/specvwr-poc`). Work package WP-24.1 of the work breakdown (TXT 5b758a4f-6470-4e12-af12-00922f9f73de). The rules of task 20 (TXT b097e48c-517f-407e-acda-cd40b83a20b4) are reviewed by the product owner on 2026-12-29; what depends on them stays open. GitHub issue #144. Since D9 of the product owner (2026-12-28, review of PR #150), the gates run on the product code in `plugin/` only, not on the proof of concept (Task 100.160).

### Requirements

- REQ-001: Each code gate is a recipe of the `justfile` and one job in `.github/workflows/ci.yml` (`AGENTS.md`): at least the type check, the unit tests with the line coverage, and the lint of the TypeScript code.
- REQ-002: The coverage gate fails below 99 % line coverage (REQ 5d94e14a); until P2 it may run as a report only, if the prototype code does not reach it (decided by the product owner, open).
- REQ-003: The tools are pinned exactly; the actions are pinned by commit SHA (REQ 0eeae506); no network except the package installation.

### Acceptance Criteria

- [ ] ACC-001: The new recipes run locally on Windows and in WSL 2. State of 2026-12-28: `typecheck`, `test-poc` and `lint-poc` pass on Windows and in WSL 2 (51 tests, none skipped); the unit tests run in WSL 2 only since Node 24.19.0 is installed there (TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77). Since D9 (2026-12-31): `typecheck-plugin`, `test-plugin` (80 tests, 100 % line coverage) and `lint-plugin` pass on Windows, the unit tests also in WSL 2. Open: the Bun and tui-test jobs.
- [ ] ACC-002: The new CI jobs run and pass (or report) on the pull request; `just check-workflows`, `just workflow-scan` and `just check-pins` pass.
- [ ] ACC-003: The code owner reviews and merges the pull request, which closes #144.

### Scope

#### Included

- Recipes and CI jobs for the code gates of the product code in `plugin/` (D9; before it, of the prototype code).

#### Explicitly Out Of Scope

- The release job (task 31), the mutation, architecture and end-to-end tests (later in P2), and the decisions of task 20.

### Dependencies

#### Depends On

- The review of task 20 by the product owner on 2026-12-29 (feat-134), for the parts that depend on it.

#### Blocks

- The start of P2 (the gates are active from I1).

### Design Notes

- The prototype code compiles only in OpenCode today (no TypeScript compiler on the computer of the project lead, feat-131); the type check needs a pinned compiler in the CI and in a recipe.

### Task List

#### Phase 100: Gates

- [x] Task 100.100: Recipes and CI jobs for the type check, the unit tests with coverage, and the lint. Done on 2026-12-27 for the type check and the unit tests: the recipes and jobs `typecheck` and `test-poc` (and the recipe `poc-install`); TypeScript 7.1.2 and the peer dependencies as exact devDependencies with a lockfile, installed with `npm ci --ignore-scripts`; Node 24.19.0; coverage with the test runner of Node, report-only (`coverage_lines := "0"`, 99 from the start of P2). The lint is left out: Biome 2.6.12 reports 16 findings, and the rule set is a decision.
- [x] Task 100.110: Run the gates locally and in the CI. Done locally on 2026-12-27: `typecheck` passes (and fails on a deliberate type error); `test-poc` 44 pass with 98.50 % line coverage of the PoC files on `dev` (with 99 the gate fails, as it should); `check-workflows`, `workflow-scan`, `check-pins`, `check-sudo`, `test-gates`, `reuse-lint` and `validate` pass. The CI follows on the PR.
- [ ] Task 100.120: A CI job that runs the unit tests also in Bun 1.4.4, the Bun of OpenCode 2.6.6 (test concept TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b, decided by the project lead on 2026-12-27); after the session on task 20 on 2026-12-29 (npm or Bun).
- [ ] Task 100.130: A CI job for the end-to-end tests with `@microsoft/tui-test` 0.1.2 and `opencode --standalone` on Windows and Linux (test concept, point 3): OpenCode installed with `scripts/install-opencode.sh` and isolated with `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, `XDG_STATE_HOME` and `XDG_CACHE_HOME` in temporary folders and `OPENCODE_DISABLE_AUTOUPDATE=1` (found in the smoke test of feat-145).
- [x] Task 100.140: Not needed since D9 (2026-12-31): the PoC is no longer in the gates, and the code in `plugin/` has 100 % line coverage with the 99 % gate from its first line. Before: tests for `index.ts`, `rpc.ts` and `tui.tsx`, or a justified exclusion, before the 99 % gate is switched on (Node counts only the files that a test loads); the prototype files of PR #132 (`rows.ts`, `view.ts`) come into the coverage after its merge. State of 2026-12-27 (d521855): `index.ts` and `rpc.ts` 100 % with 6 tests through the plugin and the test set; `tui.tsx` excluded in the recipe, because it only draws inside OpenCode and is tested end-to-end with tui-test (test concept, point 3); total 98.83 %. Open: 6 lines (`docsdir.ts` 79-80, covered on Linux only; `paths.ts` 47-48, a realpath error such as a symlink loop, Linux only; `reader.ts` 195 and 219, two edge branches), and tests for the `doc` RPC method after the merge of PR #132.
- [x] Task 100.150: The lint rule set (for example after biz.dfch.SpecMgrDemo), then a lint job. Done on 2026-12-28, checked by Irene (oxlint 1.99.0, the rule set after SpecMgrDemo without `unicorn` and `suspicious`, the name `lint-poc`): the recipe and job `lint-poc` with oxlint 1.99.0 (exact devDependency in the lockfile, no install script) and `poc/specvwr-poc/.oxlintrc.json`. SpecMgrDemo has no lint gate for TypeScript (its `lint` gate is Spectral for the OpenAPI file, its TypeScript gate is `tsc --noEmit --strict`); its one TypeScript lint config is the oxlint config of the spike `react-pipeline-viz` (feat-2), so the rule set takes its plugins `typescript` and `oxc` without `react` and the default category `correctness`, as errors; `--deny-warnings` follows its lint gate (`--fail-severity warn`: a warning stops the gate too). An override for `tui.tsx` (and `view.ts` after PR #132) turns off `no-control-regex` and `no-useless-escape`, because `clean()` matches control characters on purpose; the code stays unchanged, because PR #132 moves these lines to `view.ts`. The gate passes on the branch (10 files, 0 findings) on Windows and in WSL 2, and fails on a file with findings.
- [x] Task 100.160: Run the code gates on `plugin/` only, not on the PoC (decided by the product owner on 2026-12-28, D9 of his review of PR #150): this drops the about 300 packages of the PoC and the conflict between Node 24.19.0 and `@opentui/core` (node >=26.4.0). Done on 2026-12-31: the recipes `poc-install`, `typecheck`, `test-poc` and `lint-poc`, the variable `coverage_lines` and the CI jobs `typecheck`, `test-poc` and `lint-poc` are removed; the comments of the `justfile` and `ci.yml` name D9, and the reasons of the lint rule set are now at the recipes of `plugin/`. The names `typecheck-plugin`, `test-plugin` and `lint-plugin` stay. Node stays 24.19.0 until the session of task 20. The fixes of the PoC in cf71bf5 stay in the PoC, but no gate needs them now.

#### Phase 200: Pull request

- [ ] Task 200.100: Commit, push and open the pull request (closes #144).

## Progress

### Current Status

**As of 2026-12-31, 14:08Z**: Task 100.160 is done (D9 of the product owner, 2026-12-28): the code gates run on `plugin/` only; the PoC jobs and recipes are removed, so Task 100.140 is not needed. `typecheck-plugin`, `test-plugin` (80 tests, 100 % line coverage), `lint-plugin`, `check-pins`, `check-workflows`, `workflow-scan`, `check-sudo`, `reuse-lint`, `test-gates` and `validate` pass locally. The changes to `ci.yml` and the `justfile` need the review of the code owner. Open: the Bun job (100.120) and the end-to-end job (100.130), and the Node version, after the session of task 20.

**As of 2026-12-28, 13:23Z**: feat-153-reader-a1-light (WP-26.1, issue #153) is on this branch too, decided by Irene (AGENTS.md, "Work units"); PR #150 closes #144 and #153. WSL 2 has Node 24.19.0 now, so the unit tests run there too (ACC-001, state in the line).

**As of 2026-12-28, 13:03Z**: Task 100.150 is done: the lint job `lint-poc` (oxlint 1.99.0), checked by Irene; it passes on Windows and in WSL 2. The changes to `ci.yml`, the `justfile` and `REUSE.toml` need the review of the code owner. The other open points of 2026-12-27 stay open.

**As of 2026-12-27, 17:08Z**: The jobs for the type check and the unit tests with coverage are ready (Tasks 100.100 and 100.110). They cover the PoC files on `dev`; the prototype of PR #132 is not merged yet. Open:

- the Bun job (100.120) and the end-to-end job with tui-test (100.130), after the session on task 20 on 2026-12-29
- the coverage of `index.ts`, `rpc.ts` and `tui.tsx` (100.140)
- the lint (100.150)

Also open is whether `npm` stays the package manager, which depends on the answers of the product owner on task 20 (TXT b097e48c-517f-407e-acda-cd40b83a20b4). The packages are a supply-chain point (T11, RSK 5699d19b): `npm ci` installs 298 packages, mostly from `@opencode/plugin` and OpenTUI. Draft PR until then.

**As of 2026-12-27**: Work unit created (GitHub issue #144). Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 14:08:17.240Z - Gates on plugin/ only (D9)

A subagent removed the PoC recipes and CI jobs after D9 of the product owner (Task 100.160) and ran the local gates. Not committed; Irene checks the change.

#### 2026-12-28 12:50:11.000Z - Lint job prepared

The recipe and the CI job `lint-poc` are added, with oxlint 1.99.0 and the rule set in `poc/specvwr-poc/.oxlintrc.json`, after the oxlint config of the spike in biz.dfch.SpecMgrDemo (Task 100.150). `lint-poc`, `typecheck`, `test-poc`, `validate`, `reuse-lint`, `check-pins`, `check-sudo`, `check-workflows` and `workflow-scan` pass locally. Not committed; Irene checks the rule set and the version.

#### 2026-12-27 18:29:44.000Z - Tests for index.ts and rpc.ts

A subagent wrote 6 tests for `index.ts` and `rpc.ts` (both 100 %) and excluded `tui.tsx` from the coverage with a reason; the total is 98.83 %, so 99 % is not reached yet (Task 100.140). Committed with Irene's approval (d521855).

#### 2026-12-27 17:08:06.000Z - Type check and unit tests prepared

A subagent prepared the recipes and the CI jobs for the type check and the unit tests with coverage in its own worktree. The tests of the day added open tasks:

- Bun 1.4.4 in the CI
- `@microsoft/tui-test` for the end-to-end tests, with OpenCode isolated in the CI
- the coverage of the files that no test loads

Irene decided to commit it as a draft PR and to add the jobs for Bun and tui-test after the session on task 20.

#### 2026-12-27 13:17:44.000Z - Created

Work unit created: GitHub issue #144 and this feature (decided by Irene on 2026-12-27: prepare task 24 now).
