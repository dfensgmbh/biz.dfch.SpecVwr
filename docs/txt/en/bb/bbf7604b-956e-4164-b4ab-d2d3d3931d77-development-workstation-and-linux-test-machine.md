---
classification: null
created: '2026-12-15T21:05:33.068+01:00'
id: bbf7604b-956e-4164-b4ab-d2d3d3931d77
status: draft
type: txt
updated: '2026-12-28T14:23:34.905+01:00'
version: 1.0.0
---

# Development Workstation and Linux Test Machine

<!-- Task 23 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK b1.1 to b1.6, g5.1). Feature feat-28-workstation-and-linux-test-machine, GitHub issue #28. WSL 2 on the development computer counts as the Linux test machine (decided by Irene, 2026-12-14). -->

This TXT records the setup of the development workstation of the project lead and developer, and of the Linux test machine. The technical facts were checked on the computer on 2026-12-15 with read-only commands; the ergonomic workplace is as the project lead described it on 2026-12-15.

## Hardware

| Item | Value |
|---|---|
| Computer | Microsoft Surface Pro, 11th Edition |
| Processor | Qualcomm Snapdragon X 12-core X1E80100, 3.40 GHz, 12 cores (ARM64) |
| Memory | 16 GB |
| Graphics | Qualcomm Adreno X1-85 |
| Built-in screen | 2880 × 1920 |
| Operating system | Windows 11 Home, version 10.0.26300 |

## Setup Steps

### Operating System

Windows 11 Home came preinstalled on the Surface Pro. The project lead set it up for the project: Windows Update keeps it up to date (the latest updates: KB5143579 on 2026-12-12, KB5137299 and KB5135565 on 2026-12-09). Then she installed WSL 2 with Ubuntu 26.04.1 LTS as the Linux test machine, Docker Engine in Ubuntu with the pinned PlantUML image, and the tools on Windows and in WSL 2 that the tables below list.

### Network and Connection Test

The workstation is connected to the network over Wi-Fi (Qualcomm FastConnect 7800). WSL 2 is connected through the virtual network adapter of Hyper-V (NAT, with its own address range). Test on 2026-12-16:

- On Windows, `Test-NetConnection github.com -Port 443` succeeded.
- In WSL 2, `curl -I https://github.com` returned HTTP 200.
- `git push` and the GitHub CLI work on Windows.

### Firewall and Virus Protection

d-fens has no written guideline for the workstation; the project lead uses the defaults of Windows (checked on 2026-12-16):

- Windows Defender Firewall is on for the domain, private and public profiles, with the default rules (block incoming connections, allow outgoing connections). Windows classifies the Wi-Fi as a public network, the stricter profile.
- Microsoft Defender Antivirus is on, with real-time protection. Its signatures update automatically (last update on 2026-12-16); the last quick scan was on 2026-12-14.
- WSL 2 runs behind the Hyper-V firewall.

The workstation is a development system: it holds no customer docs, only the docs of this repository and generated test docs. Disk encryption (BitLocker), the screen lock and an account without admin rights are therefore not required (decided by the product owner on 2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0090).

### Peripheral Devices

At the work desk, the project lead connected the two external monitors, the external keyboard and the external mouse and tested them: Windows detected both monitors and the display is set to "Extend"; she set the resolution and the scaling and adjusted the contrast; she tried every key and the mouse buttons.

## Ergonomic Workplace

- Two external monitors, an external keyboard and an external mouse.
- An adjustable desk at work, so that the project lead can also stand while she works.
- A good office chair with many functions to adapt it.
- The contrast of the screens is adapted, so that the eyes get less tired.

## Tools on Windows

