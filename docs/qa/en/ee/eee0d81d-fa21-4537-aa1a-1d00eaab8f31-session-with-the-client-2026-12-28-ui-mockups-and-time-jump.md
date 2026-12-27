---
classification: null
created: '2026-12-25T10:36:49.682+01:00'
id: eee0d81d-fa21-4537-aa1a-1d00eaab8f31
status: draft
type: qa
updated: '2026-12-27T09:52:30.003+01:00'
version: 1.0.0
---

# Session With the Client 2026-12-27: UI Mockups and Time Jump

## General

### Introduction

This guide is for the session of the project lead with the client (key user) on Sun 2026-12-27 (moved from Mon 2026-12-28 by the project lead on 2026-12-27; GitHub issue #113, feature feat-113-client-session-2026-12-28). It covers two tasks of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3):

- Task 18: the review of the UI mockups of SpecVwr (TXT 9d185645 in PR #112): the table, the search and the filter, the references of a doc, the doc view, and the special states. The clickable prototype of task 18 (feat-131, draft PR #132) is ready and is shown in the session; the filter panel (mockup 2) and the special states (mockups 5a and 5b) are not in the prototype and are shown as mockups.
- Task 40: the time jump ("imagine it is June 2027 …") along the to-be process of the first version (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, TXT b2f03546-0ead-40e9-8dea-b175e5791c7c, second diagram). Task 40 also names the maintainer; his part is not in this session.

Interviewer: Irene Hofstetter. Interviewee: the client.

Order of the session: first the time jump (0.0010 and 0.0020), so that the client uses the mockups before she sees the questions on details; then the questions on the mockups (4.0010 to 4.0050, 5.0010).

The project lead checked the mockups on 2026-12-25; her view is given with each question, so that the client can disagree with it. The answers are written below the questions after the session, in place of `TODO: answer pending`.

### Raw Requirements

None. The mockups name the requirements that each element comes from.

## Elicitation Context

<!-- Audience: client; task 40 (time jump), UC 72ed8ae2 -->

> **0.0010**: Imagine it is June 2027. You have just finished an interview and created five new artifacts with specmgr. You open SpecVwr. With the mockups 1 to 4, tell me step by step what you do until you know whether the new artifacts contradict the existing ones.
>
> To observe: does the client sort by the date of the last change (UC 72ed8ae2, step 3), does she use the references in both directions (steps 5 and 6), where does she hesitate, and what does she look for that the mockups do not show.

TODO: answer pending

> **0.0020**: Still in June 2027: what would make you stop using SpecVwr and go back to your old way of working?

TODO: answer pending

## Functional Suitability

## Performance Efficiency

## Compatibility

## Interaction Capability

<!-- Audience: client; task 18, mockup 1 -->

> **4.0010**: Line 2 of a row shows the status, the date of the last change, the languages, the references (← n, → n), the warning and the UUID (mockup 1). Is this order right for your work?
>
> View of the project lead (2026-12-25): the order is right for now.

TODO: answer pending

> **4.0020**: The type and the status have colours (mockup 1). Can you read them in the terminal that you use, also with your colour scheme?

TODO: answer pending

<!-- Audience: client; task 18, mockup 2 -->

> **4.0030**: The filter is a panel above the table (mockup 2): values from a list, a text, a date range, and "only rows with warnings". Is this easy enough, or would you rather have a separate view?
>
> View of the project lead (2026-12-25): a panel above the table, as in the mockup.

TODO: answer pending

<!-- Audience: client; task 18, mockup 4 -->

> **4.0040**: The doc view shows at the top the trail of the docs that you opened through references (mockup 4). Esc goes one step back, another key goes straight back to the table. Is the trail clear for the way back?
>
> View of the project lead (2026-12-25): yes.

TODO: answer pending

<!-- Audience: client; task 18, mockups 1 and 3 -->

> **4.0050**: Are the warnings clear without further explanation: "⚠ missing doc in → (1 of 3)", "⚠ unsupported type", "⚠ invalid: no id in the frontmatter" (mockup 1), and "FEAT - not shown" for a reference to a type that SpecVwr does not show (mockup 3)?
>
> For information: the number "→ n" counts all references of a doc, also those with "FEAT - not shown", so that the number and the list match (decided by the project lead on 2026-12-25).

TODO: answer pending

## Reliability

<!-- Audience: client; task 18, mockups 5a and 5b -->

> **5.0010**: When the docs folder is empty, SpecVwr shows an empty table with a note (mockup 5a); when it is not found, an error marked ✖ that names the folder and where it comes from (mockup 5b). Do these messages tell you what to do?

TODO: answer pending

## Security

## Maintainability

## Flexibility

## Safety

## More Information

The name of the command and the keys other than the arrow keys, Enter, Esc and F5 are not decided yet (task 19); the mockups show them as open. If the client names keys that she needs, they are written below the question where she names them, as input for task 19.
