---
classification: null
created: '2026-12-15T21:05:17.455+01:00'
id: feat-28-workstation-and-linux-test-machine
status: done
type: feat
updated: '2026-12-23T21:20:13.003+01:00'
version: 1.0.0
---

# Feature: Task 23: Development Workstation and Linux Test Machine

## Plan

### Overview

Task 23 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK b1.1 to b1.6, g5.1): set up the development workstation (including an ergonomic desk and chair) and a Linux test machine, and record the setup. WSL 2 on the development computer counts as the Linux test machine (decided by Irene, 2026-12-14). GitHub issue #28.

### Requirements

- REQ-001: A TXT records the hardware, the tools on Windows, the Linux test machine (WSL 2) and the ergonomic workplace, with the versions on the day of the check.
- REQ-002: The TXT names what is still missing for task 13 (proof of concept on Windows and Linux).

### Acceptance Criteria

- [x] ACC-001: The TXT exists; the technical facts are checked on the computer (2026-12-15); the ergonomic workplace is as Irene described it.
- [x] ACC-002: Task 23 is ticked in the project plan.
- [x] ACC-003: `just validate`, `just reuse-lint` and `just commit-check` pass.

### Scope

#### Included

- A new TXT "Development Workstation and Linux Test Machine".
- The tick of task 23 in the project plan.

#### Explicitly Out Of Scope

- Installation of missing tools (for example OpenCode on Windows); they go to task 13 or a new issue.

### Dependencies

#### Depends On

- None.

#### Blocks

- Task 13 of the project plan (proof of concept on Windows and Linux).

### Design Notes

The facts come from read-only commands on 2026-12-15 (`wsl --version`, `wsl -l -v`, `Get-CimInstance`, the `--version` of each tool). OpenCode in WSL 2 is on the PATH only in an interactive shell (`~/.bashrc`).

### Task List

#### Phase 100: Record

- [x] Task 100.100: Write the TXT with the facts of the computer and the ergonomic workplace. Done on 2026-12-15: TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77.
- [x] Task 100.110: Tick task 23 in the project plan. Done on 2026-12-15.
- [x] Task 100.115: Add the setup steps to the TXT: the operating system, the network and the connection test, the firewall and the virus protection, and the test of the peripheral devices, as Irene confirmed them. Done on 2026-12-16: Windows 11 Home was preinstalled; d-fens has no written guideline for the workstation, so the Windows defaults apply (decided by Irene, 2026-12-16).
- [x] Task 100.120: Run the gates, commit, open the pull request with the product owner as reviewer. Done on 2026-12-16: PR #29.

## Progress

### Current Status

**As of 2026-12-23**: Done. PR #29 was merged on 2026-12-17; issue #28 is closed.

**As of 2026-12-17**: The setup is recorded (TXT bbf7604b) and task 23 is ticked. PR #29 is reviewed by the product owner (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0070 and 6.0090); the TXT now records OpenCode 2.5.1 and that the workstation holds no customer docs. Next: the merge of PR #29.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): PR #29 was merged on 2026-12-17, and issue #28 is closed.

#### 2026-12-17 11:58:00.000Z - Review of the product owner

The product owner reviewed PR #29: approve with nits. Changed by the product owner (QA 0.0130): OpenCode 2.5.1 in TXT bbf7604b; the reason why disk encryption is not required (development system without customer docs, 6.0090); this status.

#### 2026-12-15 21:15:00.000Z - Setup recorded

TXT bbf7604b written from read-only checks on the computer and from the description of the ergonomic workplace by Irene; task 23 ticked in the project plan. Finding: OpenCode is not installed on Windows (needed for task 13).

#### 2026-12-15 21:10:00.000Z - Created

Created for GitHub issue #28, requested by Irene on 2026-12-15.

### Related PRs / Commits

- GitHub issue #28
- PR #29
