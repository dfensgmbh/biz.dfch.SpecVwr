---
classification: null
created: '2026-12-21T14:09:30.029+01:00'
id: feat-69-opencode-2-6-6
status: done
type: feat
updated: '2026-12-25T14:49:15.043+01:00'
version: 1.0.0
---

# Feature: Raise the Pinned OpenCode Version to 2.6.6

## Plan

### Overview

`scripts/install-opencode.sh` pins OpenCode 2.5.1; the current version is 2.6.6 (published 2026-12-20, `latest` on 2026-12-21). REQ c61eb452-905b-4133-87f2-ce2aca714e52: SpecVwr supports the version that is current at the release, and a work unit raises the pinned version when a new one is released (product owner, review of PR #32, 2026-12-20). GitHub issue #69.

### Requirements

- REQ-001: The install script pins `@opencode/cli` 2.6.6 and the SHA-256 of its `postinstall.mjs`.
- REQ-002: The `postinstall.mjs` of 2.6.6 is compared with the reviewed file of 2.5.1 before its SHA-256 is pinned (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010).
- REQ-003: OpenCode 2.6.6 is installed with the script and tested on Windows and in WSL 2; TXT 5830083d-28ff-4b1e-a2de-262646870225 is updated.

### Acceptance Criteria

- [x] ACC-001: REQ-001 and REQ-002 are met. Done on 2026-12-21: the only change of `postinstall.mjs` is a check of the CPU features; the list of files and `package.json` (`scripts`, `bin`, platform packages) are unchanged.
- [x] ACC-002: `just install-opencode` installs 2.6.6 on Windows and in WSL 2; `opencode2 --version` and `opencode2 debug agents` in `poc/try` work on both. Done on 2026-12-21.
- [x] ACC-003: Irene starts the TUI with the proof of concept (`/specvwr`) on Windows and in WSL 2 once with 2.6.6. Done on 2026-12-21: no error on both, both on 2.6.6 (told by Irene).
- [x] ACC-005: The four cases of the install script are tested again with 2.6.6 on Windows and in WSL 2: a new install and a fresh install pass; a changed `postinstall.mjs` and a Windows npm in WSL 2 stop the script with exit code 1. Done on 2026-12-21 (told by Irene).
- [ ] ACC-004: `just check-sudo`, `just check-pins` and `just commit-check` pass; the code owner reviews the change of `scripts/` and approves the pull request.

### Scope

#### Included

- `scripts/install-opencode.sh` (version, SHA-256, comment) and TXT 5830083d.

#### Explicitly Out Of Scope

- A new run of spike A with 2.6.6: spike A needs no feature of 2.6.6 (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc).
- The deletion of the old folder `~/.local/opt/opencode-2.5.1` in WSL 2: by hand (TXT 5830083d).

### Dependencies

#### Depends On

- feat-31-install-opencode-2 (PR #32, merged).

#### Blocks

- Spike B (task 46 of the project plan, feat-83-spike-b-reader-a1-light) runs on the pinned version.

### Design Notes

- Diff of `postinstall.mjs` 2.5.1 to 2.6.6: a new function `missingCpuFeatures()`; on x64 Linux it reads the flags of `/proc/cpuinfo` and needs `sse4_2` and `popcnt`; on x64 macOS it runs `sysctl -n hw.optional.avx1_0` with a time-out of 1.5 s; when a feature is missing, the install stops with an error. On ARM64 (the development computer) the check does nothing.
- In WSL 2, a shell without the interactive setup (`bash -lc`) finds the Windows `opencode` under `/mnt/c`; `~/.opencode/bin/opencode` stays OpenCode 1.19.4. This was the same with 2.5.1.

### Task List

#### Phase 100: Change

- [x] Task 100.100: Compare the `postinstall.mjs` of 2.6.6 with the file of 2.5.1; pin the version and the SHA-256. Done on 2026-12-21.
- [x] Task 100.110: Install and test on Windows and in WSL 2; update TXT 5830083d. Done on 2026-12-21.
- [x] Task 100.120: Irene starts the TUI with the proof of concept on both (ACC-003). Done on 2026-12-21, after `opencode2 service restart`, in `poc/try`.
- [x] Task 100.125: Irene tests the four cases of the install script again with 2.6.6 on both (ACC-005). Done on 2026-12-21.
- [x] Task 100.130: Run the gates and open the pull request with the code owner as reviewer. Done on 2026-12-21: PR #84.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #84 (merge commit 6446ffa, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #69 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-21**: 2.6.6 is pinned, installed with `just install-opencode` and tested on Windows and in WSL 2: the four cases of the install script, the TUI and the proof of concept. Next: the review of the code owner (PR #84).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #84 (merge commit 6446ffa, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #69 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-21 14:45:00.000Z - Four cases of the install script tested with 2.6.6

Irene tested the four cases again on Windows and in WSL 2 (as on 2026-12-18 for 2.5.1): a new install and a fresh install pass; a changed `postinstall.mjs` and a Windows npm in WSL 2 stop the script with exit code 1. She confirmed that 2.6.6 was installed with `just install-opencode`. `scripts/install-opencode.sh --check` gives exit code 0 on both (2.6.6; OpenCode 1.19.4 in `~/.opencode/bin` not touched). The `postinstall.mjs` diff was checked again against both files from the npm registry (the file of 2.5.1 has the reviewed SHA-256).

#### 2026-12-21 13:40:00.000Z - TUI tested with 2.6.6

Irene started the TUI in `poc/try` on Windows and in WSL 2 (after `opencode2 service restart`; in WSL 2 with `~/.local/bin/opencode2`) and ran `/specvwr`: no error on both, both on 2.6.6. The plugin still depends on `@opencode/plugin` 2.5.1 (`poc/specvwr-poc/package.json`); it works with 2.6.6.

#### 2026-12-21 13:15:00.000Z - Created, 2.6.6 pinned and installed

Created from GitHub issue #69 at the request of Irene. The `postinstall.mjs` of 2.6.6 is compared with the file of 2.5.1; Irene decided that the code owner reviews it in the pull request. Irene agreed to install 2.6.6 on Windows and in WSL 2 now, so that spike B runs on the pinned version.

### Related PRs / Commits

- GitHub issue #69
- PR #84
