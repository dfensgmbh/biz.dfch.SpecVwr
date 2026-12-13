# biz.dfch.SpecVwr
OpenCode plugin that shows biz.dfch.SpecMgr artifacts

## Project

SpecVwr (Spec Viewer) is an OpenCode plugin that shows specmgr artifacts (GOL, REQ, UC, DEC, RSK, TSK …) in a spreadsheet-like table. A cell is clickable when an artifact refers to another artifact and opens the connected artifact. The first version is read-only. The project is the main example for the Informatikerin EFZ validation procedure (application development). Requirements and decisions are managed with specmgr (`.mcp.json`). The use of AI tools is logged in a local specmgr document, "AI Usage in the SpecVwr Project", which is not part of the repository.

## Prerequisites

- uv and uvx: start the specmgr and ASD-STE100 MCP servers (`.mcp.json`).
- pre-commit 4.7.0: `uv tool install pre-commit==4.7.0`, then
  `pre-commit install` once per clone (AGENTS.md).
- Java and PlantUML 1.2026.10: `scripts/render-diagrams.sh` renders the
  diagrams locally. Set `SPECMGR_PLANTUML_JAR` to the path of
  `plantuml.jar`. The SVGs in `docs/img/` are made with PlantUML
  1.2026.10; another version gives other SVGs, and
  `scripts/render-diagrams.sh --check` then fails.

## Contributing

Read [AGENTS.md](AGENTS.md) for the Git workflow, the commit and review
rules, and the project conventions.
