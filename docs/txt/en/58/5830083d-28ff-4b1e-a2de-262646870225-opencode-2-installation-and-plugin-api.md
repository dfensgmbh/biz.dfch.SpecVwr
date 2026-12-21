---
classification: null
created: '2026-12-16T12:23:05.041+01:00'
id: 5830083d-28ff-4b1e-a2de-262646870225
status: draft
type: txt
updated: '2026-12-21T15:47:24.304+01:00'
version: 1.0.0
---

# OpenCode 2: Installation and Plugin API

<!-- Research for the installation of OpenCode 2 and for the proof of concept (task 13 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). Feature feat-31-install-opencode-2, GitHub issue #31. -->

This TXT records how OpenCode 2 is released and installed, and what is known about its plugin API before the proof of concept. The facts were checked on 2026-12-16 in the npm registry and in public sources (see Sources). The plugin API facts of 2026-12-16 came from community sources, because the official guide was looked for at a wrong address (see Open Points). The official guides exist (`opencode.ai/docs/build/plugins`); the proof of concept checked the API against them and against the source of 2.5.1 (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).

## OpenCode 1 and OpenCode 2 on npm

| | OpenCode 1 | OpenCode 2 |
|---|---|---|
| npm package | `opencode-ai` | `@opencode/cli` |
| Version on 2026-12-16 | 1.19.6 | 2.5.1 (published 2026-12-09) |
| First release | – | 2.0.0 (published 2026-09-11) |
| Commands | `opencode` | `opencode` and `opencode2` |
| Packages for plugins | `@opencode-ai/plugin` | `@opencode/plugin`, `@opencode/client` |
| npm maintainer | `thdxr` | `thdxr` (the same) |
| Repository | – | `github.com/anomalyco/opencode` |

Findings:

- An npm check of the old package name `opencode-ai` alone shows no version 2; OpenCode 2 is published under the new scope `@opencode`.
- `@opencode/cli` has a build for each platform as an optional dependency, among them `@opencode/cli-windows-arm64`, `@opencode/cli-windows-x64`, `@opencode/cli-linux-arm64` and `@opencode/cli-linux-x64`. The workstation and WSL 2 are ARM64; the GitHub CI runners are x86-64.
- The npm package `opencode2` is NOT OpenCode: it is a security placeholder (`0.0.1-security`) of npm. Never install it.
- The terminal UI of OpenCode 2 is part of `@opencode/cli`; there is no separate package for it.
- The project lead and the client use OpenCode 1.19.4. SpecVwr supports the OpenCode 2 version that is current when it is released, without backward compatibility (REQ c61eb452-905b-4133-87f2-ce2aca714e52; product owner, 2026-12-11 and 2026-12-18), so the client needs OpenCode 2 to use SpecVwr. The version that the project works with is pinned in `scripts/install-opencode.sh`; a work unit raises it when a new version is released (product owner, 2026-12-20).

## Ways to Install

The README of the repository names these ways (among others):

- `npm i -g @opencode/cli@latest` (or bun, pnpm, yarn).
- The install script `curl -fsSL https://opencode.ai/v2/install | bash`, which the README calls "YOLO". It installs to `$HOME/.opencode/bin`, the same folder as OpenCode 1.19.4 in WSL 2, so it would replace OpenCode 1.
- Homebrew, mise, Nix and the package managers of Arch Linux.

For Windows, the README offers only the desktop app; the npm package with its Windows build is the way for the terminal UI.

SpecVwr uses `scripts/install-opencode.sh` (`just install-opencode`), with a pinned version:

