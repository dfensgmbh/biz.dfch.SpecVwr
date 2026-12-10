---
classification: null
created: '2026-12-07T13:56:17.812+01:00'
id: a3dbc7a1-c850-44d6-b436-4a16ce7494e7
status: draft
type: qa
updated: '2026-12-10T17:24:44.560+01:00'
version: 1.0.0
---

# Requirements Walkthrough With the Client

## General

### Introduction

This guide is for the requirements walkthrough with the client (key user)
on 2026-12-08 (task 10 of the project plan TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3; competencies a1.6, g1.3, g1.7).
Interviewer: Irene Hofstetter. Interviewee: the client.

Roles: the client is the person who will use SpecVwr. She works for a
customer of d-fens, not for d-fens; her job there is business analyst, but she is not the business analyst of this project.
Irene Hofstetter, the project lead, does the business analysis and the
requirements engineering for SpecVwr; this is not part of the work of the
client (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles).

Goal: the client checks the goals, use cases and requirements of the first
version of SpecVwr. For each group, Irene shows the documents and asks the
question. The client checks each requirement against these criteria:

- Understandable: is it clear what SpecVwr does?
- Correct: is this what you need?
- Complete: is something missing?
- Necessary: do you really need it?
- Testable: can you see at the acceptance whether it works?

Write the answer below each question, in place of `TODO: answer pending`.
Short notes are enough, for example "OK", "change: …", "missing: …",
"unclear: …". Findings that change a requirement go into the list under
More Information.

Agenda (about 105 minutes), in this order:

1. Goals (0.0010), 5 minutes.
2. Use cases and functions (1.0010 to 1.0070), 50 minutes. This is the
   main part.
3. Speed, keyboard, warnings, security and logs (2.0010, 4.0010, 4.0020,
   5.0010, 6.0010, 6.0020), 30 minutes.
4. Installation and computer (3.0010, 3.0020, 8.0010), 10 minutes.
5. At the end: what is missing (0.0020), 10 minutes.

The second review of PR #1 by the product owner (2026-12-07) found points
that make some requirements not testable (numbers, rules that are not
stated, UC steps without a REQ). They are in the questions below,
marked "(review)". They do not block PR #1, but please get an answer for
each of them.

Use simple words. Explain technical terms with an example of what the user
does (lesson from QA 850d1d09-40af-480b-b716-33295a157159, 1.0041).

### Raw Requirements

The requirements come from the interviews in QA
850d1d09-40af-480b-b716-33295a157159 (maintainer, client, maintainer meeting
of 2026-12-06) and from the review of PR #1 by the product owner
(2026-12-07). The product owner decided that all requirements are MUST.
The goals are GOL 7ce2584e-06f3-48de-8d7e-100c04963d54 (find docs), GOL
b81c9c0c-8f80-4265-b117-971533c5abb0 (see the relations), GOL
d637f63d-b85e-4898-845c-578a38e19c1b (deliver by 2027-02-20) and GOL
fcb3a8e1-db52-455e-94c1-33b4c359c0a9 (easy to maintain).

## Elicitation Context

<!-- Audience: client. Agenda point 1. Show GOL 7ce2584e and GOL b81c9c0c. -->

> **0.0010**: The two goals for you are: "Find SpecMgr docs in OpenCode"
> (search, filter, sort, open a doc) and "See the relations between
> artifacts quickly" (follow references, see which docs refer to a doc,
> first page within 20 seconds). Do these goals describe why you want
> SpecVwr? Is a goal missing?

What is missing in the first goal is that we want the info to appear in a table. Do you think, that has to be part of the goal or is that already to specific?

the 20sec is a performance requieremnt and not a goal. the rest is ok of the second goal.

The client agrees: the table is a solution, not a goal; it stays out of
GOL 7ce2584e-06f3-48de-8d7e-100c04963d54 (covered by REQ
67443692-c8cf-4827-93e2-c9ada1ecabdd and DEC
6aebed76-8d20-4fe1-be22-f5f36eec0e0b). The 20 seconds go out of GOL
b81c9c0c-8f80-4265-b117-971533c5abb0 (covered by REQ
316a93c5-4a82-4ebf-8937-36d731c36924).

<!-- Audience: client. Agenda point 5: ask this question at the end. -->

> **0.0020**: We went through all requirements. Is something missing that
> you need in early June 2027? Is there a requirement that you do not need?

TODO: answer pending

## Functional Suitability

