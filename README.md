# biz.dfch.SpecVwr
OpenCode plugin that shows biz.dfch.SpecMgr artifacts

## Project

SpecVwr (Spec Viewer) is an OpenCode plugin that shows specmgr artifacts (GOL, REQ, UC, DEC, RSK, TSK …) in a spreadsheet-like table. A cell is clickable when an artifact refers to another artifact and opens the connected artifact. The first version is read-only. The project is the main example for the Informatikerin EFZ validation procedure (application development). Requirements and decisions are managed with specmgr (`.mcp.json`). The use of AI tools is logged in a local specmgr document, "AI Usage in the SpecVwr Project", which is not part of the repository.

## Prerequisites

- uv and uvx: start the specmgr and ASD-STE100 MCP servers (`.mcp.json`).
- pre-commit 4.7.0: `uv tool install pre-commit==4.7.0`, then
  `pre-commit install` once per clone (AGENTS.md).
- just 1.59.0: `uv tool install rust-just==1.59.0`. `just` lists the
  gates; each gate is one recipe of the `justfile`, locally and in CI.
- reuse 6.3.0: the gate `just reuse-lint` runs it with uvx (no
  install). Each source code file starts with an SPDX header (REQ
  c123cdb2-e89f-410a-9bc6-5a58ea25c319); other files are annotated in
  `REUSE.toml`.
- Docker: `scripts/render-diagrams.sh` renders the diagrams locally in
  the pinned container image `plantuml/plantuml:1.2026.10` (without
  network). On Windows, the script calls Docker Engine in WSL 2 through
  `wsl.exe` from Git Bash. The image fixes PlantUML, Java and the fonts,
  so the SVGs in `docs/img/` are the same on every computer and
  `scripts/render-diagrams.sh --check` can compare them.
- Fallback without Docker: Java and `SPECMGR_PLANTUML_JAR` (path to
  `plantuml.jar`, PlantUML 1.2026.10). Other fonts give other SVGs, so
  `--check` then fails.
- The export of the architecture views
  (`scripts/export-architecture-view.sh`) needs Docker: it runs the
  Structurizr CLI and PlantUML in pinned container images without
  network. It has no fallback without Docker.

## Contributing

Read [AGENTS.md](AGENTS.md) for the Git workflow, the commit and review
rules, and the project conventions.
