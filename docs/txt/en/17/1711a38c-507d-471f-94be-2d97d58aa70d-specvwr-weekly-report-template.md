---
classification: null
created: '2026-12-12T22:24:53.175+01:00'
id: 1711a38c-507d-471f-94be-2d97d58aa70d
status: draft
type: txt
updated: '2026-12-12T22:24:53.175+01:00'
version: 1.0.0
---

# SpecVwr Weekly Report Template

<!-- Template for the weekly progress report to the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100; task 20 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9). It replaces the first report (TXT 60951a8f-b40d-4bd5-b84b-7d57ca92eb8c) as the template. The rules and the checklist come from the reflection of the project lead on the report 2026-W50 (2026-12-12); they apply from 2026-W51. -->

## How to Use

1. On the first day of the week, create the report as a new TXT with the title "SpecVwr Weekly Report YYYY-Www" and copy the structure below. Mark what is still open with TODO.
2. Add to the report each day during the week, not only at the end. Write one entry under Updates for each day on which you add something.
3. Give every statement a source: a QA question number, a commit hash, a GitHub issue or pull request, or the UUID of an artifact. Check a statement without a source, or remove it.
4. Before you publish, compare the report with:
   - the open tasks in the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3);
   - the open questions in the interview guides (QA 850d1d09-40af-480b-b716-33295a157159, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, QA f1070db2-2f12-4885-99ae-ad067904eb48).

   A task or question that is still open must not be reported as done.
5. Tick each item of the checklist. Then remove the TODO marks and the draft note, and publish: commit, and create a GitHub issue that links to the TXT and is assigned to the product owner (GitHub `dfch`), in the format of issue #3 and issue #10.

## Report Structure

```markdown
# SpecVwr Weekly Report YYYY-Www

<!-- Weekly progress report for the product owner (QA 850d1d09-40af-480b-b716-33295a157159, 0.0100). Each report has a GitHub issue that links to it and is assigned to the product owner. DRAFT: TODO marks what is still open. -->

Report for the week from YYYY-MM-DD to YYYY-MM-DD, phase Pn (name, until YYYY-MM-DD). Author: Irene Hofstetter (project lead, business analyst and requirements engineer, developer). Receiver: the product owner (the specmgr maintainer).

## Summary

Overall status: on track / at risk / late. Two to four sentences with the most important results, each with a source.

## Done This Week

- Result (source).

## Decisions This Week

- Decision (who, date, source).

## Milestones

| Milestone | Date | Status |
|---|---|---|

Open tasks of the current phase in the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): ...

## Effort

| | Hours this week | Hours since the start | Budget until the release |
|---|---|---|---|
| Project lead | | | |
| All roles | | | |

## Risks and Issues

- RSK or issue (source): status.

## Requests to the Product Owner

- Request (source).

## Plan for Next Week (YYYY-MM-DD to YYYY-MM-DD)

- Task (task number in TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

## Checklist Before Publishing

- [ ] Status: the overall status agrees with the milestones and the risks.
- [ ] Hours: the hours of this week and since the start are entered and added up correctly.
- [ ] Milestones: the dates and the status agree with the project plan; no open task is reported as done.
- [ ] Open questions: the open questions in the interview guides and in the pull requests are compared with the report.
- [ ] Sources: every statement has a source.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->
```

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-12 21:30:00.000Z - Created

Template made from the structure of the reports 2026-W49 and 2026-W50,
with the rules and the checklist from the reflection of the project lead
on 2026-W50: a source for every statement, a comparison with the project
plan and the interview guides before publishing, an entry each day, and a
checklist. It applies from 2026-W51.
