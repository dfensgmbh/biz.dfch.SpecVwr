# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
# SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch

# The one entry point for the gates, locally and in CI. Each CI job runs
# one recipe of this file (QA 850d1d09-40af-480b-b716-33295a157159,
# 7.0010). The gate scripts are in scripts/gates/.
#
# Install just once: uv tool install rust-just==1.59.0 (see README).

set shell := ["bash", "-euo", "pipefail", "-c"]

# List the recipes.
default:
    @just --list

# Lints the tracked Markdown files under docs/, the svg documents in
# docs/svg/ and the feature plans with the specmgr version that .mcp.json
# pins.

# Gate: every tracked specmgr document is valid (specmgr lint).
validate:
    scripts/gates/validate.sh

# Runs the commit-msg hooks of .pre-commit-config.yaml on each commit of
# the range: Conventional Commits with the feature id as scope, and no
# Co-authored-by trailer for Claude.

# Gate: the commit messages in the range follow the rules of AGENTS.md.
commit-check range="origin/dev..HEAD":
    scripts/gates/check-commit-messages.sh "{{ range }}"

# Renders each PlantUML block in the pinned container and compares the
# result with the SVG in docs/img/; also fails on an orphaned SVG.

# Gate: the diagram SVGs are complete and up to date.
diagrams:
    scripts/render-diagrams.sh --check

# Render the diagrams again and remove orphaned SVGs (not a gate).
render-diagrams:
    scripts/render-diagrams.sh

# Counts the open tasks of the project plan (P0 to P3) for the week,
# writes the row into docs/data/burndown.csv and the chart into each
# report with burndown markers, and renders the SVGs. The plan is read
# at the end of the week on rev, by default origin/dev, where the work
# units are merged (review of PR #18, 2026-12-17); rev="" reads the plan
# in the working tree.

# Burndown: add the value of a week and update the charts (not a gate).
burndown week rev="origin/dev":
    uv run --script scripts/burndown.py add --week "{{ week }}" --rev "{{ rev }}"
    uv run --script scripts/burndown.py chart
    scripts/render-diagrams.sh

# Builds each burndown chart again from docs/data/burndown.csv and
# compares it with the report; no git history, no network.

# Gate: the burndown charts in the reports agree with the data file.
burndown-check:
    uv run --script scripts/burndown.py check

# Test: the unit tests of scripts/burndown.py.
test-burndown:
    uv run --no-project --python ">=3.12" python -B -m unittest discover -s scripts/tests

# Each `uses:` in .github/workflows/ has a full commit SHA and a version
# comment; a container action needs a digest.

# Gate: each action in the workflows is pinned to a commit SHA.
check-pins:
    scripts/gates/check-pins.sh

# Checks scripts/, .github/, .specmgr/feat/*/bin/ and the justfile.

# Gate: no script runs a command with sudo.
check-sudo:
    scripts/gates/check-sudo.sh

# actionlint (with shellcheck) in a pinned container without network.

# Gate: the workflows have no syntax, expression or shell errors.
check-workflows:
    scripts/gates/check-workflows.sh

# zizmor, offline: template injection, permissions, credentials.

# Gate: the workflows have no security findings.
workflow-scan:
    scripts/gates/workflow-scan.sh

# gitleaks over the whole git history, in a pinned container without
# network; findings are redacted.

# Gate: no secret in the git history.
secret-scan:
    scripts/gates/secret-scan.sh

# reuse lint (reuse 6.3.0, pinned in the script): each file has its
# copyright and licence (REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319).

# Gate: the repository complies with the REUSE Specification 3.3.
reuse-lint:
    scripts/gates/reuse-lint.sh

# Generates tests/fixtures/reference-docs/ again and compares it byte for
# byte with the committed files; lints each case and compares the result
# with the column "Lint" of CASES.md (feat-8).

# Gate: the committed test set is complete and correct.
check-reference-docs:
    uv run --quiet --script scripts/gates/check-reference-docs.py

# Make tests/fixtures/reference-docs/ again after a change of the
# generator (not a gate); check the diff before the commit.
reference-docs:
    uv run --quiet --script scripts/gates/check-reference-docs.py --update

