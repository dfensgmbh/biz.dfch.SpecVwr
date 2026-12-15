# AGENTS.md

Instructions for AI coding agents working in this repository.

## Git workflow

- `dev` is the integration branch. Never commit or push directly to `dev`
  (and never to `main`).
- Do all work on a topic branch created from `dev`. Work that belongs to a
  specmgr feature goes on a branch with the name of the feature id
  (`feat-<NNN>-<slug>`, see "Weekly report"). Other work uses, for example,
  `fix/<topic>` or `docs/<topic>`.
- Commit and push only when the user asks for it.
- Changes reach `dev` and `main` only through a pull request.
- Merge a pull request with "Squash and merge". The title of the squash
  commit follows Conventional Commits, for example
  `docs(feat-14): weekly report 2026-W51 and the work of the week`,
  because the gate `commit-check` checks each commit that reaches `dev`
  and `main` (it skips only merge commits). Give a revert a conventional
  subject too, for example `revert(feat-14): ...`, not the
  `Revert "..."` that GitHub suggests (decided by the product owner on
  2026-12-15).
- A person other than the developer must approve each pull request.
- Commit messages follow Conventional Commits
  (<https://www.conventionalcommits.org/>). The scope is the specmgr feature
  id without the slug (`feat-<NNN>`), for example
  `feat(feat-12): add the artifact table`.
- A change to the CI configuration, the `justfile`, the gate scripts or the
  decisions (`docs/dec/`) needs the review of the code owner.
- Do not add AI attribution to commit messages or pull requests: no
  `Co-Authored-By` trailer for an AI tool, no "Generated with" line.
- Install the pre-commit hooks once per clone (`.pre-commit-config.yaml`,
  pre-commit 4.7.0): `uv tool install pre-commit==4.7.0`, then
  `pre-commit install`. The commit-msg hooks block a commit whose subject
  does not follow Conventional Commits with the feature id as scope (see
  above), and a commit whose message has a `Co-authored-by` trailer for
  Claude (any upper and lower case). Never bypass the hooks with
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

A commit that belongs to no feature (setup, documentation, configuration)
has no scope, for example `docs: add the task list` (decided by the
maintainer, QA 0.0140).

## Weekly report

Every week, the project lead writes a progress report as a specmgr TXT
document and creates a GitHub issue that links to the TXT and is assigned
to the product owner (GitHub `dfch`) (QA 0.0100).

Each week has one GitHub issue, one specmgr feature and one pull request
(decided by the project lead on 2026-12-12 and 2026-12-13; feature
feat-12-product-owner-answers):

- As soon as the report of a week is committed, open the GitHub issue for
  the next weekly report. Then create the feature for it with the specmgr
  tool `create_feat`. The feature id is `feat-<NNN>-<slug>`, where `<NNN>`
  is the issue number (as in `feat-8-reference-doc-generator` for issue
  #8). Then create a branch from `dev` with the name of the feature id.
  Work on the next week starts directly on that branch.
- All changes of the week go on that branch. Commits use `feat-<NNN>`
  as the scope, for example `docs(feat-12): change the paging in the UC`.
- At the end of the week, the report is committed on that branch, and the
  product owner reviews one pull request together with the report.
- The feature plan (`.specmgr/feat/<id>/README.md`) is the source of
  truth for the scope and the state of the work. The issue only points to
  the feature; do not keep the state in the issue.

## Project conventions

- Write everything in the repository in English: code, comments,
  documentation, specmgr documents and commit messages.
- Manage requirements, decisions and tasks with the specmgr MCP server
  (`.mcp.json`). Do not edit specmgr documents by hand when a specmgr tool
  can do the change.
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
  37f868d0-a671-4a02-8316-0a46c52b3007). Its views are exported to SVG
  with the Structurizr CLI, which runs locally in a container (directly
  to SVG, or to C4-PlantUML and then with the local PlantUML). Never use
  a Structurizr cloud service or another public server.
- Make every other chart and diagram with PlantUML (for example the system
  context, sequence diagrams, BPMN-like process models and Gantt charts).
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

Read the task list first: TSK 99136108-dccf-45ba-a974-ded247d4a2c9
("SpecVwr Project Setup and Requirements Elicitation", `docs/tsk/`). Its
newest update entry describes the current state, the open branch and pull
request, and the next steps.
