---
classification: null
created: '2026-12-13T00:02:02.767+01:00'
id: feat-12-product-owner-answers
status: done
type: feat
updated: '2026-12-23T21:20:12.871+01:00'
version: 1.0.0
---

# Feature: Answers of the Product Owner to the Five Questions of PR #1

## Plan

### Overview

The product owner approved PR #1 on 2026-12-12 and answered the five open questions in the review (https://github.com/dfensgmbh/biz.dfch.SpecVwr/pull/1#pullrequestreview-6315793352). This feature works the answers into the DEC, REQ and UC docs. It also adds to AGENTS.md the weekly workflow that Irene decided on 2026-12-12 and 2026-12-13: one GitHub issue, one feature and one pull request for each weekly report. GitHub issue #12.

### Requirements

- REQ-001: DEC f2633a37-873f-4ed7-b7d6-eb3d68986061 and REQ 31d2ae86 say that each warning and error has its own Unicode symbol (⚠ for a warning, ✖ for an error), so that they are clear without colour (answer 1).
- REQ-002: UC 88392659 has the previous page, the page number with the number of pages ("page 3 of 12") and the number of docs in the table, also after a search or a filter ("42 of 1,250 docs") (answer 2).
- REQ-003: REQ 0890636c defines "the same position" as the same page and the same selected row, with the search, the filters and the sort unchanged (answer 3).
- REQ-004: UC 54fc7288 says that the search looks only in the column values, not in the body of a doc (first version), and that the user sorts by one column only (answer 4).
- REQ-005: UC abfa2eb2 says that in the first version SpecVwr helps to find contradictions only with the references and the warnings (answer 5).
- REQ-006: AGENTS.md has the weekly workflow: for each weekly report, a GitHub issue and a feature (feat-NNN-slug, NNN is the issue number) with a branch of the same name; all changes of the week go on that branch; the product owner reviews one pull request each week, together with the report. The issue and the feature for the next weekly report are opened as soon as the current report is committed. The feature plan is the source of truth, not the issue.

### Acceptance Criteria

- [x] ACC-001: Each of the five answers is in the affected docs, with the review of the product owner as the source.
- [x] ACC-002: The sequence diagrams of the changed UCs (TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5) match the UCs, and `scripts/render-diagrams.sh --check` passes.
- [x] ACC-003: `specmgr lint` reports no failure for the changed docs.
- [x] ACC-004: AGENTS.md has the weekly workflow (REQ-006) with its source.
- [x] ACC-005: The product owner approves the pull request of this feature.

### Scope

#### Included

- DEC f2633a37, REQ 31d2ae86, REQ 0890636c, UC 88392659, UC 54fc7288, UC abfa2eb2.
- REQ e5afbfa8 and REQ 19241fc9: they name the symbol ⚠, so that they match DEC f2633a37 (decided by Irene on 2026-12-13; the product owner named only the DEC and REQ 31d2ae86).
- REQ 80be3836 (search) and REQ 15c537b0 (sort), for answer 4.
- REQ f37bc57a (previous page, page number), REQ a3ad3ca0 (previous page within 7 seconds) and the new REQ 303c5812-5deb-487f-8a98-6f8bbbab7694 (number of docs), for answer 2.
- The sequence diagrams in TXT 8271c906 and their SVGs.
- The weekly workflow in AGENTS.md.

#### Explicitly Out Of Scope

- Other changes to the requirements.
- The planning of the team sessions in P1 (tasks 7, 17, 20 and 21 of the project plan); the product owner said OK, the planning is separate work.

### Dependencies

#### Depends On

- PR #1 merged into `dev` (done).

### Related Decisions

- DEC f2633a37 (warnings for invalid artifacts and missing data).

### Task List

#### Phase 100: Answers of the Product Owner

- [x] Task 100.100: Answer 1: change DEC f2633a37 and REQ 31d2ae86 (own Unicode symbol for warnings and errors); also name ⚠ in REQ e5afbfa8 and REQ 19241fc9.
- [x] Task 100.110: Answer 2: change UC 88392659 (previous page, "page n of m", number of docs); extend REQ f37bc57a and REQ a3ad3ca0; new REQ 303c5812 for the number of docs.
- [x] Task 100.120: Answer 3: change REQ 0890636c ("the same position").
- [x] Task 100.130: Answer 4: change UC 54fc7288 (search in the column values only, sort by one column); also REQ 80be3836 and REQ 15c537b0.
- [x] Task 100.140: Answer 5: change UC abfa2eb2 (contradictions only with references and warnings).
- [x] Task 100.150: Make the sequence skeletons of the changed UCs again, update TXT 8271c906 and run `scripts/render-diagrams.sh`.

#### Phase 110: Weekly Workflow

- [x] Task 110.100: Add the weekly workflow (REQ-006) to AGENTS.md.

#### Phase 120: Review

- [x] Task 120.100: Open the pull request and request the review of the product owner.

## Progress

### Current Status

**As of 2026-12-23**: Done. The product owner approved PR #13, and it was merged on 2026-12-13; issue #12 is closed. ACC-003 and ACC-005 are met (`just validate` passes on `dev`).