| Tool | Version | Use in the project |
|---|---|---|
| Git (Git Bash) | 2.50.1.windows.1 | Version control; the shell of the scripts and the `justfile` |
| GitHub CLI (`gh`) | 2.105.0 | Issues and pull requests |
| just | 1.59.0 | Recipes for the gates |
| uv | 0.12.5 | Python tools (for example specmgr, reuse) |
| Python | 3.11.9 | Scripts |
| pre-commit | 4.7.0 | Commit-msg hooks (AGENTS.md) |
| Node.js / npm | 24.19.0 / 11.17.0 | Build of the OpenCode plugin |
| Java (OpenJDK) | 21.0.13.1 | Fallback for PlantUML (`SPECMGR_PLANTUML_JAR`) |
| Docker | not installed on Windows | Docker runs in WSL 2 and is called through `wsl.exe` (AGENTS.md) |
| OpenCode | 2.6.6 (`opencode2`, installed on 2026-12-16 with `scripts/install-opencode.sh`, PR #32, as 2.5.1; raised to 2.6.6 on 2026-12-21, PR #84) | Not installed on 2026-12-15; needed for task 13 on Windows |

## Linux Test Machine (WSL 2)

| Item | Value |
|---|---|
| WSL | 2.7.12.0, kernel 6.18.33.2-microsoft-standard-WSL2, WSLg 1.0.73.2 |
| Distributions | Ubuntu (default, WSL 2), Debian (WSL 2, not used) |
| Ubuntu | 26.04.1 LTS, aarch64 |
| Resources | 12 CPUs, 7.5 GB memory, 1 TB virtual disk |
| Docker Engine | 29.1.3 (service active; the user is in the group `docker`) |
| PlantUML image | `plantuml/plantuml:1.2026.10` (pinned image of `scripts/render-diagrams.sh`) |
| OpenCode | 1.19.4 in `~/.opencode/bin`; on the PATH only in an interactive shell (`~/.bashrc`). OpenCode 2 as `opencode2` since 2026-12-16 (2.5.1, PR #32), 2.6.6 since 2026-12-21 (PR #84) |
| Git | 2.53.0 |
| Node.js / npm | 24.19.0 / 11.17.0, the pinned version of the project (official Linux arm64 build from nodejs.org, checked with `SHASUMS256.txt`, in `~/.local/node-v24.19.0-linux-arm64`, first on the PATH through `~/.profile`, since 2026-12-28); Node 22.22.1 / 9.2.0 of Ubuntu stays installed but has no TypeScript support |
| Python / uv | 3.14.4 / 0.13.5 |
| just, Java | not installed |

## Notes for the Proof of Concept (Task 13)

- OpenCode was installed in WSL 2, but not on Windows. Task 13 runs the plugin on Windows and on Linux, so OpenCode must be installed on Windows first. Done on 2026-12-16: OpenCode 2.5.1 on both (PR #32).
- The project plan and the UC artifacts speak of the OpenCode v2 plugin API (UC 88392659-e2a7-4aff-9071-ebc40d7dbafb: OpenCode 2.0 or later). The installed version in WSL 2 is 1.19.4; task 13 checks which version it needs.
- The test machine and the workstation are ARM64. The CI runners of GitHub are x86-64 by default; tests on ARM64 and x86-64 can show different results (for example the speed).
- In a non-interactive shell (for example `wsl.exe -e bash -c ...`), OpenCode is not on the PATH; use `bash -ic` or the full path.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-28 13:23:17.000Z - Node 24.19.0 in WSL 2

The unit tests of the TypeScript code could not run in WSL 2: Node 22.22.1 of Ubuntu is older than the pinned version 24.19.0 and is built without TypeScript support (`ERR_NO_TYPESCRIPT`), so it cannot strip the types of the `*.test.ts` files. The project lead decided to install the official Node 24.19.0 in the home folder, without `sudo`: the Linux arm64 build from nodejs.org, checked with `SHASUMS256.txt`, first on the PATH through `~/.profile`. Since then the type check, the unit tests and the lint of `plugin/` and of the proof of concept pass in WSL 2 (feature feat-153-reader-a1-light, PR #150).

### 2026-12-25 12:50:00.000Z - OpenCode 2.6.6

The tables of the workstation and of the test machine show OpenCode 2.6.6, which the install script pins since 2026-12-21 (PR #84) and which is installed on Windows and in WSL 2 (GitHub issue #114, feature feat-114-opencode-2-6-6-leftovers). The note of 2026-12-16 on task 13 stays as it is.

### 2026-12-17 11:58:00.000Z - Review of the product owner

OpenCode 2.5.1 is now recorded on Windows and in WSL 2 (installed on 2026-12-16, PR #32). New: the workstation is a development system without customer docs, so disk encryption, the screen lock and an account without admin rights are not required (product owner, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0070 and 6.0090).

### 2026-12-16 10:55:00.000Z - Setup steps added

New section "Setup Steps": the setup of the operating system (Windows 11 Home preinstalled), the network and the connection test, the firewall and the virus protection (Windows defaults; d-fens has no written guideline for the workstation), and the test of the peripheral devices, as the project lead confirmed on 2026-12-16. The network, the firewall and the antivirus were checked on the computer on 2026-12-16 with read-only commands.

### 2026-12-15 21:15:00.000Z - Created

Setup recorded for task 23: the technical facts were checked on the computer on 2026-12-15; the ergonomic workplace as the project lead described it.