<!-- Audience: client. Show UC 88392659-e2a7-4aff-9071-ebc40d7dbafb (Browse the Docs in the Table); REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd (table), REQ f37bc57a-0585-42ef-aab2-69d1e418fb58 (pages), REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3 (types), REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 (all docs, no classification column, decided by the CISO on 2026-12-08), REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9 (unknown type). -->

> **1.0010**: The table: SpecVwr shows one row for each doc, in pages.
> It shows these types: GOL, REQ, UC, DEC, RSK, TSK, QA, PRB, SOP, VCR,
> TXT and SVG; not ADR, FEAT and SYSRS. SpecVwr shows all docs and does
> not show the classification (decided by the CISO). A doc of an unknown
> type gets a row marked "unsupported type". Which columns do you need in
> the table (for example type, title, status, priority, updated)? In
> which order?

Columns, in this order: type, title, status, updated, language, link, references.

- link: the link to the doc itself.
- references: outgoing and incoming, as a list; each reference can be
  selected to open the doc (the client said "clickable").
- Added after suggestions: a warning marker and the UUID. The UUID is the
  last column, because it is the longest; the warning marker is just
  before it.
- Not selected: priority.

Full order: type, title, status, updated, language, link, references,
warning, UUID.

<!-- Audience: client. Show UC 54fc7288-f870-4b0d-93dc-a4c200f35429 (Find Docs With Search, Filter and Sort); REQ 80be3836-6781-4659-b3c1-d66bb3f51cad (search), REQ 472493f8-07c9-43b9-8dba-c187a2362bf1 (filter), REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c (sort). -->

> **1.0020**: Find docs: you search for a text in one column at a time,
> and SpecVwr highlights the hits. You filter on one or more columns at
> the same time, as in Excel. You sort by a column, ascending or
> descending. Please walk through the use case "Find Docs With Search,
> Filter and Sort". Does it match how you look for a doc? Is a search in
> one column at a time enough, or do you also need a search in all
> columns? (review) Must the search find a part of a word ("conf" finds
> "configuration")? Must it ignore upper and lower case? "Filter as in
> Excel": which kinds of filter do you need, for example select values
> from a list, "contains a text", or a date range?

- The use case matches how she looks for a doc.
- Search: in all columns, and also in one column at a time.
- The search finds a part of a word ("conf" finds "configuration").
- The search ignores upper and lower case.
- Filter kinds: select values from a list, "contains a text", and a date
  range.

<!-- Audience: client. Show UC a16bd780-5710-4082-b4c7-68b71c4075d0 (Read a Doc); REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a (content), REQ 0e5b76b5-a109-4b53-8339-e25586372c77 (copy the UUID). -->

> **1.0030**: Read a doc: when you open a doc, SpecVwr shows its
> frontmatter, its title and its text, formatted, and you can scroll. You
> can copy the UUID of the doc, for example to ask the AI agent in
> OpenCode to change the doc. Please walk through the use case "Read a
> Doc". What do you do after you have read a doc? (review) The use case
> says that you then see the table again at the same position, and that
> SpecVwr confirms the copy of the UUID. Do you need both? What if the
> copy is not possible (for example in a terminal over SSH)?

TODO: answer pending

<!-- Audience: client. Show UC a788d4f7-6040-496b-a85d-9b9b0df076b6 (Follow a Reference to a Related Doc); REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994 (follow a reference), REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 (incoming references), REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f (unsupported types). -->

> **1.0040**: References: when a doc refers to another doc, you select the
> reference to open that doc. A reference is an entry under "Related
> Artifacts" or a UUID in the text. For each doc, you also see which docs
> refer to it, so you see what a change affects. A reference to an ADR, a
> FEAT or a SYSRS shows "not shown" and no warning. Please walk through
> the use case "Follow a Reference to a Related Doc". Where do you want to
> see the docs that refer to a doc: in a column of the table, or when you
> open the doc? Do you need a way back to the doc where you started?
> (review) Is one step back enough, or do you need a history of all the
> docs you opened (back several steps)? When do you use the list of docs
> that refer to a doc: in which step of your work?

TODO: answer pending

<!-- Audience: client. Show UC abfa2eb2-c1f0-4043-8edc-f91969ca891e (Check New Artifacts After an Interview); REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8 (warning filter and count). This is the main use case of the BA (QA 850d1d09, 0.0050). -->

