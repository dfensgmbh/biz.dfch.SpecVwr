---
classification: null
created: '2026-12-21T13:52:30.764+01:00'
id: feat-64-placeholder-example-uuid
status: done
type: feat
updated: '2026-12-25T14:49:13.695+01:00'
version: 1.0.0
---

# Feature: Placeholder for the Example UUID 9f3a1c22

## Plan

### Overview

The table mockup in QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 has the example UUID 9f3a1c22 in a row of an RSK that does not exist. Under REQ 87389da8-30de-42ef-929c-1fac77c9dea4 (merged with PR #54), a UUID in the free text and in a fenced block is a reference, so the example shows as a missing doc. Answer 1.0080 (option B) of the product owner in QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d: replace it with a placeholder that is not a valid UUID. GitHub issue #64.

### Requirements

- REQ-001: No doc on `dev` has the example UUID 9f3a1c22 in its full form.
- REQ-002: The placeholder has the shape of a UUID, so that the mockup keeps its layout, but is not a valid UUID: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`.

### Acceptance Criteria

- [x] ACC-001: QA a3dbc7a1 and TXT d11e959d-9b19-4147-974f-eb2d8966d910 use the placeholder; the SVG of the mockup is rendered again. Done on 2026-12-21.
- [ ] ACC-002: `just validate`, `just diagrams`, `just reuse-lint` and `just commit-check` pass; the product owner approves the pull request.

### Scope

#### Included

- The mockup in QA a3dbc7a1 and its SVG.
- The list of missing references and conclusion 2 in TXT d11e959d, with a note that the UUID was replaced.

#### Explicitly Out Of Scope

- The short form 9f3a1c22 in QA 1e1a7781 (1.0080) and in issue texts: a short form is not a reference.
- A new run of `scripts/analyse-docs.py`: TXT d11e959d stays the analysis of 2026-12-14.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Replace the UUID in QA a3dbc7a1 and TXT d11e959d, render the SVG again. Done on 2026-12-21.
- [x] Task 100.110: Run the gates and open the pull request. Done on 2026-12-21: PR #80.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #80 (merge commit 843c7c7, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #64 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-21**: the placeholder is in QA a3dbc7a1 and TXT d11e959d, and the SVG is rendered again. Next: the review of the product owner.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #80 (merge commit 843c7c7, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #64 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-21 13:05:00.000Z - Created and done

Created from GitHub issue #64 and done on the same day, at the request of Irene.

### Related PRs / Commits

- GitHub issue #64
- PR #80
