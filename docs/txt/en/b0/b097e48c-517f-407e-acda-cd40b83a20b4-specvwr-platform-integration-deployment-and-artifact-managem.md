---
classification: null
created: '2026-12-27T09:42:50.803+01:00'
id: b097e48c-517f-407e-acda-cd40b83a20b4
status: draft
type: txt
updated: '2026-12-27T09:42:59.439+01:00'
version: 1.0.0
---

# SpecVwr Platform, Integration, Deployment and Artifact Management (Task 20)

<!-- Task 20 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK h1.4 to h1.6, h2.1 to h2.4), not task 20 of TSK 99136108. Feature feat-134-task-20-platform-and-deployment, GitHub issue #134. Draft of the project lead of 2026-12-27 for the review in the team with the product owner (team member) on Tue 2026-12-29 (GitHub issue #5). Every rule names its source; what no source decides is listed under "Open for the Product Owner". -->

Status: draft of 2026-12-27, for the review with the product owner on 2026-12-29. Nothing in it is decided by this document; it collects the rules that sources already decided and lists the open points.

## Purpose

This document defines the platform of SpecVwr, the practices for integration and deployment, and the management of the artifacts of a release. Task 24 (CI pipeline), task 31 (package and versions) and task 43 (data security and roles) build on it (TXT 5b758a4f-6470-4e12-af12-00922f9f73de, work packages WP-24.1, WP-31.1, WP-43.1).

## Sources

