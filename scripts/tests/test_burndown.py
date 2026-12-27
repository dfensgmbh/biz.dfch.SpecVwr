# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

"""Tests of scripts/burndown.py (standard library unittest, no network).

Run: uv run --no-project --python ">=3.12" python -B -m unittest discover -s scripts/tests
"""

from __future__ import annotations

import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("burndown", HERE.parent / "burndown.py")
bd = importlib.util.module_from_spec(spec)
sys.modules["burndown"] = bd
spec.loader.exec_module(bd)

PLAN = """\
# SpecVwr Project Plan

- [x] Task 1 (P0; HK a1.2): done
- [ ] Task 2 (P1; HK a3.1): open
- [ ] Task 3 (P2; HK g5.2): open
- [ ] Task 4 (P3 to P4; HK b2.1): ends after the release
- [ ] Task 5 (P4; HK h4.1): after the release
- [x] Task 6 (P4; HK h4.2): done, after the release

## Recent Updates

- [ ] Task 99 (P1; HK x): a checkbox in an update does not count
"""


def row(week: str, value: int) -> bd.Row:
    return bd.Row(week, bd.week_end(week).isoformat(), bd.METRIC, value, "abc1234", "test")


ROWS = [row("2026-W49", 35), row("2026-W50", 32), row("2026-W51", 30)]


class CountTest(unittest.TestCase):
    def test_counts_open_tasks_without_p4(self):
        self.assertEqual(bd.count_open(PLAN), 2)

    def test_crlf_plan(self):
        self.assertEqual(bd.count_open(PLAN.replace("\n", "\r\n")), 2)

    def test_upper_case_x_is_done(self):
        plan = "- [X] Task 1 (P0; HK a1.2): done\n- [ ] Task 2 (P1; HK a3.1): open\n"
        self.assertEqual(bd.count_open(plan), 1)

    def test_upper_case_x_without_phase_is_an_error(self):
        with self.assertRaises(bd.BurndownError):
            bd.count_open("- [X] Task 7: no phase\n")

    def test_task_without_phase_is_an_error(self):
        with self.assertRaises(bd.BurndownError):
            bd.count_open("- [ ] Task 7: no phase\n")

    def test_unknown_phase_is_an_error(self):
        with self.assertRaises(bd.BurndownError):
            bd.count_open("- [ ] Task 7 (P5; HK a1): bad phase\n")

    def test_plan_without_tasks_is_an_error(self):
        with self.assertRaises(bd.BurndownError):
            bd.count_open("# Empty plan\n")


class WeekTest(unittest.TestCase):
    def test_axis_has_w53_and_ends_in_the_release_week(self):
        axis = bd.weeks("2026-W49", bd.week_of(bd.RELEASE))
        self.assertIn("2026-W53", axis)
        self.assertEqual(axis[0], "2026-W49")
        self.assertEqual(axis[-1], "2027-W07")
        self.assertEqual(len(axis), 12)

    def test_week_end_is_sunday(self):
        self.assertEqual(bd.week_end("2026-W49").isoformat(), "2026-12-06")
        self.assertEqual(bd.week_end("2026-W53").isoformat(), "2027-01-03")

    def test_bad_weeks(self):
        for text in ["2026-49", "2026-W54", "2027-W53", "W51"]:
            with self.subTest(text=text), self.assertRaises(bd.BurndownError):
                bd.parse_week(text)


class IdealTest(unittest.TestCase):
    def test_from_first_value_to_zero(self):
        line = bd.ideal(35, 12)
        self.assertEqual(line[0], 35)
        self.assertEqual(line[-1], 0)
        self.assertEqual(len(line), 12)
        self.assertEqual(line, sorted(line, reverse=True))


class ChartTest(unittest.TestCase):
    def test_chart_shows_only_the_weeks_up_to_the_report(self):
        text = bd.chart(ROWS, "2026-W50", "x.svg")
        self.assertIn('line "Actual" [35, 32]', text)
        self.assertIn("W53, W01", text)
        self.assertIn("v-axis \"Open tasks of P0 to P3\" 0 --> 40", text)

    def test_missing_week_is_an_error(self):
        with self.assertRaises(bd.BurndownError):
            bd.chart([ROWS[0], ROWS[2]], "2026-W51", "x.svg")

    def test_report_before_the_data_is_an_error(self):
        with self.assertRaises(bd.BurndownError):
            bd.chart(ROWS, "2026-W48", "x.svg")


