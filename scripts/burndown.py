#!/usr/bin/env -S uv run --script
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""Burndown chart of the project plan for the weekly reports.

The values are in docs/data/burndown.csv, one row for each week. The
chart is a PlantUML block (@startchart) between two markers in a weekly
report:

  <!-- burndown:start 2026-W51 -->
  ... written by this script, do not edit ...
  <!-- burndown:end -->

The week in the start marker is the week of the report: the chart shows
the rows up to that week, so the chart of an old report does not change
when a new week is added. Put the markers into a report once with the
specmgr tool; the script writes only between them. The SVG comes from
scripts/render-diagrams.sh.

What is counted (decided by the project lead on 2026-12-15, W51 report):
the open tasks (`- [ ] Task <n> (<phase>; ...`) of the project plan TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3, without the tasks whose phase
includes P4 (they end after the release). The phase is read from the
plan of each week. The ideal line goes from the first value to 0 in the
week of release 1.0.0 (2027-02-20, 2027-W07).

Usage:
  uv run --script scripts/burndown.py add --week 2026-W51 [--rev REF]
  uv run --script scripts/burndown.py chart
  uv run --script scripts/burndown.py check

  add    count the open tasks and write the row of the week (a row of
         the same week is replaced). With --rev: the plan as it was at
         the end of the week (Sunday 23:59:59 +01:00) on REF, for
         example `dev` or `refs/pr/1`. Without --rev: the plan in the
         working tree, with the commit HEAD.

         `refs/pr/1` (the source of 2026-W49) is a local ref; PR #1 was
         squash-merged, so its commits are not on `dev`. Get it once with
         `git fetch origin pull/1/head:refs/pr/1`.
  chart  write the chart into each report that has the markers.
  check  change nothing; exit 1 when a chart is not the one that the
         data file gives (the gate).

Only the standard library and git; no network.
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import math
import os
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

PLAN_ID = "f7468942-1f7e-4f56-ae74-a143c498b8e3"
RELEASE = dt.date(2027, 2, 20)
# All weeks of the chart (2026-W49 to 2027-W07) are in winter time.
WEEK_END_OFFSET = "+01:00"
DATA = Path("docs/data/burndown.csv")
DOCS = Path("docs")
IMG = Path("docs/img")
FIELDS = ["week", "end", "metric", "value", "commit", "source"]
METRIC = "open_tasks"

WEEK = re.compile(r"^(\d{4})-W(\d{2})$")
TASK = re.compile(r"^- \[( |x|X)\] Task (\d+) \((.*?);")
PHASE = re.compile(r"^P[0-4]( to P[0-4])?$")
START = re.compile(r"^<!-- burndown:start (\d{4}-W\d{2}) -->[ \t]*$", re.M)
END = re.compile(r"^<!-- burndown:end -->[ \t]*$", re.M)
BLOCK = re.compile(r"^```plantuml[ \t]*$", re.M)


class BurndownError(Exception):
    """An error in the input; the message says what to fix."""


@dataclass(frozen=True)
class Row:
    week: str
    end: str
    metric: str
    value: int
    commit: str
    source: str


# --- Weeks -----------------------------------------------------------


def parse_week(text: str) -> tuple[int, int]:
    m = WEEK.match(text)
    if not m:
        raise BurndownError(f"not an ISO week (YYYY-Www): {text!r}")
    year, week = int(m.group(1)), int(m.group(2))
    try:
        dt.date.fromisocalendar(year, week, 1)
    except ValueError:
        raise BurndownError(f"week {text} does not exist") from None
    return year, week


def week_end(text: str) -> dt.date:
    """The Sunday of the ISO week."""
    year, week = parse_week(text)
    return dt.date.fromisocalendar(year, week, 7)


def week_of(day: dt.date) -> str:
    iso = day.isocalendar()
    return f"{iso.year}-W{iso.week:02d}"


def weeks(first: str, last: str) -> list[str]:
    """All ISO weeks from first to last (both included)."""
    day = week_end(first)
    stop = week_end(last)
    result = []
    while day <= stop:
        result.append(week_of(day))
        day += dt.timedelta(days=7)
    return result


# --- Counting --------------------------------------------------------


def count_open(plan: str) -> int:
    """Open tasks of the plan, without the tasks whose phase includes P4.

    Only the task list counts (the text above "## Recent Updates"). A
    task line without a valid phase is an error, so that no task is
    left out without notice.
    """
    task_list = plan.split("\n## Recent Updates", 1)[0]
    count = 0
    found = 0
    for line in task_list.splitlines():
        if not line.startswith("- ["):
            continue
        m = TASK.match(line)
        if not m:
            if re.match(r"^- \[[ xX]\] Task ", line):
                raise BurndownError(f"task line without a phase: {line[:80]}")
            continue
        found += 1
        state, number, phase = m.groups()
        if not PHASE.match(phase):
            raise BurndownError(f"task {number}: unknown phase {phase!r}")
        if state == " " and "P4" not in phase:
            count += 1
    if found == 0:
        raise BurndownError("no task lines found in the plan")
    return count


