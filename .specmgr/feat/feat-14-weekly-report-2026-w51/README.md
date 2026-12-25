---
classification: null
created: '2026-12-13T00:44:37.515+01:00'
id: feat-14-weekly-report-2026-w51
status: done
type: feat
updated: '2026-12-25T14:49:11.033+01:00'
version: 1.0.0
---

# Feature: Weekly Report 2026-W51 and the Work of the Week

## Plan

### Overview

The weekly report 2026-W51 (2026-12-14 to 2026-12-20, phases P0 and P1) and all changes of that week. The product owner reviews one pull request together with the report at the end of the week (weekly workflow decided by Irene on 2026-12-12 and 2026-12-13, feat-12-product-owner-answers; weekly report from QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). GitHub issue #14.

### Requirements

- REQ-001: The weekly report 2026-W51 (TXT f33003f1-3db4-4511-9ff6-5620922810a1) follows the template TXT 1711a38c-507d-471f-94be-2d97d58aa70d: a source for every statement, an entry each day, the checklist ticked before publishing.
- REQ-002: All changes of the week are on the branch `feat-14-weekly-report-2026-w51` and reach `dev` through one pull request.
- REQ-003: The issue and the feature for the weekly report 2026-W52 are opened as soon as the report 2026-W51 is committed.

### Acceptance Criteria

- [x] ACC-001: The report 2026-W51 is complete, its checklist is ticked, and it is committed on this branch. Done on 2026-12-20 (571ec64); the final burndown value (29) was taken on 2026-12-21.
- [x] ACC-002: Issue #14 links to the report, is assigned to the product owner, and the pull request of this feature is open with the product owner as reviewer. Done on 2026-12-20: comment on issue #14 with the summary and the requests; PR #18 ready for review.
- [x] ACC-003: The issue and the feature for 2026-W52 exist. Done on 2026-12-20: issue #75, feature feat-75-weekly-report-2026-w52.
- [ ] ACC-004: The product owner approves the pull request of this feature.

### Scope

#### Included

- The weekly report 2026-W51.
- The work of the week from the handover in TSK 99136108-dccf-45ba-a974-ded247d4a2c9 (entry of 2026-12-12 23:50): the review of PR #13, issue #4 and the links in issue #2; more work is added to the task list when it starts.
- Phase 130: the first part of task 24 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) and task 19 of TSK 99136108: the gates for the docs, the commits and the workflows, a first `justfile`, the CI workflow and `CODEOWNERS` (decided by Irene on 2026-12-13, rows 1 to 15 of the gate design). Gate scripts in `scripts/gates/`; each recipe calls its script directly; `just` is `rust-just` 1.59.0 (uv tool); each CI job runs one recipe; each tool is pinned.