REPORT = """\
# SpecVwr Weekly Report 2026-W51

## Milestones

<!-- burndown:start 2026-W51 -->
<!-- burndown:end -->

## Effort
"""


class ReportTest(unittest.TestCase):
    path = Path("docs/txt/en/f3/f33003f1-report.md")

    def test_writes_between_markers_and_is_stable(self):
        once = bd.render_report(self.path, REPORT, ROWS)
        self.assertIn('line "Actual" [35, 32, 30]', once)
        self.assertIn("](../../../img/f33003f1-report.svg)", once)
        self.assertTrue(once.endswith("<!-- burndown:end -->\n\n## Effort\n"))
        self.assertEqual(bd.render_report(self.path, once, ROWS), once)

    def test_changed_value_makes_the_chart_out_of_date(self):
        once = bd.render_report(self.path, REPORT, ROWS)
        changed = ROWS[:2] + [row("2026-W51", 29)]
        self.assertNotEqual(bd.render_report(self.path, once, changed), once)

    def test_new_week_does_not_change_an_old_report(self):
        once = bd.render_report(self.path, REPORT, ROWS)
        later = ROWS + [row("2026-W52", 27)]
        self.assertEqual(bd.render_report(self.path, once, later), once)

    def test_svg_number_with_other_blocks(self):
        text = "```plantuml\n@startuml\n@enduml\n```\n\n" + REPORT
        once = bd.render_report(self.path, text, ROWS)
        self.assertIn("](../../../img/f33003f1-report-2.svg)", once)

    def test_markers_are_needed(self):
        for text in ["no markers\n", "<!-- burndown:end -->\n<!-- burndown:start 2026-W51 -->\n"]:
            with self.subTest(text=text), self.assertRaises(bd.BurndownError):
                bd.render_report(self.path, text, ROWS)


