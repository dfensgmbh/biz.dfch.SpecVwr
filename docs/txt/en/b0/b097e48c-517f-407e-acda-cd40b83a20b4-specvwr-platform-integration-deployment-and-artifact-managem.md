---
classification: null
created: '2026-12-27T09:42:50.803+01:00'
id: b097e48c-517f-407e-acda-cd40b83a20b4
status: draft
type: txt
updated: '2026-12-31T14:45:48.868+01:00'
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
- Merge: "Squash and merge"; the squash commit has a Conventional Commits title with the feature id as scope (`AGENTS.md`). A release goes from `dev` to `main` with a merge commit (D7).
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
| Source code, docs, decisions | the public GitHub repository | git; squash commits on `dev`, a merge commit for each release on `main` (D7) | `AGENTS.md` |
| Plugin package | npmjs.com | Semantic Versioning (D4) | REQ 4234b4d7; QA f1070db2, 6.0100 |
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
9. Conformance test: in the review of PR #40 the product owner asked for a conformance test with `specmgr lint` as the reference (QA 1e1a7781, 0.0110 and 3.0010; TXT 6eeeb7ec). Since "A1 light" (PR #72, REQ e5afbfa8), do the gate `check-reference-docs` and the reader tests close this point, or is a task needed?

### View of the Project Lead (2026-12-27)

The project lead prepared a view on each open point for the review; the product owner decides.

1. Versions: Semantic Versioning; 1.0.0 is the first public version on npm; before it, nothing is published, or only a pre-release such as `1.0.0-rc.1` for the acceptance test. A "version" for the security fixes of REQ a5b71ec1 is a MINOR version, for example 1.1 and 1.0.
2. Release branch: a release goes from `dev` to `main` through a pull request that is merged with "Squash and merge" like every pull request (`AGENTS.md`). Each release gets a tag `vX.Y.Z` on `main`; no separate release branches.
3. Release job: the CI publishes the package when the tag is pushed, with npm trusted publishing (OIDC, no stored npm token) and npm provenance; the job runs in a protected GitHub environment `release` that the product owner approves, which is his security approval (QA f1070db2, 6.0120). Nobody publishes from a personal computer. The product owner's repository biz.dfch.SpecMgr works the same way (`publish.yml`: a tag `v*`, `id-token: write`, protected environments).
4. Release notes: a `CHANGELOG.md` in the format of "Keep a Changelog" with Semantic Versioning, as in biz.dfch.SpecMgr; each work unit adds its line under `[Unreleased]` in plain sentences; at the release the section gets the version and the date, the release job copies it into the GitHub release, and the project lead sends it to the users by mail (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Communication).
5. Traceability: npm version → provenance (commit and CI run) → tag `vX.Y.Z` on `main` → the squash commits since the last tag → their pull requests, issues and feature plans; the release job attaches the SBOM (REQ 0eeae506) to the GitHub release; each CHANGELOG entry names its pull request.
6. REQ 4234b4d7: change its description and its note (statement unchanged): version 1 supports the public npm registry only (QA f1070db2, 6.0100); a local folder or an internal registry for environments without internet access would be a new REQ for Vnext. Own work unit.
7. Retention: all published versions stay on npm; none is unpublished, except within the first 72 hours if a version holds a secret or harmful code by mistake (then a fixed version follows at once). A version with a known security problem or out of support is deprecated with a message that names the version to use; `SECURITY.md` lists the supported versions.
8. Backup: a script, each week and before each release: `git clone --mirror` of the repository, the issues, pull requests and comments as JSON through the GitHub API, and the npm tarball and the GitHub release of each version, in one dated archive. Restore test before release 1.0.0: restore the mirror into a new empty repository, check that `just validate` and `just test-gates` pass and that the JSON holds all issues, and record the result. The storage of d-fens where the archive is kept is for the product owner to decide.
9. Conformance test (added on 2026-12-28): the two gates close the point. A1 light differs from `specmgr lint` by design: 9 of the 50 cases of the test set get a different valid/invalid result, and `ref-linebreak` gets different references (QA 04c20099, 1.0020). So the same result as lint is not the goal. `check-reference-docs` compares `specmgr lint` with the column "Lint" of CASES.md for each file, and the reader tests compare SpecVwr with the column "SpecVwr". The fields and the references are not compared with specmgr, because specmgr 0.40.0 has no output for them; they are compared only if dfch/biz.dfch.SpecMgr#310 gives a JSON export (Vnext). If the product owner wants the test, it becomes a new task of the project plan.

### Answers of the Product Owner in Writing (2026-12-28)

The product owner answered three open points in comments on the pull requests of 2026-12-28, before the review. The rules above are changed after D4 and D7 (2026-12-31).

1. Versions: Semantic Versioning (D4, comment on PR #152; "it is recorded in the session of task 20"). Open: whether release 1.0.0 is the first published version.
2. Release branch: a release goes from `dev` to `main` with a merge commit, not with "Squash and merge", as a documented exception (`commit-check` skips merge commits); the release notes keep the squash commits since the last tag (D7, comment on PR #137). This replaces the view of the project lead on point 2. Also accepted: branches from the version tag for the fixes of the previous version (D4, comment on PR #152), so the "no separate release branches" of point 2 does not apply to these fixes.
6. REQ 4234b4d7: version 1 from the public npm registry only, yes; a local folder or an internal registry becomes a Vnext REQ (comment on PR #137, GitHub issue #141).

Still open for the review: points 3, 4, 5, 7, 8 and 9, and the second part of point 1.

## For the Review With the Product Owner (date open)

The review planned for Tue 2026-12-29 did not take place; a new date is open.

- Goal: the product owner checks the rules above as team member (task 20) and answers the open points that are still open.
- Material: this document, TXT f66c44fd (VP05 to VP07), `ci.yml` and the `justfile`.
- Result: his answers and changes are written into this document with the date; new or changed REQs get their own work unit.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-29 22:31:30.000Z - Written answers of the product owner; review not held

Added the answers of the product owner of 2026-12-28 on the open points 1, 2 and 6 (D4, D7, GitHub issue #141). The review of Tue 2026-12-29 did not take place (Irene, 2026-12-29); a new date is open.

### 2026-12-28 22:00:44.000Z - Open point 9: conformance test

Added open point 9 and the view of the project lead on it: whether the gate `check-reference-docs` and the reader tests close the point of the product owner on a conformance test (QA 1e1a7781, 0.0110; decided by Irene on 2026-12-28), for the review on 2026-12-29.

### 2026-12-27 10:40:27.000Z - View of the project lead

Added the view of the project lead on the eight open points (decided by Irene on 2026-12-27, point by point), for the review with the product owner on 2026-12-29.

### 2026-12-27 08:42:50.000Z - Draft

Draft from the sources above for the review with the product owner on 2026-12-29: platform, integration, deployment, artifact management and eight open points.
