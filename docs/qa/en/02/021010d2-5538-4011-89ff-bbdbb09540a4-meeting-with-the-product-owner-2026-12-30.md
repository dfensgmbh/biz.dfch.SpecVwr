---
classification: null
created: '2026-12-29T23:39:40.181+01:00'
id: 021010d2-5538-4011-89ff-bbdbb09540a4
status: draft
type: qa
updated: '2026-12-31T11:46:05.360+01:00'
version: 1.0.0
---

# Meeting With the Product Owner 2026-12-31

## General

### Introduction

This QA holds the open points for the session of the project lead with the product owner (the specmgr maintainer, GitHub `dfch`) on Thu 2026-12-31 (moved from Wed 2026-12-30). It holds every point that is still unanswered after his written decisions of 2026-12-28 (D1 to D10, comments on PR #46, #56, #132, #137, #140, #147, #149, #150 and #152): the rest of the review of task 20 (TXT b097e48c-517f-407e-acda-cd40b83a20b4, PR #137), which was planned for Tue 2026-12-29 and did not take place; the estimate of task 21 (TXT 5b758a4f-6470-4e12-af12-00922f9f73de, PR #137); the two CI points that wait for task 20 (feature feat-144-task-24-ci-code-gates, PR #150); and the decisions of the checkpoint (task 42, TXT b2892b74-234d-4c04-8bff-d9b0abb7f834, PR #77), which the product owner takes in the same session, after the estimate.

Order of the session: first task 20 (0.0010, 1.0010, 3.0010, 3.0020, 5.0010, 6.0010, 6.0020, 7.0010, 8.0010, 8.0020), because the CI points depend on it; then task 21 (0.0020 to 0.0050); last, for the checkpoint, the quality targets and the risk (7.0020 to 7.0040, 0.0060).

Each question gives the facts and the view of the project lead, where she has one. The answer is written below the question, in place of `TODO: answer pending`. A short answer ("as proposed", "no, because ...") is enough.

Task numbers are tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

For information, already answered in writing on 2026-12-28, no question:

- Task 20, open point 1 (first part): Semantic Versioning (D4, PR #152).
- Task 20, open point 2: a release goes from `dev` to `main` with a merge commit, as a documented exception; branches from the version tag for the fixes of the previous version (D7, PR #137; D4, PR #152).
- Task 20, open point 6: version 1 from the public npm registry only; a local folder or an internal registry becomes a Vnext REQ (PR #137, GitHub issue #141).
- Task 21, open question 5: the struck-through id as the done marker and the second chart in remaining hours from 2027-W01 (PR #137, GitHub issue #142).
- Task 21, rule 3 of the order of the work: the gates and the test concept in I1; the security code of priority 10 in the first iteration where its layer exists (D6, PR #137).
- Checkpoint, decision 5: the two wishes of the client go to Vnext (PR #132, GitHub issue #157).
- Test concept: unknown type (extension 4c), `@microsoft/tui-test`, `type-mismatch` (D2) and REQ 8cc825b6 (D5) (PR #147).
- OTLP/HTTP only (D3, PR #149); SECURITY.md (D4, PR #152).

### Raw Requirements

None. The sources are named in each question.

## Elicitation Context

<!-- Audience: product owner as team member; task 20 (TXT b097e48c, PR #137), HK h1.4 to h1.6, h2.1 to h2.4 -->

> **0.0010**: Do you accept the rules for the platform, the integration, the deployment and the artifact management in TXT b097e48c-517f-407e-acda-cd40b83a20b4 as team member, with the changes of your written answers of 2026-12-28?
>
> Facts: task 20 asks that the rules are reviewed in the team with the product owner. The document has the sections Platform, Integration, Deployment and Artifact Management from their sources. After D7, the row "Source code, docs, decisions" in Artifact Management ("squash commits on `dev` and `main`") and the view of the project lead on point 2 must change, and `AGENTS.md` gets the exception for the release pull request (review of the code owner).
>
> View of the project lead: accept the rules; the changes after D7 are made in the work unit of task 20 (feat-134-task-20-platform-and-deployment).

TODO: answer pending

<!-- Audience: product owner; task 21 (TXT 5b758a4f, Order of the Work), QA 850d1d09, 0.0063 -->

> **0.0020**: Do you accept the rules 1, 2, 4 and 5 for the order of the work (rule 3 is changed by D6)?
>
> Facts: TXT 5b758a4f-6470-4e12-af12-00922f9f73de, Order of the Work. 1: a work package starts only when the work packages it depends on are done; the layers are built from the bottom up. 2: among the work packages that can start, the one whose requirement has the highest priority goes first (a lower number is a higher priority; for a use case, its priority in words). 4: the REQs with the tag `vnext` and A3 are not planned. 5: the feedback of the client goes into the iteration of its work package; the sort and the search stay in I2 (WP-27.2).
>
> View of the project lead (2026-12-27): accept rules 1, 2, 4 and 5 as they are.

TODO: answer pending

<!-- Audience: product owner as team member; task 21 (TXT 5b758a4f, Work Packages), HK a4.1 to a4.5, g1.6 -->

> **0.0030**: Do you agree with the estimate of each work package, especially the five tight estimates?
>
> Facts: TXT 5b758a4f-6470-4e12-af12-00922f9f73de, Work Packages: 31 work packages, 91 h of work packages and 15 h of project management for P2 and P3, 106 h together (state of 2026-12-27). After D6 (state of 2026-12-31), WP-26.0 is struck through, and WP-25.1, WP-24.1 and WP-43.1 are lowered by 1 h each, by the hours of the project lead in 2026-W52 (3 h) and 2026-W53 (0.5 h), estimated from her recorded hours and the record of the work: 87 h of work packages, 102 h together. The hours of 2026-W53 are included although D6 names only 2026-W52, because the rest of P1 does not plan them; the document says so. Task 21 asks that the work packages are estimated in a team with the product owner (team member, HK g1.6).
>
> View of the project lead: the proposals in the table, work package by work package.

TODO: answer pending

<!-- Audience: product owner; task 21 (TXT 5b758a4f, Work Packages, done marker), GitHub issue #142 -->

> **0.0035**: Is a work package done (its id struck through) when it is done in content, or only when its pull request is merged?
>
> Facts: TXT 5b758a4f-6470-4e12-af12-00922f9f73de, Work Packages: "when a work package is done, its id in the first cell is struck through"; the rule does not say whether the merge is needed (#142, accepted by the product owner on 2026-12-28). WP-26.1 (6 h), WP-26.2 (5 h) and WP-26.3 (3 h) are done in content with about 2 h of the project lead in 2026-W53 (WP-26.3 except Task 100.120) and wait for the review in PR #150. If they are struck through, their 14 h leave the remaining hours and the reserve grows from about 10 h to about 24 h (0.0050); if they wait for the merge, the burndown in hours (from 2027-W01) shows them as open until the review.
>
> View of the project lead: open.

TODO: answer pending

<!-- Audience: product owner; task 21 (TXT 5b758a4f, Effort of the Other Roles) -->

> **0.0040**: Do you agree with the hours of the other roles in P2 and P3, and should the hours of the other roles in P0 and P1 be recorded?
>
> Facts: TXT 5b758a4f-6470-4e12-af12-00922f9f73de, Effort of the Other Roles: the product owner about 19 h (about 25 reviews of pull requests of 0.5 h, three iteration reviews of 1 h, the security approval 1 h, the acceptance 2 h), the client about 4.5 h, the CISO about 1 h, about 25 h together. The project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Cost) has about 329 h for all roles, 263 h of them for the project lead. The hours of the other roles in P0 and P1 are not recorded; only those of the project lead are.
>
> View of the project lead (2026-12-27): the proposals in the table. Recording the hours of P0 and P1: open.

TODO: answer pending

<!-- Audience: product owner; task 21 (TXT 5b758a4f, Sum and Budget, open question 4) and task 42 (TXT b2892b74, decision 4) -->

> **0.0050**: Does the plan fit the budget with the estimate of today, the reserve and the rule for the reserve?
>
> Facts: TXT 5b758a4f-6470-4e12-af12-00922f9f73de, Sum and Budget (state of 2026-12-31, after D6): about 137 h left after 2026-W52; about 13 h for the rest of P1; about 124 h for P2 and P3, of which about 112 h at two days a week; 102 h of proposals and a reserve of about 10 h (before D6: 106 h and about 6 h); about 24 h of reserve if WP-26.1 to WP-26.3 count as done (0.0035); the other 12 h are not planned. The 4 h planned for the session on task 20 on Tue 2026-12-29 were not used for it, because the session did not take place. Rule for the reserve: extra hours of a work package come first from the reserve; when it is used up, the project lead tells the product owner at once. The checkpoint in this session (task 42, decision 4 of TXT b2892b74-234d-4c04-8bff-d9b0abb7f834) checks this plan.
>
> View of the project lead: the plan fits; the numbers are updated after the estimate of 0.0030.

TODO: answer pending

<!-- Audience: product owner; task 42 (TXT b2892b74, decision 6), for the checkpoint on 2026-12-31 -->

> **0.0060**: Does the residual assessment of RSK 77136291-c264-4a44-9e09-e00e7d3a711f (probability 2, impact 4) stay after the checkpoint?
>
> Facts: decision 6 of TXT b2892b74-234d-4c04-8bff-d9b0abb7f834. The checkpoint decides it after the estimate of 0.0030 and the answers of 7.0020 to 7.0040.
>
> View of the project lead (2026-12-31): the residual assessment 2 × 4 stays if the checkpoint keeps the plan within the 112 h with the reserve (0.0050). If the estimate of 0.0030 is above the 112 h, or the reserve is used up in I1, the residual probability goes back to 3. The product owner set the residual probability to 2 on 2026-12-07 because of this checkpoint (RSK 77136291-c264-4a44-9e09-e00e7d3a711f, More Information).

TODO: answer pending

## Functional Suitability

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 9), QA 1e1a7781, 0.0110 and 3.0010 -->

> **1.0010**: Do the gate `check-reference-docs` and the reader tests close your point on a conformance test with `specmgr lint` as the reference, or is a new task needed?
>
> Facts: in the review of PR #40 the product owner asked for a conformance test with `specmgr lint` as the reference (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0110 and 3.0010; TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). A1 light differs from `specmgr lint` by design: 9 of the 50 cases of the test set get a different valid/invalid result, and `ref-linebreak` gets different references. `check-reference-docs` compares `specmgr lint` with the column "Lint" of `CASES.md`, and the reader tests compare SpecVwr with the column "SpecVwr". The fields and the references are not compared with specmgr, because specmgr 0.40.0 has no output for them (dfch/biz.dfch.SpecMgr#310, Vnext).
>
> View of the project lead (2026-12-28): the two gates close the point; if the product owner wants the test, it becomes a new task of the project plan.

TODO: answer pending

## Performance Efficiency

## Compatibility

<!-- Audience: product owner; task 24 (feat-144, PR #150), D9; task 20 -->

> **3.0010**: Which Node version do the CI jobs of `plugin/` use?
>
> Facts: D9 (comment on PR #150, 2026-12-28): the CI gates run on `plugin/` only, and "the Node version is settled in the session of task 20". The jobs of feat-144 use Node 24.19.0; `@opentui/core` asks for node >=26.4.0; `@opentui/core` 0.9.13 is in the lockfile of the PoC, and in `plugin/` it is an optional peer of `@opencode/plugin` and not installed yet. OpenCode 2.6.6 runs the plugins in Bun 1.4.4 (test concept TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b).
>
> View of the project lead (2026-12-31): Node 26 (an exact version, at least 26.4.0, which `@opentui/core` asks for) in all CI jobs and locally from the start of P2, so that the runtime does not change in I2. The unit tests also run in Bun 1.4.4, the runtime of OpenCode (3.0020).

TODO: answer pending

<!-- Audience: product owner; task 24 (feat-144, Task 100.120), test concept TXT 1267bd9e -->

> **3.0020**: Does `npm` stay the package manager, and do the unit tests run in Bun 1.4.4 too?
>
> Facts: feat-144 installs with `npm ci --ignore-scripts` and a lockfile. The test concept (TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b, decided by the project lead on 2026-12-27) runs the unit tests also in Bun 1.4.4, the Bun of OpenCode 2.6.6 (Task 100.120 of feat-144, open until this session). The packages are a supply-chain point (threat T11, RSK 5699d19b).
>
> View of the project lead (2026-12-31): `npm` stays the only package manager, with one lockfile and `npm ci --ignore-scripts`. The Bun job (test concept) does not install with Bun; it runs the unit tests on the packages that `npm ci` installed. Task 100.120 of feat-144 checks that this works.

TODO: answer pending

## Interaction Capability

## Reliability

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 8), task 43 -->

> **5.0010**: Which tool makes the backup of the repository, the issues and the release artifacts, and where is it kept?
>
> Facts: open point 8 of TXT b097e48c-517f-407e-acda-cd40b83a20b4; the backup and the restore test are part of task 43.
>
> View of the project lead (2026-12-27): a script, each week and before each release: `git clone --mirror` of the repository, the issues, pull requests and comments as JSON through the GitHub API, and the npm tarball and the GitHub release of each version, in one dated archive. Restore test before release 1.0.0: restore the mirror into a new empty repository, check that `just validate` and `just test-gates` pass and that the JSON holds all issues, and record the result. The storage of d-fens where the archive is kept is for the product owner to decide.

TODO: answer pending

## Security

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 3), task 43, QA f1070db2, 6.0120 -->

> **6.0010**: Does the CI publish the package, or a person, and which secrets does it need?
>
> Facts: open point 3 of TXT b097e48c-517f-407e-acda-cd40b83a20b4. The product owner approves the release from a security point of view (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0120). The publishing rights, 2FA for npm, npm provenance and the protection of the CI secrets are part of task 43.
>
> View of the project lead (2026-12-27): the CI publishes the package when the tag is pushed, with npm trusted publishing (OIDC, no stored npm token) and npm provenance; the job runs in a protected GitHub environment `release` that the product owner approves, which is his security approval. Nobody publishes from a personal computer. biz.dfch.SpecMgr works the same way (`publish.yml`).

TODO: answer pending

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 5), task 43 -->

> **6.0020**: Is a published version traced to its commit through the tag and npm provenance?
>
> Facts: open point 5 of TXT b097e48c-517f-407e-acda-cd40b83a20b4. After D7, the release notes keep the squash commits since the last tag.
>
> View of the project lead (2026-12-27): npm version → provenance (commit and CI run) → tag `vX.Y.Z` on `main` → the squash commits since the last tag → their pull requests, issues and feature plans; the release job attaches the SBOM (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024) to the GitHub release; each CHANGELOG entry names its pull request.

TODO: answer pending

## Maintainability

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 4) -->

> **7.0010**: Where are the release notes, and are they generated from the Conventional Commits?
>
> Facts: open point 4 of TXT b097e48c-517f-407e-acda-cd40b83a20b4. D7: the release notes keep the squash commits since the last tag.
>
> View of the project lead (2026-12-27): a `CHANGELOG.md` in the format of "Keep a Changelog" with Semantic Versioning, as in biz.dfch.SpecMgr; each work unit adds its line under `[Unreleased]` in plain sentences; at the release the section gets the version and the date, the release job copies it into the GitHub release, and the project lead sends it to the users by mail (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Communication).

TODO: answer pending

<!-- Audience: product owner; task 42 (TXT b2892b74, decision 1), REQ 5d94e14a, feat-144 REQ-002; for the checkpoint on 2026-12-31 -->

> **7.0020**: Does the target of 99 % line coverage stay, and which exclusions and which count apply?
>
> Facts: decision 1 of TXT b2892b74-234d-4c04-8bff-d9b0abb7f834: keep, reduce or move to Vnext (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c); confirm the exclusions (for example `tui.tsx`, which only draws inside OpenCode and is tested end-to-end) and how the lines of one platform count (some lines run on Linux only). The coverage gate runs as a report only until P2 (feat-144, REQ-002, "decided by the product owner, open").
>
> View of the project lead (2026-12-31, the proposal of TXT b2892b74 confirmed): keep 99 %; exclude `tui.tsx`, which is tested end-to-end; count the coverage of the Windows and Linux runs together.

TODO: answer pending

<!-- Audience: product owner; task 42 (TXT b2892b74, decision 2), REQ 37f868d0; for the checkpoint on 2026-12-31 -->

> **7.0030**: Does the target of the seven viewpoints stay?
>
> Facts: decision 2 of TXT b2892b74-234d-4c04-8bff-d9b0abb7f834: keep, reduce or move to Vnext (REQ 37f868d0-a671-4a02-8316-0a46c52b3007); the viewpoints have 2 h in WP-30.1. The gate that checks the exported views against the model comes with task 24 (`AGENTS.md`).
>
> View of the project lead (2026-12-31, the proposal of TXT b2892b74 confirmed): keep the seven viewpoints with WP-30.1; add the check of the exported views against the model to WP-24.1 or WP-30.1, as `AGENTS.md` promises with task 24.

TODO: answer pending

<!-- Audience: product owner; task 42 (TXT b2892b74, decision 3), REQ 0eeae506, QA 850d1d09, 7.0010; for the checkpoint on 2026-12-31 -->

> **7.0040**: Do all gates stay from iteration 1, and which gates must WP-24.1 have on Mon 2027-01-04?
>
> Facts: decision 3 of TXT b2892b74-234d-4c04-8bff-d9b0abb7f834: keep, step by step, or single gates to Vnext (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024; QA 850d1d09-40af-480b-b716-33295a157159, 7.0010). The gates have 4 h in WP-24.1. D9: the gates run on `plugin/` only.
>
> View of the project lead (2026-12-31, the proposal of TXT b2892b74 confirmed and made concrete): keep all gates from I1, on `plugin/` only (D9). On 2027-01-04, WP-24.1 has the gates that exist on `dev` and the type check and the unit tests with coverage (PR #150). Each missing gate of REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024 is estimated in this session; if they do not fit into WP-24.1 and the reserve, the end-to-end and mutation gates come with their tests in I2 and I3.

TODO: answer pending

## Flexibility

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 1, second part), task 33 -->

> **8.0010**: Is release 1.0.0 the first published version, and may a pre-release be published for the acceptance test?
>
> Facts: open point 1 of TXT b097e48c-517f-407e-acda-cd40b83a20b4; the scheme is SemVer (D4). Task 33 names "release 1.0.0". REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5 asks for security fixes in the current and the previous version.
>
> View of the project lead (2026-12-27): 1.0.0 is the first public version on npm; before it, nothing is published, or only a pre-release such as `1.0.0-rc.1` for the acceptance test. A "version" for the security fixes of REQ a5b71ec1 is a MINOR version, for example 1.1 and 1.0.

TODO: answer pending

<!-- Audience: product owner; task 20 (TXT b097e48c, open point 7) -->

> **8.0020**: How long are old versions kept on npm, and is a version ever unpublished or only deprecated?
>
> Facts: open point 7 of TXT b097e48c-517f-407e-acda-cd40b83a20b4.
>
> View of the project lead (2026-12-27): all published versions stay on npm; none is unpublished, except within the first 72 hours if a version holds a secret or harmful code by mistake (then a fixed version follows at once). A version with a known security problem or out of support is deprecated with a message that names the version to use; `SECURITY.md` lists the supported versions.

TODO: answer pending

## Safety

## More Information

The answers are recorded in the documents that they change, in the work units of their tasks: the rules of task 20 (feat-134-task-20-platform-and-deployment, TXT b097e48c-517f-407e-acda-cd40b83a20b4), the work breakdown of task 21 (feat-133-task-21-work-breakdown, TXT 5b758a4f-6470-4e12-af12-00922f9f73de), the CI jobs (feat-144-task-24-ci-code-gates) and the checkpoint (feat-76-task-42-checkpoint-p1, TXT b2892b74-234d-4c04-8bff-d9b0abb7f834). This QA records only the questions and the answers.
