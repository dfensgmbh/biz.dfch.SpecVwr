---
classification: null
created: '2026-12-21T14:02:41.901+01:00'
id: feat-83-spike-b-reader-a1-light
status: planning
type: feat
updated: '2026-12-21T14:03:08.449+01:00'
version: 1.0.0
---

# Feature: Spike B - Build and Measure the Reader A1 Light

## Plan

### Overview

Spike B, task 46 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): build and measure the reader "A1 light" in the proof of concept, after the decision of the product owner on spike A (2026-12-20, review of PR #72, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, section Recommendation). Time box one day on Tue 2026-12-22; assigned to the project lead. GitHub issue #83; issue #37 (task 12) closes with this task.

### Requirements

- REQ-001: The reader takes the frontmatter with a safe YAML parser (threat T05 of TXT 1d93c08a-effd-4bda-9277-385b80143147) and only the static set of fields `id`, `type`, `status`, `created`, `updated`, `version`.
- REQ-002: The title is the first H1 outside a fenced code block.
- REQ-003: References: every `<TYPE> <uuid>` is a typed reference, every other UUID in lower case is an untyped reference, the entries of `## Related Artifacts` are typed references (REQ 87389da8-30de-42ef-929c-1fac77c9dea4); a UUID in a fenced block counts like any other (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0080).
- REQ-004: The types are a static list (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3).
- REQ-005: A doc is invalid only for the problems that the reader finds while it reads it (REQ e5afbfa8-8c8b-4a58-a047-e17275703744, changed on 2026-12-20).
- REQ-006: The docs folder is `SPECMGR_DOCS_DIR` from the environment, else from the first `.env` file upward from the location directory of OpenCode, else `docs`, resolved against the location directory (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, note of 2026-12-20).
- REQ-007: Test with the test set of feat-8 (`--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`, the reference of TXT 57546c95-4db4-4221-abaf-336607ce7b5e) and measure the read on Windows again without other SpecMgr servers.

### Acceptance Criteria

- [ ] ACC-001: The reader of the proof of concept meets REQ-001 to REQ-006; the edge cases of feat-8 give the expected references and findings.
- [ ] ACC-002: A TXT reports the measurements (Windows without other SpecMgr servers; WSL 2 for comparison) and the findings, with a recommendation for task 14 (group A, DEC d2b567df-ca4d-499b-b1c5-b9420659df25) and task 16.
- [ ] ACC-003: Task 46 is ticked in the project plan; `just validate`, `just reuse-lint` and `just commit-check` pass; the pull request closes #83 and #37.

### Scope

#### Included

- The reader in `poc/specvwr-poc` and its measurement.
- The report TXT.

#### Explicitly Out Of Scope

- The JSON output of specmgr (dfch/biz.dfch.SpecMgr#310): not needed for the first version (product owner, 2026-12-20).
- The MCP Apps API of OpenCode (spike A, PR #72).
- The background call of `specmgr lint` (A3): open in QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010.
- The path check of the RPC (issue #48): the first step of task 18, before the prototype is built on the code of the proof of concept (product owner, 2026-12-17).
- Code for SpecVwr itself; Vnext (the types from SpecMgr, the refresh).

### Dependencies

#### Depends On

- The proof of concept (task 13, `poc/specvwr-poc`, TXT 57546c95) and spike A (task 45, PR #72).
- The test set of feat-8: the generator `.specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py` and the fixed edge cases in `tests/fixtures/reference-docs/`.

#### Blocks

- The DEC of group A (task 14, DEC d2b567df) and the data model (task 16, TXT 30490230-e764-49f3-acf1-45e597223d25).

### Design Notes

- The answers of the session of 2026-12-21 (QA 04c20099) can change the scope: if group A is scored, the score follows this spike; if A3 is not in the first version, the spike does not measure it.
- The measurement of spike A on Windows ran with other SpecMgr servers open (TXT 7abbcc52); this spike measures without them, as task 46 asks.

### Task List

#### Phase 100: Reader

- [ ] Task 100.100: Build the reader in the proof of concept after REQ-001 to REQ-006.
- [ ] Task 100.110: Test it with the edge cases of feat-8.

#### Phase 110: Measurement and Report

- [ ] Task 110.100: Measure on Windows without other SpecMgr servers, and in WSL 2.
- [ ] Task 110.110: Write the report TXT with the findings and the recommendation.
- [ ] Task 110.120: Tick task 46, run the gates and open the pull request.

## Progress

### Current Status

**As of 2026-12-21**: planned for Tue 2026-12-22. Next: Phase 100, after the session of 2026-12-21 (QA 04c20099).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-21 13:25:00.000Z - Created

Created from GitHub issue #83 for task 46 of the project plan, a day before the spike, at the request of Irene.

### Related PRs / Commits

- GitHub issue #83
- GitHub issue #37 (task 12, closes with this task)
- PR #72 (spike A)