# The code gates of P2 (task 24 of the project plan, feat-144) for the
# TypeScript code in poc/specvwr-poc. The tools are devDependencies with
# exact versions in poc/specvwr-poc/package-lock.json (REQ
# 0eeae506-a7e9-4f41-8bf7-141aaa21c024); `npm ci --ignore-scripts`
# installs them without install scripts.
#
# The minimum line coverage of test-poc. 0 = report only, until P2; set
# it to 99 at the start of P2 (REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c).
coverage_lines := "0"

# Install the pinned tools of poc/specvwr-poc (not a gate).
poc-install:
    cd poc/specvwr-poc && npm ci --ignore-scripts --no-audit --no-fund

# Gate: the TypeScript code of poc/specvwr-poc has no type errors.
typecheck: poc-install
    cd poc/specvwr-poc && npx --no-install tsc -p tsconfig.json

# Node counts only the files that the tests load: a file without a test
# is not in the report.

# tui.tsx is not counted: it only draws with OpenTUI inside OpenCode and is
# rendered and tested end-to-end with tui-test (test concept TXT 1267bd9e,
# point 3); its logic is in tested modules (feat-144, task 100.140).

# Gate: the unit tests of poc/specvwr-poc pass, with the line coverage.
test-poc: poc-install
    cd poc/specvwr-poc && node --test --experimental-test-coverage --test-coverage-include='src/**' --test-coverage-exclude='src/**/*.test.ts' --test-coverage-exclude='src/tui.tsx' --test-coverage-lines={{ coverage_lines }} src/*.test.ts

# oxlint (exact devDependency, package-lock.json) with the rules of
# poc/specvwr-poc/.oxlintrc.json, which follow the one TypeScript lint
# config of biz.dfch.SpecMgrDemo (the oxlint config of its react-pipeline-viz
# spike, without the react plugin): the plugins typescript and oxc and the
# category correctness, here as errors. --deny-warnings: a warning stops
# the gate too, as in the lint gate of SpecMgrDemo (Spectral with
# --fail-severity warn). JSON cannot hold a comment, so the reasons are here:
# the override for tui.tsx (view.ts after PR #132) turns off
# no-control-regex and no-useless-escape, because clean() must match
# control characters on purpose (question 5 of TXT 6eeeb7ec); the code
# stays unchanged until PR #132 is merged (feat-144, task 100.150).

# Gate: the TypeScript code of poc/specvwr-poc has no lint findings.
lint-poc: poc-install
    cd poc/specvwr-poc && npx --no-install oxlint --config .oxlintrc.json --deny-warnings src

# The same code gates for the product code in plugin/ (task 26 of the
# project plan, feat-153): one npm package with the TUI part and the
# server part (realisation concept TXT f66c44fd, module organisation).
# The product code has the 99 % line coverage from its first line (REQ
# 5d94e14a-5632-4d7b-ad14-eb27b06bf24c); the rules of the lint are those
# of lint-poc, without an override.

# Install the pinned tools of plugin/ (not a gate).
plugin-install:
    cd plugin && npm ci --ignore-scripts --no-audit --no-fund

# Gate: the TypeScript code of plugin/ has no type errors.
typecheck-plugin: plugin-install
    cd plugin && npx --no-install tsc -p tsconfig.json

# Gate: the unit tests of plugin/ pass, with at least 99 % line coverage.
test-plugin: plugin-install
    cd plugin && node --test --experimental-test-coverage --test-coverage-include='src/**' --test-coverage-exclude='src/**/*.test.ts' --test-coverage-lines=99 'src/**/*.test.ts'

# Gate: the TypeScript code of plugin/ has no lint findings.
lint-plugin: plugin-install
    cd plugin && npx --no-install oxlint --config .oxlintrc.json --deny-warnings src

# Runs the own gates (check-pins, check-sudo, commit-check) on the good
# and bad examples in scripts/gates/fixtures/.

# Test: each own gate passes on good and fails on bad examples.
test-gates:
    scripts/gates/test-gates.sh

# Tools for the development workstation (not gates).

# OpenCode 2 (@opencode/cli) in the pinned version of the script, on
# Windows and in WSL 2; keeps OpenCode 1 in WSL 2 (feat-31). Add --check
# to change nothing, --no-wsl to skip WSL 2.

# Install OpenCode 2 (not a gate).
install-opencode *args:
    scripts/install-opencode.sh {{ args }}
