---
classification: null
created: '2026-12-23T14:31:19.714+01:00'
id: feat-94-commit-msg-hooks
status: done
type: feat
updated: '2026-12-25T14:49:22.266+01:00'
version: 1.0.0
---

# Feature: Commit-msg Hooks Enforce the Feature Id as Scope and Block Claude Attribution

## Plan

### Overview

The commit-msg hooks in `.pre-commit-config.yaml` do not enforce the rules of AGENTS.md. The hook `conventional-commit` accepts a subject without a scope, although every commit has its feature id as scope since 2026-12-15 (decided by the product owner; this replaces the commits without a scope of QA 850d1d09, 0.0140). The hook `no-claude-co-author` blocks only `Co-authored-by:` directly followed by `claude`, and no hook blocks the "Generated with" line. The test fixtures expect a subject without a scope to pass. Found in the review of the repository on 2026-12-23. GitHub issue #94.

### Requirements

- REQ-001: The hook `conventional-commit` rejects a subject without a scope; the scope is `feat-<NNN>` (AGENTS.md).
- REQ-002: The hook `no-claude-co-author` rejects a `Co-authored-by` trailer that names Claude or Anthropic anywhere in its value, in any upper and lower case; other co-authors and other mentions (for example CLAUDE.md) stay allowed.
- REQ-003: A new hook rejects a "Generated with" line that names Claude or Anthropic; other "Generated with" lines stay allowed.
- REQ-004: `just test-gates` has a good and a bad example for each rule of REQ-001 to REQ-003.

### Acceptance Criteria

- [ ] ACC-001: `docs: x` fails; `docs(feat-14): x` passes.
- [ ] ACC-002: The trailer and "Generated with" examples of REQ-002 and REQ-003 fail; the allowed examples pass.
- [ ] ACC-003: The gates pass (`just test-gates`, `just commit-check`, `just validate`, `just reuse-lint`). CI checks only the new commits of a pull request or a push; three older commits on `dev` have no scope (aabf1bc and 03498c5 of 2026-12-12, 003f9fd of 2026-12-17) and are not checked again.
- [ ] ACC-004: The code owner has approved the pull request; it closes #94.

### Scope

#### Included

- `.pre-commit-config.yaml`: the hooks and their comments.
- `scripts/gates/fixtures/`: the examples for the subjects and the trailers; `scripts/gates/test-gates.sh`.
- `AGENTS.md`: the sentence on what the hooks block.

#### Explicitly Out Of Scope

- The CI concurrency (issue #95).
- Merge commits, which `check-commit-messages.sh` skips.
- The other findings of the review of 2026-12-23.

### Dependencies

#### Depends On

- None.

#### Blocks

- None.

### Design Notes

- The hooks are `pygrep` hooks; the trailer and "Generated with" hooks check each line with `--ignore-case`. Word boundaries keep names such as "Claudette" allowed.
- A change to the gate scripts and to AGENTS.md needs the review of the code owner (`.github/CODEOWNERS`).
- The hook allows no exception. The product owner granted one commit without a scope on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0140; commit 003f9fd) and wrote "no further exceptions for W52" on PR #18; with this hook, another exception would need a change of the hook. The product owner decides in the review of PR #96 whether that is wanted.
- The hook checks only what is decided: the scope `feat-<NNN>` with a number. A rule against `feat-0` or leading zeros is not decided (the example of the maintainer in QA 850d1d09-40af-480b-b716-33295a157159, 0.0140, is `feat-001`) and was taken out again on 2026-12-24.

### Task List

#### Phase 100: Hooks and tests

- [x] Task 100.100: Make the scope required in the hook `conventional-commit` and correct its comment. Done on 2026-12-23.
- [x] Task 100.110: Widen the hook `no-claude-co-author` and add a hook for the "Generated with" line (`no-claude-generated-with`). Done on 2026-12-23.
- [x] Task 100.120: Update the examples in `scripts/gates/fixtures/` (`commit-messages.txt`, new `commit-trailers.txt`) and `scripts/gates/test-gates.sh`; update AGENTS.md. Done on 2026-12-23.

#### Phase 200: Pull request

- [x] Task 200.100: Run the gates, commit, push and open the pull request (closes #94). Done on 2026-12-23: commit 5cac8a4, PR #96.

## Progress

### Current Status

**As of 2026-12-25**: Done. The pull request #96 (merge commit 37fd9cc, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #94 is closed. Status set to `done` in feat-123 (GitHub issue #123).

**As of 2026-12-24**: All tasks done; PR #96 with the product owner as reviewer (code owner). The rule against `feat-0` and leading zeros is taken out; the PR asks the product owner whether the hook may rule out exceptions. Next: the review of the product owner (ACC-004); then set this feature to `done`.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-25 13:49:00.000Z - Done

Pull request #96 (merge commit 37fd9cc, 2026-12-25) was approved by the product owner (`dfch`) and merged; issue #94 is closed. The status is `done` (feat-123, GitHub issue #123).

#### 2026-12-24 18:35:00.000Z - Earlier decisions of the product owner

A check of the units of the review against the earlier decisions found two points in this unit. The rule against `feat-0` and leading zeros was not decided (the maintainer's example in QA 850d1d09, 0.0140, is `feat-001`); it is taken out of the hook and the examples. The hook rules out an exception such as the one the product owner granted on 2026-12-17 (QA 1e1a7781, 0.0140); the hook comment and the Design Notes say so, and the product owner decides in the review of PR #96.

#### 2026-12-23 19:25:00.000Z - PR #96

Committed (5cac8a4) and pushed with Irene's permission; PR #96 opened with the product owner as reviewer.

#### 2026-12-23 13:40:00.000Z - Hooks and tests

The scope is required (`\(feat-[1-9][0-9]*\)`); `docs: x`, `feat-0` and `feat-007` fail. The hook `no-claude-co-author` rejects a trailer that names Claude or Anthropic anywhere in its value; the new hook `no-claude-generated-with` rejects a "Generated with" line that names Claude or Anthropic. The body lines are examples in the new file `scripts/gates/fixtures/commit-trailers.txt`, each below a good subject, so that a bad body line no longer fails only because of the subject. AGENTS.md names the new rule. On `dev`, three older commits have no scope (aabf1bc, 03498c5, 003f9fd); CI does not check them again.

#### 2026-12-23 13:31:00.000Z - Created

Work unit created: GitHub issue #94, this feature, the branch from `origin/dev`. Found in the review of the repository on 2026-12-23, which Irene asked for.
