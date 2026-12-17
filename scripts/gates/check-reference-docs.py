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
   and compares the result of each case with the column "Lint" of
   CASES.md; every generated doc must be valid (ACC-004 of feat-8).

Usage:
  uv run --script scripts/gates/check-reference-docs.py           check
  uv run --script scripts/gates/check-reference-docs.py --update  make the
      set again in place (docs/ and CASES.md; README.md stays)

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

    expected: dict[str, tuple[str, str]] = {}  # path -> (case, lint)
    for row in (fixture / "CASES.md").read_text(encoding="utf-8").splitlines():
        cols = [c.strip() for c in row.split("|")]
        if len(cols) > 6 and cols[5] in ("valid", "invalid", "not linted"):
            for p in re.findall(r"`([^`]+)`", cols[6]):
                expected[p] = (cols[1], cols[5])

    result: dict[str, list[str]] = {}  # case -> [expected, got]
    for r in rel:
        path = "docs/" + r
        case, exp = expected.get(path, ("generated: " + path, "valid"))
        got = result.setdefault(case, [exp, "valid"])
        if path in failed:
            got[1] = "invalid"
    bad = [(c, e, g) for c, (e, g) in sorted(result.items()) if e != "not linted" and e != g]
    for c, e, g in bad:
        print(f"  {c}: expected {e}, specmgr lint says {g}")
    cases = sum(1 for c in result if not c.startswith("generated: "))
    print(f"linted: {len(rel)} files, {cases} cases, differences: {len(bad)}")
    return len(bad)


def main() -> int:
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
