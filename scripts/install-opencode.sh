#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Install OpenCode 2 (npm package @opencode/cli, with its terminal UI) in
# the pinned version below, on the development workstation (Windows, Git
# Bash) and on the Linux test machine (WSL 2). Feature
# feat-31-install-opencode-2; the research is in TXT
# 5830083d-28ff-4b1e-a2de-262646870225.
#
# Usage:
#   scripts/install-opencode.sh           install where it is missing or
#                                         has another version
#   scripts/install-opencode.sh --check   change nothing; exit 1 when the
#                                         pinned version is not installed
#   --reinstall                           install again, also when the
#                                         pinned version is installed
#   --no-wsl                              on Windows: do not run in WSL 2
#
# On Windows, the script installs with `npm install -g` (into
# %APPDATA%\npm, no administrator rights) and then runs itself in WSL 2
# through wsl.exe, if WSL is installed. Each run does nothing where the
# pinned version is already installed.
#
# On Linux, the global npm prefix (/usr/local) needs sudo, which the gate
# check-sudo does not permit. The script installs into
# ~/.local/opt/opencode-<version> and links only `opencode2` into
# ~/.local/bin. The command `opencode` is not touched: in WSL 2 it stays
# OpenCode 1.19.4 in ~/.opencode/bin (decided by Irene, 2026-12-16).
#
# Never use the official install script (opencode.ai/v2/install): it
# installs to ~/.opencode/bin and replaces OpenCode 1. Never install the
# npm package `opencode2`: it is a security placeholder, not OpenCode.
#
# The package has a postinstall script (postinstall.mjs, reviewed on
# 2026-12-16 for 2.5.1 and on 2026-12-21 for 2.6.6): it links the binary
# of the platform package (for example @opencode/cli-windows-arm64) to
# bin/ and, if that fails, installs the pinned platform package. npm
# installs with --ignore-scripts, so no install script of any package
# runs. Then the script runs postinstall.mjs itself, but only when its
# SHA-256 is the one of the reviewed file
# (POSTINSTALL_SHA256). Decided by the product owner on 2026-12-17 (QA
# 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010, option B).
#
# In WSL 2, the Windows PATH is on the PATH; the script stops when npm or
# node is a Windows program under /mnt/ (6.0010).
#
# To update OpenCode, change OPENCODE_VERSION in a pull request, review
# the postinstall.mjs of the new version and change POSTINSTALL_SHA256.

set -euo pipefail

readonly OPENCODE_PACKAGE="@opencode/cli"
readonly OPENCODE_VERSION="2.6.6"
# SHA-256 of the postinstall.mjs of OPENCODE_VERSION, reviewed on 2026-12-21
# (the file of 2.5.1, reviewed on 2026-12-16, plus a check of the CPU
# features; GitHub issue #69).
readonly POSTINSTALL_SHA256="0b0d2e4f6f7b06de3652a27f7fdd0e653e6f4e252c65c9a0374e90c327ac4943"

mode="install"
run_wsl=1
reinstall=0
for arg in "$@"; do
    case "$arg" in
        --check) mode="check" ;;
        --reinstall) reinstall=1 ;;
        --no-wsl) run_wsl=0 ;;
        -h | --help)
            sed -n '5,49p' "$0" | sed 's/^# \{0,1\}//'
            exit 0
            ;;
        *)
            echo "install-opencode: unknown option: $arg" >&2
            exit 2
            ;;
    esac
done

log() { echo "install-opencode [$platform]: $*"; }

# Print the version that a command reports, or nothing.
installed_version() {
    local cmd="$1"
    command -v "$cmd" > /dev/null 2>&1 || return 0
    "$cmd" --version 2> /dev/null | grep -Eo '[0-9]+\.[0-9]+\.[0-9]+' | head -n 1 || true
}

# The opencode2 that this script installs. On Linux, the path is fixed:
# WSL 2 also puts the Windows PATH on its PATH, and `command -v` would
# find the Windows opencode2 under /mnt/c.
target() {
    if [[ "$platform" == "linux" ]]; then
        echo "$HOME/.local/bin/opencode2"
    else
        echo "opencode2"
    fi
}

# Exit 0 when the opencode2 of target() reports the pinned version, else
# print the state and return 1.
check_version() {
    local found
    found="$(installed_version "$(target)")"
    if [[ "$found" == "$OPENCODE_VERSION" ]]; then
        log "opencode2 $found is installed ($(command -v "$(target)"))"
        return 0
    fi
    log "opencode2 ${found:-is not installed}; expected $OPENCODE_VERSION"
    return 1
}