> **1.0050**: Your main use case: after an interview you create new
> artifacts and check how they relate to the existing ones, and you look
> for contradictions. SpecVwr can show only the rows with warnings, and it
> shows the number of warnings. Please walk through the use case "Check
> New Artifacts After an Interview" step by step. Does it match your work
> after an interview? Which step is missing or different? (review) The use
> case filters on the date of the last change: do you need this filter?
> When you use the filter "only rows with warnings": where do you use it
> in the use case? Must a row of an "unsupported type" count as a warning
> (in the filter and in the number of warnings)?

TODO: answer pending

<!-- Audience: client. Added after the second review of PR #1: no REQ says when SpecVwr reads the docs again. Also part of the proof of concept (task 13 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). -->

> **1.0070**: (review) While SpecVwr is open, you or the AI agent create
> or change docs. When must SpecVwr show the change: only when you open
> SpecVwr again, when you press a key to reload, or at once when a file
> changes?

TODO: answer pending

<!-- Audience: client. Show REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0 (languages); DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd. -->

> **1.0060**: Languages: the table shows one row for each doc in the
> selected language, English by default. A language cell shows the other
> languages of the doc, and you select one to open it. When a doc does not
> exist in the selected language, the row shows it in its own language
> with a marker. Is this what you need?

TODO: answer pending

## Performance Efficiency

<!-- Audience: client. Show REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e, REQ 10e41b79-c642-4adf-8fec-9f2060315680. -->

> **2.0010**: Speed: the first page of the table shows within 20 seconds,
> each next page within 7 seconds. After a search, a filter or a sort, the
> first page of the result shows within 7 seconds. How many docs does your
> largest SpecMgr folder have? Is this speed good enough for your work
> after an interview? (review) The requirements say "several hundred to
> some thousand docs". To test the speed, we need a reference set of docs:
> can you give us a real folder (or its size: number of docs per type, and
> the largest doc) that we can use or copy for the tests?

TODO: answer pending

## Compatibility

<!-- Audience: client. REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 055b79d7-6787-4607-a178-c9b59f8c527d. -->

> **3.0010**: SpecVwr runs in OpenCode in the terminal, on Linux and
> Windows, and reads the docs folder that SpecMgr uses. Which operating
> system do you use, and do you already use OpenCode in the terminal?

TODO: answer pending

<!-- Audience: client. Added after the second review of PR #1: no REQ yet for the lowest OpenCode version, the minimum terminal size, how the user opens SpecVwr, and a terminal without clipboard. -->

> **3.0020**: (review) Your OpenCode setup: which OpenCode version do you
> use, and do you update it often? How large is your terminal window
> usually (full screen, or a part of the screen)? How do you want to open
> SpecVwr in OpenCode, for example with a command such as "/specvwr" or
> with a key? Do you sometimes work in a terminal over SSH (where copy to
> the clipboard may not work)?

TODO: answer pending

## Interaction Capability

<!-- Audience: client. REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 (keyboard only). -->

> **4.0010**: You can use all functions with the keyboard only. Which
> keys do you expect, for example the arrow keys to move, Enter to open,
> Esc to go back, "/" to search? Do you know keys from other tools that
> SpecVwr should use too? (review) Which OpenCode keys do you use often?
> SpecVwr must not take them away.

TODO: answer pending

<!-- Audience: client. REQ 884270b0-5c16-4827-acd5-2e72f3835012 (English user interface). -->

> **4.0020**: The user interface of SpecVwr is in English only. Is this
> OK for you and for the other users (architects, testers)?

TODO: answer pending

## Reliability

<!-- Audience: client. REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd; DEC f2633a37-873f-4ed7-b7d6-eb3d68986061. -->

> **5.0010**: Warnings and errors: when a doc is not valid or a reference
> points to a doc that does not exist, SpecVwr shows a warning in colour
> (also clear without colour) and shows all other docs. When SpecVwr
> cannot work at all, for example the docs folder is missing, it shows an
> error that names the problem. What must a warning tell you, so that you
> can repair the doc? (review) Where do you want to see the warning: on
> the whole row, or in the cell with the problem? When the docs folder is
> empty: is this an error, or an empty table with a note? The warning
> must also be clear without colour (some terminals show no colour, and
> some users are colour-blind), for example with a symbol: is this OK?

TODO: answer pending

## Security

<!-- Audience: client. REQ c2f70569-d631-49ed-8d81-060b5e4334f4 (no changes), REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 (local), REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 (all docs, no classification column). Answers of the CISO of 2026-12-08: QA f1070db2-2f12-4885-99ae-ad067904eb48. -->

