# AGENTS.md

Instructions for AI coding agents working in this repository.

## Git workflow

- `dev` is the integration branch. Never commit or push directly to `dev`
  (and never to `main`).
- Do all work on a topic branch created from `dev`. The branch has the
  name of the specmgr feature id of the work unit (`feat-<NNN>-<slug>`,
  see "Work units"). When the branch holds several work units, it has
  the name of the feature with the lowest issue number.
- Commit and push only when the user asks for it.
- Changes reach `dev` and `main` only through a pull request.
- Merge a pull request with "Squash and merge". The title of the squash
  commit follows Conventional Commits, for example
  `docs(feat-14): weekly report 2026-W51`,
  because the gate `commit-check` checks each commit that reaches `dev`
  and `main` (it skips only merge commits). Give a revert a conventional
  subject too, for example `revert(feat-14): ...`, not the
  `Revert "..."` that GitHub suggests (decided by the product owner on
  2026-12-15).
- A person other than the developer must approve each pull request.
  Exception: when the product owner is the developer, the product owner
  may merge the pull request without a second approval; the pull request
  says so (decided by the product owner on 2026-12-25, GitHub issue
  #119).
- Commit messages follow Conventional Commits
  (<https://www.conventionalcommits.org/>). The scope is the specmgr feature
  id without the slug (`feat-<NNN>`), for example
  `feat(feat-12): add the artifact table`. A commit on a branch with
  several work units has the feature id of its own work unit; the squash
  commit of the pull request has the feature id with the lowest issue
  number.
- A change to the CI configuration, the `justfile`, the gate scripts, the
  decisions (`docs/dec/`), the rules for agents (`AGENTS.md`,
  `CLAUDE.md`), the configuration that the gates read (`REUSE.toml`,
  `.mcp.json`, `.gitattributes`, `.claude/settings.json`), the generator
  of the test set (`.specmgr/feat/*/bin/`) or the test set
  (`tests/fixtures/`) needs the review of the code owner
  (`.github/CODEOWNERS`).
- Do not add AI attribution to commit messages or pull requests: no
  `Co-Authored-By` trailer for an AI tool, no "Generated with" line.
- Install the pre-commit hooks once per clone (`.pre-commit-config.yaml`,
  pre-commit 4.7.0): `uv tool install pre-commit==4.7.0`, then
  `pre-commit install`. The commit-msg hooks block a commit whose subject
  does not follow Conventional Commits with the feature id as scope (see
  above), and a commit whose message has a `Co-authored-by` trailer or a
  "Generated with" line that names Claude or Anthropic (any upper and
  lower case). Never bypass the hooks with
  `git commit --no-verify`.
- The CI workflow `.github/workflows/ci.yml` runs the gates on every pull
  request and on each push to `dev` and `main`; each job runs one recipe
  of the `justfile` (`just` lists them). The job `commit-check` runs the
  same commit-msg hooks on every commit
  (`scripts/gates/check-commit-messages.sh`). Before you push, run the
  gates locally, for example `just commit-check` and `just validate`.

The rules for pull requests, reviews and commit messages come from answer
7.0010 in the stakeholder interview guide
(QA 850d1d09-40af-480b-b716-33295a157159).

Every commit belongs to a work unit and has its feature id as scope.
This replaces the commits without a scope for setup, documentation and
configuration (QA 0.0140), decided by the product owner on 2026-12-15.

## Work units

**Every work unit has its own GitHub issue and its own specmgr feature.
Usually a work unit also has its own branch and its own pull request.
Several work units can share one branch and one pull request when they
are related (one needs the other, or they change the same files) and
the pull request can still be reviewed in one pass.** Never put a work
unit on the branch of a weekly report (decided by the product owner on
2026-12-15; changed by the product owner on 2026-12-25, commit
`c7578d5` and GitHub issue #119).

A work unit is one change that can be reviewed on its own: for example a
gate, a fix, a document or an analysis, a requirement change, or a piece
of SpecVwr itself. Do not make a work unit for a change that cannot be
reviewed on its own (too small), and split a work unit that cannot be
reviewed in one pass (too large).

1. Open a GitHub issue that describes the work unit.
2. Create the feature with the specmgr tool `create_feat`. The feature id
   is `feat-<NNN>-<slug>`, where `<NNN>` is the issue number (as in
   `feat-8-reference-doc-generator` for issue #8).
3. Create a branch from `dev` with the name of the feature id and do the
   work there. Commits use `feat-<NNN>` as the scope, for example
   `feat(feat-21): add the artifact table`. For several related work
   units on one branch, use the feature id with the lowest issue number.
4. Open one pull request for the branch. It lists the features and
   closes the issue of each work unit on the branch (one `Closes #<NNN>`
   line for each).

The feature plan (`.specmgr/feat/<id>/README.md`) is the source of truth
for the scope and the state of the work. The issue only points to the
feature; do not keep the state in the issue.

Work that you find while you work on a unit (a bug, a new idea, a review
finding outside the scope) gets a new issue and a new feature. It goes
on the current branch only when it is related to the work on the branch
and the pull request can still be reviewed in one pass (see above);
otherwise it gets its own branch.

## Weekly report

Every week, the project lead writes a progress report as a specmgr TXT
document and creates a GitHub issue that links to the TXT and is assigned
to the product owner (GitHub `dfch`) (QA 0.0100).

The weekly report is a work unit of its own and an exception to the
shared pull requests above: each week has one GitHub issue, one specmgr
feature, one branch and one pull request for the report only (decided
by the project lead on 2026-12-12 and 2026-12-13, feature
feat-12-product-owner-answers; changed by the product owner on
2026-12-15; kept by the product owner on 2026-12-25, GitHub issue
#119):

- As soon as the report of a week is committed, open the GitHub issue and
  create the feature for the next weekly report (steps 1 and 2 of "Work
  units").
- The branch of the weekly report holds the report and nothing else. The
  work of the week goes on the branches of its own work units; the report
  links to their issues and pull requests.
- At the end of the week, the report is committed on its branch, and the
  product owner reviews its pull request.

## Project conventions

- Write everything in the repository in English: code, comments,
  documentation, specmgr documents and commit messages.
- Manage requirements, decisions and tasks with the specmgr MCP server
  (`.mcp.json`). Do not edit specmgr documents by hand when a specmgr tool
  can do the change.
- In the text of a REQ or a DEC, cite another doc by its type and its full
  UUID, for example `QA 850d1d09-40af-480b-b716-33295a157159`, so that the
  citation is itself a reference that SpecVwr shows (REQ
  87389da8-30de-42ef-929c-1fac77c9dea4). A short form such as
  `QA 850d1d09` is allowed in prose such as weekly reports, issues and pull
  requests; there it is not a reference (decided by the product owner on
  2026-12-20, GitHub issue #63).
- Record every AI contribution in the local AI usage log, a specmgr TXT
  document in `docs/txt/` ("AI Usage in the SpecVwr Project"). The log is
  ignored by git and must never be committed. Add new entries at the top of
  its `## Updates` section: state what the AI did, what the user did or
  decided, and which files or artifacts are affected.
- Every source code file that can hold a comment starts with an SPDX
  header in the comment syntax of the language (REUSE Specification 3.3,
  REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319), directly after a shebang
  line:

  <!-- REUSE-IgnoreStart -->

  ```text
  SPDX-License-Identifier: AGPL-3.0-only
  SPDX-FileCopyrightText: <year> <name>, https://d-fens.ch
  ```

  <!-- REUSE-IgnoreEnd -->

  The copyright holder is the person who contributes, in the year of the
  contribution; a new contributor adds an own line. Files that cannot
  hold a comment, generated files and specmgr documents are annotated in
  `REUSE.toml`. `just reuse-lint` checks it.
- Exception for the architecture model: it is a C4 model in the
  Structurizr DSL with all seven viewpoints of Rozanski and Woods (REQ
  37f868d0-a671-4a02-8316-0a46c52b3007), in `architecture/workspace.dsl`.
  Its views are exported to SVG with the Structurizr CLI, which runs
  locally in a container without network, through PlantUML (format
  `plantuml/structurizr`, which keeps the styles) and then the local
  PlantUML: `scripts/export-architecture-view.sh <view-key> <output.svg>`.
  The export needs Docker (on Windows: Docker Engine in WSL 2); the Java
  fallback of the PlantUML diagrams does not cover it. Store the SVG as a specmgr svg document in `docs/svg/` with the specmgr
  tool `adopt_svg`. The system context is the C4 view VP01, not a
  PlantUML diagram. Never use a Structurizr cloud service or another
  public server. A gate that checks the exported views against the model
  comes with task 24 (CI pipeline) of the project plan.
- Make every other chart and diagram with PlantUML (for example sequence
  diagrams, BPMN-like process models and Gantt charts).
  Do not use other tools or formats (no Mermaid, no hand-made images).
  Images in the repository are SVG only; never commit PNG or other raster
  images. An agent may render a temporary PNG preview to check a diagram,
  but only in a temporary folder outside the repository, and must delete
  it afterwards.
- Diagrams are PlantUML blocks (` ```plantuml `) in the specmgr documents.
  Each block has a rendered SVG in `docs/img/`, made by
  `scripts/render-diagrams.sh` and linked below the block. Whenever you add,
  change or remove a PlantUML block, run `scripts/render-diagrams.sh` and
  commit the SVG in the same commit. Never edit an SVG by hand.
  `scripts/render-diagrams.sh --check` fails when an SVG is missing, out
  of date or orphaned (no source block). Rendering is local only, in the
  pinned container image `plantuml/plantuml:1.2026.10` with Docker (on
  Windows: Docker Engine in WSL 2, called through `wsl.exe`); the
  fallback is Java and `SPECMGR_PLANTUML_JAR` (see biz.dfch.LlmOps
  feat-57). Never send a diagram to a public PlantUML server.

## Where to continue

1. Read the project plan first: TSK f7468942-1f7e-4f56-ae74-a143c498b8e3
   ("SpecVwr Project Plan", `docs/tsk/`). It is the only task list of the
   project: it shows what is open and whether the project is on track.
   New tasks go only into the project plan.
2. Then read the feature plans of the open work units
   (`.specmgr/feat/<id>/README.md`; the open pull requests and their
   branches name them): "Current Status" and the newest entry under
   "Updates" describe the state, the open points and the next steps. Keep
   them up to date in each work unit; there is no separate handover log.
   The handover log in TSK 99136108-dccf-45ba-a974-ded247d4a2c9 ended
   with 2026-W51 and stays as history (decided by the product owner on
   2026-12-20, GitHub issue #70).

Both task lists use the numbers 1 to 23 for different tasks, so a
reference to a task always names its list: "task N of the project plan"
or "task N of TSK 99136108". Decided by the product owner on 2026-12-18
(QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0020).
