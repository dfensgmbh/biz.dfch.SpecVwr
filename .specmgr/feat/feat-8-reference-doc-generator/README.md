---
classification: null
created: '2026-12-11T11:56:36.333+01:00'
id: feat-8-reference-doc-generator
status: done
type: feat
updated: '2026-12-27T11:24:19.257+01:00'
version: 1.0.0
---

# Feature: Generator for a Synthetic Reference Set of Docs

## Plan

### Overview

A script that generates a synthetic reference set of specmgr docs for the speed tests of SpecVwr (REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ f37bc57a-0585-42ef-aab2-69d1e418fb58, GOL b81c9c0c-8f80-4265-b117-971533c5abb0). The product owner decided on 2026-12-11 that the reference set has an upper limit of 3,000 docs and that the generated docs are synthetic, cover all supported doc types and have references between them (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010). GitHub issue #8.

### Requirements

- REQ-001: The script is written in Python with typer and runs with uv (`uv run --script`).
- REQ-002: The script takes the output folder, the total number of docs (at most 3,000) and a ratio (0.00 to 1.00) for each doc type; the ratios add up to 1.00.
- REQ-003: The script generates docs of all doc types that SpecVwr supports (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3) in the folder layout of specmgr 0.39.0.
- REQ-004: The text is lorem ipsum, with tech tags chosen at random.
- REQ-005: The script adds the references between the generated docs automatically.
- REQ-006: The script never writes into the docs folder of the repository.
- REQ-007: The script can add fixed edge cases (`--cases`) so that the docs can test every requirement of SpecVwr that depends on the content of the docs folder: language variants (EN and DE), invalid docs, docs of an unknown or unsupported type, references to unsupported types and to missing docs, Markdown injection and classification values (decided by Irene, 2026-12-14).
- REQ-008: A small edge-case set, generated with a fixed seed and `--cases`, is committed as a test fixture in `tests/fixtures/`, so that the tests use a set that does not change with the repository; the large set (up to 3,000 docs) is generated from a fixed seed and is not committed (decided by Irene, 2026-12-14).
- REQ-009: All text is made up (lorem ipsum, invented titles); the docs contain no names, no customer data and no real secrets. The injection cases are harmless markers, not working exploits; links point only to the reserved domain `example.invalid`.

### Acceptance Criteria

- [x] ACC-001: `specmgr lint --all` reports no failure for a generated set of 3,000 docs with the default ratios. Done on 2026-12-14: 3,000 docs and 294 German variants (`--de 0.1 --dangling 0.02`), no failure with specmgr 0.40.0.
- [x] ACC-002: The same seed gives the same docs. Done on 2026-12-14: two runs give the same files.
- [x] ACC-003: The script stops with an error when the ratios do not add up to 1.00, when the output folder is not empty, or when the output folder is in the docs folder of the repository. Done on 2026-12-14; it also refuses the repository root.
- [x] ACC-004: In the edge-case set, every generated doc passes `specmgr lint`, and the result of `specmgr lint` for each case agrees with the column "Lint" of `CASES.md`; `CASES.md` lists each case with the requirement it tests and what SpecVwr must show. Changed on 2026-12-14: `specmgr lint` 0.40.0 does not detect three invalid docs (no frontmatter, no id, id differs from the file name); the column "Lint" records this. Done on 2026-12-14: 44 linted cases, no difference.
- [x] ACC-005: Each requirement of SpecVwr is listed in the coverage table of the fixture README: covered by a case, or named as not testable with docs (with the reason). Done on 2026-12-14: all 54 REQs.
- [x] ACC-006: Generating the edge-case set again with the same command gives the committed files without a difference. Done on 2026-12-14.

### Scope

#### Included

- The script `bin/100.100-01-generate-reference-docs.py` in this feature folder.
- All supported doc types: GOL, REQ, UC, DEC, RSK, TSK, QA, PRB, SOP, VCR, TXT, SET, SVG.
- An option for references to docs that do not exist (`--dangling`), to test the warnings.
- An option for German variants of a part of the docs (`--de`); the text stays lorem ipsum.
- The option `--cases` with the fixed edge cases of REQ-007.
- The committed edge-case set in `tests/fixtures/reference-docs/` and the setup cases (custom docs folder in `.env`, missing docs folder, unsupported format version, empty docs folder) in `tests/fixtures/setup/`, each with a README.

#### Explicitly Out Of Scope

- The speed tests themselves.
- Copying the real docs of the repository into the reference set.
- Committing the large generated set.
- Cases that need a change at run time (new and changed docs, refresh) or file permissions (an unreadable `.env`); the tests make them from a copy of the fixture.

### Dependencies

#### Depends On

- specmgr 0.39.0 (folder layout and document schemas).

### Task List

#### Phase 100: First Version

- [x] Task 100.100: Write the generator script with typer and uv; generate 3,000 docs into a temporary folder.

#### Phase 110: Valid Docs

- [x] Task 110.100: Correct the status values and other schema errors so that `specmgr lint --all` reports no failure (558 of 3,000 docs failed in the first run). Done on 2026-12-14: the status values of PRB, SOP, SVG, TSK, TXT, VCR and SET follow specmgr 0.40.0; the items of a SET refer only to the types that a SET allows.
- [x] Task 110.110: Check ACC-002 and ACC-003. Done on 2026-12-14.