# Run the postinstall.mjs of the package in folder $1, but only when it is
# the reviewed file.
run_postinstall() {
    local file="$1/postinstall.mjs"
    local sum
    [[ -f "$file" ]] || {
        log "postinstall.mjs not found in $1"
        return 1
    }
    sum="$(sha256sum "$file" | cut -d ' ' -f 1)"
    sum="${sum#\\}"
    if [[ "$sum" != "$POSTINSTALL_SHA256" ]]; then
        log "postinstall.mjs is not the reviewed file (SHA-256 $sum); not run"
        return 1
    fi
    log "running the reviewed postinstall.mjs"
    (cd "$1" && node ./postinstall.mjs)
}

install_windows() {
    npm install -g --no-fund --no-audit --ignore-scripts \
        "$OPENCODE_PACKAGE@$OPENCODE_VERSION" || return 1
    run_postinstall "$(npm root -g)/$OPENCODE_PACKAGE"
}

install_linux() {
    local prefix="$HOME/.local/opt/opencode-$OPENCODE_VERSION"
    local bin_dir="$HOME/.local/bin"
    mkdir -p "$prefix" "$bin_dir"
    npm install --prefix "$prefix" --no-fund --no-audit --no-save \
        --ignore-scripts "$OPENCODE_PACKAGE@$OPENCODE_VERSION" || return 1
    run_postinstall "$prefix/node_modules/$OPENCODE_PACKAGE" || return 1
    ln -sfn "$prefix/node_modules/.bin/opencode2" "$bin_dir/opencode2"
    case ":$PATH:" in
        *":$bin_dir:"*) ;;
        *)
            export PATH="$bin_dir:$PATH"
            log "note: $bin_dir is not on the PATH of this shell; Ubuntu adds it at the next login (~/.profile)"
            ;;
    esac
}

case "$(uname -s)" in
    MINGW* | MSYS* | CYGWIN*) platform="windows" ;;
    Linux) platform="linux" ;;
    *)
        echo "install-opencode: unsupported platform: $(uname -s)" >&2
        exit 2
        ;;
esac

for tool in npm node; do
    tool_path="$(command -v "$tool" 2> /dev/null || true)"
    if [[ -z "$tool_path" ]]; then
        log "$tool is not installed; install Node.js first"
        exit 1
    fi
    # In WSL 2, an npm or node under /mnt/ is the Windows one (6.0010).
    if [[ "$platform" == "linux" && "$tool_path" == /mnt/* ]]; then
        log "$tool is the Windows program $tool_path; install Node.js in WSL 2"
        exit 1
    fi
done

status=0
if [[ "$reinstall" -eq 1 && "$mode" == "install" ]] || ! check_version; then
    if [[ "$mode" == "check" ]]; then
        status=1
    else
        log "installing $OPENCODE_PACKAGE@$OPENCODE_VERSION"
        "install_$platform" || status=1
        hash -r
        check_version || status=1
    fi
fi

if [[ "$platform" == "linux" ]]; then
    # OpenCode 1 is on the PATH only in an interactive shell (~/.bashrc),
    # so ask the file directly.
    v1_bin="$HOME/.opencode/bin/opencode"
    v1=""
    [[ -x "$v1_bin" ]] && v1="$(installed_version "$v1_bin")"
    log "opencode in ~/.opencode/bin (not touched): ${v1:-not installed}"
fi

if [[ "$platform" == "windows" && "$run_wsl" -eq 1 ]]; then
    if command -v wsl.exe > /dev/null 2>&1; then
        script_win="$(cygpath -w "$(cd "$(dirname "$0")" && pwd)/$(basename "$0")")"
        args=()
        [[ "$mode" == "check" ]] && args+=(--check)
        [[ "$reinstall" -eq 1 ]] && args+=(--reinstall)
        # A login shell, so that ~/.profile sets the PATH as in a terminal.
        # The `|| status=1` keeps the Windows result when WSL fails.
        MSYS_NO_PATHCONV=1 wsl.exe -e bash -lc \
            'script="$(wslpath -u "$1")"; shift; bash "$script" "$@"' \
            bash "$script_win" "${args[@]}" || status=1
    else
        log "wsl.exe not found; WSL 2 skipped"
    fi
fi

exit "$status"