- Project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, tasks 20, 24, 31, 36 and 43.
- Realisation concept TXT f66c44fd-04ff-424d-8a9d-dd6726404988, VP05 Development, VP06 Deployment and VP07 Operational (resolves after PR #115 is merged).
- `AGENTS.md`, sections "Git workflow" and "Project conventions"; `.github/workflows/ci.yml`; the `justfile`; `.github/CODEOWNERS`; `.pre-commit-config.yaml`.
- QA 850d1d09-40af-480b-b716-33295a157159 (0.0110, 7.0010, 7.0020), QA f1070db2-2f12-4885-99ae-ad067904eb48 (6.0100, 6.0120, 6.0130), QA 04c20099-b200-46ad-a919-2e82f8b10f70 (0.0050), QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6 (3.0010, 7.0010).

## Platform

| Item | Rule | Source |
|---|---|---|
| Host | SpecVwr is an OpenCode v2 terminal plugin; not OpenCode 1.x, not the desktop interface. | DEC 1c383064-b767-4329-b02b-6ce2159da815; REQ c61eb452-905b-4133-87f2-ce2aca714e52 |
| OpenCode version | The version that is current at the release; no backward compatibility with older 2.x versions. The project version is pinned in one place, `scripts/install-opencode.sh` (`OPENCODE_VERSION`, now 2.6.6); a work unit raises it. | REQ c61eb452; QA 9b4d0dec, 3.0010; TXT 5830083d-28ff-4b1e-a2de-262646870225; issue #69 |
| Language and runtime | TypeScript; OpenCode runs the plugin in Bun. | DEC 1c383064; TXT f66c44fd, VP05 and VP06 |
| Operating systems | Windows 11 and Linux, with the same functions and limits; the Linux test machine is WSL 2. | REQ 055b79d7-6787-4607-a178-c9b59f8c527d; TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77 |
| Parts | One npm package with the TUI part and the server part; the RPC between them. | REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82; TXT f66c44fd, Layer Model and VP05 |
| Environments | "Local" (both parts in OpenCode on the computer of the user) and "Containers" (two containers on one computer, RPC over 127.0.0.1). | TXT f66c44fd, VP06; QA 9b4d0dec, 7.0010 |
| Libraries | `@opencode/plugin` (peer dependency) and OpenTUI, given by OpenCode; `yaml` 2.9.1, pinned exactly. A library for OpenTelemetry is not chosen yet. | TXT f66c44fd, VP05; TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 1 |
| Network | None, except the optional log server. | REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b |
| Licence | AGPL-3.0-only; an SPDX header in each source file. | REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f; REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319 |

## Integration

- Branches: `dev` is the integration branch, `main` the other protected branch; all work is on a topic branch from `dev` with the name of the feature id (`AGENTS.md`, "Git workflow").
- Pull requests: changes reach `dev` and `main` only through a pull request; a person other than the developer approves it (exception: the product owner as developer; issue #119). A pull request and the CI checks are required on `dev` and `main` (QA 04c20099, 0.0050).
- Merge: "Squash and merge"; the squash commit has a Conventional Commits title with the feature id as scope (`AGENTS.md`).
- Commit messages: Conventional Commits with the feature id as scope, no AI attribution; the commit-msg hooks of `.pre-commit-config.yaml` (pre-commit 4.7.0) and the CI job `commit-check` check them (`AGENTS.md`; PR #96).
- Code owners: the CI configuration, the `justfile`, the gate scripts, the decisions, the rules for agents, the configuration that the gates read, the generator of the test set and the test set need the review of the code owner (`.github/CODEOWNERS`; PR #103).
- CI: each job of `.github/workflows/ci.yml` runs one recipe of the `justfile`; each action is pinned to a full commit SHA (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024). The runs of pushes to `dev` and `main` are not cancelled (PR #97).
- Gates today: `validate`, `commit-check`, `diagrams`, `check-pins`, `check-sudo`, `check-workflows`, `workflow-scan`, `secret-scan`, `reuse-lint`, `check-reference-docs`, `test-gates` (`ci.yml`); the burndown jobs follow with issue #23.
- Gates from the start of P2 (task 24): all gates of biz.dfch.SpecMgrDemo except Java: lint, unit tests with 99 % line coverage, end-to-end tests with the keyboard only, mutation tests, architecture tests, traceability, licences (SBOM), scans for vulnerabilities, secrets and workflows, the diagram check, and the check of the supported types (REQ 0eeae506; QA 850d1d09, 7.0010 and 0.0110; REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c).

## Deployment

- Channel: version 1 is installed from the public npm registry (npmjs.com) only; no internal registry, no local plugin folder (QA f1070db2, 6.0100; REQ 4234b4d7).
- Installation: the user adds the package with a pinned version to the plugins list of `opencode.json(c)` or uses `opencode plugin add` (REQ 4234b4d7). After an upgrade, the OpenCode service must be stopped and started, because OpenCode keeps the old code (TXT f66c44fd, VP07; spike B, finding 7); the user guide says it (task 34).
- Release approval: the security checks follow biz.dfch.SpecMgrDemo, and the product owner approves the release from a security point of view (QA f1070db2, 6.0120; task 32).
- Publishing rights and protection: who may publish, 2FA for npm, npm provenance and the protection of the CI secrets are part of the data security and roles concept (task 43 of the project plan).
- Fixes: security problems are fixed in the current and the previous version; `SECURITY.md` and `CONTRIBUTING.md` are adapted from biz.dfch.SpecMgrDemo (REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5; REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480; QA f1070db2, 6.0130).
- Monitoring after the release: the dependencies and the OpenCode releases are checked regularly (task 36, P4).

## Artifact Management

| Artifact | Where | Versioned by | Source |
|---|---|---|---|
| Source code, docs, decisions | the public GitHub repository | git; squash commits on `dev` and `main` | `AGENTS.md` |
| Plugin package | npmjs.com | the package version (rule open, see below) | REQ 4234b4d7; QA f1070db2, 6.0100 |
| Specmgr docs (REQ, UC, DEC, TXT, …) | `docs/` | the field `updated`, the git history; the format version of each type | REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd |
| Diagrams | PlantUML blocks in the docs, SVG in `docs/img/`; architecture views as specmgr svg docs in `docs/svg/` | rendered locally in pinned containers; `render-diagrams.sh --check` | `AGENTS.md`, "Project conventions" |
| Licence data | `REUSE.toml`, SPDX headers | `just reuse-lint` | REQ c123cdb2 |
| Backup of the project results | open | open | task 43 |

- Images in the repository are SVG only; no raster images (`AGENTS.md`).
- A commit is cited by its pull request or by the squash commit on `dev`, not by a commit of a branch (product owner, 2026-12-20, review of PR #18).

## Open for the Product Owner

1. Versions: is the package versioned with Semantic Versioning, and is release 1.0.0 the first published version (task 33 names "release 1.0.0")?
2. Release branch: is a release published from `main`, with a git tag per version, and does a pull request from `dev` to `main` start it?
3. Release job: does the CI publish the package (for example on a tag), or does a person publish it; which secrets does it need (task 43)?
4. Release notes: where are they (GitHub release, `CHANGELOG.md`), and are they generated from the Conventional Commits?
5. Traceability: is a published version traced to its commit through the tag and npm provenance (task 43)?
6. REQ 4234b4d7 still names the local plugin folder for environments without internet access, but QA f1070db2, 6.0100 says public npm only for version 1: should the description of REQ 4234b4d7 change?
7. Retention: how long are old versions kept on npm, and is a version ever unpublished or only deprecated?
8. Backup of the repository, the issues and the release artifacts (task 43): which tool and where.

## For the Review With the Product Owner (Tue 2026-12-29)

- Goal: the product owner checks the rules above as team member (task 20) and answers the open points 1 to 8.
- Material: this document, TXT f66c44fd (VP05 to VP07), `ci.yml` and the `justfile`.
- Result: his answers and changes are written into this document with the date; new or changed REQs get their own work unit.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-27 08:42:50.000Z - Draft

Draft from the sources above for the review with the product owner on 2026-12-29: platform, integration, deployment, artifact management and eight open points.
