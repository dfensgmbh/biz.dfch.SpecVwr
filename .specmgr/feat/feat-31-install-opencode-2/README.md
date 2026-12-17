---
classification: null
created: '2026-12-16T12:22:23.564+01:00'
id: feat-31-install-opencode-2
status: planning
type: feat
updated: '2026-12-17T12:58:51.810+01:00'
version: 1.0.0
---

# Feature: Install OpenCode 2 on Windows and WSL 2

## Plan

### Overview

Install OpenCode 2 (`@opencode/cli`, pinned to 2.5.1) with its terminal UI on the development workstation (Windows) and on the Linux test machine (WSL 2), with a script that can be run again. It prepares the proof of concept (task 13 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; the record of a software installation is also evidence for HK b1.4 of task 23). GitHub issue #31, requested by Irene on 2026-12-16.

### Requirements

- REQ-001: A script installs `@opencode/cli` in a pinned version on Windows (Git Bash) and on Linux (WSL 2). It does nothing when the pinned version is already installed, and it checks the installed version afterwards.
- REQ-002: In WSL 2, OpenCode 1.19.4 in `~/.opencode/bin` stays installed and stays the command `opencode`; OpenCode 2 is the command `opencode2` (decided by Irene, 2026-12-16).
- REQ-003: The script never calls `sudo` (gate `check-sudo`) and never uses the official install script `opencode.ai/v2/install`, which installs to `~/.opencode/bin` and would replace OpenCode 1.19.4.
- REQ-004: A TXT records the research results: the npm packages of OpenCode 1 and 2, the publisher, the breaking changes of the v2 plugin API, the known gaps and the sources.
- REQ-005: The terminal UI of OpenCode 2 is part of `@opencode/cli`; no separate package is installed. The packages for the development of the SpecVwr plugin (`@opencode/plugin`, `@opencode/client`) are pinned dependencies of the proof of concept (task 13), not global installs (decided by Irene, 2026-12-16).

### Acceptance Criteria

- [x] ACC-001: `just install-opencode` installs OpenCode 2.5.1 on Windows and in WSL 2; a second run changes nothing.
- [x] ACC-002: In WSL 2, `opencode --version` shows 1.19.4 and `opencode2 --version` shows 2.5.1; on Windows, `opencode2 --version` shows 2.5.1.
- [x] ACC-003: The terminal UI of OpenCode 2 starts on Windows and in WSL 2 (checked by Irene).
- [x] ACC-004: The TXT with the research results exists.
- [x] ACC-005: `just validate`, `just reuse-lint`, `just check-sudo` and `just commit-check` pass.

### Scope

#### Included

- The script `scripts/install-opencode.sh` and the recipe `just install-opencode`.
- A TXT "OpenCode 2: Installation and Plugin API".

#### Explicitly Out Of Scope

- The proof of concept itself and its `package.json` (task 13).
- The removal of OpenCode 1.19.4 from WSL 2.
- The update of TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77 (installed versions); it follows after the merge of PR #29, so that the two pull requests do not conflict.

### Dependencies

#### Depends On

- None.

#### Blocks

- Task 13 of the project plan (proof of concept on Windows and Linux).

### Design Notes

- Windows: `npm install -g` installs to `%APPDATA%\npm` and needs no administrator rights.
- WSL 2: the global npm prefix is `/usr/local` and needs `sudo`; the script installs into `~/.local/opt/opencode-<version>` with `npm install --prefix` and links only `opencode2` into `~/.local/bin`.
- The pinned version is a variable at the top of the script; an update of OpenCode is a change of this variable in a pull request.
- `opencode2` on npm is a security placeholder (`0.0.1-security`), not OpenCode; the script installs only `@opencode/cli`.
- WSL 2 puts the Windows PATH on its PATH. A check with `command -v opencode2` in WSL 2 finds the Windows `opencode2` under `/mnt/c`; the script checks `~/.local/bin/opencode2` by its path (found in the first run on 2026-12-16).
- `@opencode/cli` has a postinstall script (`postinstall.mjs`, reviewed on 2026-12-16): it links the binary of the platform package to `bin/` and, if that fails, installs the pinned platform package. npm 11 warns about install scripts that are not allowed; the script allows them for `@opencode/cli` only (`--allow-scripts=@opencode/cli`).
- On Windows, `npm install -g` also installs the command `opencode` as OpenCode 2; OpenCode 1 is not installed on Windows.

### Task List

#### Phase 100: Research and Script

- [x] Task 100.100: Research how OpenCode 2 is released and installed. Done on 2026-12-16: `@opencode/cli` 2.5.1 (2026-12-09), first release 2.0.0 on 2026-09-11; same npm maintainer as `opencode-ai`.
- [x] Task 100.110: Write the TXT with the research results. Done on 2026-12-16: TXT 5830083d-28ff-4b1e-a2de-262646870225.
- [x] Task 100.120: Write the script and the just recipe. Done on 2026-12-16: `scripts/install-opencode.sh`, `just install-opencode`.
- [x] Task 100.130: Run the script on Windows and in WSL 2, twice each; check the versions. Done on 2026-12-16: OpenCode 2.5.1 on Windows (ARM64) and in WSL 2 (aarch64); OpenCode 1.19.4 in WSL 2 unchanged; the second run installs nothing.
- [x] Task 100.140: Irene starts the terminal UI of OpenCode 2 on Windows and in WSL 2. Done on 2026-12-16: it opened on both.
- [x] Task 100.150: Run the gates, commit, open the pull request with the product owner as reviewer. Done on 2026-12-16: PR #32.

## Progress

### Current Status

**As of 2026-12-16**: OpenCode 2.5.1 is installed on Windows and in WSL 2 with `just install-opencode`; the research is in TXT 5830083d. Irene started the terminal UI on both (2026-12-16). PR #32 is open; next: the review by the product owner (also as code owner, for the `justfile`). Review of 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010 and 7.0020): the product owner corrected TXT 5830083d (the official plugin guide exists; `--allow-scripts`; no lockfile) and moved the recipe `install-opencode` to the end of the `justfile`, under "Tools for the development workstation (not gates)". Open for Irene: the script installs with `--ignore-scripts` and runs the reviewed `postinstall.mjs` explicitly, and rejects an npm under `/mnt/` in WSL 2; tested on Windows and in WSL 2. PR #32 is merged after this change.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-16 11:25:00.000Z - Installed on Windows and WSL 2

Script and recipe written; OpenCode 2.5.1 installed on Windows and in WSL 2. The first run in WSL 2 found the Windows `opencode2` through the PATH and skipped the install; fixed by a check of the path. The postinstall script of the package was reviewed and is allowed for `@opencode/cli` only. `just check-sudo`, `just reuse-lint`, `just validate` and `just test-gates` pass.

#### 2026-12-16 11:20:00.000Z - Created

Created for GitHub issue #31, requested by Irene on 2026-12-16.

### Related PRs / Commits

- GitHub issue #31
- PR #32
