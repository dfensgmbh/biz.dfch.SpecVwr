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
# 2026-12-16): it links the binary of the platform package (for example
# @opencode/cli-windows-arm64) to bin/ and, if that fails, installs the
# pinned platform package. npm 11 warns about install scripts that are
# not allowed; the script allows them for @opencode/cli only.
#
# To update OpenCode, change OPENCODE_VERSION in a pull request.

set -euo pipefail

readonly OPENCODE_PACKAGE="@opencode/cli"
readonly OPENCODE_VERSION="2.5.1"

mode="install"
run_wsl=1
for arg in "$@"; do
    case "$arg" in
        --check) mode="check" ;;
        --no-wsl) run_wsl=0 ;;
        -h | --help)
            sed -n '5,38p' "$0" | sed 's/^# \{0,1\}//'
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

install_windows() {
    npm install -g --no-fund --no-audit --allow-scripts="$OPENCODE_PACKAGE" \
        "$OPENCODE_PACKAGE@$OPENCODE_VERSION"
}

install_linux() {
    local prefix="$HOME/.local/opt/opencode-$OPENCODE_VERSION"
    local bin_dir="$HOME/.local/bin"
    mkdir -p "$prefix" "$bin_dir"
    npm install --prefix "$prefix" --no-fund --no-audit --no-save \
        --allow-scripts="$OPENCODE_PACKAGE" "$OPENCODE_PACKAGE@$OPENCODE_VERSION"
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

command -v npm > /dev/null 2>&1 || {
    log "npm is not installed; install Node.js first"
    exit 1
}

status=0
if ! check_version; then
    if [[ "$mode" == "check" ]]; then
        status=1
    else
        log "installing $OPENCODE_PACKAGE@$OPENCODE_VERSION"
        "install_$platform"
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
