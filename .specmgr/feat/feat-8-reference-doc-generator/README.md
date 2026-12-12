---
classification: null
created: '2026-12-11T11:56:36.333+01:00'
id: feat-8-reference-doc-generator
status: planning
type: feat
updated: '2026-12-11T11:56:36.333+01:00'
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

### Acceptance Criteria

- [ ] ACC-001: `specmgr lint --all` reports no failure for a generated set of 3,000 docs with the default ratios.
- [ ] ACC-002: The same seed gives the same docs.
- [ ] ACC-003: The script stops with an error when the ratios do not add up to 1.00, when the output folder is not empty, or when the output folder is in the docs folder of the repository.

### Scope

#### Included

- The script `bin/100.100-01-generate-reference-docs.py` in this feature folder.
- All supported doc types: GOL, REQ, UC, DEC, RSK, TSK, QA, PRB, SOP, VCR, TXT, SET, SVG.
- An option for references to docs that do not exist (`--dangling`), to test the warnings.

#### Explicitly Out Of Scope

- The speed tests themselves.
- Translations (language variants) of the generated docs.
- Copying the real docs of the repository into the reference set.
- Committing generated docs.

### Dependencies

#### Depends On

- specmgr 0.39.0 (folder layout and document schemas).

### Task List

#### Phase 100: First Version

- [x] Task 100.100: Write the generator script with typer and uv; generate 3,000 docs into a temporary folder.

#### Phase 110: Valid Docs

- [ ] Task 110.100: Correct the status values and other schema errors so that `specmgr lint --all` reports no failure (558 of 3,000 docs failed in the first run).
- [ ] Task 110.110: Check ACC-002 and ACC-003.

## Progress

### Current Status

**As of 2026-12-11**: The first version generates 3,000 docs. `specmgr lint --all` reports 558 failures, for example the status `accepted` for SVG (allowed: draft, review, final).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-11 12:00:00.000Z - Created

Created from GitHub issue #8 after the decision of the product owner on the reference set (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010).

### Related PRs / Commits

- GitHub issue #8