# --- Git -------------------------------------------------------------


def git(*args: str) -> str:
    result = subprocess.run(
        ["git", *args], capture_output=True, text=True, encoding="utf-8"
    )
    if result.returncode != 0:
        raise BurndownError(f"git {' '.join(args)}: {result.stderr.strip()}")
    return result.stdout


def plan_at(rev: str, week: str) -> tuple[str, str]:
    """The plan in the last commit on rev before the end of the week."""
    before = f"{week_end(week).isoformat()} 23:59:59 {WEEK_END_OFFSET}"
    commit = git("rev-list", "-1", f"--before={before}", rev).strip()
    if not commit:
        raise BurndownError(f"no commit on {rev} before {before}")
    # The path of the plan changed with specmgr 0.39.0; find it by its id.
    paths = [
        p
        for p in git("ls-tree", "-r", "--name-only", commit).splitlines()
        if PLAN_ID in p and p.endswith(".md")
    ]
    if len(paths) != 1:
        raise BurndownError(f"{commit[:7]}: {len(paths)} files for the plan")
    return git("show", f"{commit}:{paths[0]}"), git(
        "rev-parse", "--short=7", commit
    ).strip()


def plan_in_working_tree() -> tuple[str, str]:
    paths = sorted(DOCS.glob(f"tsk/*/*/{PLAN_ID}-*.md"))
    if len(paths) != 1:
        raise BurndownError(f"{len(paths)} files for the plan in {DOCS}")
    text = paths[0].read_text(encoding="utf-8")
    return text, git("rev-parse", "--short=7", "HEAD").strip()


# --- Data file -------------------------------------------------------


