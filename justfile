# The one entry point for the gates, locally and in CI. Each CI job runs
# one recipe of this file (QA 850d1d09-40af-480b-b716-33295a157159,
# 7.0010). The gate scripts are in scripts/gates/.
#
# Install just once: uv tool install rust-just==1.59.0 (see README).

set shell := ["bash", "-euo", "pipefail", "-c"]

# List the recipes.
default:
    @just --list

# Gate: every tracked specmgr document is valid (specmgr lint).
validate:
    scripts/gates/validate.sh

# Gate: each commit in the range follows Conventional Commits with the
# feature id as scope and has no Co-authored-by trailer for Claude (the
# commit-msg hooks of .pre-commit-config.yaml).
commit-check range="origin/dev..HEAD":
    scripts/gates/check-commit-messages.sh "{{ range }}"