- Exception to the rule "Work units" of AGENTS.md (decided by the product owner on 2026-12-15, after the merge of PR #16): the work that is already planned in this feature is completed on this branch, in a second pull request. This is task 100.105 (burndown chart) and task 140.110 (task 12, comparison of the variants), with the report of the week. Each new work unit gets its own issue, feature and branch, starting with the CI jobs for the burndown gates.

#### Explicitly Out Of Scope

- New work units after 2026-12-15 (AGENTS.md, "Work units"), for example the CI jobs for `just burndown-check` and `just test-burndown`.
- The answers of the product owner to the five questions of PR #1 (feat-12-product-owner-answers, PR #13).
- The gates for the code (lint, tests, coverage, mutation, architecture, SBOM, licences, vulnerabilities, traceability); they follow after the proof of concept (task 13 of the project plan).
- Branch protection and the required checks; after the merge, with the agreement of the product owner.

### Dependencies

#### Depends On

- feat-12-product-owner-answers (PR #13): this branch is based on the feat-12 branch (decided by Irene, 2026-12-13), so that it has the weekly workflow in AGENTS.md and the handover in TSK 99136108 without a merge conflict. After the merge of PR #13, rebase this branch onto `dev`. Done on 2026-12-13: PR #13 is merged (ae598ca); this branch is rebased onto `dev`.

### Task List

#### Phase 100: Weekly Report

- [x] Task 100.100: Add an entry to the report each day from 2026-12-14. The work of 2026-12-13 counts as work of 2026-12-14 (decided by Irene, 2026-12-13).
- [x] Task 100.105: Burndown chart of the project plan in the report, from 2026-W51 (decided by Irene on 2026-12-15; W51 report, "Decisions This Week"). The values from 2026-W49 in a data file, a PlantUML `@startchart` block with the ideal line to 2027-02-20, and a check that the block is up to date; the SVG goes through `scripts/render-diagrams.sh`. Changed by Irene on 2026-12-15: the script is written for her, and she reviews it. Done on 2026-12-15, not committed: `scripts/burndown.py` (subcommands `add`, `chart`, `check`), 20 unit tests in `scripts/tests/test_burndown.py`, the recipes `burndown`, `burndown-check` (gate) and `test-burndown`, `docs/data/burndown.csv` (W49 = 35 from dee9f7e of PR #1, W50 = 32 from ae598ca on `dev`, W51 = 30 provisional), the chart between the markers under "Milestones" of the W51 report and its SVG. Tested: all gates of the changed files pass; a changed value in the data file makes `burndown-check` fail. Reviewed by Irene on 2026-12-15; fixes of the review: a task ticked with `[X]` counts as done (2 more tests, 22 in total), `__pycache__/` in `.gitignore`, the docstring tells how to get `refs/pr/1`. Changed on 2026-12-17 (a0ff6db, review of the product owner): `just burndown` counts on `origin/dev` by default; W51 = 27 on `dev` (d9e9656). On 2026-12-20, PR #60 brought tasks 44 to 46 to `dev`; the value of W51 is the count on `dev` at Sun 2026-12-20 23:59 (about 30; decided by the product owner on 2026-12-20). The CI jobs for `burndown-check` and `test-burndown` (CI change, review of the code owner) do not go into PR #16, which the product owner reviews now, but into a separate change for his review (decided by Irene on 2026-12-15). Done on 2026-12-21: the final value of W51 is 29 (`just burndown 2026-W51` on `dev` at f96e6be, the merge of PR #72 at 20:51Z, which ticked task 45).
- [x] Task 100.110: Tick the checklist of the report and complete it. Done on 2026-12-20, checked by the project lead.
- [x] Task 100.120: Commit the report and update issue #14 (summary, requests to the product owner). Done on 2026-12-20: 571ec64; comment on issue #14.

#### Phase 110: Work of the Week

- [x] Task 110.100: Work in the review of the product owner of PR #13. Done on 2026-12-13: the product owner approved PR #13 without review comments and merged it (ae598ca); before the merge, the product owner changed AGENTS.md (scope `feat-<NNN>`) and DEC f2633a37 (reason for the symbols) directly. No more changes needed.
- [ ] Task 110.110: Issue #4 (follow-up to PR #1). Done on 2026-12-13: related artifacts (03fa67a), README (cb6e725), `.mcp.json` pinned (b4b673d), five points of `scripts/render-diagrams.sh` and AGENTS.md (8c4a765); DEC f2633a37 corrected by the product owner in PR #13 (ae598ca); rendering in the pinned container `plantuml/plantuml:1.2026.10` with Docker Engine in WSL 2 through `wsl.exe`, all SVGs rendered again (a338eba). Open: `CODEOWNERS` (with task 24 of the project plan). The CI job for `--check` (task 19 of TSK 99136108) comes with phase 130 of this feature.
- [x] Task 110.120: Issue #2: change its links to the folder layout of specmgr 0.39.0, when Irene agrees. Done on 2026-12-13: the links already used the 0.39.0 layout, but pointed to the deleted branch `setup/specmgr`; all 35 links now point to commit 03498c5 on `dev` (decided by Irene); the 16 line numbers are checked.

#### Phase 130: Gates for the Docs, the Commits and the Workflows

- [x] Task 130.100: `justfile` and the gate `validate` (`specmgr lint` 0.40.0 over the tracked docs in `docs/` and `.specmgr/`). The version comes from `.mcp.json`; tested: 95 docs pass, a broken heading fails.
- [x] Task 130.110: The gate `commit-check`: a commit-msg hook for Conventional Commits (scope `feat-<NNN>` or no scope) in `.pre-commit-config.yaml`, checked with `scripts/check-commit-messages.sh`. The script moved to `scripts/gates/`; tested with three good and six bad messages; the 15 commits of the branch pass.
- [x] Task 130.120: The gate `diagrams` (`scripts/render-diagrams.sh --check`), and the recipe `render-diagrams` to render again (not a gate). Tested: the gate passes in about 30 seconds.
- [x] Task 130.130: The gates `check-pins` and `check-sudo`. Tested: both pass on the repository and fail on bad examples (a tag, a SHA without a version comment, a container without a digest; `sudo` in a command).
- [x] Task 130.140: The gates `check-workflows` (actionlint v1.7.12, container pinned by digest) and `workflow-scan` (zizmor 1.33.1, offline). The search for Docker is in `scripts/lib/docker.sh`, shared with `scripts/render-diagrams.sh`. Tested: both pass on the repository; a bad workflow fails both (a shell error; `pull_request_target`, template injection, permissions).
- [x] Task 130.150: The gate `secret-scan` (gitleaks v8.30.1, container pinned by digest). Tested: no leaks in the 31 commits; a fake GitHub token in a temporary repository fails.
- [x] Task 130.160: The recipe `test-gates`: each own gate (`commit-check`, `check-pins`, `check-sudo`) fails on a bad example. Examples in `scripts/gates/fixtures/` (not checked by `check-sudo`); 18 tests pass, among them `check-commit-messages.sh` on a temporary repository with a bad commit.
- [x] Task 130.170: `.github/workflows/ci.yml` with one job per recipe; it replaces `commit-messages.yml`. The setup of uv, just and pre-commit is the local action `.github/actions/setup`; zizmor's hint `self-repository` is switched off in `.github/zizmor.yml`, because actionlint 1.7.12 does not accept `$/`. Tested locally: `check-pins`, `check-workflows`, `workflow-scan` and `check-sudo` pass; the first CI run is in the pull request.
- [x] Task 130.180: `.github/CODEOWNERS` with the product owner for `.github/`, `justfile`, `scripts/`, `.pre-commit-config.yaml` and `docs/dec/` (issue #4). The product owner has write access (admin), as GitHub requires.
- [x] Task 130.190: Irene runs `just` locally, checks the first CI run in the pull request and assesses the results (HK h3.1, h3.2). Done on 2026-12-13: Irene ran `just`, `just validate`, `just test-gates` and `just diagrams` in Git Bash (all pass) and checked the first CI run of draft PR #16 (all nine jobs pass).
- [x] Task 130.200: REUSE Specification 3.3 (REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319, accepted by the product owner on 2026-12-15): an SPDX header (`AGPL-3.0-only`, `2026 Irene Hofstetter, https://d-fens.ch`) in each source code file that can hold a comment; `REUSE.toml` with annotations for the specmgr documents, the SVGs, the root Markdown files, the JSON files and the gate fixtures; `LICENSES/AGPL-3.0-only.txt` (the text of `LICENSE`); the gate `reuse-lint` (reuse 6.3.0 with uvx) in the `justfile` and as a CI job. Tested: 142 of 142 files comply; `validate`, `check-pins`, `check-sudo`, `check-workflows`, `workflow-scan` and `test-gates` pass. Needs the review of the code owner (`justfile`, `scripts/`, `.github/`).
- [x] Task 130.210: Fix the findings of the review of PR #16 (2026-12-15): `check-commit-messages.sh` skips merge commits (`--no-merges`; GitHub writes their messages); `check-pins.sh` has a real line continuation instead of a literal `\n`; `validate.sh` fails when it finds no document (`xargs -r`); `test-gates.sh` switches off commit signing in its temporary repository and tests a merge commit; `check-workflows.sh` mounts the repository read-only, so that actionlint checks the `with:` inputs against the local actions (it does not lint the `run:` scripts of a composite action). Tested: all gates pass, 19 gate tests pass; a wrong input name in `ci.yml` fails `check-workflows`. Needs the review of the code owner (`scripts/`).

#### Phase 140: Analysis of the Docs and Comparison of the Variants

- [x] Task 140.100: Task 15 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): analyse a real SpecMgr docs folder (types, references, languages, invalid artifacts, missing references). The real folder is the `docs/` folder of this repository (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010: the reference set is the real docs of the project repository plus generated docs, no data of a customer); only the files tracked by git. Planned for 2026-12-14 in issue #5, started on 2026-12-14. Result: TXT d11e959d-9b19-4147-974f-eb2d8966d910 ("Analysis of the SpecVwr Docs Folder"), made with `scripts/analyse-docs.py` (decided by Irene, 2026-12-14; the script needs the review of the code owner). Done on 2026-12-14: Irene reviewed the TXT (three comments worked in; conclusion 1 on the UUIDs in the free text confirmed by the product owner); task 15 ticked in the project plan.
- [ ] Task 140.110: Task 12 of the project plan: compare the variants for reading the docs, for the docs index and for the TUI table, with potentials and risks. Planned for 2026-12-14 and 2026-12-15 in issue #5. Draft of 2026-12-14: TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 ("Comparison of the Variants for SpecVwr") with the inputs, first measurements (one specmgr CLI start 3.0 s; `specmgr lint` of 3,000 docs 296 s; reading the files 0.38 s) and the open points; the TUI table is not researched yet. Open: Irene's assessment and recommendation. Moved on 2026-12-17: the work of task 12 is merged with PR #40 (feat-37) and PR #52 (feat-51); this branch reset TXT 6eeeb7ec to `dev` (4aa6703; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0030). Nothing of task 12 stays on this branch; the tick of task 12 of the project plan follows after 2026-12-21.

#### Phase 120: Review and Next Week

- [x] Task 120.100: Open the pull request of this feature with the product owner as reviewer. Done: PR #18, ready for review on 2026-12-20.
- [x] Task 120.110: Open the issue and the feature for the weekly report 2026-W52. Done on 2026-12-20: issue #75, feature feat-75-weekly-report-2026-w52 (dc9fd57 on its branch).

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull requests #16 (merge commit a75778d, 2026-12-15) and #18 (merge commit 287a493, 2026-12-25) were approved by the product owner (`dfch`) and merged; issue #14 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-21**: the report 2026-W51 (TXT f33003f1-3db4-4511-9ff6-5620922810a1) is complete with the final burndown value (W51 = 29) and the merge of PR #72; PR #18 is ready for the review of the product owner. Open: the approval of the product owner (ACC-004).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull requests #16 (merge commit a75778d, 2026-12-15) and #18 (merge commit 287a493, 2026-12-25) were approved by the product owner (`dfch`) and merged; issue #14 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-21 11:51:00.000Z - Final burndown, merge of PR #72 in the report

The final burndown value of W51 is 29 (`just burndown 2026-W51` on `dev` at f96e6be, the last commit before Sun 2026-12-20 23:59; provisional before: 30 at 7ecc10c); the chart is rendered again (task 100.105 done). The product owner merged PR #72 (spike A) at 20:51Z, after the last commit of the report; the report now has the merge, his decision "A1 light", the new scope of spike B (task 46), twelve merged pull requests and the ticked request to review PR #72. Open: ACC-004.

#### 2026-12-20 17:25:00.000Z - Report complete, PR #18 ready for review

Irene filled in the open points of the review with her answers: 2026-12-19 (no work on SpecVwr) and the result of spike A (PR #72), 48 h of effort, the provisional burndown value 30, the status of the risks and the proposal of a new risk (OpenCode updates change the plugin API), the requests, the plan for next week as it was before the move of spike A, the status "on track" of the end of P1, the summary and the checklist (571ec64). `dev` is merged in (dba8d63); PR #18 is ready for review; issue #14 has a comment with the summary and the requests; issue #75 and feat-75 exist for W52. The pull requests #67, #71, #73 and #74 that the product owner merged later on 2026-12-20 are added to the report. Open: the final burndown value after 23:59, and the approval of the product owner (ACC-004).

#### 2026-12-20 15:15:00.000Z - Review of the product owner

The product owner reviewed PR #18 and changed the report himself: the facts and decisions of 2026-12-20, the status of P0 (content done, the tick of task 5 follows), the burndown rule for W51 (the value on `dev` at Sun 23:59, with tasks 44 to 46), the tick of the burndown request, and a checklist item to cite pull requests instead of branch commits from W52. `dev` is merged into this branch; the conflict in TSK 99136108 is resolved with the version of `dev`. Decided: the handover entries of W51 stay on this branch as an exception; the handover log ends with W51 (issue #70). Still open for the project lead: the summary, 2026-12-19 and spike A, the final effort and burndown value, the risks, the new requests, the plan for next week, the checklist, the issue and the feature for W52; then the pull request is ready for review.

#### 2026-12-15 19:00:00.000Z - PR #16 merged, branch rebased, exception for the rest of the week

The product owner merged PR #16 into `dev` (squash, a75778d; approved at 18:11Z) with his tasks 130.200 (REUSE) and 130.210 (review findings), and the new rule "Work units" in AGENTS.md. The deletion of the branch closed PR #17 (feat-8) without a merge; feat-8 needs a rebase onto `dev` and a new pull request. The local commit of the burndown plan (e0efb4e, not pushed) is rebased onto `dev` (8f15344). The product owner decided that the work already planned in this feature is completed on this branch in a second pull request (see Scope).

#### 2026-12-13 21:20:00.000Z - Diagrams rendered in a pinned container

Irene installed Docker Engine with Compose in WSL 2 (rootful, CLI only; decided by Irene). `scripts/render-diagrams.sh` renders in `plantuml/plantuml:1.2026.10` (pinned by digest, no network) and falls back to Java and `SPECMGR_PLANTUML_JAR`; all nine SVGs are rendered again in the container (a338eba). Nine of ten points of issue #4 are done; `CODEOWNERS` stays open.

#### 2026-12-13 18:30:00.000Z - PR #13 merged, branch rebased onto dev

The product owner approved and merged PR #13 (ae598ca; task 110.100). This branch is rebased onto `dev` without the feat-12 commits. Our own change of DEC f2633a37 (old commit 005bf9f) is dropped, because the product owner made the same correction in PR #13 with QA 4.0030 as the source (decided by Irene). The commit ids of this branch changed with the rebase.

#### 2026-12-13 14:00:00.000Z - Issue #4 mostly done, issue #2 links fixed

Eight of the ten points of issue #4 are done (task 110.110); the pinned container and `CODEOWNERS` stay open. The links in issue #2 point to commit 03498c5 on `dev` (task 110.120). These items go into the 2026-12-14 entry of the W51 report.

#### 2026-12-12 23:58:00.000Z - Created

Created from GitHub issue #14 after the weekly report 2026-W50 was committed, as the first weekly feature of the new workflow.

### Related PRs / Commits

- GitHub issue #14
- GitHub issue #10 (weekly report 2026-W50)