- Windows: `npm install -g` into `%APPDATA%\npm`, without administrator rights.
- WSL 2: the global npm prefix is `/usr/local` and needs `sudo`, which the gate `check-sudo` does not permit. The script installs into `~/.local/opt/opencode-<version>` and links only `opencode2` into `~/.local/bin`; `opencode` stays OpenCode 1.19.4 (decided by Irene, 2026-12-16).
- WSL 2 puts the Windows PATH on its PATH, so `command -v opencode2` in WSL 2 can find the Windows `opencode2` under `/mnt/c`. The script checks the Linux `opencode2` by its path.
- `@opencode/cli` has a postinstall script (`postinstall.mjs`): it links the binary of the platform package (for example `@opencode/cli-windows-arm64`) to `bin/` and, if that fails, installs the pinned platform package into a temporary folder (itself with `--ignore-scripts`). Decided by the product owner on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010, option B): npm installs with `--ignore-scripts`, so no install script of any package runs; then the script runs `postinstall.mjs` itself, but only when its SHA-256 is the one of the file reviewed on 2026-12-16 (`0e549845…f7eeef5`, the same on Windows and in WSL 2). When a new version changes `postinstall.mjs`, the script stops until the new file is reviewed and its hash is pinned. The earlier `--allow-scripts=@opencode/cli` is removed: it was not confirmed that npm then blocks the install scripts of other packages, and npm 9.2.0 in WSL 2 does not know the setting.
- In WSL 2, `command -v npm` can also find the npm of Windows under `/mnt/c`. The script stops when `npm` or `node` is under `/mnt/` (6.0010).
- There is no lockfile: only `@opencode/cli` is pinned (2.5.1, since 2026-12-21 2.6.6); its dependencies and the platform package are resolved at install time and checked only by the integrity hash of the npm registry. Accepted by the product owner on 2026-12-20 for the workstation; the supply chain of the production install is a point of the threat model (feat-45).
- After a version change, the old folder `~/.local/opt/opencode-<old version>` stays in WSL 2; delete it by hand.
- In WSL 2, the script finds node and npm through `bash -lc`. A node that nvm sets up in `.bashrc` is not found; node from the packages of the distribution (apt) is tested.
- Installed on 2026-12-16: OpenCode 2.5.1 on Windows (native ARM64) and in WSL 2 (native aarch64). Raised to 2.6.6 on 2026-12-21 with the install script, on both (GitHub issue #69).
- In WSL 2, a shell that does not read the interactive setup (for example `bash -lc`) has no `~/.opencode/bin` on its PATH, so `opencode` there is the Windows OpenCode 2 under `/mnt/c`; `~/.opencode/bin/opencode` stays OpenCode 1.19.4 (seen on 2026-12-21).

## Plugin API of OpenCode 2

OpenCode 2 has a new plugin API that is not compatible with the plugin API of OpenCode 1. Known from community sources:

- The packages are renamed: `@opencode/plugin` (with `@opencode/plugin/tui`) and `@opencode/client` instead of `@opencode-ai/plugin`.
- A plugin is defined with `Plugin.define({ id, setup(ctx) })`; `setup` returns the cleanup.
- The TUI loader of OpenCode 2 accepts the default export of `./tui` only when it has a non-empty string `id` and a function `setup`; otherwise it fails with "Invalid V2 TUI plugin module". A plugin for both versions exports `{ id, setup, tui }`.
- Removed APIs of OpenCode 1 and their replacements: `api.slots.register` → `ui.slot(...)`; `api.state` → `data` (a reactive store) and `client`; `api.event.on` → `client.event.subscribe` (server-sent events, not verified); `api.kv` and `api.state.path` → `storage` and XDG paths.
- The keys of the TUI `api` in OpenCode 2: `options`, `location`, `app`, `renderer`, `client`, `data`, `attention`, `theme`, `themeMode`, `markdown`, `keymap`, `storage`, `ui`.
- TUI plugins are stable in OpenCode 2 and reload when they change.
- Known gaps: OpenCode 2 does not give the resolved configuration to TUI plugins; the published types of the SDK do not match the behaviour of OpenCode 2 in every case.

From the official documentation (`opencode.ai/docs/plugins`):

- Plugins are listed in `plugins` in `opencode.json(c)`, as npm packages (with an optional version), local folders or `file://` URLs; TUI-only plugins are listed in `cli.json`.
- Local plugins are loaded from `.opencode/plugins/` in the project and from `~/.config/opencode/plugins/`.
- `opencode plugin add`, `list`, `check`, `update` and `remove` manage plugins. Exact versions stay pinned; version ranges and branches update at the start and every 24 hours.
- The documentation distinguishes server, GUI-only and TUI-only plugins. The page `opencode.ai/docs/plugins` does not describe how the TUI part of a plugin talks to its server part; the guide `opencode.ai/docs/build/plugins/rpc` does (RPC, TXT 57546c95-4db4-4221-abaf-336607ce7b5e).

## Open Points for the Proof of Concept (Task 13)

- How the TUI part of SpecVwr gets the docs from its server part (RPC). Answered by task 13 with the official guide `opencode.ai/docs/build/plugins/rpc` (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
- Whether the gap "no resolved configuration for TUI plugins" affects SpecVwr.
- Pin `@opencode/plugin` and `@opencode/client` in the `package.json` of the proof of concept; pin the plugin in the configuration with an exact version, so that it does not update itself (security: REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480).
- The official guide for building plugins was not found on 2026-12-16, because it was looked for at `opencode.ai/build/plugins` (404). It is at `opencode.ai/docs/build/plugins`, with the pages `rpc` and `cli` (all checked on 2026-12-17: HTTP 200).

## Sources

All checked on 2026-12-16:

- npm registry: `npm view @opencode/cli`, `npm view opencode-ai`, `npm view opencode2`.
- Repository README: <https://github.com/anomalyco/opencode>
- Plugin documentation: <https://opencode.ai/docs/plugins>
- Guide for building plugins (checked on 2026-12-17): <https://opencode.ai/docs/build/plugins>, <https://opencode.ai/docs/build/plugins/rpc>
- Issue "Invalid V2 TUI plugin module": <https://github.com/streetturtle/opencode-better-sidebar/issues/15>
- Port to the V2 TUI plugin API: <https://github.com/karamanliev/opencode-mini-session/pull/25>
- OpenCode 2 support (V2 TUI plugin API): <https://github.com/satas20/opencode-usage-bar/pull/1>
- Summary of the release: <https://aideveloper44.com/blog/opencode-2-0-update-summary>

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-21 14:45:00.000Z - Install script tested again with 2.6.6

The four cases of the test of 2026-12-18 are tested again with 2.6.6 on Windows and in WSL 2: a new install and a fresh install pass; a changed `postinstall.mjs` and a Windows npm under `/mnt/` stop the script with exit code 1 (GitHub issue #69).

### 2026-12-21 13:15:00.000Z - OpenCode 2.6.6

The install script pins `@opencode/cli` 2.6.6, the latest version on 2026-12-21 (published 2026-12-20), as REQ c61eb452-905b-4133-87f2-ce2aca714e52 asks (GitHub issue #69, feature feat-69-opencode-2-6-6). The `postinstall.mjs` of 2.6.6 (SHA-256 `0b0d2e4f…4943`) was compared by the project lead with the reviewed file of 2.5.1: the only change is a check of the CPU features (it reads `/proc/cpuinfo` on Linux and runs `sysctl -n hw.optional.avx1_0` on macOS, and stops the install with an error on a CPU that Bun cannot run on); no network, no writes. The `scripts`, `bin` and platform packages of `package.json` and the list of files are unchanged. The review of the code owner follows in the pull request. Installed with `just install-opencode` on Windows and in WSL 2; `opencode2 --version` gives 2.6.6 on both, and `opencode2 debug agents` loads the configuration of `poc/try` on both. Spike A needs no feature of 2.6.6 (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc).

### 2026-12-18 12:15:00.000Z - Install scripts off, reviewed postinstall.mjs (6.0010)

The script installs with `--ignore-scripts` and runs `postinstall.mjs` only when its SHA-256 is the one of the reviewed file; it stops when `npm` or `node` in WSL 2 is under `/mnt/` (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010, option B). Tested on 2026-12-18 on Windows and in WSL 2: a reinstall (`--reinstall`, new option) and a fresh install in WSL 2 pass; a changed `postinstall.mjs` and a Windows npm under `/mnt/` stop the script with exit code 1.

### 2026-12-17 11:58:00.000Z - Review of the product owner

Corrected after the review of PR #32 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010 and 7.0020): the official guide for building plugins exists at `opencode.ai/docs/build/plugins` (the 404 was a wrong address); the RPC between the TUI part and the server part is described there. The text on `--allow-scripts` says what is confirmed and names the decided change to `--ignore-scripts`; the dependencies are resolved at install time.

### 2026-12-16 11:25:00.000Z - Created

Research for GitHub issue #31 (feature feat-31-install-opencode-2), requested by Irene on 2026-12-16.
