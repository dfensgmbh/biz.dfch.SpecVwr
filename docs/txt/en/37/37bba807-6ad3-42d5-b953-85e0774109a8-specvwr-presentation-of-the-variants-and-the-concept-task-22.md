---
classification: null
created: '2026-12-27T09:42:56.659+01:00'
id: 37bba807-6ad3-42d5-b953-85e0774109a8
status: draft
type: txt
updated: '2026-12-27T12:18:09.609+01:00'
version: 1.0.0
---

# SpecVwr Presentation of the Variants and the Concept (Task 22)

<!-- Task 22 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK a5.1 to a5.4, and g4.3 for the ethical and legal points). Feature feat-135-task-22-presentation, GitHub issue #135. Draft of 2026-12-27 for the presentation on Thu 2026-12-31 (GitHub issue #5). -->

Status: draft of 2026-12-27. The project lead checks the plan and the material and confirms the date with the maintainer and the client (Task 100.110 of feat-135).

## Plan of the Presentation

| Item | Plan | Source |
|---|---|---|
| Goal | The maintainer and the client know which variants were compared, what was decided and why, and how SpecVwr is built; their questions and their feedback are recorded before P2 starts. | Task 22 of the project plan |
| Audience | The maintainer (also the product owner) and the client (key user, business analyst). The client needs the effect on her work; the maintainer needs the reasons and the risks. | Project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles |
| Date | Thu 2026-12-31 (half day), before the checkpoint (task 42) on the same day; confirmed by the maintainer and the client (told by the project lead, 2026-12-27). | GitHub issue #5 |
| Duration | About 60 minutes: 30 minutes of slides (with slide 5a), 15 minutes of questions and feedback, and 15 minutes for the time jump with the maintainer (task 40). | Proposal of the project lead |
| Means | The slides of this outline on the screen, the SVG views of the architecture model, and a short live view of the clickable prototype (feat-131, PR #132) when there is time. | This document |
| Result | The questions and the feedback in the section Feedback of this document; changes that the feedback asks for get their own work units. | Plan of feat-135 |

The presentation shows facts only from the sources in each slide. Decisions that are not merged yet (PR #44, #46, #56, #115) are shown as "ready for review".

## Slides

### Slide 1: Why We Are Here

- Where the project is: end of P1 (research and concept), P2 (realisation) starts on 2027-01-04; the release 1.0.0 is on 2027-02-20 (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Time).
- What this session gives: the variants, the decisions, the concept, and the plan.

Speaker notes: two minutes. Name the audience and what you ask from them: questions and feedback, no new decisions in this session. On the morning of 2026-12-31, before the session: check the state of PR #44, #46, #56, #115, #129 and #132 and write "merged" or "ready for review" into the speaker notes of slides 3 to 7 and 5a.

### Slide 2: Three Questions, Three Groups of Variants

- Group A: how does SpecVwr read the docs?
- Group B: how does SpecVwr keep the docs index in memory?
- Group C: how does SpecVwr show the table in the TUI?
- Method: must criteria M1 to M6 first, then a weighted scoring with K1 to K5 (TXT b048e07f-429c-4cbb-81f0-70080b62c52c).

Speaker notes: explain the must criteria in one sentence each, for example M1 "all data stays on the local computer" (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4) and M5 "first page within 20 seconds" (REQ 316a93c5-4a82-4ebf-8937-36d731c36924). The weights are K1 maintainability 0.22, K2 functionality 0.34, K3 effort until the deadline 0.17, K4 dependencies and platform risk 0.22, K5 performance reserve 0.05, confirmed by the product owner on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0020).

### Slide 3: Group A: SpecVwr Reads the Files Directly ("A1 light")

- Spike A: the MCP way (`experimental.mcp.app.call`) is experimental; SpecVwr does not use it (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc, Recommendation).
- Decision: SpecVwr reads only a fixed part of the format: the frontmatter with a safe YAML parser, the first H1 as the title, the typed and untyped references (DEC d2b567df-ca4d-499b-b1c5-b9420659df25).
- Spike B: the reader reads the 3,345 files of the test set in 0.26 to 0.27 s warm and 2.4 s cold on Windows, and in 3.2 to 3.5 s in WSL 2 (TXT 7b899d46-8d99-465b-bbd2-f060d635b532).
- A2 (specmgr CLI) is excluded with specmgr 0.40.0; A3 (`specmgr lint` in the background) is in Vnext (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010).

Speaker notes: for the client: the table opens in a few seconds even with thousands of docs. For the maintainer: a change of the schemas in specmgr does not break SpecVwr, because it reads only the fixed fields.

### Slide 4: Group B: Own Data Structures in Memory (B1)

- B1 4.61 against B2 (SQLite in memory) 2.88; the sensitivity check does not change the result (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f).
- Main reasons: no dependency on `bun:sqlite` (K4), and the search for a part of a word with umlauts works without extra features (K2, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad).
- The index is in memory only and is built each time the view opens (TXT 30490230-e764-49f3-acf1-45e597223d25).

Speaker notes: for the client: the search finds a part of a word, also with umlauts. The data model (task 16) follows from B1; it is ready for review in PR #56.

### Slide 5: Group C: OpenTUI TextTable With Own Cleaning (C1)

- C1 4.05, C2 (own table) 3.27, C3 (select list) 2.98; C2 stays the fallback (DEC 1a22ba00-985c-4094-a65f-aa224ba28876).
- Each cell is cleaned by SpecVwr, against Markdown injection (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).

Speaker notes: for the client: no doc can mess up the screen, because each cell is cleaned. The three DECs of task 14 are ready for review in PR #44.

### Slide 5a: What Changed After the Session With the Client (2026-12-27)

- The client used the clickable prototype in the time jump (QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, PR #129).
- Done in the prototype (Phase 127 of feat-131, PR #132): calm pastel colours; an empty line between the docs; the trail "You are here" with the type and the title instead of the UUID; Home goes back to the table; the labels "← n in  → n out"; Backspace clears the search; the message "folder not found" says what to do.
- Planned for P2: the sort by a column (REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c, I2).
- For the product owner to decide: the search on every screen, also inside a doc (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad covers the columns only), and an optional graphical view of where the user is, which touches DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b (table instead of a diagram).

Speaker notes: three minutes. Show the prototype live for two minutes, so that the client sees her changes; it stays open for Part 2. Added by the project lead on 2026-12-27.

### Slide 6: How SpecVwr Is Built: the Layer Model

- Five layers: TUI part, RPC, server part, docs index, file system (TXT f66c44fd-04ff-424d-8a9d-dd6726404988, Layer Model).
- The TUI part shows only what it gets through the RPC; the server part finds the docs folder, builds the index and cleans each value; the file system layer reads read-only.
- Show: SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 (system context, VP01) and SVG 8ac1e2c3-f642-476e-b4e2-5cf796cdffb3 (containers, VP02).

Speaker notes: the architecture model has all seven viewpoints of Rozanski and Woods (REQ 37f868d0-a671-4a02-8316-0a46c52b3007); eleven views, ready for review in PR #115. Show more views only when asked: VP04 SVG df159a2d-396b-4bbb-a977-aeae4ba6939c (opening the view), VP06 SVG 8fcf1845-d6bc-411a-ba12-d87c64fb607e (deployment on the computer of the user), VP07 SVG 50ba7cb1-3d5d-49a9-85e7-a952ec525c54 (operation).

### Slide 7: Security: the Main Threats and the Measures

- Method: STRIDE with ISO/IEC 27001:2022 Annex A (TXT 1d93c08a-effd-4bda-9277-385b80143147).
- Main threat: escape sequences and control characters in a doc reach the terminal (T01); measure: SpecVwr cleans every value before it shows or logs it (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
- Further examples: a safe YAML parser (T05), read-only access (T08, REQ c2f70569-d631-49ed-8d81-060b5e4334f4), the supply chain of the npm package (T11, RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5).

Speaker notes: the threat model and the new REQs and RSK are ready for review in PR #46.

### Slide 8: Ethical and Legal Points

- Local only: SpecVwr sends no data to a system outside the local computer, except its logs over the network when the user switches this on (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).
- Read-only: SpecVwr does not change, create or delete docs (REQ c2f70569-d631-49ed-8d81-060b5e4334f4).
- Classified docs: OpenCode sends the chat content to an AI model provider. SpecVwr runs with the rights of the logged-in user, treats all docs the same and does not show the classification (CISO, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0070); the users get advice on this with the training (task 38).
- Logs: no content of a doc goes into the logs (REQ 3d8e233b-3b28-4210-be16-974a0ca703e8).
- Licence: SpecVwr is free software under AGPL-3.0-only (`REUSE.toml`, `LICENSES/AGPL-3.0-only.txt`).
- Rules: d-fens follows the Grundschutz and the Cyber Security Weisung of the Kanton Bern (CISO, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0040).

Speaker notes: HK g4.3 (decided by the project lead on 2026-12-27). Ask the maintainer and the client: is a point missing, or does a point need a change before P2? REQ 3d8e233b resolves after PR #46 is merged.

### Slide 9: The Plan for P2 and P3

- Three iterations of two weeks (2027-01-04 to 2027-02-12), then delivery and acceptance (2027-02-15 to 2027-02-20) (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Time).
- The work breakdown with the work packages, the milestones and the iteration goals is task 21 (TXT 5b758a4f-6470-4e12-af12-00922f9f73de); its estimates are made with the product owner on 2026-12-30.
- Iteration goals: I1 (2027-01-04 to 2027-01-15) a walking skeleton: the reader, the index, the RPC, the table with paging, all gates in the CI, the test concept; I2 (2027-01-18 to 2027-01-29) all functions of the table and the references, secured: search, filter and sort, the references in both directions, the doc view, the warnings, the cleaning against Markdown injection, the logs; I3 (2027-02-01 to 2027-02-12) the release candidate: the copy of the UUID, the performance tests, the tests on Windows and Linux, the package, the security concept; P3 (2027-02-15 to 2027-02-20) delivery and acceptance.
- Effort of the project lead: 106 h planned for P2 and P3 at two days a week, with a reserve of about 6 h; scope and quality targets stay (99 % line coverage, seven viewpoints, all gates from I1).
- Order of the work: the dependencies and the layers first, then the highest priority; the gates and the security measures in I1; the feedback of the client in the iteration of its work package.

Speaker notes: the numbers are the state of 2026-12-27 (checked by the project lead); on the morning of 2026-12-31, check them against TXT 5b758a4f after the session of 2026-12-30.

### Slide 10: Questions and Feedback

- What is unclear? What is missing? What would you change?

Speaker notes: write each question and each piece of feedback into the section Feedback during the session; read them back at the end.

### Part 2: Time Jump With the Maintainer (Task 40)

About 15 minutes, after the questions. Task 40 of the project plan names the client and the maintainer; the client did the time jump on 2026-12-27 (QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, 0.0010 and 0.0020), the part of the maintainer is still open.

- The maintainer uses the clickable prototype himself (feat-131, PR #132, with the changes of Phase 127).
- Question 1: "Imagine it is June 2027. A business analyst has created five new artifacts with specmgr. You open SpecVwr. Tell me step by step what you do until you know whether the new artifacts fit the existing ones."
- Question 2: "Still in June 2027: what would make you stop using SpecVwr?"
- To observe, as with the client: does he look at the latest changes first, does he use the references in both directions (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, steps 3, 5 and 6), where does he hesitate, and what does he look for that the prototype does not show.

Speaker notes: the answers go into the section Feedback of this document, marked "task 40"; after the session, task 40 can be ticked when both parts are recorded.

## Questions to Expect

| Question | Short answer | Source |
|---|---|---|
| Why not use the SpecMgr MCP server? | It needs an experimental API of OpenCode, and the direct read is fast enough. | TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc |
| Does SpecVwr check if a doc is valid? | No, it does not repeat the checks of specmgr; it shows a warning for the problems in its list. | REQ e5afbfa8-8c8b-4a58-a047-e17275703744 |
| Can SpecVwr show the latest docs after a change? | It reads the docs again each time its view is opened; a refresh key is in Vnext. | Task 13 and task 18 of the project plan |
| Does any data leave my computer? | No, only the logs over the network when the user switches this on. | REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 |
| Can SpecVwr show classified docs to others? | No, it shows only what the logged-in user can read anyway. | QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0070 |
| Will the search work on every screen, also inside a doc? | Not decided yet: the search covers the columns of the table; the product owner decides whether more comes in the first version or in Vnext. | REQ 80be3836-6781-4659-b3c1-d66bb3f51cad; QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, 0.0010 |
| Will there be a graph of where I am? | Not decided yet: the first version shows a table instead of a diagram; the product owner decides. | DEC 6aebed76-8d20-4fe1-be22-f5f36eec0e0b; QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, 4.0040 |
| Can I press F5 to read the docs again? | Not in the first version (Vnext); the docs are read again each time the view is opened. | QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020 |
| Is the plan realistic with so few hours? | 106 h are planned within the budget, with a reserve of about 6 h; each iteration review checks it, and the product owner hears at once when the reserve is used up. | TXT 5b758a4f-6470-4e12-af12-00922f9f73de |
| How do I install it? | From the public npm registry, with a pinned version in `opencode.json(c)`; after an upgrade, restart the OpenCode service. | REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82; TXT b097e48c-517f-407e-acda-cd40b83a20b4 |

## Feedback

To be filled in during the presentation: one line for each question or piece of feedback, with who said it (role) and what follows.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-27 11:17:56.000Z - Checked by the project lead

Irene checked the plan and the slides point by point. The date of 2026-12-31 is confirmed by the maintainer and the client. Changes:
- new slide 5a with the changes after the session with the client
- a check of the PR states on the morning of 2026-12-31
- a sentence for the client on slides 4 and 5
- slide 9 filled in with the state of 2026-12-27
- five more questions to expect

### 2026-12-27 09:53:22.000Z - Time jump with the maintainer

Added Part 2, the time jump with the maintainer (task 40), because the client did her part on 2026-12-27 and the part of the maintainer is still open; the duration is about 60 minutes.

### 2026-12-27 08:43:01.000Z - Draft

Plan of the presentation, ten slides with speaker notes, the ethical and legal points (HK g4.3) and the questions to expect. No new diagrams; the slides show the existing SVG views of the architecture model.
