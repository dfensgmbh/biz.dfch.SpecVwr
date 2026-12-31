---
classification: null
created: '2026-12-31T19:41:08.905+01:00'
id: feat-159-opencode-server-password-2-6-6
status: planning
type: feat
updated: '2026-12-31T19:45:52.944+01:00'
version: 1.0.0
---

# Feature: Check the Server Password of OpenCode 2.6.6 (T10, T19)

## Plan

### Overview

The product owner asked on 2026-12-28 (comment on PR #46) to check the behaviour of the server password again against OpenCode 2.6.6, as a small task under task 43 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). Question 3 of the threat model TXT 1d93c08a-effd-4bda-9277-385b80143147 (threats T10 and T19) was answered on 2026-12-18 from the source of OpenCode 2.5.1; SpecVwr now pins OpenCode 2.6.6. GitHub issue #159.

### Requirements

- REQ-001: Each statement of the answer to question 3 is checked in the source of OpenCode 2.6.6 and with local test servers.
- REQ-002: The result is recorded in the answer to question 3 of TXT 1d93c08a, with the tag and the commit.

### Acceptance Criteria

- [x] ACC-001: Each statement of the answer to question 3 is checked against OpenCode 2.6.6. Done on 2026-12-31.
- [x] ACC-002: The result is in TXT 1d93c08a. Done on 2026-12-31.
- [ ] ACC-003: `just validate`, `just reuse-lint` and `just commit-check` pass; the product owner approves the pull request.

### Scope

#### Included

- The answer to question 3 of TXT 1d93c08a-effd-4bda-9277-385b80143147.

#### Explicitly Out Of Scope

- A change of the threats, their controls or their risk levels: the result does not change T10 or T19.
- How the file mode 0600 protects the file on Windows.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Task List

#### Phase 100: Check

- [x] Task 100.100: Compare the source of OpenCode at tags v2.5.1 and v2.6.6 and test two local servers. Done on 2026-12-31: tag v2.6.6, commit bd15a6c2; all statements still hold.
- [x] Task 100.110: Record the result in TXT 1d93c08a. Done on 2026-12-31.
- [ ] Task 100.120: Run the gates and open the pull request.

## Progress

### Current Status

**As of 2026-12-31, 18:41Z**: Every statement of the answer to question 3 still holds in OpenCode 2.6.6 (tag v2.6.6, commit bd15a6c2). A session cookie of a pairing link is no longer accepted in place of the password. `/global/health` is not a route of its own: the server shows the web shell without a password for every path outside `/api/`, `/auth/` and `/openapi.json`, as in 2.5.1. The result is in TXT 1d93c08a. Next: the review of PR #152, on the branch of feat-151 (Task 100.120).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 18:41:08.000Z - Checked against OpenCode 2.6.6

Created from GitHub issue #159. The source of OpenCode (https://github.com/anomalyco/opencode) was compared at tags v2.5.1 (commit d98c6c18) and v2.6.6 (commit bd15a6c2), and two local test servers of OpenCode 2.6.6 were tested on Windows. The result is in the answer to question 3 of TXT 1d93c08a.

### Related PRs / Commits

- GitHub issue #159
