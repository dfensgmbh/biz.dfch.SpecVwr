---
classification: null
created: '2026-12-07T13:56:17.812+01:00'
id: a3dbc7a1-c850-44d6-b436-4a16ce7494e7
status: draft
type: qa
updated: '2026-12-11T12:33:30.279+01:00'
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

Asked at the end, on 2026-12-11, after a summary of the changes. Nothing
is missing and no requirement is unnecessary: "that is ok like that".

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

Answered on 2026-12-11.

- After reading a doc, she closes it again or starts to work on it.
- She needs both: the table again at the same position, and the
  confirmation of the copy of the UUID.
- When the copy is not possible, SpecVwr shows the UUID so that she can
  select and copy it herself (suggestion of the interviewer, accepted by
  the client).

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

- Where to see the incoming references: only in the table (1.0010); the
  open doc does not need to show them.
- Way back: she wants to go back to the table.
- She uses the references when she is not sure in which docs something
  was written: she may know only one doc and searches from there through
  the references.
- History: first she said that going back to the table is enough. When
  asked whether "back" to the table would lose the trail of her search
  from doc to doc, she said that she needs the trail of the search.
  Confirmed: she goes back step by step along the trail, and she can
  also go straight back to the table.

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

The interviewer read the steps of the use case aloud.

- The use case is "probably" how she works after an interview.
- She finds the new artifacts normally with a filter on the date, but
  also by name or in another way.
- She would maybe use the filter "only rows with warnings" when she has
  the feeling that something is amiss.
- A row of an "unsupported type" counts as a warning (in the filter and
  in the number of warnings).

<!-- Audience: client. Added after the second review of PR #1: no REQ says when SpecVwr reads the docs again. Also part of the proof of concept (task 13 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). -->

> **1.0070**: (review) While SpecVwr is open, you or the AI agent create
> or change docs. When must SpecVwr show the change: only when you open
> SpecVwr again, when you press a key to reload, or at once when a file
> changes?

- A new or changed doc shows up after a refresh (b).
- The row is marked as new or changed, for example with a different
  colour.
- She needs a filter for this mark (only the new or changed rows).
- The mark is also clear without colour, for example with a symbol or a
  short word such as `NEW` or `CHG` (suggestion of the interviewer,
  accepted by the client).
- "New or changed" means since she opened SpecVwr: after a second
  refresh she still sees the docs from the first refresh.
- The refresh is a key (keyboard only, REQ
  9cd9aa50-cce0-443a-9399-2fbb57b739f7); which key is part of 4.0010.

<!-- Audience: client. Show REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0 (languages); DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd. -->

> **1.0060**: Languages: the table shows one row for each doc in the
> selected language, English by default. A language cell shows the other
> languages of the doc, and you select one to open it. When a doc does not
> exist in the selected language, the row shows it in its own language
> with a marker. Is this what you need?

Not asked of the client: Irene decided on 2026-12-11 to ask the
maintainer (product owner) this question.

- The product owner asked on 2026-12-11 for a mockup of the language
  behaviour before the decision.
- Decision of the product owner (2026-12-11), after the mockup:
  - The terminal cannot show all columns in one line. Each doc uses two
    lines: line 1 shows the type and the title (the title can wrap),
    line 2 shows the other columns.
  - The type and the status are colour coded.
  - The references are shown with arrows: left (←) for the incoming
    references, right (→) for the outgoing references.
  - The language cell shows only the languages that exist. When the
    doc does not exist in the selected language, SpecVwr shows a
    warning, not a marker.
  - There is no link column: the user selects a language in the
    language cell to open that variant of the doc.
- The mockup below shows the table with the selected language DE.