class DataFileTest(unittest.TestCase):
    def test_write_and_read_again(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "burndown.csv"
            bd.write_rows(list(reversed(ROWS)), path)
            self.assertEqual(bd.read_rows(path), ROWS)

    def test_upsert_replaces_the_week(self):
        rows = bd.upsert(ROWS, row("2026-W50", 31))
        self.assertEqual([r.value for r in rows], [35, 31, 30])

    def test_bad_rows(self):
        bad = {
            "end": "2026-W49,2026-12-05,open_tasks,35,a,b\n",
            "metric": "2026-W49,2026-12-06,hours,35,a,b\n",
            "value": "2026-W49,2026-12-06,open_tasks,many,a,b\n",
            "order": "2026-W50,2026-12-13,open_tasks,32,a,b\n2026-W49,2026-12-06,open_tasks,35,a,b\n",
        }
        for name, rows in bad.items():
            with self.subTest(name=name), tempfile.TemporaryDirectory() as d:
                path = Path(d) / "burndown.csv"
                path.write_text(",".join(bd.FIELDS) + "\n" + rows, encoding="utf-8")
                with self.assertRaises(bd.BurndownError):
                    bd.read_rows(path)


WBS = """\
# SpecVwr Work Breakdown (Task 21)

## Order of the Work

| WP-99.9 | not in the section | x | doc | 50 | - | I1 |

## Work Packages

| WP | Task | Content | Type | Hours | Depends on | Iteration |
|---|---|---|---|---|---|---|
| WP-26.0 | 26 | Time box | doc | 1 | — | I1 |
| WP-24.1 | 24 | CI pipeline | ci | 4 | task 20 | I1 |
| ~~WP-25.1~~ | 25 | Test concept | doc | 3 | — | I1 |
| WP-PM.1 | — | Weekly reports | doc | 10 | — | all |

## Sum and Budget

| WP-88.8 | after the section | x | doc | 70 | - | I2 |
"""


def hours_row(week: str, value: int) -> bd.Row:
    return bd.Row(week, bd.week_end(week).isoformat(), bd.HOURS, value, "abc1234", "test")


class RemainingHoursTest(unittest.TestCase):
    def test_sum_of_the_open_work_packages_of_the_section(self):
        # 1 + 4 + 10; WP-25.1 is struck through (done); the rows outside
        # the section "## Work Packages" do not count.
        self.assertEqual(bd.count_remaining_hours(WBS), 15)

    def test_without_marker_every_work_package_counts(self):
        self.assertEqual(bd.count_remaining_hours(WBS.replace("~~WP-25.1~~", "WP-25.1")), 18)

    def test_crlf(self):
        self.assertEqual(bd.count_remaining_hours(WBS.replace("\n", "\r\n")), 15)

    def test_errors(self):
        bad = {
            "half strike-through": WBS.replace("~~WP-25.1~~", "~~WP-25.1"),
            "hours not a number": WBS.replace("| ci | 4 |", "| ci | four |"),
            "wrong column count": WBS.replace("| Time box | doc | 1 |", "| Time box | 1 |"),
            "twice": WBS.replace("WP-24.1", "WP-26.0"),
            "no section": WBS.replace("## Work Packages", "## Packages"),
            "no work packages": WBS.split("| WP-26.0")[0] + "\n## Sum and Budget\n",
        }
        for name, text in bad.items():
            with self.subTest(name=name), self.assertRaises(bd.BurndownError):
                bd.count_remaining_hours(text)

    def test_real_work_breakdown_parses(self):
        paths = sorted((HERE.parent.parent / "docs").glob(f"txt/*/*/{bd.WBS_ID}-*.md"))
        if not paths:
            self.skipTest("the work breakdown is not on this branch")
        self.assertGreater(bd.count_remaining_hours(paths[0].read_text(encoding="utf-8")), 0)


class HoursChartTest(unittest.TestCase):
    path = Path("docs/txt/en/f3/f33003f1-report.md")
    rows = [row("2026-W49", 35), row("2026-W50", 32), row("2026-W51", 30)]

    def test_report_without_hours_is_unchanged(self):
        # An hours value of a later week does not change the report of W51.
        later = self.rows + [hours_row("2026-W52", 106)]
        self.assertEqual(
            bd.render_report(self.path, REPORT, later), bd.render_report(self.path, REPORT, self.rows)
        )

    def test_report_with_hours_has_two_charts_and_two_svgs(self):
        rows = self.rows + [hours_row("2026-W50", 110), hours_row("2026-W51", 104)]
        text = bd.render_report(self.path, REPORT, rows)
        self.assertEqual(text.count("```plantuml"), 2)
        self.assertIn('line "Actual" [35, 32, 30]', text)
        self.assertIn('line "Actual" [110, 104] #ff7f0e', text)
        self.assertIn('v-axis "Remaining hours of P2 and P3" 0 --> 110', text)
        self.assertIn("](../../../img/f33003f1-report-1.svg)", text)
        self.assertIn("](../../../img/f33003f1-report-2.svg)", text)
        self.assertEqual(bd.render_report(self.path, text, rows), text)

    def test_missing_hours_week_is_an_error(self):
        rows = self.rows + [hours_row("2026-W49", 120), hours_row("2026-W51", 104)]
        with self.assertRaises(bd.BurndownError):
            bd.render_report(self.path, REPORT, rows)


class TwoMetricsDataFileTest(unittest.TestCase):
    def test_both_metrics_sorted_by_week_then_metric(self):
        rows = [hours_row("2026-W51", 104), row("2026-W51", 30), row("2026-W50", 32)]
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "burndown.csv"
            bd.write_rows(rows, path)
            back = bd.read_rows(path)
        self.assertEqual([(r.week, r.metric) for r in back], [
            ("2026-W50", bd.METRIC), ("2026-W51", bd.METRIC), ("2026-W51", bd.HOURS)])

    def test_upsert_replaces_only_the_same_metric(self):
        rows = bd.upsert([row("2026-W51", 30), hours_row("2026-W51", 104)], hours_row("2026-W51", 100))
        self.assertEqual([r.value for r in rows], [30, 100])

    def test_same_week_and_metric_twice_is_an_error(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "burndown.csv"
            path.write_text(",".join(bd.FIELDS) + "\n"
                            + "2026-W51,2026-12-20,remaining_hours,104,a,b\n" * 2, encoding="utf-8")
            with self.assertRaises(bd.BurndownError):
                bd.read_rows(path)


if __name__ == "__main__":
    unittest.main()
