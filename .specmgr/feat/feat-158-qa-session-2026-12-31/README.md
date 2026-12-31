---
classification: null
created: '2026-12-31T11:03:33.040+01:00'
id: feat-158-qa-session-2026-12-31
status: planning
type: feat
updated: '2026-12-31T20:03:28.205+01:00'
version: 1.0.0
---

# Feature: QA for the Session With the Product Owner on 2026-12-31

## Plan

### Overview

One QA document with the open points for the session of the project lead with the product owner on Thu 2026-12-31 (moved from Wed 2026-12-30; the review of task 20 of Tue 2026-12-29 did not take place): the rest of the review of task 20 (TXT b097e48c-517f-407e-acda-cd40b83a20b4), the estimate of task 21 (TXT 5b758a4f-6470-4e12-af12-00922f9f73de), the Node version and the package manager of the CI (feat-144-task-24-ci-code-gates) and the decisions of the checkpoint (task 42, TXT b2892b74-234d-4c04-8bff-d9b0abb7f834). GitHub issue #158. The QA holds every point that is still unanswered after the written decisions D1 to D10 of the product owner of 2026-12-28 (decided by Irene on 2026-12-29). The work unit is on the branch of feat-133-task-21-work-breakdown and in PR #137 (decided by Irene on 2026-12-31).

### Requirements

- REQ-001: The QA holds each open point as a question with its facts, the view of the project lead and the sources, and room for the answer.
- REQ-002: The project lead checks the questions and the views before the session.
- REQ-003: The answers of the product owner are recorded below each question.

### Acceptance Criteria

- [x] ACC-001: QA 021010d2-5538-4011-89ff-bbdbb09540a4 holds the unanswered points of tasks 20, 21, 24 and 42. Done on 2026-12-31, with question 0.0035 on the done marker.
- [x] ACC-002: The project lead checked the questions and the views of the QA. Done on 2026-12-31.
- [ ] ACC-003: The answers of the session are recorded in the QA.
- [ ] ACC-004: `just validate`, `just reuse-lint` and `just commit-check` pass; the product owner approves the pull request.

### Scope

#### Included

- QA 021010d2-5538-4011-89ff-bbdbb09540a4 and its answers.

#### Explicitly Out Of Scope

- The changes that the answers lead to (the rules of task 20, the work breakdown of task 21, the CI jobs, the checkpoint): they are made in the work units of their tasks (feat-134, feat-133, feat-144, feat-76).
- The presentation of task 22 on 2026-12-31 (feat-135-task-22-presentation).

### Dependencies

#### Depends On

- None.

#### Blocks

- Task 200.100 of feat-133 (the estimates with the product owner), the review of task 20 (feat-134), Task 100.120 of feat-144 and the checkpoint (feat-76).

### Task List

#### Phase 100: QA

- [x] Task 100.100: Write the QA from TXT b097e48c, TXT 5b758a4f, TXT b2892b74 and the comments of the product owner of 2026-12-28. Done on 2026-12-29.
- [x] Task 100.110: The project lead checks the questions and the views, and the date of the session is changed to 2026-12-31. Done on 2026-12-31: her views on 0.0060, 3.0010, 3.0020 and 7.0020 to 7.0040; 0.0035 and the second part of 0.0040 stay open.
- [ ] Task 100.120: Record the answers of the session.
- [ ] Task 100.130: Run the gates.

## Progress

### Current Status

**As of 2026-12-31, 19:00Z**: Task 100.110 done: the QA has 18 questions and the views of the project lead; 0.0035 and the second part of 0.0040 stay open for the product owner. Committed and pushed (PR #137). Next: the session today (Task 100.120).

**As of 2026-12-31, 10:03Z**: QA 021010d2-5538-4011-89ff-bbdbb09540a4 has 17 questions (draft of 2026-12-29). The session takes place today, Thu 2026-12-31. Next: Irene checks the QA (Task 100.110), especially the points marked "View of the project lead: open".

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 10:03:33.000Z - Created

Created from GitHub issue #158 for QA 021010d2-5538-4011-89ff-bbdbb09540a4, which was written on 2026-12-29 (feat-133, Updates of 2026-12-29). The session with the product owner takes place on Thu 2026-12-31 (Irene, 2026-12-31). The work unit is on the branch of feat-133 and in PR #137 (decided by Irene on 2026-12-31).

### Related PRs / Commits

- GitHub issue #158
- PR #137