```plantuml
@startsalt
title Languages in the table (REQ 7dceb03d): mockup, selected language DE, two lines for each doc
{+
  {Docs folder: docs | . | Language: | ^DE^ | . | Search: | "            " }
  ==
  {#
  <b>Type | <b>Title | * | * | * | *
  <b>Status | <b>Updated | <b>Language | <b>References | <b>Warning | <b>UUID
  <back:#1E88E5><color:#FFFFFF> REQ </color></back> | Tabelle zeigt eine Zeile je Dokument, mit den Sprachen der Varianten und | * | * | * | *
  . | einer Warnung, wenn die gewählte Sprache fehlt | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-10 | <b>DE</b> EN FR | ← 1  → 2 | . | 12682c70-07ab-4469-ad29-2d5c115e2ed3
  <back:#8E24AA><color:#FFFFFF> UC </color></back> | Ein Dokument öffnen | * | * | * | *
  <back:#43A047><color:#FFFFFF> accepted </color></back> | 2026-12-09 | <b>DE</b> EN | ← 0  → 3 | . | a16bd780-5710-4082-b4c7-68b71c4075d0
  <back:#00897B><color:#FFFFFF> GOL </color></back> | Find a doc quickly | * | * | * | *
  <back:#1E88E5><color:#FFFFFF> review </color></back> | 2026-12-08 | <b>EN</b> | ← 4  → 0 | <color:#C62828><b>! no DE</b></color> | b81c9c0c-8f80-4265-b117-971533c5abb0
  <back:#E53935><color:#FFFFFF> RSK </color></back> | Docs folder too large | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-07 | <b>FR</b> | ← 0  → 1 | <color:#C62828><b>! no DE</b></color> | 9f3a1c22-4b7e-4d0a-9a51-0c2f5d8e7a10
  }
  ==
  {
  Each doc uses two lines: line 1 = type and title (the title wraps), line 2 = the other columns.
  Type and status are colour coded. <b>DE</b> = the variant shown; EN, FR = the other variants.
  Select a language to open that variant; there is no separate link column.
  ← n = n incoming references, → n = n outgoing references; select them to see the list.
  When the doc has no variant in the selected language, the row shows the variant that exists and a warning.
  }
}
@endsalt
```

![Mockup: languages in the table](../../../img/a3dbc7a1-c850-44d6-b436-4a16ce7494e7-requirements-walkthrough-with-the-client.svg)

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

- She does not know how many docs a folder can have.
- The speed sounds OK for her.
- Reference set: she asked whether the project can test with its own
  repository. The project repository has about 78 docs, too few for a
  test of "several hundred to some thousand docs". Suggestion of the
  interviewer, accepted by the client: a reference set in two parts,
  the real docs of the project repository and docs generated from them
  (new UUIDs and titles) up to an upper limit, for example 3,000 docs; no
  data of a customer. The product owner decides the upper limit.
