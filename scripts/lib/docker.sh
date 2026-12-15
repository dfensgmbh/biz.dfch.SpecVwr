# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# Shared by the scripts that run a pinned container (source it, do not
# run it). Finds Docker and sets:
#
#   docker     array with the command: (docker), or (wsl.exe -- docker)
#              from Git Bash on Windows with Docker Engine in WSL 2;
#              empty when no Docker is found
#   host_path  function: host_path DIR prints DIR as the Docker daemon
#              sees it (a WSL path when Docker runs in WSL), for -v
#
# Git Bash must not change the arguments for wsl.exe into Windows paths.
export MSYS_NO_PATHCONV=1

docker=()
if command -v docker >/dev/null && docker info >/dev/null 2>&1; then
  docker=(docker)
elif command -v wsl.exe >/dev/null && wsl.exe -- docker info >/dev/null 2>&1; then
  docker=(wsl.exe -- docker)
fi

host_path() {
  if [ "${docker[0]:-}" = wsl.exe ]; then
    wsl.exe -- wslpath -a "$(cd "$1" && pwd -W)" | tr -d '\r'
  else
    (cd "$1" && pwd)
  fi
}