def read_rows(path: Path = DATA) -> list[Row]:
    if not path.exists():
        return []
    with path.open(encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != FIELDS:
            raise BurndownError(f"{path}: the columns must be {','.join(FIELDS)}")
        rows = []
        for n, r in enumerate(reader, start=2):
            parse_week(r["week"])
            if r["end"] != week_end(r["week"]).isoformat():
                raise BurndownError(f"{path}:{n}: end is not the Sunday of {r['week']}")
            if r["metric"] != METRIC:
                raise BurndownError(
                    f"{path}:{n}: metric {r['metric']!r} is not supported yet "
                    f"(only {METRIC}; the hours come after task 21)"
                )
            try:
                value = int(r["value"])
            except ValueError:
                raise BurndownError(f"{path}:{n}: value is not a number") from None
            rows.append(Row(r["week"], r["end"], r["metric"], value, r["commit"], r["source"]))
    names = [r.week for r in rows]
    if names != sorted(set(names)):
        raise BurndownError(f"{path}: the weeks must be sorted and unique")
    return rows


def write_rows(rows: list[Row], path: Path = DATA) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(FIELDS)
        for r in sorted(rows, key=lambda r: r.week):
            writer.writerow([r.week, r.end, r.metric, r.value, r.commit, r.source])


def upsert(rows: list[Row], new: Row) -> list[Row]:
    return sorted([r for r in rows if r.week != new.week] + [new], key=lambda r: r.week)


# --- Chart -----------------------------------------------------------


def ideal(first: int, count: int) -> list[float]:
    """Linear from first to 0 over count points."""
    if count < 2:
        return [float(first)]
    return [round(first * (1 - i / (count - 1)), 1) for i in range(count)]


def number(x: float) -> str:
    return str(int(x)) if x == int(x) else f"{x:.1f}"


def chart(rows: list[Row], report_week: str, svg_link: str) -> str:
    """The text between the markers: the PlantUML block and the SVG link."""
    shown = [r for r in rows if r.week <= report_week]
    if not shown:
        raise BurndownError(f"no data up to {report_week}")
    axis = weeks(shown[0].week, week_of(RELEASE))
    by_week = {r.week: r.value for r in shown}
    actual = []
    for w in axis:
        if w > report_week:
            break
        if w not in by_week:
            raise BurndownError(f"no value for {w} (needed for the report of {report_week})")
        actual.append(by_week[w])
    top = max(10, math.ceil(max(actual) / 10) * 10)
    labels = ", ".join(w.split("-")[1] for w in axis)
    lines = [
        "```plantuml",
        "@startchart",
        f"title Burndown of the project plan to release 1.0.0 ({RELEASE.isoformat()})",
        f'h-axis "Week ({axis[0]} to {axis[-1]})" [{labels}]',
        f'v-axis "Open tasks of P0 to P3" 0 --> {top}',
        f'line "Ideal" [{", ".join(number(v) for v in ideal(actual[0], len(axis)))}] #999999',
        f'line "Actual" [{", ".join(str(v) for v in actual)}] #1f77b4',
        "legend right",
        "@endchart",
        "```",
        "",
        f"![Burndown chart of the project plan, {report_week}]({svg_link})",
    ]
    return "\n".join(lines)


def svg_link(report: Path, bare: str, start: int) -> str:
    """The link to the SVG that scripts/render-diagrams.sh makes.

    bare is the report without a chart between the markers; the chart is
    the one new block at position start. One block in the file:
    docs/img/<file>.svg; n blocks: <file>-<i>.svg, where i is the number
    of the burndown block in the file.
    """
    blocks = [m.start() for m in BLOCK.finditer(bare)]
    index = 1 + sum(1 for b in blocks if b < start)
    total = len(blocks) + 1
    name = report.stem if total == 1 else f"{report.stem}-{index}"
    rel = os.path.relpath(IMG / f"{name}.svg", report.parent)
    return rel.replace(os.sep, "/")


def render_report(report: Path, text: str, rows: list[Row]) -> str:
    """The report text with the chart written between the markers."""
    starts = list(START.finditer(text))
    ends = list(END.finditer(text))
    if len(starts) != 1 or len(ends) != 1 or ends[0].start() < starts[0].end():
        raise BurndownError(f"{report}: needs one start marker and one end marker after it")
    s, e = starts[0], ends[0]
    # The link is computed for the text without the old chart, so the
    # number of the block does not depend on what was there before.
    bare = text[: s.end()] + "\n" + text[e.start() :]
    body = chart(rows, s.group(1), svg_link(report, bare, s.end()))
    return text[: s.end()] + "\n" + body + "\n" + text[e.start() :]


def reports() -> list[Path]:
    """Tracked and untracked (not ignored) Markdown files with markers."""
    files = git("ls-files", "--cached", "--others", "--exclude-standard", "--", "docs/*.md")
    found = []
    for name in sorted(set(files.splitlines())):
        path = Path(name)
        if path.is_file() and "<!-- burndown:start " in path.read_text(encoding="utf-8"):
            found.append(path)
    return found


def read_text(path: Path) -> tuple[str, str]:
    """The text with LF line ends, and the line end of the file."""
    raw = path.read_bytes().decode("utf-8")
    newline = "\r\n" if "\r\n" in raw else "\n"
    return raw.replace("\r\n", "\n"), newline


# --- Commands --------------------------------------------------------


def cmd_add(week: str, rev: str | None) -> int:
    parse_week(week)
    if rev:
        plan, commit = plan_at(rev, week)
        source = rev
    else:
        plan, commit = plan_in_working_tree()
        source = "working tree"
    value = count_open(plan)
    row = Row(week, week_end(week).isoformat(), METRIC, value, commit, source)
    write_rows(upsert(read_rows(), row))
    print(f"{week}: {value} open tasks ({commit}, {source})")
    return 0


def cmd_chart() -> int:
    rows = read_rows()
    for report in reports():
        text, newline = read_text(report)
        new = render_report(report, text, rows)
        if new != text:
            report.write_bytes(new.replace("\n", newline).encode("utf-8"))
            print(f"written: {report.as_posix()}")
        else:
            print(f"unchanged: {report.as_posix()}")
    return 0


def cmd_check() -> int:
    rows = read_rows()
    status = 0
    for report in reports():
        text, _ = read_text(report)
        if render_report(report, text, rows) != text:
            print(f"out of date: {report.as_posix()}")
            status = 1
    if status:
        print(
            "Run `uv run --script scripts/burndown.py chart` and then"
            " scripts/render-diagrams.sh.",
            file=sys.stderr,
        )
    return status


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    sub = parser.add_subparsers(dest="command", required=True)
    add = sub.add_parser("add", help="write the value of a week")
    add.add_argument("--week", required=True, help="ISO week, for example 2026-W51")
    add.add_argument("--rev", help="read the plan at the end of the week on this ref")
    sub.add_parser("chart", help="write the charts into the reports")
    sub.add_parser("check", help="exit 1 when a chart is out of date")
    args = parser.parse_args(argv)
    try:
        if args.command == "add":
            return cmd_add(args.week, args.rev)
        if args.command == "chart":
            return cmd_chart()
        return cmd_check()
    except BurndownError as e:
        print(f"burndown: {e}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    os.chdir(git("rev-parse", "--show-toplevel").strip())
    sys.exit(main())
