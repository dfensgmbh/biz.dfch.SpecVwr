#!/usr/bin/env -S uv run --script
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
# SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch

# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""Gate check-reference-docs: the committed test set is complete and correct.

Checks tests/fixtures/reference-docs/ (feat-8):

1. Generates the set again into a temporary folder with the generator of
   feat-8 and the arguments below, and compares docs/ and CASES.md byte
   for byte with the committed files (ACC-006 of feat-8).
2. Lints every doc with `specmgr lint` (the version that .mcp.json pins)
   and compares the result of each file with the column "Lint" of
   CASES.md (one value for the case, or one value for each file;
   feat-49); every generated doc must be valid (ACC-004 of feat-8).

Usage:
  uv run --script scripts/gates/check-reference-docs.py           check
  uv run --script scripts/gates/check-reference-docs.py --update  make the
      set again in place (docs/ and CASES.md; README.md stays)
  uv run --script scripts/gates/check-reference-docs.py --compare-lint CASES FILES FAILED
      compare a given lint result (FILES: all linted files, FAILED: the
      invalid ones, one path per line) with CASES; for test-gates.sh

Needs git and uv (uvx) on the PATH. Exit code 0: no difference; 1: a
difference; 2: a usage or setup error.
"""

from __future__ import annotations

import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

GENERATOR = ".specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py"
FIXTURE = "tests/fixtures/reference-docs"
# The arguments of the committed set; change them only together with --update.
ARGS = ["--total", "130", "--de", "0.1", "--cases", "--seed", "42"]
GENERATED = ("docs", "CASES.md")
BATCH = 150


def repo_root() -> Path:
    out = subprocess.run(["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True, check=True)
    return Path(out.stdout.strip())


def specmgr_version(root: Path) -> str:
    m = re.search(r"biz-dfch-specmgr\[mcp\]==([0-9][0-9.]*[0-9])", (root / ".mcp.json").read_text(encoding="utf-8"))
    if not m:
        sys.exit("check-reference-docs: no pinned specmgr version (==x.y.z) in .mcp.json")
    return m.group(1)


def generate(root: Path, out: Path) -> None:
    env = {**os.environ, "PYTHONUTF8": "1"}
    r = subprocess.run(["uv", "run", "--quiet", "--script", str(root / GENERATOR), str(out), *ARGS],
                       cwd=root, env=env, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        print(r.stdout + r.stderr, file=sys.stderr)
        sys.exit("check-reference-docs: the generator failed")


def files(base: Path) -> dict[str, bytes]:
    result = {}
    for name in GENERATED:
        p = base / name
        items = [p] if p.is_file() else sorted(x for x in p.rglob("*") if x.is_file())
        for x in items:
            result[x.relative_to(base).as_posix()] = x.read_bytes()
    return result


def compare(new: Path, fixture: Path) -> int:
    a, b = files(new), files(fixture)
    diff = sorted(set(a) ^ set(b)) + sorted(k for k in set(a) & set(b) if a[k] != b[k])
    for k in diff:
        state = "missing in the fixture" if k not in b else "not generated" if k not in a else "differs"
        print(f"  {k}: {state}")
    print(f"generated again: {len(a)} files, differences: {len(diff)}")
    return len(diff)


def lint(fixture: Path, version: str) -> int:
    rel, failed = run_lint(fixture, version)
    return compare_lint(["docs/" + r for r in rel], failed, (fixture / "CASES.md").read_text(encoding="utf-8"))


def run_lint(fixture: Path, version: str) -> tuple[list[str], set[str]]:
    """The linted files (relative to docs/) and the files that specmgr lint marks."""
    docs = fixture / "docs"
    paths = sorted(p for p in docs.rglob("*") if p.is_file() and p.suffix in (".md", ".svg") and p != docs / "README.md")
    rel = [p.relative_to(docs).as_posix() for p in paths]
    failed: set[str] = set()
    env = {**os.environ, "PYTHONUTF8": "1"}
    for i in range(0, len(rel), BATCH):
        batch = rel[i:i + BATCH]
        r = subprocess.run(["uvx", "--quiet", "--from", f"biz-dfch-specmgr[cli,mcp]=={version}", "specmgr", "lint", *batch],
                           cwd=docs, env=env, capture_output=True, text=True, encoding="utf-8", errors="replace")
        marked = [m.group(1) for m in (re.match(r"^✗ (\S+)", line) for line in r.stdout.splitlines()) if m]
        # specmgr lint exits with 1 or 2 both for an invalid doc and for an error
        # of the call, so the gate trusts the output only when its summary
        # line agrees with the marked files (review of PR #21, QA 1e1a7781,
        # 7.0010); otherwise it stops with a setup error.
        s = re.search(r"^summary: linted=(\d+) failed=(\d+) skipped=(\d+) layout=(\d+)$", r.stdout, re.MULTILINE)
        if (r.returncode not in (0, 1, 2) or not s
                or int(s[1]) + int(s[3]) + int(s[4]) != len(batch) or int(s[2]) + int(s[4]) != len(marked)):
            print(r.stdout + r.stderr, file=sys.stderr)
            print(f"check-reference-docs: cannot read the result of specmgr lint {version} "
                  f"(exit code {r.returncode}, {len(batch)} files, {len(marked)} marked)", file=sys.stderr)
            sys.exit(2)
        failed.update("docs/" + p.replace("\\", "/") for p in marked)
    return rel, failed


LINT_VALUES = ("valid", "invalid", "not linted")


def expected_lint(cases_md: str) -> dict[str, tuple[str, str]]:
    """path -> (case, expected lint result) from the table of CASES.md.

    The column "Lint" has one value for the whole case, or one value for
    each file, in the order of the column "Files", separated by <br>
    (feat-49: a case with an EN and a DE file is compared per file).
    """
    expected: dict[str, tuple[str, str]] = {}
    for row in cases_md.splitlines():
        cols = [c.strip() for c in row.split("|")]
        if len(cols) <= 6:
            continue
        values = [v.strip() for v in cols[5].split("<br>")]
        if not all(v in LINT_VALUES for v in values):
            continue
        paths = re.findall(r"`([^`]+)`", cols[6])
        if len(values) == 1:
            values = values * len(paths)
        if len(values) != len(paths):
            sys.exit(f"check-reference-docs: case {cols[1]}: {len(values)} lint values for {len(paths)} files in CASES.md")
        for p, v in zip(paths, values):
            expected[p] = (cols[1], v)
    return expected


def compare_lint(paths: list[str], failed: set[str], cases_md: str) -> int:
    """Compare the lint result of each file with CASES.md; return the number of differences.

    paths are all linted files (docs/...); failed are the files that specmgr
    lint marks as invalid. A file that is in no case must be valid.
    """
    expected = expected_lint(cases_md)
    bad = []
    cases = set()
    for path in sorted(paths):
        case, exp = expected.get(path, ("generated", "valid"))
        if case != "generated":
            cases.add(case)
        got = "invalid" if path in failed else "valid"
        if exp != "not linted" and exp != got:
            bad.append((case, path, exp, got))
    for c, p, e, g in bad:
        print(f"  {c}: {p}: expected {e}, specmgr lint says {g}")
    print(f"linted: {len(paths)} files, {len(cases)} cases, differences: {len(bad)}")
    return len(bad)


def main() -> int:
    if sys.argv[1:2] == ["--compare-lint"]:
        # For test-gates.sh: compare a given lint result with a CASES.md,
        # without the generator and without specmgr.
        if len(sys.argv) != 5:
            print(__doc__, file=sys.stderr)
            return 2
        cases_md, files_txt, failed_txt = (Path(a) for a in sys.argv[2:5])
        lines = lambda p: [x.strip() for x in p.read_text(encoding="utf-8").splitlines() if x.strip()]
        return 1 if compare_lint(lines(files_txt), set(lines(failed_txt)), cases_md.read_text(encoding="utf-8")) else 0
    update = sys.argv[1:] == ["--update"]
    if sys.argv[1:] and not update:
        print(__doc__, file=sys.stderr)
        return 2
    root = repo_root()
    fixture = root / FIXTURE
    version = specmgr_version(root)
    with tempfile.TemporaryDirectory() as tmp:
        new = Path(tmp) / "set"
        generate(root, new)
        if update:
            for name in GENERATED:
                target = fixture / name
                if target.is_dir():
                    shutil.rmtree(target)
                elif target.exists():
                    target.unlink()
                shutil.move(str(new / name), str(target))
            print(f"made again: {fixture / 'docs'} and {fixture / 'CASES.md'}")
            return 0
        diffs = compare(new, fixture)
    diffs += lint(fixture, version)
    return 1 if diffs else 0


if __name__ == "__main__":
    sys.exit(main())
