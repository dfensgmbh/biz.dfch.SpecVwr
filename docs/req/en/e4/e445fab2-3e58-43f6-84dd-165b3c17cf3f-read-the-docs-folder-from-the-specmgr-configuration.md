---
classification: null
created: '2026-11-30T20:09:56.053+01:00'
id: e445fab2-3e58-43f6-84dd-165b3c17cf3f
status: draft
type: req
updated: '2026-12-20T21:47:27.752+01:00'
version: 1.0.0
---

# Read the Docs Folder From the SpecMgr Configuration

SpecVwr MUST read the docs from the folder in the variable SPECMGR_DOCS_DIR of the .env file, and MUST use the folder "docs" when the variable is not set.

## Description

SpecVwr uses the same configuration and the same default as SpecMgr.

## Characteristics

1. Compatibility

## Level

SRS

## Priority

10

## Tags

- configuration
- interfaces

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 3.0010 and 3.0050 (maintainer)

## Related Artifacts

### Decisions

- DEC d2b567df-ca4d-499b-b1c5-b9420659df25: How SpecVwr Reads the SpecMgr Docs
- DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a: Do Not Support ADRs and FEATs in the First Version

## Notes

2026-12-20: decided by the product owner in the review of PR #72, after
a check of the source of specmgr 0.40.0 (`cli.py`, `_doc_paths.py`) and
OpenCode 2.5.1 (`packages/core/src/mcp/client.ts`, `mcp/stdio.ts`).
SpecVwr finds the docs folder in this order, as SpecMgr does when
OpenCode starts it:

1. `SPECMGR_DOCS_DIR` from the environment, when it is set (specmgr does
   not override a set variable with the .env file).
2. Else `SPECMGR_DOCS_DIR` from the first .env file found upward from the
   location directory of OpenCode (the folder that OpenCode opened; it is
   the working directory that OpenCode gives a local MCP server).
3. Else `docs`. A relative folder is resolved against the location
   directory.

SpecVwr has no plugin option for the docs folder, so that it reads the
folder that SpecMgr writes; it does not take the folder from the SpecMgr
MCP server either (spike A, TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc).

Known limits, accepted by the product owner: SpecVwr reads another folder
than SpecMgr (a) when the MCP config of OpenCode gives the SpecMgr server
its own `cwd` or `SPECMGR_DOCS_DIR` in `environment`, and (b) when a .env
file lies above the installed specmgr package (for example `~/.env` with
`uvx`), because specmgr 0.40.0 searches upward from its own package
folder first and from its working directory only then
(dfch/biz.dfch.SpecMgr#313).