#### Phase 120: Edge Cases

- [x] Task 120.100: Add `--de` (German variants) and `--cases` (fixed edge cases of REQ-007) to the generator. Done on 2026-12-14: 45 cases; the output folder is now the root of a test project (`OUTPUT/docs`, `OUTPUT/CASES.md`); the ids of the cases do not depend on the seed (UUID v5).
- [x] Task 120.110: Map each requirement of SpecVwr to a case or name it as not testable with docs (coverage table, ACC-005). Done on 2026-12-14.

#### Phase 130: Committed Fixtures

- [x] Task 130.100: Generate the edge-case set into `tests/fixtures/reference-docs/` and add the setup cases in `tests/fixtures/setup/`, each with a README; check ACC-004 and ACC-006. Done on 2026-12-14: 130 generated docs, 13 German variants, 45 cases (197 files, 1.1 MB); 7 setup cases; `.gitignore` lets the `.env` files of the setup cases through; gitleaks finds no secret in `tests/`.
- [x] Task 130.120: A repeatable check of ACC-004 and ACC-006: the gate `just check-reference-docs` (`scripts/gates/check-reference-docs.py`) and the recipe `just reference-docs` to make the set again (decided by Irene, 2026-12-14). Done on 2026-12-14: the gate passes (197 files, 44 cases, about 20 seconds) and fails on a changed doc and on a wrong expectation in `CASES.md`; `just reference-docs` gives the committed files. The CI job `check-reference-docs` runs the gate (decided by Irene, 2026-12-14).
- [x] Task 130.110: Update GitHub issue #8 (scope: committed edge-case set, languages, cases). Done on 2026-12-14: scope, layout and state changed; draft PR #17.

## Progress

### Current Status

**As of 2026-12-27**: Done; PR #21 is merged. The follow-up items (2), (4) and (5) of the review of PR #21 (GitHub issue #49) are done in feat-49: the gate compares per file, the generator writes the pinned specmgr version, the CI job has a timeout, and this status is `done`.

**As of 2026-12-15**: The generator makes valid docs of all 13 supported types, German variants and 45 edge cases. The edge-case set and 7 setup cases are in `tests/fixtures/`, with a coverage table of all 54 REQs. PR #21 (base: `dev`) is in review with the product owner; it replaces PR #17, which GitHub closed without a merge when the branch of PR #16 was deleted. `dev` is merged into the branch (8441169), with REUSE headers and annotations. The gate `just check-reference-docs` checks ACC-004 and ACC-006, locally and as a CI job. The five questions marked "open" in `CASES.md` are answered by the product owner (2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040 to 1.0080).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-27 10:24:02.000Z - Status done (feat-49)

All tasks and acceptance criteria were done and PR #21 is merged; the status stayed `planning` (item 5 of the review of PR #21, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0010, follow-up GitHub issue #49). feat-49 sets it to `done` (through `progress` and `review`, as specmgr allows) and makes the generator write the pinned specmgr version and one lint value for each file of a case.

#### 2026-12-17 12:01:00.000Z - Review of the product owner

The product owner reviewed PR #21 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 7.0010) and made these changes himself (QA 0.0130):

- `scripts/gates/check-reference-docs.py` checks the result of `specmgr lint`: the exit code and the summary line must agree with the marked files; otherwise the gate stops with exit code 2 (setup error) instead of a list of false differences. Tested: the set passes; a wrong specmgr version stops the gate with exit code 2.
- The generator pins `typer==0.29.4` and resolves its dependencies with `exclude-newer = "2026-12-17T00:00:00Z"`; the generated docs do not change.
- The answers to the five open cases are in the generator and in `CASES.md` (1.0040 to 1.0080): a UUID in a code block is a reference.

The comparison per file, the specmgr version in the generated text, the status of this plan and a timeout of the CI job are GitHub issue #49.

#### 2026-12-15 19:30:00.000Z - New pull request after the merge of PR #16

The product owner merged PR #16 and deleted its branch, so GitHub closed PR #17 without a merge. `dev` is merged into this branch (8441169; no rebase, decided by the project lead): the own changes of feat-8 stay as they were; the job and recipe `check-reference-docs` stay next to `reuse-lint`; `scripts/gates/check-reference-docs.py` has an SPDX header and `REUSE.toml` annotates `tests/fixtures/**`. All gates pass. PR #21 replaces PR #17.

#### 2026-12-14 20:30:00.000Z - Edge cases and committed fixtures

Scope extended by Irene (2026-12-14): German variants, invalid and unknown docs, Markdown injection, classification values; a small committed edge-case set with a fixed seed; own branch `feat-8-reference-doc-generator`, based on `feat-14-weekly-report-2026-w51` until PR #16 is merged. Findings: `specmgr lint` 0.40.0 does not detect a doc without frontmatter, without an id, or with an id that differs from the file name; it rejects raw HTML and a script in an SVG.

#### 2026-12-11 12:00:00.000Z - Created

Created from GitHub issue #8 after the decision of the product owner on the reference set (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010).

### Related PRs / Commits

- GitHub issue #8
- PR #17 (closed without a merge on 2026-12-15, when its base branch was deleted)
- PR #21 (replaces PR #17)