- Decision of the product owner (2026-12-11): the upper limit is 3,000
  docs. The generated docs are synthetic and cover all doc types that
  SpecVwr supports (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3), with
  references between them. A script makes them: Python with typer, run
  with uv; it takes the total number of docs and a ratio (0.00 to 1.00)
  for each doc type, uses lorem ipsum text with tech tags chosen at
  random, and adds the references between the docs automatically
  (feat-8, GitHub issue #8).

## Compatibility

<!-- Audience: client. REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 055b79d7-6787-4607-a178-c9b59f8c527d. -->

> **3.0010**: SpecVwr runs in OpenCode in the terminal, on Linux and
> Windows, and reads the docs folder that SpecMgr uses. Which operating
> system do you use, and do you already use OpenCode in the terminal?

- She normally uses Windows, and she also has a machine with Linux.
- She already uses OpenCode in the terminal.

<!-- Audience: client. Added after the second review of PR #1: no REQ yet for the lowest OpenCode version, the minimum terminal size, how the user opens SpecVwr, and a terminal without clipboard. -->

> **3.0020**: (review) Your OpenCode setup: which OpenCode version do you
> use, and do you update it often? How large is your terminal window
> usually (full screen, or a part of the screen)? How do you want to open
> SpecVwr in OpenCode, for example with a command such as "/specvwr" or
> with a key? Do you sometimes work in a terminal over SSH (where copy to
> the clipboard may not work)?

- OpenCode version: 1.19.4 at the moment; this can change.
- Terminal window: normally full screen; this can change.
- She opens SpecVwr with a command.
- She sometimes works in a terminal over SSH.
- Decision of the product owner (2026-12-11): the lowest supported
  OpenCode version is 2.0; SpecVwr does not support OpenCode 1.x (also
  not 1.19).
- Decision of the product owner (2026-12-11): the minimum terminal size
  is 113 columns and 19 rows (the terminal window of the product owner).
  With two lines for each doc (1.0060), a page then shows about 7 docs.

## Interaction Capability

<!-- Audience: client. REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 (keyboard only). -->

> **4.0010**: You can use all functions with the keyboard only. Which
> keys do you expect, for example the arrow keys to move, Enter to open,
> Esc to go back, "/" to search? Do you know keys from other tools that
> SpecVwr should use too? (review) Which OpenCode keys do you use often?
> SpecVwr must not take them away.

- Keys she uses: the arrow keys, Enter, Esc, F5 to refresh,
  Ctrl+Shift+C and Ctrl+Shift+V, Alt+Shift+Enter, Ctrl+A, Ctrl+E and
  Ctrl+L; maybe others that she cannot think of now.
- Keys from other tools: none right now.
- OpenCode keys that SpecVwr must not take away: the keys above.
- Refresh (1.0070): F5.

<!-- Audience: client. REQ 884270b0-5c16-4827-acd5-2e72f3835012 (English user interface). -->

> **4.0020**: The user interface of SpecVwr is in English only. Is this
> OK for you and for the other users (architects, testers)?

OK.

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

- The warning tells what the problem is.
- Where: in the warning column (1.0010), and the cell with the problem
  is marked too.
- Empty docs folder: an empty table with a note, not an error.
- Clear without colour, with a symbol: yes.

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

- OK for her work.
- She needs nothing else for classified docs.

<!-- Audience: client. New after the CISO meeting of 2026-12-08: REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0 (OTel), REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b (file and network), REQ 83ba66d1-a64a-4537-96b7-93f862930d1b (log folder), REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d (.gitignore). -->

> **6.0020**: Logs: SpecVwr writes a log file, in a folder that you set
> or else in the folder where you start OpenCode (often your project
> folder; a `.gitignore` entry keeps the log files out of git). It can
> also send the logs to a log server. Both can be switched on or off
> independently. Which one should be on when you start SpecVwr for the
> first time? Where do you want the log files: in the project folder or
> in a separate folder?

- The client: "whatever the CISO said".
- Default at the first start: the CISO did not decide it (QA
  f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060: the file and the network
  can be switched on and off independently). The client has no
  preference; the product owner decides, with the CISO if necessary.
- Decision of the product owner (2026-12-11): at the first start, the
  log file is on and the logging over the network is off. The logging
  over the network is opt-in (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).
- Location of the log files: as the CISO decided (6.0060): an
  environment variable sets the folder, else the current working
  directory; a `.gitignore` entry keeps the log files out of git.

## Maintainability

## Flexibility

<!-- Audience: client. REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 (npm package). -->

> **8.0010**: SpecVwr comes as an OpenCode plugin from npm. Who installs
> OpenCode plugins on your computer: you, or the IT department? Does your
> computer have access to the internet for this?

- She installs OpenCode plugins herself, with help from the IT
  department.
- Her computer has access to the internet for this.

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
- 1.0030, UC a16bd780-5710-4082-b4c7-68b71c4075d0: keep both steps (the
  table again at the same position; the confirmation of the copy) and
  add a REQ for each. REQ 0e5b76b5-a109-4b53-8339-e25586372c77: when the
  copy is not possible, SpecVwr shows the UUID so that the user can
  select and copy it.
- 1.0040, UC a788d4f7-6040-496b-a85d-9b9b0df076b6: keep the step "go
  back with a history" (the trail of the search from doc to doc) and add
  a REQ for it, together with a way back to the table. REQ
  d3310bd9-8c77-48d1-9073-6b05127dfb62: the incoming references are
  shown in the table, not in the open doc. Add a UC step for the search
  through the references when the user knows only one doc.
- 1.0050, UC abfa2eb2-c1f0-4043-8edc-f91969ca891e: step 2 finds the new
  artifacts with the date filter (1.0020) or by name or in another way;
  add a step or extension for the filter "only rows with warnings" when
  the user has the feeling that something is amiss (REQ
  840cc1d4-081c-48ed-92a7-0e1a77a441a8). REQ
  76b86c66-157a-49ef-be04-1c20d3cdb1d9 and REQ 840cc1d4: a row of an
  "unsupported type" counts as a warning.
- 1.0070, new REQs: SpecVwr reads the docs again when the user presses
  the refresh key; rows of docs that are new or changed since SpecVwr was
  opened are marked (colour and a symbol or word); a filter shows only
  these rows. UC abfa2eb2-c1f0-4043-8edc-f91969ca891e: answers its open
  issue "new docs without a restart"; add the refresh and the filter as
  steps.
- 1.0060, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0 and DEC
  47ea1248-18ba-4dc2-8bea-3ff50ca2addd: no marker; a missing selected
  language is a warning; the language cell shows only the existing languages and opens a variant;
  no link column (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, 1.0010). REQ
  67443692: two lines for each doc (type and title; the other columns);
  type and status colour coded; references as arrows (← in, → out)
  (product owner, 2026-12-11).
- 2.0010, REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ
  f37bc57a-0585-42ef-aab2-69d1e418fb58, GOL
  b81c9c0c-8f80-4265-b117-971533c5abb0: the speed is OK for the client.
  Reference set: the real docs of the project repository plus generated
  docs up to an upper limit of 3,000 docs (product owner, 2026-12-11).
  The generated docs are synthetic, cover all supported doc types with
  references between them, and are made by the script of feat-8
  (GitHub issue #8; Python, typer, uv; total number of docs and a ratio
  for each type).
- 4.0010, REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7: arrow keys to move,
  Enter to open, Esc to go back, F5 to refresh. New REQ: SpecVwr does
  not take away Ctrl+Shift+C, Ctrl+Shift+V, Alt+Shift+Enter, Ctrl+A,
  Ctrl+E and Ctrl+L (the list may grow; check the OpenCode key bindings).
- 4.0020, REQ 884270b0-5c16-4827-acd5-2e72f3835012: confirmed, no change.
- 5.0010, REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937 and REQ
  e5afbfa8-8c8b-4a58-a047-e17275703744: the warning tells what the
  problem is; it is shown in the warning column and the cell with the
  problem is marked; "also clear without colour" (with a symbol) goes
  into the statement. UC 88392659-e2a7-4aff-9071-ebc40d7dbafb: an empty
  docs folder shows an empty table with a note, not an error.
- 6.0010, REQ c2f70569-d631-49ed-8d81-060b5e4334f4, REQ
  3667bb3a-a933-4212-8e65-c47856ee4fd4, REQ
  3c3b3a6e-1b64-40d1-8651-a55c273ba772: confirmed, no change.
- 6.0020, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b: at the first start
  the log file is on and the logging over the network is off; the
  logging over the network is opt-in (product owner, 2026-12-11). REQ
  83ba66d1-a64a-4537-96b7-93f862930d1b and REQ
  343d6750-6cfe-4491-bab9-51ffb6fa033d: confirmed, no change.
- 3.0010, REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ
  e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ
  055b79d7-6787-4607-a178-c9b59f8c527d: confirmed, no change (Windows
  and Linux are both used).
- 3.0020, new REQs: the lowest OpenCode version is 2.0, no support for
  OpenCode 1.x (the client uses 1.19.4; product owner, 2026-12-11); a
  minimum terminal size of 113 columns and 19 rows (the client uses full
  screen, which can change; product owner, 2026-12-11; REQ
  a01a22dc-2a00-4301-b8ce-287302ffc76a; the OpenCode version is in REQ
  c61eb452-905b-4133-87f2-ce2aca714e52); SpecVwr opens
  with a command;
  no clipboard over SSH (the client uses SSH sometimes; see 1.0030).
- 8.0010, REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82: confirmed, no change
  (she installs with help from the IT department; internet access is
  available). The installation guide (training, task 34 of TSK
  f7468942-1f7e-4f56-ae74-a143c498b8e3) should also suit the IT
  department.
- 0.0020: nothing missing, nothing to remove.

Open points for the product owner (from the walkthrough): none.

Decided by the product owner on 2026-12-11: 2.0010 (upper limit 3,000
docs, synthetic docs made by a script), 6.0020 (log file on, logging
over the network off by default), 3.0020 (lowest OpenCode version
2.0; minimum terminal size 113 columns and 19 rows) and, after a
mockup, 1.0060 (languages and the two-line layout of the table).