> **6.0010**: SpecVwr only shows docs; you cannot change a doc in
> SpecVwr. SpecVwr runs with your user rights, so it shows only the docs
> that you may see anyway, and it does not show the classification
> (decided by the CISO). SpecVwr does not give doc content to the AI
> model. The only data it writes are log files (in a folder that you
> set, or in the current folder) and, if you switch it on, logs that it
> sends to a log server. Is this OK for your work? Do you need anything
> else for classified docs?

TODO: answer pending

<!-- Audience: client. New after the CISO meeting of 2026-12-08: REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0 (OTel), REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b (file and network), REQ 83ba66d1-a64a-4537-96b7-93f862930d1b (log folder), REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d (.gitignore). -->

> **6.0020**: Logs: SpecVwr writes a log file, in a folder that you set
> or else in the folder where you start OpenCode (often your project
> folder; a `.gitignore` entry keeps the log files out of git). It can
> also send the logs to a log server. Both can be switched on or off
> independently. Which one should be on when you start SpecVwr for the
> first time? Where do you want the log files: in the project folder or
> in a separate folder?

TODO: answer pending

## Maintainability

## Flexibility

<!-- Audience: client. REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 (npm package). -->

> **8.0010**: SpecVwr comes as an OpenCode plugin from npm. Who installs
> OpenCode plugins on your computer: you, or the IT department? Does your
> computer have access to the internet for this?

TODO: answer pending

## Safety

## More Information

Requirements that are technical and not part of the walkthrough with the
client (only for information): CI gates (REQ
0eeae506-a7e9-4f41-8bf7-141aaa21c024), 99 % line coverage (REQ
5d94e14a-5632-4d7b-ad14-eb27b06bf24c), architecture model (REQ
37f868d0-a671-4a02-8316-0a46c52b3007), licence (REQ
3c42b28e-8e91-4235-bf4b-e5597e95108f), OpenCode plugin conventions (REQ
555544de-a3a9-40bd-b066-eefef50b410a).

Changes from the second review of PR #1 that follow the walkthrough (do
them after the walkthrough, with the answers):

- REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937: put "also clear without
  colour" into the statement (now only in the Description of REQ
  e5afbfa8-8c8b-4a58-a047-e17275703744); add where the warning is shown
  (5.0010).
- REQ 80be3836-6781-4659-b3c1-d66bb3f51cad: case and part-of-word rule
  of the search; REQ 472493f8-07c9-43b9-8dba-c187a2362bf1 and REQ
  15c537b0-6922-4690-9eb8-0af7ce4b037c: list of the filter kinds (1.0020).
- REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ
  f37bc57a-0585-42ef-aab2-69d1e418fb58, GOL
  b81c9c0c-8f80-4265-b117-971533c5abb0: the reference set of docs
  (2.0010).
- UC steps without a REQ: go back with a history (UC
  a788d4f7-6040-496b-a85d-9b9b0df076b6), the table again at the same
  position and the confirmation of the copy (UC
  a16bd780-5710-4082-b4c7-68b71c4075d0), the filter on the date of the
  last change (UC abfa2eb2-c1f0-4043-8edc-f91969ca891e). Add a REQ or
  remove the step.
- REQs that no UC uses: REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8, REQ
  8cc825b6-57c1-4282-9f0b-fc2d6f46982f, and the incoming references of
  REQ d3310bd9-8c77-48d1-9073-6b05127dfb62. Add a UC step for each.
- REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9 and REQ
  840cc1d4-081c-48ed-92a7-0e1a77a441a8: does an "unsupported type" row
  count as a warning (1.0050)?
- UC 88392659-e2a7-4aff-9071-ebc40d7dbafb: empty docs folder (5.0010).
- New REQs: when SpecVwr reads the docs again (1.0070), the lowest
  OpenCode version, the minimum terminal size, how the user opens
  SpecVwr, no clipboard (3.0020), keys that conflict with OpenCode
  (4.0010).

Findings (write one line for each finding: question, requirement, what
changes):

- 0.0010, GOL b81c9c0c-8f80-4265-b117-971533c5abb0: remove "first page
  within 20 seconds" (a performance requirement, REQ
  316a93c5-4a82-4ebf-8937-36d731c36924).
- 1.0010, REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd: the columns in the
  order type, title, status, updated, language, link, references
  (outgoing and incoming, each can be selected), warning, UUID; no
  priority column.
- 1.0020, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad: search in all
  columns and in one column; part of a word; ignores upper and lower
  case. REQ 472493f8-07c9-43b9-8dba-c187a2362bf1: filter kinds "select
  values from a list", "contains a text", "date range".
- TODO: findings from 1.0030 onwards (the walkthrough continues later).
