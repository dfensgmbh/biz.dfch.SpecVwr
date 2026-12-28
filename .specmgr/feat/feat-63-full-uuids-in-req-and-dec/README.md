---
classification: null
created: '2026-12-20T16:47:51.614+01:00'
id: feat-63-full-uuids-in-req-and-dec
status: done
type: feat
updated: '2026-12-23T21:20:13.387+01:00'
version: 1.0.0
---

# Feature: Full UUIDs in the Citations of the Docs

## Plan

### Overview

In the text of a REQ or a DEC, a citation of another doc uses its type and its full UUID, so that the citation is itself a reference that SpecVwr shows (REQ 87389da8-30de-42ef-929c-1fac77c9dea4: only a UUID in lower case is a reference, a short form is not). Short forms stay allowed in prose such as weekly reports, issues and pull requests. Decided by the product owner in the review of PR #54 on 2026-12-20. GitHub issue #63.

### Requirements

- REQ-001: AGENTS.md, "Project conventions", has the rule: a citation in the text of a REQ or a DEC uses the type and the full UUID; a short form is allowed in prose such as weekly reports, issues and pull requests.

### Acceptance Criteria

- [x] ACC-001: AGENTS.md meets REQ-001; `just validate` and `just commit-check` pass.
- [x] ACC-002: The code owner approved the change of AGENTS.md. Done on 2026-12-20: the product owner and code owner wrote it himself.

### Scope

#### Included

- AGENTS.md, "Project conventions".

#### Explicitly Out Of Scope

- Changing the existing short forms in REQs and DECs: they are fixed when a doc is changed for another reason. A gate that finds short forms in REQs and DECs is a candidate for task 24 (CI pipeline) of the project plan.

### Dependencies

#### Depends On

- REQ 87389da8 (feat-33, PR #54, merged on 2026-12-20).

#### Blocks

- None.

### Design Notes

- The rule covers REQs and DECs, as the product owner decided; in prose (weekly reports, issues, pull requests) a short form keeps the text readable, and it is not shown as a reference.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Add the rule to AGENTS.md. Done on 2026-12-20.
- [x] Task 100.110: Run the gates and open the pull request. Done on 2026-12-20.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #74 was merged on 2026-12-20; issue #63 is closed.

**As of 2026-12-20**: the change is made by the product owner and code owner; the pull request is merged.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #74 was merged on 2026-12-20, and issue #63 is closed.

#### 2026-12-20 16:05:00.000Z - Created

Created by the product owner for GitHub issue #63, after his review of PR #54.

### Related PRs / Commits

- GitHub issue #63