**As of 2026-12-13**: The issue, the feature and the branch `feat-12-product-owner-answers` exist. The weekly workflow is in AGENTS.md (task 110.100, commit 518c14a). Answer 1 is in the docs (task 100.100, commit a812516). Answer 2 is in the docs (task 100.110, commit ad3b27a). Answer 3 is in the docs (task 100.120, commit 9b60760). Answer 4 is in the docs (task 100.130, commit 4598de5). Answer 5 is in the docs (task 100.140, commit a9d0710). The sequence diagrams are made again and rendered (task 100.150). Phases 100 and 110 are done. PR #13 is open with the product owner as reviewer (task 120.100). Next: the review of the product owner (ACC-005).

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-23 20:19:00.000Z - Done

Status set to `done` in the close-out of the feature plans (feat-100-close-out-feature-plans, issue #100): the product owner approved PR #13 on 2026-12-13, and it was merged the same day; issue #12 is closed. ACC-003 (`just validate` passes on `dev`) and ACC-005 are ticked.

#### 2026-12-12 23:40:00.000Z - Sequence diagrams

TXT 8271c906: the diagrams of UC 88392659 and UC 54fc7288 are made again from the skeletons and rendered with `scripts/render-diagrams.sh` (SVGs 1 and 2 changed; `--check` passes). The diagram of UC abfa2eb2 matches its skeleton. ACC-001, ACC-002 and ACC-004 are met.

#### 2026-12-12 23:33:00.000Z - Answer 5: contradictions

UC abfa2eb2: the section "Open Issues" is removed (its only question is answered), a note with the answer and a new assumption ("SpecVwr does not find contradictions itself; the business analyst finds them") are added. The steps already match the answer, so the sequence diagram of this UC stays unchanged.

#### 2026-12-12 23:29:31.000Z - Answer 4: search and sort

UC 54fc7288: step 5 (search in the column values, not in the body), step 6 (number of docs, from answer 2), step 7 (one column), performance target with the previous page, note with the sources, REQ 303c5812 in the list of requirements; the section "Open Issues" is removed because both questions are answered (specmgr does not accept an empty section). REQ 80be3836 and REQ 15c537b0: statement, description, source; the open notes are replaced by the answers.

#### 2026-12-12 23:27:00.000Z - Answer 3: the same position

REQ 0890636c: the meaning of "the same position" (same page, same selected row, search, filters and sort unchanged) is in the statement; the proposal paragraph in the description is replaced by the confirmation; source and note added. UC a16bd780 and its sequence diagram point to the REQ and stay unchanged.

#### 2026-12-12 23:22:45.000Z - Answer 2: paging

UC 88392659: success end condition, performance target, step 5 (page number and number of docs), new extension 6a (previous page), the three answered open issues removed, note with the sources. REQ f37bc57a: next and previous page and the page number in the statement, link to the new REQ. REQ a3ad3ca0: the previous page within 7 seconds. New REQ 303c5812-5deb-487f-8a98-6f8bbbab7694 "Show the Number of Docs in the Table". Irene agreed to rename REQ a3ad3ca0 to "Show Each Next and Previous Page Within 7 Seconds"; the title is also changed in GOL b81c9c0c and REQ 10e41b79. The file name stays (specmgr accepts it, as for REQ 10e41b79).

#### 2026-12-12 23:18:44.000Z - Answer 1: symbols for warnings and errors

DEC f2633a37 (decision outcome, consequence, source, update entry) and REQ 31d2ae86 (statement, description, source) have the symbols ⚠ for a warning and ✖ for an error. REQ e5afbfa8 and REQ 19241fc9 name ⚠ in the statement and the review in the source. The DEC is in `docs/dec/` and needs the review of the code owner (AGENTS.md).

#### 2026-12-12 23:02:02.767Z - Created

Created from GitHub issue #12 after the review of the product owner of PR #1 (2026-12-12).

### Decisions Made

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-12 23:22:45.000Z - The previous page within 7 seconds, own REQ for the number of docs

Irene decided that the previous page has the same limit of 7 seconds as the next page; the product owner is not asked again. The number of docs gets its own REQ, because it also belongs to the search and the filter.

#### 2026-12-12 23:18:44.000Z - The symbol ⚠ also in the two warning REQs

Irene decided to name the symbol ⚠ also in REQ e5afbfa8 and REQ 19241fc9, so that all warning REQs match DEC f2633a37. The product owner named only the DEC and REQ 31d2ae86; the pull request description says this.

#### 2026-12-12 23:02:02.767Z - One issue, one feature and one pull request each week

Irene decided that each weekly report gets a GitHub issue and a feature with a branch of the same name; all changes of the week go on that branch, so that the product owner reviews one pull request each week together with the report. The issue and the feature for the next report are opened as soon as the current report is committed. The feature plan is the source of truth, not the issue.

### Related PRs / Commits

- GitHub issue #12
- PR #13: https://github.com/dfensgmbh/biz.dfch.SpecVwr/pull/13
- Commits 518c14a, a812516, ad3b27a, 9b60760, 4598de5, a9d0710, bada37b
- Review of PR #1: https://github.com/dfensgmbh/biz.dfch.SpecVwr/pull/1#pullrequestreview-6315793352
