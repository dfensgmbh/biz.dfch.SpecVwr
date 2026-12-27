---
classification: null
created: '2026-12-25T10:36:49.682+01:00'
id: eee0d81d-fa21-4537-aa1a-1d00eaab8f31
status: draft
type: qa
updated: '2026-12-27T10:31:42.321+01:00'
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

Answer (session on Sun 2026-12-27, 10:04 to 10:30, with the clickable prototype of feat-131 instead of mockups 1 to 4; the client works with OpenCode on Windows). Observed by the project lead:

- She looked for the latest changes first (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 3).
- She followed the references out and in (steps 5 and 6).
- First she wanted to sort by the columns; the prototype sorts only by the date of the last change.
- In a referenced doc she wanted to search for words; in general she wants to search on every screen.
- She did not understand ← and → in the referenced doc.
- She got lost when several referenced docs were open: the trail shows UUIDs, and she does not know them by heart. A key "back to the table" and a graphical view next to the table that shows where she is would help; the view is optional, so that she shows it when she needs it and hides it when she needs the space.
- Keys she used: the arrows, PgUp and PgDn, Esc, Enter and Backspace. She expected Backspace to delete the search text; it was not clear that she must first go back into the search field with Enter.

> **0.0020**: Still in June 2027: what would make you stop using SpecVwr and go back to your old way of working?

Answer: the colour scheme of the prototype. She really dislikes the hard red, yellow and the other strong colours; they would put her off. She prefers discreet, pastel colours.

## Functional Suitability

## Performance Efficiency

## Compatibility

## Interaction Capability

<!-- Audience: client; task 18, mockup 1 -->

> **4.0010**: Line 2 of a row shows the status, the date of the last change, the languages, the references (← n, → n), the warning and the UUID (mockup 1). Is this order right for your work?
>
> View of the project lead (2026-12-25): the order is right for now.

Answer: the order of line 2 is right. In general there is too much text; she would leave nothing out, but she wants space between the docs, so that they are easier to tell apart.

> **4.0020**: The type and the status have colours (mockup 1). Can you read them in the terminal that you use, also with your colour scheme?

Answer: she can read the colours in OpenCode on Windows. What is coloured now can stay coloured; only the choice of the colours disturbs her (see 0.0020).

<!-- Audience: client; task 18, mockup 2 -->

> **4.0030**: The filter is a panel above the table (mockup 2): values from a list, a text, a date range, and "only rows with warnings". Is this easy enough, or would you rather have a separate view?
>
> View of the project lead (2026-12-25): a panel above the table, as in the mockup.

Answer (shown as mockup 2; the filter is not in the prototype): the panel above the table is good. The filter and the search can be in the same field.

<!-- Audience: client; task 18, mockup 4 -->

> **4.0040**: The doc view shows at the top the trail of the docs that you opened through references (mockup 4). Esc goes one step back, another key goes straight back to the table. Is the trail clear for the way back?
>
> View of the project lead (2026-12-25): yes.

Answer: the trail helps, but it shows UUIDs, so she does not know which docs they are; it should show the type and the title. A graphical view of where she is would help, as an option that she can show and hide (see 0.0010).

<!-- Audience: client; task 18, mockups 1 and 3 -->

> **4.0050**: Are the warnings clear without further explanation: "⚠ missing doc in → (1 of 3)", "⚠ unsupported type", "⚠ invalid: no id in the frontmatter" (mockup 1), and "FEAT - not shown" for a reference to a type that SpecVwr does not show (mockup 3)?
>
> For information: the number "→ n" counts all references of a doc, also those with "FEAT - not shown", so that the number and the list match (decided by the project lead on 2026-12-25).

Answer: the warnings are clear. ← and → are clear after the explanation of the project lead; a label would help (see 0.0010).

## Reliability

<!-- Audience: client; task 18, mockups 5a and 5b -->

> **5.0010**: When the docs folder is empty, SpecVwr shows an empty table with a note (mockup 5a); when it is not found, an error marked ✖ that names the folder and where it comes from (mockup 5b). Do these messages tell you what to do?

Answer (shown as mockups 5a and 5b): 5a (empty folder) is clear. 5b (folder not found): she does not know what to do; she would open the folder in the Explorer. Some more text on what to do would already be good.

## Security

## Maintainability

## Flexibility

## Safety

## More Information

The name of the command and the keys other than the arrow keys, Enter, Esc and F5 are not decided yet (task 19); the mockups show them as open. If the client names keys that she needs, they are written below the question where she names them, as input for task 19.

Keys named in the session of 2026-12-27: she missed F5 (read the docs again), which is in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020); the other keys she used are under 0.0010. Her summary: "In general this will be helping."
