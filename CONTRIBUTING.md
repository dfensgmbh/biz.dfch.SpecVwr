<!--
SPDX-License-Identifier: AGPL-3.0-only
SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
-->

# Contributing to SpecVwr

Thank you for your interest in SpecVwr. This guide says how to report a
problem and how to propose a change (REQ
73056625-a01a-4e1d-ba9e-a2287bfd9480). The project is licensed under
AGPL-3.0-only; by contributing, you agree that your contribution is licensed
under the same licence.

The rules come from `AGENTS.md`, which also holds the rules for AI coding
agents. When this guide and `AGENTS.md` differ, `AGENTS.md` applies.

## Report a Problem or Ask for a Feature

- Open an issue in the GitHub issue tracker of this repository. Search the
  existing issues first.
- For a bug, give the steps, what you expected, what happened, the version of
  SpecVwr and of OpenCode, and the operating system.
- A security problem is not reported in a public issue; see `SECURITY.md`.

## Set Up

- Clone the repository and work on a branch from `dev`.
- Install the pre-commit hooks once per clone: `uv tool install
  pre-commit==4.7.0`, then `pre-commit install` (`.pre-commit-config.yaml`).
- Install `just`; `just` lists the recipes. To install OpenCode 2 in the
  pinned version, run `just install-opencode`.

## Work Units

Every change is a work unit: one change that can be reviewed on its own.

1. Open a GitHub issue that describes the work unit.
2. The project creates a feature plan for it with specmgr; its id is
   `feat-<NNN>-<slug>`, where `<NNN>` is the issue number.
3. Work on a branch from `dev` with the name of the feature id.
4. Open one pull request for the branch; it closes the issue (`Closes #<NNN>`).

Several related work units can share one branch and one pull request when one
needs the other or they change the same files, and the pull request can still
be reviewed in one pass.

## Commit Messages

- Follow Conventional Commits (<https://www.conventionalcommits.org/>). The
  scope is the feature id without the slug, for example
  `feat(feat-12): add the artifact table`.
- Do not add AI attribution: no `Co-Authored-By` trailer for an AI tool, no
  "Generated with" line.
- The commit-msg hooks check these rules. Do not bypass them with
  `git commit --no-verify`.

## Pull Requests

- Changes reach `dev` and `main` only through a pull request; never push
  directly to `dev` or `main`.
- A person other than the developer approves each pull request. Exception:
  when the product owner is the developer, the product owner may merge the
  pull request without a second approval; the pull request says so (decided
  by the product owner on 2026-12-25, GitHub issue #119).
- A pull request is merged with "Squash and merge"; the title of the squash
  commit follows Conventional Commits with the feature id as scope.
- Open: a release goes from `dev` to `main` through a pull request; the view
  of the project lead is a merge commit instead of a squash, so that `main`
  keeps the history of `dev`, and a tag `vX.Y.Z` on `main` (task 20 of the
  project plan; to be decided by the product owner in the session on
  2026-12-29).
- A change to the CI configuration, the `justfile`, the gate scripts, the
  decisions (`docs/dec/`), `AGENTS.md`, `CLAUDE.md`, the configuration that
  the gates read, the generator of the test set or the test set needs the
  review of the code owner (`.github/CODEOWNERS`).

## Gates

The CI (`.github/workflows/ci.yml`) runs the gates on every pull request; each
job runs one recipe of the `justfile`. Run them locally before you push, for
example:

```shell
just commit-check
just validate
just reuse-lint
just test-gates
```

`just` lists all recipes.

## Files

- Write everything in English: code, comments, documentation and commit
  messages.
- Every source code file that can hold a comment starts with an SPDX header
  in the comment syntax of its language (REUSE Specification 3.3, REQ
  c123cdb2-e89f-410a-9bc6-5a58ea25c319). The copyright holder is the person
  who contributes, in the year of the contribution; a new contributor adds an
  own line. Files that cannot hold a comment are annotated in `REUSE.toml`.
- Requirements, decisions and tasks are specmgr documents in `docs/`; they
  are changed with the specmgr tools, not by hand.
- Diagrams are PlantUML blocks with a rendered SVG; images are SVG only.
