---
classification: null
created: '2026-11-22T18:45:17.755+01:00'
id: 99136108-dccf-45ba-a974-ded247d4a2c9
status: draft
type: tsk
updated: '2026-12-20T16:40:20.363+01:00'
version: 1.0.0
---

# SpecVwr Project Setup and Requirements Elicitation

<!-- CLOSED since 2026-12-18: the project plan (TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3) is the only task list of the project;
new tasks go only there. The open tasks of this list moved to the project
plan; the done tasks stay here as history, with their date and, where there
is one, the task of the project plan that covers the same work. Both lists
use the numbers 1 to 23 for different tasks, so a reference to a task always
names its list: "task N of the project plan" or "task N of TSK 99136108"
(decided by the product owner in the meeting of 2026-12-18, QA
9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 0.0010 to 0.0030; GitHub issue #59).
The "Recent Updates" below were the handover log of the sessions until
2026-W51; the log is closed: from 2026-W52, the state is in the project plan
and in the feature plans of the open work units (decided by the product
owner on 2026-12-20, GitHub issue #70). No new entries.
Before: open and done tasks from the repository setup and the stakeholder
interviews (QA 850d1d09-40af-480b-b716-33295a157159). -->

- [x] Task 1: Interview the specmgr maintainer and record the answers in the QA. Done by 2026-11-22 (ticked when this list was created, 2eb7e58); same work as task 1 of the project plan.

- [x] Task 2: Delete the old GitHub token with organisation admin rights. Done by 2026-11-22 (2eb7e58).

- [x] Task 3: Turn off AI attribution in commits and pull requests. Done by 2026-11-22 (2eb7e58).

- [x] Task 4: Get approval from a second person and merge PR #1 (setup/specmgr into dev). Done on 2026-12-12: the product owner approved PR #1 and merged it (aabf1bc).

- [x] Task 5: Add the follow-up questions from the QA review to the QA (contradictions, technical risks, open points). Done by 2026-11-22 (2eb7e58).

- [x] Task 6: Set the interview date and update the introduction of the QA. Done by 2026-11-22 (2eb7e58).

- [x] Task 7: Name the users to interview (business analysts, architects, testers; QA 0.0040). Done on 2026-11-29 (handover of 2026-11-29; d1c8b80).

- [x] Task 8: Interview the users and record the answers in the QA. Done on 2026-11-29: the client is the user (business analyst and key user, task 1 of the project plan); her interview is in QA 850d1d09-40af-480b-b716-33295a157159 (decided by the project lead on 2026-12-18; QA 9b4d0dec, 0.0010). Only the client was interviewed; the product owner confirmed the tick on 2026-12-20 (review of PR #60).

- [x] Task 9: Add the commit and review rules from QA 7.0010 to AGENTS.md. Done by 2026-11-22 (2eb7e58).

- [x] Task 10: Add the missing entries to the local AI usage log. Done by 2026-11-22 (2eb7e58).

- [x] Task 11: Get the maintainer's answers to the follow-up questions in the QA (1.0060, 1.0070, 1.0080, 2.0030, 3.0050, 3.0060, 4.0030, 5.0020, 5.0030, 6.0030). Done on 2026-12-06 (meeting with the maintainer; 8af584b).

- [x] Task 12: Confirm whether an OpenCode plugin can call MCP tools, in the OpenCode source code or with the OpenCode maintainers (TODO in QA 1.0040). Done on 2026-11-22 (c3dca6c); same work as task 2 of the project plan. Checked again on 2026-12-18 against OpenCode 2.5.1 for spike A (issue #58).

- [x] Task 13: Select the SpecMgrDemo CI gates that apply to SpecVwr (TODO in QA 7.0010). Done on 2026-12-06 (8af584b).

- [x] Task 14: Confirm the delivery as an npm package built with the OpenCode plugin API (TODO in QA 7.0020). Done on 2026-12-06 (8af584b).

- [x] Task 15: Confirm with the maintainer the commit scope for commits that belong to no feature (AGENTS.md uses no scope until then). Done on 2026-12-06 (8af584b).

- [ ] Task 16: Record how SpecVwr reads the docs (Markdown files or specmgr CLI) as a decision (DEC d2b567df-ca4d-499b-b1c5-b9420659df25), after the proof of concept (tasks 12 to 14 of the project plan). Moved to task 14 of the project plan on 2026-12-18.

- [x] Task 17: Turn the answered QA questions into goals, requirements and use cases (GOL, REQ, UC). Done on 2026-12-13 as task 9 of the project plan (the last five answers came with PR #13).

- [x] Task 18: Request the code owner as reviewer of PR #1 in GitHub (`gh pr edit 1 --add-reviewer <login>`), so that the review shows in the reviewer's queue. Done on 2026-12-05 (09aaf39).

- [x] Task 19: Add `scripts/render-diagrams.sh --check` as a CI gate (a `just` recipe and a CI job), so that a pull request with a missing or out-of-date diagram SVG fails; together with task 13 and task 24 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3); the script renders in a pinned container since 2026-12-13 (a338eba); the CI job and the just recipe come with the first part of task 24 (doc and process gates) on feat-14 (decided by Irene, 2026-12-13). Done on 2026-12-13: the recipe and the CI job `diagrams` (first part of task 24 of the project plan, PR #16).

- [x] Task 20: Make a template for the weekly report (specmgr TXT) and write the first report with a GitHub issue assigned to the product owner (QA 0.0100, AGENTS.md); the first report, TXT 60951a8f-b40d-4bd5-b84b-7d57ca92eb8c with issue #3, is the template for the next ones; from 2026-W51, the template is TXT 1711a38c-507d-471f-94be-2d97d58aa70d (with the rules and the checklist before publishing). Done on 2026-12-06 (dee9f7e).

- [ ] Task 21: Update the system context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d) after the proof of concept and review it with the maintainer (decided on 2026-12-06). Moved to task 5 of the project plan on 2026-12-18; the review was held on 2026-12-18 (QA 9b4d0dec).

- [x] Task 22: The product owner confirms the probability and impact of RSK 4d714447-4ab2-484f-9d81-995a01ad2046 and RSK 77136291-c264-4a44-9e09-e00e7d3a711f. Done on 2026-12-07 (7c22480).

- [ ] Task 23: Before the specmgr pin goes above 0.40.0 (SpecMgr PR #308, open; UC and QA need `version: 2.0.0`, the other types `1.0.0`; a wrong version no longer parses, no migration tool): set `version: 2.0.0` in the 4 QA and 5 UC docs; make the generator of feat-8 write the version of each type and run `just reference-docs`; ask the product owner whether REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd ("supports the format version 1.0.0") becomes "supports the format version of each type" (decided by Irene, 2026-12-14). Moved to task 44 of the project plan on 2026-12-18.

## Recent Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-18 19:45:00.000Z - Handover: end of the session of 2026-12-18

This entry replaces the next steps of the entry of 2026-12-17 15:25Z.

Done on 2026-12-18 (all pushed):

- Meeting with the product owner at the end of P0: QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6 (issue #57, branch feat-57-meeting-2026-12-18, no PR yet) with all answers and three clarifications. Read it before you continue.
- One task list (issue #59, PR #60, reviewer product owner and code owner): the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) is the only task list; this list is closed on that branch; new tasks 44 and 45. A reference to a task always names its list ("task N of the project plan", "task N of TSK 99136108"): both lists use the numbers 1 to 23 for different tasks.
- Vnext (issue #61, PR #62; REQ d86aa7cc on PR #54, f74a095): REQ 21b5b56d, c8844346, 7a88b78e and d86aa7cc have the status `proposed` and the tag `vnext`; REQ c61eb452 supports the current OpenCode version. PR #62 asks the product owner how UC abfa2eb2 changes.
- System context review recorded in TXT 096aa39b (PR #42, c1aa2cd). Install script (PR #32, 94bc04e): ready. Threat model question 3 (PR #46, 1043513). Draft of task 16 of the project plan (issue #55, draft PR #56), reviewed by the project lead. W51 report updated (1f7d826).

Next steps, in this order:

1. Sat 2026-12-19: spike A, time box one day (task 45 of the project plan; issue #58; branch feat-58-spike-a-mcp-server, plan with the findings of the source check in its Design Notes). `filesystem.changed` is not in it (Vnext).
2. Sun 2026-12-20: finish the W51 report: the result of spike A, the effort of the whole week (all work until Sunday counts; the report has the 42 h that the project lead gave in the afternoon of 2026-12-18; ask her for the total of the week), `just burndown 2026-W51` on `origin/dev`, the summary, the risks; PR #18 ready for review; issue and feature for W52.
3. Before Mon 2026-12-21: prepare the sessions with PR #44 and PR #46. The draft of task 16 (PR #56) is already adapted for Vnext (16579a2).
4. Mon 2026-12-21: scoring (task 14) and threat model (task 17) with the product owner; data model (task 16).
5. After the answers of the product owner: UC abfa2eb2 and the proposed UC 72ed8ae2 for the first version with its sequence diagram (PR #62, 4fd6ef9); the to-be process of task 8 of the project plan (TXT b2f03546-0ead-40e9-8dea-b175e5791c7c) has a second diagram for the first version as a proposal (ab864ce, PR #62); after the decision, keep the one that applies and show the changed process to the client again (she saw the first diagram on 2026-12-15); after 2026-12-21: the unit "tick tasks 12, 13 and 5 of the project plan, update the Gantt chart".
6. Clean-up: after the merge of #18, the stash and `backup/feat-14-2026-12-15`. Done on 2026-12-18: the worktrees of feat-30 and feat-38 are removed and the ten local branches of merged PRs are deleted (each checked: PR merged, local branch behind its PR head).

State at the end of the session: the main folder is on the W51 branch; everything is committed and pushed. No other worktrees.

Notes for the agent (learned on 2026-12-18):

- The specmgr MCP server works only on the main folder. Check out the branch of a work unit in the main folder, not in a worktree, before you change specmgr docs.
- Mentions of AI go only into the local AI usage log, nowhere else (decided by the project lead on 2026-12-18).
- Saturday is a normal working day; issue #5 only plans Monday to Friday.
- Stop test processes only by their PID, never by the name of a program.

### 2026-12-17 15:25:00.000Z - Handover: end of the session of 2026-12-17

This entry replaces the next steps of the entry of 13:05Z and of the earlier entries.

What the product owner did on 2026-12-17 afternoon (all pulled; local branches and the worktree of feat-41 are up to date):

- Merged #52 (diagram of task 12) after he changed the boxes A2 (assessed again after the spike dfch/biz.dfch.SpecMgr#310) and A3 (in production a pinned specmgr installed beforehand; no download through `uvx`).
- #18 (this branch): merged `dev` in (`REUSE.toml`: both entries kept); the recipe `burndown` reads `origin/dev` by default, W51 = 27; code review of the burndown tooling: approved after this change (comment of 14:18Z).
- #32: TXT 5830083d corrected (the official plugin guide exists), the recipe `install-opencode` moved to the end of the `justfile`. #42: only the C4 view stays; the model is at `architecture/workspace.dsl`, the export script at `scripts/export-architecture-view.sh`. #44: weights K1 22 %, K2 34 %, K3 17 %, K4 22 %, K5 5 %, a sensitivity check (+/- 5 points) and a tie rule (less than 0.2 apart: more points in K1 wins). #46: answers to the open questions 1, 2, 4 and 5 (protection level "normal" and TLS for the log server, both confirmed by the CISO); the production network is isolated, so `uvx` cannot download at run time.
- New: issue #48 (the RPC of the proof of concept does not check the path; first step of task 18), issue #49 (gate of the test set; task 24 in P2), issue #50 with PR #53 (AGENTS.md for the architecture model; no reviewer requested), and the spike dfch/biz.dfch.SpecMgr#310, assigned to Irene.
- Issue #2, decision of the Auftraggeber (both co-leads) at the end of P0: the results of P0 are accepted; P1 continues with the current plan; the goals, the scope and the acceptance of the release are delegated to the product owner, the decisions at the milestones stay with the Auftraggeber.
- PR #42: review of the system context with the product owner (task 21) on Fri 18.12., 30 minutes; agenda: the five open points in his comment of 14:16Z.

Done in this session: feat-33 (issue #33): REQ 87389da8 with the text of QA 1e1a7781 1.0010 and the rules of 1.0040 to 1.0080 in its description, REQ d86aa7cc with SHOULD (1.0020), priority 20 (1.0030); PR #54 with the product owner as reviewer (30795b9, 073fcc0). The worktree of feat-33 is fast-forwarded to `dev`.

Next steps, in this order:

1. Fri 18.12.: the review of the system context with the product owner (PR #42 comment of 14:16Z); record the result in TXT 096aa39b on the branch of feat-41 (worktree `../biz.dfch.SpecVwr-feat-41`).
2. Fri 18.12.: finish the W51 report (#18): the decision of the Auftraggeber, the review of 18.12., the new issues #48, #49, #50 and dfch/biz.dfch.SpecMgr#310, PR #54, the note that tasks 12 and 13 show as late in the Gantt chart only because they are ticked after 21.12. (comment of the product owner on #18, 14:18Z); `just burndown 2026-W51` (now on `origin/dev`); summary, hours, plan for next week; PR #18 ready for review; issue and feature for W52.
3. #32: the script installs with `--ignore-scripts` and runs the reviewed `postinstall.mjs` explicitly, and rejects an npm under `/mnt/` in WSL 2 (QA 1e1a7781 6.0010); pull the branch first; test on Windows and in WSL 2.
4. Before Mon 21.12.: threat model question 3 (does the OpenCode server accept local calls without a password?), checked in the source of OpenCode 2.5.1 (QA 1e1a7781 6.0050); prepare the sessions with the new state of #44 and #46.
5. Ask the product owner when the spike dfch/biz.dfch.SpecMgr#310 is due and how much time it gets (not in the project plan), and whether Irene reviews PR #53.
6. Later: #48 as the first step of task 18 (test on Windows and in WSL 2). After 21.12.: the unit "tick 12 and 13, Gantt", with the example UUID 9f3a1c22 in QA a3dbc7a1 (1.0080) and the entry for the new session dates in the project plan (0.0090); then the delegation in the project charter.
7. Clean-up: remove the worktrees of feat-30 and feat-38 (merged) and the local branches whose remote branch is gone; after the merge of #18, the stash and `backup/feat-14-2026-12-15`.

State at the end of the session: the main folder is on the W51 branch; everything is committed and pushed. Worktrees: feat-30, feat-33 (PR #54), feat-38, feat-41 (PR #42). The evidence journal (task 12 diagram, task 13 screenshots, the acceptance of P0) is written by the EFZ agent; the screenshots are with Irene, outside the repository.

Notes for the agent (learned on 2026-12-17):

- Fetch before you push to a branch: the product owner merges PRs and deletes their branches, and he pushes fixes to open PR branches. A push to a deleted branch creates it again without a PR.
- The product owner writes his decisions in QA 1e1a7781 and as comments on the PRs and on issue #2; read both before you continue on a branch.
- `just validate` lints only files that git tracks; stage new docs before you run it.

### 2026-12-17 13:05:00.000Z - Handover: review of the product owner, diagram of the variants (PR #52)

This entry replaces next step 3 (reviews) of the entry of 16:15Z: the product owner reviewed all open PRs on 2026-12-17. The other next steps stay.

- Review of the product owner (PR #47, merged): QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d has the questions of the review of the open PRs and of the issues #5, #33 and #37, with his answers. Read it before you continue on any PR branch. He pushes the fixes to the PR branches himself and approves them (QA 0.0130, an exception to the review rule); each PR has a note of 11:53Z.
- Merged on 2026-12-17 by the product owner: #21, #22, #25, #27, #29, #35, #36, #39 (task 13), #40 (task 12), #47. Closed issues: #8, #24, #26, #28, #30, #34, #38. Issue #37 stays open until the spike of the maintainer on a JSON output (dfch/biz.dfch.SpecMgr#310, QA 1e1a7781 3.0010).
- Merge order (QA 1e1a7781 0.0010): feat-33, then #42, then #44 and #46 after the session of 21.12., then the work unit "tick tasks 12 and 13 and update the Gantt chart", and #18 last.
- Do not push to #32, #42, #44 and #46 until the fixes of the product owner are in; then pull before you continue. Stays with Irene on #32: `--ignore-scripts` with an explicit run of the reviewed `postinstall.mjs`, and reject an npm under `/mnt/` in WSL 2 (QA 1e1a7781 6.0010), tested on Windows and in WSL 2.
- Note on #18 (this branch): reset TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1 to `dev` (`git checkout origin/dev -- <file>`, QA 1e1a7781 0.0030, option A); the rest stays under the exception of 2026-12-15, no further exceptions for W52; record in the report that the scoring and the threat model are on Mon 21.12. (0.0090).
- Review changes of #40 that affect later work: A1 is measured for the parsing only; a conformance test against specmgr is needed in P2; A2 is rejected on preliminary data (TXT 6eeeb7ec).
- New work unit (requested by Irene as evidence of task 12): issue #51, feature feat-51-task-12-diagram-of-the-variants, PR #52 with the product owner as reviewer. A PlantUML WBS diagram in TXT 6eeeb7ec shows A1 to C4 with the assessment and the main numbers. It was first pushed to the feat-37 branch after the merge of #40, which recreated the deleted branch; that branch, its worktree and the local branch are deleted.
- Irene ran the proof of concept again on Windows and in WSL 2 with the test set of 2026-12-16 (feat-8 generator, `--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`, 3,285 docs) and took screenshots for the evidence journal; the test set is deleted. The EFZ agent writes the journal entry.
- The handover entry of 17:16:33Z had lost its heading in 1dcdffa; restored (67de315).

Next steps, in this order:

1. On this branch (#18): reset TXT 6eeeb7ec to `dev`; record the move of the scoring and the threat model to Mon 21.12. in the W51 report; add today's merges, issue #51 and PR #52 to the report.
2. #32: the two changes that stay with Irene (see above), after the fixes of the product owner are in.
3. Fri 18.12.: end of P0, as in the entry of 16:15Z (burndown, W51 report, PR #18 ready for review, issue #23, issue and feature for W52).
4. Mon 21.12.: the sessions as in the entry of 19:34Z; pull #44 and #46 first (the product owner changes the weights of TXT b048e07f to option B, adds a tie rule and a sensitivity check of +/- 5 %, and adds the answers of the CISO to the threat model).
5. Clean-up: remove the worktree of feat-38 (#39 merged) and the other worktrees after their merges.

State at the end of the session: the main folder is on the W51 branch; everything is committed and pushed. Worktrees: feat-30, feat-33, feat-38, feat-41 (feat-30 and feat-38 are merged).

### 2026-12-16 19:34:34.000Z - Handover: session of 21.12. prepared (PR #44, #46)

This entry replaces next step 2 of the entry of 16:15Z (prepare the session of Mon 21.12.); the other next steps of that entry stay.

- Task 14 (issue #43, feature feat-43-task-14-weighted-scoring, draft PR #44, product owner as reviewer): TXT b048e07f-429c-4cbb-81f0-70080b62c52c has the must criteria M1 to M6 (A2 and C4 excluded), the criteria and weights from Irene's talk with the maintainer on 2026-12-16 (K1 maintainability 20 %, K2 functionality 30 %, K3 effort until the deadline 15 %, K4 dependencies and platform risk 20 %, K5 performance reserve 15 %), the scale 1 to 5 and the scoring sheet. Decided by Irene: all three groups (A, B, C) are scored; one DEC for each group (A in DEC d2b567df-ca4d-499b-b1c5-b9420659df25, new DECs for B and C); the TXT is not sent before the session. Phase 100 done; Phase 200 (scoring on 21.12.) and Phase 300 (DECs) are open.
- Task 17 (issue #45, feature feat-45-task-17-threat-model, draft PR #46, product owner as reviewer): TXT 1d93c08a-effd-4bda-9277-385b80143147 is the threat model: STRIDE for each element of the system context (chosen by Irene), the measures refer to ISO/IEC 27001:2022 Annex A (all numbers checked by Irene); 16 threats, medium remaining risk for T09 (specmgr CLI call) and T11 (supply chain); proposed REQ changes and five open questions for the product owner. The CISO said on 2026-12-16 that the rules of 6.0040 correspond to ISO/IEC 27001 and its Annex A (QA f1070db2-2f12-4885-99ae-ad067904eb48, More Information). Irene reviewed it without changes. Phases 100 and 200 done; Phase 400 (session with the product owner) comes before Phase 300 (RSKs and REQs).
- Both units were done in the main folder by switching branches, without a worktree (decided by Irene).
- No answers yet on the PRs #21 to #42 and on the issues #33, #5 and #37 (checked at 17:25Z).
- efz-validation-2027: journal entries g4.2, g4.3 (task 14, 0f76e50) and g3.1, g3.2, g3.3 (task 17, 0450cc5) committed and pushed.

Next steps, in this order:

1. Mon 21.12., session with the maintainer: the scoring of the groups A, B and C with TXT b048e07f (feat-43 Phase 200); check that the weights do not decide the result before the scoring (Irene's reflection). Then the DECs (Phase 300).
2. Mon 21.12., session with the product owner: explain the measures of the threat model and ask the five open questions (feat-45 Phase 400); then the RSKs for T09 and T11 and the REQ changes (Phase 300).
3. The other next steps of the entry of 16:15Z (reviews, Fri 18.12. end of P0 and the W51 report, evidence journal, clean-up).

State at the end of the session: the main folder is on the W51 branch; everything is committed and pushed (also efz-validation-2027). The W51 report has the work of 2026-12-16 evening (tasks 5, 14 and 17). feat-43 and feat-45 have no worktree; to continue one of them, switch the main folder to its branch (`git switch feat-43-task-14-weighted-scoring` or `git switch feat-45-task-17-threat-model`); the specmgr MCP server then edits that branch. Switch back to the W51 branch for the handover and the report.

Notes for the agent (learned on 2026-12-16 evening, session 2):

- Where the result of the scoring goes (the scoring sheet in TXT b048e07f, the DECs, or both) is not decided; ask Irene in the session of 21.12.
- For the evidence journal, give Irene numbered options for the reason, the alternatives and the reflection, each from the facts of the work; she picks, changes or answers "offen". Write only what she picked.
- Irene edits docs herself between the turns. Before you record a review, read the file and `git status`; record her edits as hers.
- Leave out details of the work process that do not help the reader (for example failed attempts to get a source); Irene asked for this. If unsure, ask before you write them into a doc or the journal.
- Downloaded files belong in their own folder outside the repository; move them out at once if they land in the repository folder, and delete them when they are no longer needed.

### 2026-12-16 17:16:33.000Z - Handover: task 5 done (PR #42)

This entry replaces next step 1 (task 5) of the entry of 16:15Z; the other next steps stay, so next step 2 (prepare the session of Mon 21.12.: scoring, task 14, and threat model, task 17) is now first.

- Task 5 (issue #41, feature feat-41-task-5-system-context, worktree `../biz.dfch.SpecVwr-feat-41`, PR #42, product owner as reviewer): TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d is updated after the proof of concept (TUI part and server part through RPC per location, A1 recommended, A3 optional, `filesystem.changed` as a candidate, cleaning of the table cells, new open points). New: the same context as a C4 system context view in the Structurizr DSL (Context viewpoint VP01, REQ 37f868d0-a671-4a02-8316-0a46c52b3007), the first view of the architecture model of task 19; the PlantUML diagram stays (decided by Irene). Irene reviewed the result (OK).
- C4 view: workspace `.specmgr/feat/feat-41-task-5-system-context/workspace.dsl`, export script `bin/100.100-01-export-system-context.sh` in the same folder, SVG fb7905c6-9204-41bc-beaa-17cf869b8ff1 in `docs/svg/` (stored with the specmgr tool `adopt_svg`), `REUSE.toml` covers `docs/svg/`. Method from specmgr feat-267 (Architecture Model, section 8.1) and feat-250 (C4 skills), both on branches of biz.dfch.SpecMgr. Facts for task 19: the Structurizr CLI 2026.10.26 cannot export SVG offline (only with `-url`); export to PlantUML (`plantuml/structurizr`, keeps the styles; `plantuml/c4plantuml` drops them) and render with `plantuml/plantuml:1.2026.10`; a relationship style is `style dashed`, not `dashed true`; define the relationships of the software systems before those of the containers.
- Merge order: PR #42 after PR #39 (TXT 57546c95) and feat-33 (REQ d86aa7cc), else two references stay open until then.
- Issue #5: task 5 ticked. Issue #2: comment that the system context is ready for the review with the maintainer (task 21). Task 5 is ticked in the project plan after the review, with 12 and 13.
- efz-validation-2027: journal entry a1.3 (task 5) committed and pushed (7819638).
- Open for the product owner, new: PR #42.

Notes for the agent (learned on 2026-12-16 evening):

- The specmgr MCP server works on the folder in which the session started. After `/cd` into a worktree and a restart of the session, it reads and writes the worktree; a doc of another branch (for example this TSK on the W51 branch in the main folder) must then be edited with the file tools. Check the location with a doc that exists in one folder only.
- For a small doc-only work unit, a branch switch in the main folder is enough and lets the specmgr tools do the edits; use a worktree when several units are open at the same time (agreed with Irene).
- `CLAUDE.local.md` is only in the main folder; a session in a worktree does not load it. Follow its rules anyway, or copy it into the worktree (it is excluded through `.git/info/exclude`).
- Look up ids (feature ids too) before you write them; a feat-33 id written from memory was wrong.

### 2026-12-16 16:15:00.000Z - Handover: end of the session of 2026-12-16 (afternoon)

This entry is the starting point for the next session. It replaces the next steps of all older entries; the older entries of 2026-12-16 have the details. Read also the newest entries of the AI usage log (local, `docs/txt/en/3b/`) and of the evidence journal (efz-validation-2027) before you ask Irene for facts.

State (no other agent works in the repository; everything is committed and pushed, except feat-33):

| Work unit | Issue | PR | Folder | State |
|---|---|---|---|---|
| feat-8 test set | #8 | #21 | – | waits for review; five questions to the product owner open |
| feat-14 W51 report | #14 | #18 (draft) | main folder | report and handovers; ready for review on Fri 18.12. |
| feat-19 reuse-lint | #19 | #22 | – | waits for review |
| feat-24 Gantt progress | #24 | #25 | – | waits for review; changes the charter |
| feat-26 task 8 | #26 | #27 | – | done; waits for review; changes the project plan |
| feat-28 task 23 | #28 | #29 | – | done; waits for review; changes the project plan |
| feat-30 task 7 personas | #30 | #36 | `../biz.dfch.SpecVwr-feat-30` | done; waits for review (the product owner confirms the personas there); changes the project plan |
| feat-31 OpenCode 2 | #31 | #32 | – | waits for review (code owner: `justfile`) |
| feat-33 references and drift | #33 | – | `../biz.dfch.SpecVwr-feat-33` | two draft REQs (87389da8, d86aa7cc) NOT committed; issue #33 assigned to the product owner; after his answer (text, priority 20): commit, open the PR |
| feat-34 Auftraggeberin | #34 | #35 | – | waits for review; changes the charter |
| feat-37 task 12 variants | #37 | #40 | `../biz.dfch.SpecVwr-feat-37` | done: all variants assessed; recommendation A1, B1 or B2 (the scoring decides), C1 with own cleaning of the cells; question to the maintainer about a JSON command (not urgent) |
| feat-38 task 13 proof of concept | #38 | #39 | `../biz.dfch.SpecVwr-feat-38` | done: all five questions answered on Windows and in WSL 2; results in TXT 57546c95-4db4-4221-abaf-336607ce7b5e |

- Issue #5: 7, 8, 12, 13 and 23 are ticked. The P1 schedule check is posted (comments 7772005471 and 7772142890): the product owner says whether he keeps the fallback (task 20 to P2) as a reserve, and confirms the session dates (14 and 17 on Mon 21.12., 20 on 29.12., 21 on 30.12., 42 on 31.12.). With tasks 12 and 13 done, P1 is on plan again.
- Issue #2 (comment of 13:00Z) asks the product owner to review the PRs before Friday; PR #39 and #40 are newer. Expected conflicts: #27, #29, #36 (project plan); #25, #35 (charter). Fix them on the branch that is merged second; keep all entries, newest first.
- Project plan: tasks 7, 8 and 23 are ticked on their branches; 12 and 13 are NOT ticked yet (decided by Irene). After the reviews, one small work unit ticks 12 and 13 and updates the Gantt chart (T7, T8, T12, T13, T23 green, new `today`).
- Proof of concept: start `opencode2` in `poc/try` (feat-38 worktree); `/specvwr <docsDir>` shows the table. After a change of the server part: `opencode2 service restart` (Windows and WSL 2 each have their own service). Test without the TUI: a private server `opencode2 serve --hostname 127.0.0.1 --port 47811` with `OPENCODE_PASSWORD` set, then `opencode2 api --server http://127.0.0.1:47811 rpc.call --param rpcID=specvwr --param method=docs --param directory=<the poc/try folder>` with the body `{"input": {...}}`. The first call after the start fails (lazy loading). Stop the server with `taskkill` (PID from `netstat -ano`). The OpenCode log on Windows is `C:/Users/irene/.local/share/opencode/log/opencode.log`; it logs only failed HTTP calls.
- Test set (not committed, feat-8 REQ-008): `C:/Users/irene/AppData/Local/Temp/tmp.TS43J1qLow/set/docs`, and `~/specvwr-poc-testset/docs` in WSL 2 (3,285 docs). Rebuild with `--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases` (TXT 57546c95). Keep it until the scoring on 21.12. Look for an existing set before you generate a new one, and ask Irene.
- efz-validation-2027: the journal entries of 2026-12-16 are committed and pushed (b7ea423): g1.2 (personas), a6 (schedule check), a3 and g4.1 (task 12), a3.5 and g4.5 (proof of concept). The results follow after the reviews.

Next steps, in this order (walk Irene through them one at a time: facts, a concrete suggestion, a recommendation, then wait for her answer):

1. Task 5 (system context, the last open task of P0, due Thu 17.12.): its own work unit (issue, feature, worktree from `origin/dev`). The P0 version is in TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d (PlantUML). Update it with the facts of the proof of concept (TXT 57546c95): SpecVwr is a plugin inside OpenCode 2 with a server part and a TUI part that talk through RPC (per location); the server part reads the docs folder (A1) and may call the specmgr CLI (A3, optional, with `PYTHONUTF8=1`); the event `filesystem.changed` is a candidate for REQ d86aa7cc (draft). Render with `scripts/render-diagrams.sh` and check with `--check`. The review with the maintainer follows (task 21 of this list; issue #2).
2. Prepare the session of Mon 21.12.: the weighted scoring (task 14: criteria and weights as a proposal for the maintainer, from TXT 6eeeb7ec and TXT 57546c95) and the threat model (task 17: the sources of the CISO, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0040; the main threat is Markdown injection, REQ 6d2bb968; the proof of concept showed that the table needs its own cleaning of the cells).
3. Reviews: check the PRs and the issues #33, #5 and #37 for answers; fix the conflicts after each merge; after the answer on #33: commit the REQs of feat-33 and open the PR; after the merges: the work unit "tick 12 and 13, Gantt follow-up".
4. Fri 18.12.: end of P0; `just burndown 2026-W51`; finish the W51 report (summary, milestones, RSK 77136291 with the schedule check, the hours from Irene, Plan for Next Week); PR #18 ready for review; then issue #23; issue and feature for W52 (report only).
5. Evidence journal: after the reviews, add the results; HK questionnaire: b1, b1.4, g1.2, a6, a3, g4.1, a3.5, g4.5; still "offen": c1.1 (4V) and the burndown entry.
6. After the merge of #18: delete the stash "work of 2026-12-15 before the rebase onto dev" and the branch `backup/feat-14-2026-12-15`. After all merges: remove the worktrees (`git worktree remove`).

Notes for the agent (learned on 2026-12-16 afternoon):

- The specmgr MCP server writes into the main folder. For a worktree, create the doc with the MCP tool and move it into the worktree at once (as for feat-30, feat-33, feat-37 and feat-38).
- The tool layer can turn a double backslash into a single one. Do not write Windows paths or regex escapes with backslashes through heredocs or Python strings; use forward slashes, `cygpath -m`, or build a backslash with `chr(92)`. Check new code for hidden control characters. For long texts, write a file with the Write tool first.
- Never complete a UUID from its first 8 characters by guessing; look it up (for example `ls docs/gol/en/*/fcb3a8e1*`).
- Timestamps: take the time from `date -u` or from Python `datetime.now(timezone.utc)` when you write the entry; some entries of today had future times and needed a fix.
- Commit, push and commits in efz-validation-2027 only when Irene says so clearly; one "yes" to several questions is not a permission for all of them.
- When you guess the cause of a problem in the user interface, say that it is a guess, and ask Irene early for a screenshot or a text copy of the screen.

### 2026-12-16 15:23:00.000Z - Handover: task 13 proof of concept done (PR #39)

This entry replaces next step 2 (task 13) of the entry of 13:00Z; the other next steps stay.

- Task 13 (issue #38, feature feat-38-task-13-proof-of-concept, worktree `../biz.dfch.SpecVwr-feat-38`, PR #39, product owner as reviewer): all five questions of TXT 6eeeb7ec answered on Windows and in WSL 2; results in TXT 57546c95-4db4-4221-abaf-336607ce7b5e. Code in `poc/specvwr-poc/` (server part, RPC `specvwr` with `docs`, `rows`, `measure`; TUI table `/specvwr <docsDir>`). Start `opencode2` in `poc/try`; after a change of the server part, run `opencode2 service restart` (Windows and WSL 2 have their own service). Task 13 is not ticked in the project plan yet (after the review, to avoid more conflicts).
- Test set (not committed, feat-8 REQ-008): `C:/Users/irene/AppData/Local/Temp/tmp.TS43J1qLow/set/docs` and `~/specvwr-poc-testset/docs` in WSL 2; rebuild with the command in TXT 57546c95. Keep until the scoring on 21.12.
- Task 12 done in content (feat-37, PR #40, 40ba7e4): A3 background only and optional, B1 and B2 suitable, recommendation A1, scoring decides B, C1 with own cleaning; 12 and 13 ticked in issue #5. Ticks of 12 and 13 in the project plan and the Gantt follow-up (T7, T8, T12, T13, T23 green) after the reviews, as one small work unit (decided by Irene).
- Next for Irene: task 5 (system context, last open task of P0; can now use the RPC and the location facts); prepare the scoring (14) and the threat model (17) for Mon 21.12.; the W51 report on Fri 18.12.
- Open for the product owner, new: PR #39, PR #40; issue #37 (JSON command, not urgent).

### 2026-12-16 13:16:00.000Z - Handover: W51 entries, issue #5, P1 schedule check

This entry replaces the next steps 3 (W51 entries of feat-30 and feat-33) and 5 (schedule talk) of the entry of 13:00Z; the other next steps stay.

- W51 report: the entries of feat-30 (personas) and feat-33 (new REQs) are added (2978d8e), and the decision of the P1 schedule check.
- Issue #5: tasks 7, 8 and 23 are ticked in the checklist.
- P1 schedule check posted on issue #5 for the product owner (https://github.com/dfensgmbh/biz.dfch.SpecVwr/issues/5#issuecomment-7772005471): about 1 day behind (12 and 13). Decided by Irene: task 13 measures only A1 and the one `specmgr lint` call of A3 (about half a day). Rejected by Irene: static mockups instead of the prototype (18), fewer viewpoints in P1 (19), the data model inside the realisation concept (16). Open for the product owner: the fallback "task 20 moves to the first week of P2" (likely needed) and the session dates (14 on Mon 21.12., 17 on 21.12. or 22.12., 20 on 29.12. or P2, 21 on 30.12., 42 on 31.12.). Irene talks with him when she sees him. After his answer: update issue #5 (schedule table), the project plan and RSK 77136291 as a work unit of their own.
- Addition (13:21Z): Irene chose four more measures (issue #5, https://github.com/dfensgmbh/biz.dfch.SpecVwr/issues/5#issuecomment-7772142890): the prototype (18) is built on the code of the proof of concept; the data model (16) stays its own document and the realisation concept (19) refers to it; the assessment of A1 and A2 (12) is written now in a time box of 2 h, A3 and B1/B2 after the proof of concept; the scoring (14) and the threat model (17) in one session on Mon 21.12. The fallback (task 20 to P2) is then probably not needed; the product owner says whether he keeps it as a reserve.
- Task 12 (13:27Z): its own work unit now (issue #37, feature feat-37-task-12-assessment-of-the-variants, worktree `../biz.dfch.SpecVwr-feat-37`, pushed, no PR yet). Section C taken over from 739d048 (3b75cdd); A1 assessed as suitable, A2 as not suitable with specmgr 0.40.0 (85d9623). The maintainer is asked on issue #37 whether he adds a JSON command to the specmgr CLI (not urgent). Phase 200 (A3, B1, B2, recommendation, PR) follows after the proof of concept.
- Next for Irene without the product owner: task 13 (proof of concept, steps in next step 2 of the entry of 13:00Z), as its own work unit.

### 2026-12-16 13:00:00.000Z - Handover: end of the session of 2026-12-16 (midday)

This entry is the starting point for the next session. It replaces the next steps of all older entries; the entry of 12:40Z below has the details of the work of today.

State (everything committed and pushed; the main folder is clean on `feat-14-weekly-report-2026-w51`):

| Work unit | Issue | PR | Branch head | State |
|---|---|---|---|---|
| feat-8 test set | #8 | #21 | – | waits for review; five questions to the product owner open |
| feat-14 W51 report | #14 | #18 (draft) | this branch | report and handovers; ready for review on Fri 18.12. |
| feat-19 reuse-lint on Windows | #19 | #22 | – | waits for review (closes the feature plan) |
| feat-24 Gantt progress | #24 | #25 | – | waits for review; changes the charter |
| feat-26 task 8 | #26 | #27 | bc57388 | all done; waits for review; changes the project plan |
| feat-28 task 23 | #28 | #29 | 02a88a2 | all done; waits for review; changes the project plan |
| feat-30 task 7 personas | #30 | #36 | worktree `../biz.dfch.SpecVwr-feat-30` | parallel session; waits for review; changes the project plan |
| feat-31 OpenCode 2 | #31 | #32 | f692927 | all done; waits for review (also as code owner: `justfile`) |
| feat-33 references and drift | #33 | – | worktree `../biz.dfch.SpecVwr-feat-33` | two draft REQs NOT committed; waits for the answer of the product owner on #33 |
| feat-34 Auftraggeberin | #34 | #35 | 7e915c7 | all done; waits for review; changes the charter |

- On 2026-12-16 13:00Z, the product owner was asked on issue #2 to review the eight PRs and #33 before Friday, and to merge #27, #29 and #36 one after the other (https://github.com/dfensgmbh/biz.dfch.SpecVwr/issues/2#issuecomment-7771438460).
- Conflicts to expect: #27, #29 and #36 (project plan: a tick and an entry at the top of Updates); #25 and #35 (charter: Updates). Fix: keep all entries, newest first; fix on the branch of the PR that is merged second.
- Tools: OpenCode 2.5.1 on Windows (`opencode2`, also `opencode`) and in WSL 2 (`opencode2`; `opencode` stays 1.19.4). `just install-opencode --check` shows the state.
- efz-validation-2027: the evidence journal is committed and pushed (16ad479).

Next steps, in this order (walk Irene through them one at a time):

1. Check issue #2 and the eight PRs for a review. Fix conflicts after each merge. After the merge of #27 and #29: follow-up of the Gantt chart (T8, T23 green; new `today`), as its own work unit. After the answer on #33: commit the two REQs of feat-33 in its worktree and open the PR.
2. Task 13 (proof of concept), suggested by the AI and not yet decided by Irene: its own work unit (issue, feature, branch from `dev`), in steps that Irene can check: (1) a "hello" TUI plugin with `Plugin.define({ id, setup })` that shows one line in OpenCode 2, on Windows and in WSL 2, to confirm the v2 plugin API (the facts in TXT 5830083d come from community sources; the official guide returned 404); (2) the server part reads 10 docs and the TUI part shows them through RPC; (3) the measurements of task 12 with the test set of feat-8 (3,000 docs). Pin `@opencode/plugin` and `@opencode/client` in the `package.json` of the proof of concept. Open questions: the five questions of TXT 6eeeb7ec (A3, control characters in TextTable), how the TUI part gets the docs from the server part, the gap "no resolved configuration for TUI plugins". Then Irene's assessment of A1 to A3 and B1, B2, and the recommendation of task 12.
3. Thu 17.12.: measurements on Windows and WSL 2; system context (task 5, the last open task of P0); add the entries of feat-30 (personas, PR #36) and feat-33 to the W51 report (ask Irene what was decided in that session).
4. Fri 18.12.: end of P0; `just burndown 2026-W51`; the W51 report (summary, milestones, RSK 77136291 with the P1 schedule check of 2026-12-15: 15 of 18 P1 tasks open, about 10 working days); PR #18 ready for review; then issue #23 (CI jobs of the burndown gates); issue and feature for W52 (report only).
5. Schedule risk P1 (no decision yet): Irene talks with the product owner soon about which P1 tasks become smaller (RSK 77136291, DEC 59fa2ac3).
6. Evidence journal (efz-validation-2027): after the reviews of #29, #32 and #35, add the results; fill in b1 and b1.4 in the HK questionnaire; still "offen": c1.1 (4V) and the burndown entry; b1.3 stays partly covered (no written d-fens guideline).
7. Before the specmgr pin goes above 0.40.0: task 23 of this list.
8. After the merge of #18: delete the stash "work of 2026-12-15 before the rebase onto dev" and the branch `backup/feat-14-2026-12-15`.

Notes for the agent (learned on 2026-12-16):

- Read the evidence journal and the AI usage log before asking Irene for facts; both often have the answer (for example the client's view of the to-be process, the work of a parallel session).
- Several agents can work at the same time. Check `git worktree list` and the newest entries of the AI usage log at the start. The specmgr MCP server writes into the main folder; move new files into the right worktree at once.
- Git Bash changes paths in arguments: use `MSYS_NO_PATHCONV=1` for `git show <ref>:<path>` and for `wsl.exe` calls with Linux paths.
- WSL 2 has the Windows PATH on its PATH (`/mnt/c/...`); check Linux tools by their full path. OpenCode 1 in WSL 2 is on the PATH only in an interactive shell (`bash -ic`).
- npm packages can be renamed between major versions (OpenCode 1 `opencode-ai`, OpenCode 2 `@opencode/cli`); search the registry and the README before saying that a version does not exist.
- Update timestamps: use the current UTC time (`date -u`), never a time in the future; the newest entry must stay at the top.
- The CRLF warnings of git on files written by specmgr are harmless (git stores LF).
- A diagram preview as PNG: render it with the pinned container into a folder from `mktemp -d`, look at it, delete it.

### 2026-12-16 12:40:00.000Z - Handover: PR #29, #32, #35, task 8 recorded, OpenCode 2

This entry replaces the next steps of the handover of 2026-12-15 21:30Z. New on 2026-12-16 (all pushed):

- Task 4 ticked: the product owner approved and merged PR #1 on 2026-12-12.
- feat-28 (issue #28): setup steps added to TXT bbf7604b (Windows 11 Home preinstalled; network and connection test; Windows defaults for the firewall and the virus protection, because d-fens has no written guideline; peripheral devices tested by Irene). PR #29 is open, product owner as reviewer. The section "Current Status" of the feat-28 plan still says "no pull request yet"; correct it on the branch if the review asks for a change.
- feat-26 (PR #27): the client saw the to-be process on 2026-12-15 and had no further remarks (from the evidence journal, confirmed by Irene); task 8 ticked in the project plan, ACC-004 and tasks 110.120 and 110.130 done (bc57388).
- feat-31 (issue #31, PR #32): OpenCode 2 is released as `@opencode/cli` (2.5.1; first release 2.0.0 on 2026-09-11). The check of the old package `opencode-ai` showed no version 2, which was wrong at first. `scripts/install-opencode.sh` (`just install-opencode`) installs 2.5.1 on Windows and in WSL 2 (`opencode2`); OpenCode 1.19.4 stays in WSL 2 (`opencode`). Irene started the terminal UI on both. Research in TXT 5830083d: the v2 plugin API (`Plugin.define({ id, setup })`, `@opencode/plugin`, `@opencode/client`) comes from community sources; the official guide was not found (404).
- feat-34 (issue #34, PR #35): the project charter names the client as the Auftraggeberin in the sense of HERMES 2022 and says that she is informed at each milestone (decided by Irene; the product owner as Auftraggeber was considered and not chosen). Org chart rendered again.
- W51 report: entries of 2026-12-16 in Done This Week and Decisions This Week.
- In a parallel session on 2026-12-16 (worktrees `../biz.dfch.SpecVwr-feat-30` and `../biz.dfch.SpecVwr-feat-33`; see the AI usage log, entry of 12:20Z): task 7 (personas) is done with the product owner, TXT 85c935ea, task 7 ticked in the project plan (feat-30, issue #30, PR #36, product owner as reviewer). feat-33 (issue #33): two draft REQs (87389da8, d86aa7cc) for complete references and a warning when the docs on disk changed, NOT committed, in the worktree of feat-33; the product owner is asked on issue #33 to confirm text and priority. The W51 report does not have these entries yet.
- Evidence journal (efz-validation-2027, not committed): new entry b1.4 (OpenCode 2); additions to the entries b1 (task 23), b4 (task 8) and a1.1 (Auftraggeberin).

Merge conflicts to expect: PR #27, PR #29 and PR #36 all change the project plan (a tick and an entry at the top of the Updates); PR #25 and PR #35 both change the charter. Keep all entries, newest first.

Next steps, in this order (walk Irene through them one at a time):

1. Reviews by the product owner: PR #21, #22, #25, #27, #29, #32, #35, #36 (and #18 on Fri), and his answer on issue #33 (then commit the two REQs of feat-33). Eight pull requests wait; suggest to Irene to tell him before the end of P0. After the merge of #27 and #29: the follow-up of the Gantt chart (T8 and T23 green, new `today`), as its own work unit.
2. Task 13 (proof of concept) with OpenCode 2.5.1: the five questions of TXT 6eeeb7ec, including A3 and the control characters in TextTable; the open points of TXT 5830083d (how the TUI part gets the docs from the server part; pinned `@opencode/plugin` and `@opencode/client`); then Irene's assessment of A1 to A3 and B1, B2, and the recommendation of task 12.
3. Thu 17.12.: measurements on Windows and WSL 2; system context (task 5, the last open task of P0). Task 7 (personas) is already done (PR #36). Add the entries of feat-30 and feat-33 to the W51 report.
4. Fri 18.12.: end of P0; `just burndown 2026-W51`, the W51 report (summary, milestones, RSK 77136291 with the P1 schedule check of 2026-12-15), PR #18 ready for review; then issue #23; issue and feature for W52 (report only).
5. Schedule risk P1 (no decision yet): talk with the product owner soon about which P1 tasks become smaller (RSK 77136291, DEC 59fa2ac3).
6. Evidence journal: commit in efz-validation-2027 only when Irene asks; after the reviews of PR #29, #32 and #35, add the results; fill in b1 and b1.4 in the HK questionnaire; still open from before: c1.1 (4V) and the burndown entry.
7. Several agents work at the same time: the main folder is used for feat-14 and for switching between branches; feat-30 and feat-33 have their own worktrees. The specmgr MCP server writes into the main folder; move new files into the right worktree at once.
8. Local only: the stash "work of 2026-12-15 before the rebase onto dev" and the branch `backup/feat-14-2026-12-15`; delete them after the merge of PR #18.

### 2026-12-15 21:30:00.000Z - Handover: Gantt progress, task 8 and task 23

This entry adds to the handover of 19:30Z below; its next steps stay
valid unless this entry changes them. New since 19:30Z (all pushed):

- feat-24 (issue #24, PR #25, product owner as reviewer): the Gantt
  chart in the project charter (TXT d7a57676) shows the progress: done
  tasks completed and green, late tasks red, `today is 2026-12-15`,
  legend below the image. Rule decided by Irene: late means open after
  the FIRST planned day; a task that was planned again stays red. Red
  now: T7, T8, T23. After the merge of the PRs of task 8 and task 23,
  T8 and T23 turn green in a follow-up change of the chart (update the
  `today` date then too); change the chart whenever a task is ticked or
  becomes late (legend in the charter).
- feat-26 (issue #26, PR #27, product owner as reviewer): the client
  agreed with A1 to A5 of the as-is process on 2026-12-15 (told by
  Irene; recorded in TXT 20ef9e72). To-be process in TXT
  b2f03546-0ead-40e9-8dea-b175e5791c7c, checked by Irene. Open: task
  110.120, the client sees the to-be process; then tick task 8 in the
  project plan (task 110.130).
- feat-28 (issue #28, branch `feat-28-workstation-and-linux-test-machine`,
  74936c8, NO pull request yet): TXT
  bbf7604b-956e-4164-b4ab-d2d3d3931d77 records the workstation, the
  ergonomic workplace (as Irene described it) and WSL 2 as the Linux
  test machine; task 23 is ticked in the project plan on that branch.
  Next: Irene checks the TXT, then open the PR (task 100.120).
- Findings for task 13 (Wed 16.12.): OpenCode is installed in WSL 2
  (1.19.4, `~/.opencode/bin`, on the PATH only in an interactive shell:
  use `wsl.exe -e bash -ic ...`), but NOT on Windows; install it on
  Windows first. The UCs require OpenCode 2.0 or later, the installed
  version is 1.19.4: check which version the plugin API needs. The
  workstation and WSL 2 are ARM64, the CI runners x86-64.
- Schedule check of 2026-12-15 (no document yet): P0 is on track (only
  task 5 open, planned for Fri 18.12.). P1 is the risk: 15 of 18 tasks
  open (14 after the merge of feat-28) with about 10 working days until
  2027-01-01 (holidays 24, 25, 31 December). Suggested to Irene: talk
  with the product owner soon about which P1 tasks become smaller (RSK
  77136291, DEC 59fa2ac3), not only at the checkpoint (task 42); no
  decision yet.
- W51 report (feat-14): entries of 2026-12-15 in Done This Week and
  Decisions This Week.
- Evidence journal (efz-validation-2027): two new entries of
  2026-12-15 (b4, task 8; b1 and g5.1, task 23) with points "offen".

Next steps, in this order (walk Irene through them one at a time):

1. Irene checks TXT bbf7604b; then open the PR of feat-28 with the
   product owner as reviewer ("Closes #28").
2. Reviews by the product owner: PR #21, #22, #25, #27 (and #18 on
   Fri). After the merge of #27 and of the feat-28 PR: follow-up of
   the chart (T8, T23), as a change on its own work unit.
3. Show the to-be process to the client (feat-26, task 110.120).
4. Wed 16.12.: install OpenCode on Windows; then task 13 as in the
   handover of 19:30Z, step 2.
5. Thu 17.12. and Fri 18.12.: as in the handover of 19:30Z, steps 3
   and 4. In the W51 report: the summary, the milestones and the
   status of RSK 77136291 with the P1 schedule check above.
6. Evidence journal, open for Irene: task 8: alternatives and
   reflection; task 23: which parts of the technical setup she set up
   herself, reason, alternatives (own Linux machine, VM) and reflection;
   still from before: c1.1 (4V) and the burndown entry.

### 2026-12-15 19:30:00.000Z - Handover: work units, PR #18, #21 and #22

The entry of 18:10Z is out of date. State at the end of 2026-12-15:

- The product owner merged PR #16 (squash a75778d) with REUSE 3.3 (REQ
  c123cdb2, gate `reuse-lint`), review fixes of the gates and the new
  rule "Work units" in AGENTS.md: every work unit has its own issue,
  feature, branch and pull request; the branch of the weekly report
  holds only the report; every commit has a feature id as scope; pull
  requests are merged with "Squash and merge".
- feat-14: the local commits are on `dev` again (rebased, no force
  push). The product owner decided an exception: the work already
  planned in feat-14 (burndown, task 100.105; task 12, task 140.110;
  the report) is completed on this branch in draft PR #18 ("Closes
  #14"). Pushed: the burndown script with SPDX headers, section C of
  task 12 (C1 chosen, C4 dropped, A3 kept), the 4V placement of the
  analysis (reviewed by Irene), and `dev` merged in after PR #20.
- feat-19 (issue #19): `just reuse-lint` failed on Windows (no
  encoding module); fixed in PR #20, approved and merged by the product
  owner (400c45d). Follow-up PR #22 closes the feature plan.
- feat-8 (issue #8): PR #17 was closed without a merge when the
  branch of PR #16 was deleted. `dev` is merged into the branch
  (8441169, no rebase, decided by Irene), with REUSE headers and an
  annotation for `tests/fixtures/**`; PR #21 replaces PR #17. The five
  questions to the product owner are still open (linked in PR #21).
- Issue #23: CI jobs for the burndown gates; feature and branch after
  the merge of PR #18.
- Local only: the stash "work of 2026-12-15 before the rebase onto dev"
  and the branch `backup/feat-14-2026-12-15`; delete them after the
  merge of PR #18.

Next steps, in this order:

1. Review of PR #21 and PR #22 by the product owner; the answers to
   the five questions go into `CASES.md` and the affected REQs (on
   feat-8).
2. Wed 16.12.: task 13 (proof of concept): the five questions of TXT
   6eeeb7ec, including A3 and the control characters in TextTable;
   then Irene's assessment of A1 to A3 and B1, B2, and the
   recommendation of task 12.
3. Thu 17.12.: measurements on Windows and WSL 2; system context (task
   5); personas with the product owner (task 7).
4. Fri 18.12.: end of P0 (see the entry of 09:55Z); the value of W51
   (`just burndown 2026-W51`), the W51 report, PR #18 ready for review;
   then issue #23; issue and feature for W52 (report only).
5. For the EFZ journal: reason, alternatives and reflection for c1.1
   (4V) and the burndown entry are "offen".

### 2026-12-15 18:10:00.000Z - Burndown script reviewed

Irene reviewed `scripts/burndown.py` with the AI (task 100.105 of
feat-14). The script is not her code (see the change of 16:00Z); the
note of 13:20Z ("Irene writes the script herself") is out of date.
Checked: 22 unit tests, `just burndown-check` and `just diagrams` pass;
the values W49 = 35 (dee9f7e, `refs/pr/1`), W50 = 32 (ae598ca, the last
commit on `origin/dev` in W50; the note of 13:20Z names aabf1bc, the
plan is the same) and W51 = 30 were counted again and agree. Fixes
from the review (not committed): a task ticked with `[X]` counts as
done, `__pycache__/` in `.gitignore`, the docstring tells how to get
`refs/pr/1` (`git fetch origin pull/1/head:refs/pr/1`).

Decided by Irene: the CI jobs for `just burndown-check` and
`just test-burndown` do not go into PR #16, which the product owner
reviews now; they go into a separate change for his review (where: to
be decided).

Next steps: Irene reviews the task 12 draft (TXT 6eeeb7ec); then the
plan of the handover of 09:55Z.

### 2026-12-15 13:20:00.000Z - Burndown chart planned for 2026-W52

Decided by Irene on 2026-12-15 (W51 report, "Decisions This Week"):
from 2026-W52, each weekly report has a burndown chart of the project
plan up to release 1.0.0 (2027-02-20). Until task 21: open tasks of P0
to P3 (tasks that end in P4, now 36 and 37, are not counted; the phase
is read from the plan of each week); after task 21: remaining estimated
hours. One value per week from 2026-W49, with an ideal line to
2027-02-20. Planned with Irene:

- Chart: a PlantUML `@startchart` block in the weekly report (tested
  with the pinned image 1.2026.10); the SVG comes from
  `scripts/render-diagrams.sh`, the gate is `just diagrams`.
- Data: a data file (for example `docs/burndown.csv`: week, value,
  commit, source); `just burndown` adds the row of the week and writes
  the block; `just burndown --check` uses the file only (no network).
- Values so far: W49 = 35 (commit dee9f7e from `refs/pull/1/head`, not
  in dev because PR #1 was squash-merged), W50 = 32 (aabf1bc), now 30
  (4967e4b).
- Irene writes the script herself (evidence for HK h3.2); the AI only
  helps to plan, review and test it.

Changed by Irene at 13:45Z: the first chart is already in the W51
report; Irene writes the script this week (the AI gave her a
suggestion for the design, no code). The work is task 100.105 of
feat-14.

Changed by Irene at 16:00Z: the AI writes the script, Irene reviews
it. Done, not committed: `scripts/burndown.py`, its tests, three
recipes, `docs/data/burndown.csv` and the first chart in the W51 report
(task 100.105 of feat-14). Note: the local branch `dev` is behind
`origin/dev`; use `--rev origin/dev` for past weeks.

Points for Irene's review (in a new session): (1) the script writes
into the W51 report, only between the markers that were placed with
specmgr edit; the frontmatter `updated` does not change (chosen by the
AI, Irene did not decide it yet); (2) the counting rule in
`count_open` and the ideal line over 12 weeks (2026 has a W53); (3) the
end of a week is Sunday 23:59:59 +01:00, correct until 2027-03-27.
Open question: add CI jobs for `burndown-check` and `test-burndown` in
this PR (CI change, review of the code owner)? After the review: commit
on feat-14 (scope `feat-14`), without the unrelated change in TXT
d11e959d. `refs/pr/1` exists only in the local clone (needed only to
count W49 again).

Next steps: Irene reviews the script; on Fri 18.12., `just burndown
2026-W51` sets the final value of W51 before the report is committed;
decide about the CI jobs. After the first chart,
remind Irene to record a6.2 (estimate against actual, with the hours)
and a6.3 (corrective measures) in the evidence journal.

### 2026-12-15 09:55:00.000Z - Handover: plan for the rest of P0, task 12 draft, as-is process

State since the handover of 2026-12-14 20:35Z (all pushed):

- feat-8 (draft PR #17, base: the branch of PR #16): the gate
  `just check-reference-docs` and the recipe `just reference-docs`
  (b2ecf0a), with a tenth CI job; all ten jobs pass. The five open
  questions of the test set are posted, with suggestions, in PR #17
  (issuecomment-7713911547); no answer yet.
- feat-14: task 12 draft TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1
  (5ac33d7); as-is process TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3,
  checked by Irene (4967e4b); task 9 ticked; task 23 of this list
  (SpecMgr PR #308, 9bef04b); the W51 report has the entries up to the
  late evening of 2026-12-14.
- Decisions of Irene on 2026-12-14 (project plan, update 21:30Z;
  issue #5): task 14 stays on Fri 18.12.; task 7 (personas, with the
  product owner) on Thu 17.12.; nothing moves to P2; WSL 2 counts as
  the Linux test machine (task 23 of the project plan).
- GitHub: issues #2 (links, review of the system context planned for
  Fri 18.12.), #5 (checklist, schedule, P2 sentence), #8 (scope) and
  #14 (placeholder) are up to date; issue #15 is closed.
- The note of 20:35Z that the questions are "drafted but not posted"
  is out of date: they are posted.
- EFZ: journal entries for task 15 and the as-is process (task 8) are
  committed in efz-validation-2027; the open points for Irene are in
  the journal under "Offen für Irene" (newest entries first).

Next steps, in this order (walk Irene through them one at a time):

1. Tue 15.12.: Irene reviews the task 12 draft (TXT 6eeeb7ec); research
   of the TUI table (section C); her assessment and recommendation
   (HK a3.3, a3.4, g4.1). Afternoon: start of task 13.
2. Read the answer of the product owner in PR #17; work it into
   `CASES.md` (column "SpecVwr") and the affected REQs.
3. Wed 16.12.: task 13 (plugin, server part, RPC, TUI part).
4. Thu 17.12.: measurements on Windows and WSL 2 with the test set;
   update the system context (task 5); personas with the product owner
   (task 7).
5. Fri 18.12.: end of P0: review of the system context by the product
   owner (issue #2); weighted scoring (task 14); W51 report with the
   hours, checklist, issue #14; PR #16 and then PR #17 ready for review
   with the product owner as code owner; issue and feature for W52.
6. Open for Irene from the evidence journal, due this week or next:
   show the as-is process to the client and clear the assumptions A1 to
   A5 (task 8); choose a presentation of the analysis results (c4.3,
   c4.4) and place the data in the 4V model (c1.1); ask the product
   owner for the code-owner review in PR #16 and PR #17; after the merge
   of PR #16, branch protection with him; the to-be process on
   2026-12-28.
7. Each day: an entry in the W51 report, without hours; before each
   push: `just commit-check` and the gates of the changed files.

### 2026-12-14 20:35:00.000Z - Handover: task 15 done, test set in draft PR #17

- Task 15 of the project plan is done and ticked (TXT
  d11e959d-9b19-4147-974f-eb2d8966d910, `scripts/analyse-docs.py`).
- Test set (feat-8-reference-doc-generator, GitHub issue #8): Irene
  decided on 2026-12-14 to make it now, as a stable set that does not
  change with this repository: a small edge-case set with a fixed seed
  is committed in `tests/fixtures/reference-docs/` (130 generated docs,
  13 German variants, 45 edge cases; coverage table of all 54 REQs),
  the setup cases in `tests/fixtures/setup/`; the large set (3,000
  docs) is generated from a fixed seed and not committed. Own branch
  `feat-8-reference-doc-generator`, based on this branch until PR #16 is
  merged; draft PR #17 (base: this branch; GitHub changes the base to
  `dev` after the merge of PR #16). Issue #8 is updated.
- Finding for task 12: `specmgr lint` 0.40.0 does not detect a doc
  without frontmatter, without an id, or with an id that differs from
  the file name.
- Five questions for the product owner, marked "open" in
  `tests/fixtures/reference-docs/CASES.md`: two docs with the same id; a
  doc outside the folder layout; a reference to itself; a UUID in upper
  case or inside a word; a UUID in a code block.
- Task 12 (comparison of the variants, planned for 2026-12-14 and
  2026-12-15 in issue #5) is not started; the test set took its time on
  2026-12-14.
- The check of the cases with `specmgr lint` (ACC-004 of feat-8) runs
  with a temporary script so far; suggestion: a `just` recipe.
  Update (2026-12-14 20:50Z): done on feat-8 (b2ecf0a): the gate
  `just check-reference-docs` and the recipe `just reference-docs`, and
  a tenth CI job; all ten jobs of PR #17 pass. The W51 report entry of
  the evening is committed (ad0d766).
  Update (2026-12-14 21:00Z): a draft for task 12 is in TXT
  6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1, with first measurements: one
  specmgr CLI start 3.0 s, `specmgr lint` of 3,000 docs 296 s (the
  first page must come within 20 s), reading the files 0.38 s; the
  specmgr CLI 0.40.0 has no command that gives the docs as JSON. Step 1
  of tomorrow starts with Irene's review of this draft, then the
  research of the TUI table (section C) and her assessment. The five
  questions for the product owner are drafted but not posted (Irene
  decides).

Next steps, in this order (walk Irene through them one at a time):

1. 2026-12-15 morning: task 12 (feat-14, task 140.110), with the
   finding on `specmgr lint`; afternoon: start of task 13, with the
   test set (issue #5).
2. Ask the product owner the five open questions of the test set (for
   example in PR #17).
3. An entry in the W51 report for 2026-12-14 (tasks 15 and the test
   set), without hours.
4. Before each push: `just commit-check` and the gates of the changed
   files.
5. At the end of the week: as in the handover of 18:20Z (W51 report,
   PR #16 ready for review, W52); then PR #17 ready for review.

### 2026-12-14 18:20:00.000Z - Handover: first daily entry in the W51 report

- Issue #15 is closed (2026-12-14): the consent is recorded in the W51
  report. The handover of 08:05Z said that the product owner assigned
  the issue to himself; corrected there.
- Committed and pushed on feat-14: 9ed3b27 (consent of issue #15 in
  the W51 report and the handover of 08:05Z) and 6723526 (entry of
  2026-12-14 in the W51 report, TXT
  f33003f1-3db4-4511-9ff6-5620922810a1).
- The entry of 2026-12-14 includes the work of 2026-12-13 in "Done
  This Week" and three decisions in "Decisions This Week". Still TODO
  in the report: summary, milestones, effort (hours), risks and the
  plan for next week.
- `just commit-check` (27 commits) and `just validate` (95 documents)
  pass; draft PR #16: all nine CI jobs pass.
- Note: `git status` can show a clean tree while files are changed
  (stale index on this computer); run `git update-index
  --really-refresh` before you trust a clean status.
- Hours: Irene gives her hours once a week, at the end of the week,
  not each day (decided by Irene on 2026-12-14). The daily entries in
  the weekly report have no hours.
- GitHub, 2026-12-14: issue #15 closed (see above); in issue #5, tasks
  10 (2026-12-11) and 41 (2026-12-10, PR #6) ticked and the item "tick
  task 39" marked as done; in issue #2, the note on the links changed
  to commit 03498c5 on `dev`. Still open: tasks 15 and 12, planned for
  2026-12-14 in issue #5, are not started; the end of P0 is on
  2026-12-18 (for the W51 report and RSK
  77136291-c264-4a44-9e09-e00e7d3a711f).

- Task 15 of the project plan started late on 2026-12-14 (feat-14,
  phase 140): the analysis of the 92 tracked docs is in TXT
  d11e959d-9b19-4147-974f-eb2d8966d910, made with the new script
  `scripts/analyse-docs.py` (code owner review in PR #16). Irene
  reviewed it (no mention of the local log; only supported types;
  conclusion 1 on the UUIDs in the free text confirmed by the product
  owner); task 15 is ticked in the project plan.
- At the start of each session, read the schedule in issue #5 as well
  as this handover; the next steps below do not repeat it.

Next steps, in this order (walk Irene through them one at a time):

0. EFZ journal entry for task 15 (HK c1, c4). Then task 12 (task
   140.110), and on 2026-12-15 the start of task 13 (issue #5).
1. Each day until the end of the week: an entry in the W51 report,
   without hours.
2. Before each push: `just commit-check` and the gates of the changed
   files (for example `just validate`, `just diagrams`).
3. At the end of the week: fill in the open sections of the W51
   report, tick its checklist, commit it, update issue #14, mark PR
   #16 ready for review with the product owner as reviewer (code
   owner), then the issue and the feature for 2026-W52.
4. After the merge of PR #16: branch protection with the required
   checks and the review of the code owner, with the agreement of the
   product owner.
5. After the proof of concept: the gates for the code (second part of
   task 24).

### 2026-12-14 08:05:00.000Z - Handover: consent of issue #15 recorded

- The product owner gave his consent in issue #15 on 2026-12-13 at
  13:17Z (https://github.com/dfensgmbh/biz.dfch.SpecVwr/issues/15#issuecomment-7672987597):
  the evidence from SpecVwr may be used on the closed validation tool
  of the Canton of Zurich, with roles instead of names and with
  sensitive data left out or blacked out. The handover of 18:40Z said
  "no answer yet"; corrected there.
- Irene thanked him in the issue on 2026-12-14. The issue stays open;
  the product owner assigned it to himself.
  Correction (2026-12-14): wrong; the product owner assigned the issue
  back to Irene at 13:17Z, right after his consent. Irene closed the
  issue on 2026-12-14 (handover of 18:20Z).
- The request in the W51 report (TXT
  f33003f1-3db4-4511-9ff6-5620922810a1) is ticked.
- The next steps of the handover of 22:10Z still apply.

### 2026-12-13 22:10:00.000Z - Handover: gates in CI, draft PR #16

- First part of task 24 of the project plan and task 19 done on
  feat-14 (phase 130 of the plan): `justfile` with the gates
  `validate`, `commit-check`, `diagrams`, `check-pins`, `check-sudo`,
  `check-workflows`, `workflow-scan`, `secret-scan` and `test-gates`
  (scripts in `scripts/gates/`), `.github/workflows/ci.yml` (one job per
  recipe, replaces `commit-messages.yml`), `.github/CODEOWNERS`. The
  diagrams render in the pinned container `plantuml/plantuml:1.2026.10`
  (Docker Engine in WSL 2, called through `wsl.exe`).
- Draft PR #16 (feat-14 into `dev`, "Closes #4"): the first CI run
  passes (nine jobs). Irene ran the gates locally and checked the run
  (task 130.190). All points of issue #4 are done.
- Tools on this computer: just 1.59.0 (`uv tool install
  rust-just==1.59.0`), Docker Engine with Compose in WSL 2 (rootful).
- EFZ: journal entry h2.2, h3.1, h3.6, committed and pushed in
  efz-validation-2027 (7b830a4); its handover is TSK
  867208c3-9706-4985-a7c2-d0498b8c26de.

Next steps, in this order (walk Irene through them one at a time):

1. From 2026-12-14: an entry each day in the W51 report (TXT
   f33003f1-3db4-4511-9ff6-5620922810a1); the first entry includes the
   work of 2026-12-13 (issues #3, #10, #15, the merge of PR #13, issues
   #4 and #2, the specmgr version, the gates and draft PR #16).
2. Before each push: `just commit-check` and the gates of the changed
   files (for example `just validate`, `just diagrams`).
3. At the end of the week: tick the checklist of the W51 report, commit
   it, update issue #14, mark PR #16 ready for review with the product
   owner as reviewer (code owner), then the issue and the feature for
   2026-W52.
4. After the merge of PR #16: branch protection with the required
   checks and the review of the code owner, with the agreement of the
   product owner.
5. After the proof of concept: the gates for the code (second part of
   task 24).

### 2026-12-13 18:40:00.000Z - Handover: PR #13 merged, feat-14 rebased, issue #4 mostly done

- PR #13 (feat-12-product-owner-answers) is approved by the product
  owner without review comments and merged into `dev` (ae598ca); issue
  #12 is closed. Before the merge, the product owner changed AGENTS.md
  (commit scope `feat-<NNN>`) and DEC f2633a37 (reason for the symbols,
  QA 4.0030).
- The branch `feat-14-weekly-report-2026-w51` is rebased onto `dev`
  without the feat-12 commits and pushed (force-push with lease). Our
  own change of DEC f2633a37 is dropped in favour of the text of the
  product owner (decided by Irene). The state is in the feature plan.
- Issue #4: eight of ten points are done on feat-14 (related artifacts,
  README, `.mcp.json` pinned to specmgr 0.40.0 and asdste100 3.0.0,
  `scripts/render-diagrams.sh` stops on errors, renders in the SANDBOX
  profile and finds repeated file names). Open: `--check` in a pinned
  container (Docker or Podman is not installed yet) and `CODEOWNERS`.
- Issue #2: the links pointed to the deleted branch `setup/specmgr`;
  all 35 links now point to commit 03498c5 on `dev`.
- Issue #15 (consent to use the evidence) has no answer yet.
  Correction (2026-12-14): wrong; the product owner had already given
  his consent on 2026-12-13 at 13:17Z. The comment was overlooked.

Next steps, in this order (walk Irene through them one at a time):

1. From 2026-12-14: an entry each day in the W51 report (TXT
   f33003f1-3db4-4511-9ff6-5620922810a1) on the feat-14 branch. The
   first entry includes the work of 2026-12-13: issues #3 and #10
   closed, issue #15, the merge of PR #13, issue #4, issue #2, the
   specmgr version.
2. Done on 2026-12-13 evening: Irene installed Docker Engine with
   Compose in WSL 2; `scripts/render-diagrams.sh` renders in the pinned
   PlantUML container (a338eba). The CI job for `--check` (task 19)
   comes with the first part of task 24 on feat-14 (decided by Irene):
   the gates for the docs, the commits and the workflows, a first
   `justfile` and `CODEOWNERS`; the gates for the code follow after the
   proof of concept.
3. `CODEOWNERS` together with task 24 of the project plan (TSK
   f7468942-1f7e-4f56-ae74-a143c498b8e3).
4. At the end of the week: tick the checklist of the W51 report, commit
   it, update issue #14, open the pull request of feat-14 with the
   product owner as reviewer, then the issue and the feature for
   2026-W52 (feat-14, phase 120).

### 2026-12-13 00:00:00.000Z - Handover: PR #13 in review, W51 branch ready

- PR #13 (feat-12-product-owner-answers, issue #12) has all five answers
  of the product owner and the weekly workflow in AGENTS.md; reviewer:
  product owner; DEC f2633a37 needs the review of the code owner. The
  state is in the feature plan.
- First weekly feature of the new workflow: issue #14 (assigned to the
  product owner) and feat-14-weekly-report-2026-w51 (branch with the same
  name, not pushed). The branch is based on
  `feat-12-product-owner-answers` (decided by Irene, 2026-12-13), so that
  it has the weekly workflow and no conflict in this task list; until PR
  #13 is merged, the pull request of feat-14 also shows the commits of
  feat-12. All changes of the week go on the feat-14 branch; the product
  owner reviews one pull request with the report.
- EFZ evidence journal: two new entries of 2026-12-13 (a6.5 weekly
  workflow; g1.7, g1.8 answers of the product owner; reason,
  alternatives and reflection of the second entry are "offen"); not
  committed in efz-validation-2027.

Next steps, in this order (walk Irene through them one at a time):

1. From 2026-12-14: an entry each day in the W51 report (TXT
   f33003f1-3db4-4511-9ff6-5620922810a1) on the feat-14 branch; also
   link issue #14 in its header comment.
2. Wait for the review of PR #13 and work it in (feat-14, task 110.100).
   After the merge of PR #13, rebase feat-14 onto `dev`.
3. Ask Irene for the reason, alternatives and reflection of the g1.7,
   g1.8 journal entry; commit the journal when she asks.
4. Issue #4, then issue #2 (links), on the feat-14 branch.
5. When the W51 report is committed: the pull request of feat-14 and the
   issue and feature for 2026-W52.

### 2026-12-12 23:50:00.000Z - Handover: answers of the product owner in PR #13, weekly workflow

- The product owner approved PR #1 (merged) and answered the five
  questions in the review
  (https://github.com/dfensgmbh/biz.dfch.SpecVwr/pull/1#pullrequestreview-6315793352);
  OK for the team sessions early in P1 (tasks 7, 17, 20 and 21 of TSK
  f7468942-1f7e-4f56-ae74-a143c498b8e3).
- Issue #12, feature `feat-12-product-owner-answers` (branch with the
  same name) and PR #13 (reviewer: product owner) have all five answers:
  DEC f2633a37 and REQ 31d2ae86, e5afbfa8, 19241fc9 (⚠, ✖); UC
  88392659, REQ f37bc57a, a3ad3ca0 (renamed), new REQ 303c5812 (paging,
  number of docs); REQ 0890636c (the same position); UC 54fc7288, REQ
  80be3836, 15c537b0 (search in the columns, sort by one column); UC
  abfa2eb2 (contradictions); sequence diagrams of UC 88392659 and UC
  54fc7288 rendered again. The state is in the feature plan.
- New rule in AGENTS.md (decided by Irene, 2026-12-12 and 2026-12-13):
  each week has one issue, one feature (`feat-<issue>-<slug>`, branch
  with the same name) and one pull request, reviewed together with the
  weekly report; the issue and the feature for the next report are
  opened as soon as the current report is committed; the feature plan is
  the source of truth, not the issue.

Next steps, in this order (walk Irene through them one at a time):

1. Wait for the review of the product owner of PR #13 (DEC f2633a37
   needs the review of the code owner).
2. Open the issue and the feature for the weekly report 2026-W51 (the W50
   report is committed); continue the W51 draft (TXT
   f33003f1-3db4-4511-9ff6-5620922810a1) on that branch, an entry each
   day.
3. Issue #4 on a topic branch from `dev`.
4. Issue #2: its links still point to the old flat layout; fix them when
   Irene agrees.

### 2026-12-12 21:45:00.000Z - Handover: W50 published, report template, W51 draft

- Weekly report 2026-W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5) is
  published (commit 3101edb) with issue #10 for the product owner. The
  report suggests that the product owner approves PR #1 now and that the
  answers to the five questions go into a new pull request; the product
  owner decides. The summary states the budget change neutrally (approved
  changes, not an overrun).
- Issue #3 (W49): the link to the TXT points to the new layout
  (`docs/txt/en/60/...`).
- The counts in the review text of PR #1 are corrected: 13 DEC, 4 GOL,
  43 REQ, 2 RSK, 5 UC; 14 changed REQs, 10 new REQs.
- New report template TXT 1711a38c-507d-471f-94be-2d97d58aa70d (task 20)
  with the rules from Irene's reflection on W50: a source for every
  statement; before publishing, a comparison with the open tasks in TSK
  f7468942-1f7e-4f56-ae74-a143c498b8e3 and the open questions in the
  interview guides; an entry each day; a checklist before publishing.
- Draft of the weekly report 2026-W51 (TXT
  f33003f1-3db4-4511-9ff6-5620922810a1), made from the template (commit
  49f0432).
- EFZ evidence journal: the HK of the review entry of 2026-12-12 (add
  a1.6; the a1 table and two dates in the questionnaire) is changed by
  Irene herself; do not edit the efz-validation-2027 files from a SpecVwr
  session while an efz session works on them.

Next steps, in this order (walk Irene through them one at a time):

1. From 2026-12-14: add to the W51 draft each day; tick the checklist
   before publishing.
2. Wait for the product owner (PR #1, issue #10): the decision on PR #1
   and the answers to the five questions; work them in (DEC f2633a37 and
   REQ 31d2ae86 only after a yes).
3. After the merge of PR #1: issue #4 on a topic branch from `dev` (the
   product owner asked for this order).
4. Issue #2: its links still point to the old flat layout; fix them when
   Irene agrees.

### 2026-12-12 20:50:00.000Z - Handover: own review of PR #1, walkthrough carry-over, sequence diagrams

Irene reviewed all 67 docs of PR #1 on GitHub (13 DEC, 4 GOL, 43 REQ, 2
RSK, 5 UC) and wrote 10 findings. The review is submitted with a result
for each finding; the 59 comments that only said "reviewed" are deleted.

- Commit 934ba92: REQ 10e41b79 (title "Within 7 Seconds"), REQ 316a93c5
  (open note: only the reference computer), REQ 884270b0 (Level SRS).
- Commit 62ea06b: all walkthrough findings of QA
  a3dbc7a1-c850-44d6-b436-4a16ce7494e7 are in the docs: 10 new REQs
  (dc61158b, 068f7348, 7a88b78e, 21b5b56d, c8844346, 0890636c, 7a9e0259,
  8533534e, f01dad12, fba74ea5), 11 more changed REQs, 5 UCs, GOL
  7ce2584e.
- Commit 9434ce8: new TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 with one
  sequence diagram per UC (from `get_uc_sequence_skeleton`; the UC format
  has no place for a PlantUML block).
- Commit bdf4421: the UCs fit the skeleton and ASD-STE100: primary actor
  "The user" / "The business analyst" (keeps the article, STE R4.2 and
  R4.5), triggers are the wish of the actor, UC 88392659 has the new step
  2 "OpenCode v2 starts SpecVwr" (extensions renumbered). When a UC
  changes, make its skeleton again and update the TXT; message text uses
  typographic quotes, because the local PlantUML shows `#quot;` literally.
- PR comments: issuecomment-7659031782 (all changes, five questions for
  the product owner) and issuecomment-7659538879 (the diagrams).

Open questions for the product owner (PR #1): (1) an own Unicode symbol
for errors and warnings (DEC f2633a37, REQ 31d2ae86); (2) previous page,
"page n of m", number of docs (UC 88392659); (3) what "the same position"
means (REQ 0890636c); (4) search in the body, sort by more than one
column (UC 54fc7288); (5) other ways to find contradictions (UC
abfa2eb2).

Next steps, in this order (walk Irene through them one at a time):

1. Wait for the answers of the product owner and work them in (DEC
   f2633a37 and REQ 31d2ae86 only after a yes).
2. Journal entry of the review (efz-validation-2027, 2026-12-12): it uses
   HK g1.7, g1.8, but the previous handover named a1.5 and a1 draft
   1.3.4; Irene checks which HK apply.
3. Weekly report W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5; it has
   uncommitted changes from before this session).

### 2026-12-11 16:05:00.000Z - Handover: decisions of the product owner in the REQs, UCs and GOL

The product owner answered all open points of the walkthrough, also
1.0060 (languages), and worked the decisions into the REQs (commits
e2b1cca to d6140ed; new REQ a01a22dc for the minimum terminal size of
113 columns and 19 rows). The QA has no open points for the product
owner left. Because the product owner made these changes, no note to
the product owner in PR #1 is necessary.

Irene carried the decisions over into the UCs and the GOL:

- UC 88392659-e2a7-4aff-9071-ebc40d7dbafb: step 4 with two lines for
  each row and the language cell; new extension 4a (warning for a
  missing language); precondition with OpenCode 2.0 and the minimum
  terminal size; REQ c61eb452 and REQ a01a22dc in the list; open issue
  about the columns closed, open issue about the page size aligned with
  REQ f37bc57a-0585-42ef-aab2-69d1e418fb58.
- UC a16bd780-5710-4082-b4c7-68b71c4075d0: extension 2b uses the terms
  of REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0.
- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: criterion 3 names the
  reference set of up to 3,000 docs.
- UC 54fc7288, UC a788d4f7 and UC abfa2eb2: no change necessary.

Steps 1 and 2 of the previous handover are done. Next steps, in this
order (walk Irene through them one at a time):

1. Commit and push these changes on `setup/specmgr` (when Irene asks).
2. Tick task 10 (the maintainer part of 1.0060 is no longer necessary,
   because the product owner decided it; Irene confirms); journal entry
   for the walkthrough (HK a1.6, g1.3, g1.7, g1.8; reason, alternatives,
   reflection from Irene); a1 draft 1.3.7, 3.1 and the number of REQs.
3. Irene's own review of all GOL, RSK, REQ and UC (journal entry a1.5,
   a1 draft 1.3.4).
4. Weekly report W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5).

### 2026-12-11 07:30:00.000Z - Handover: walkthrough with the client completed

The walkthrough with the client is complete (2026-12-11): all questions
in QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 are answered, except 1.0060,
which Irene asks the maintainer. The findings and the open points for
the product owner (1.0060 languages, 2.0010 upper limit of the reference
set, 6.0020 logging default, 3.0020 lowest OpenCode version and minimum
terminal size) are under More Information in the QA. The result is
reported to the product owner in PR #1. Task 10 stays open until the
maintainer part (1.0060) is done.

Next steps, in this order (walk Irene through them one at a time):

1. Carry the findings over into the REQs, the UCs and GOL
   b81c9c0c-8f80-4265-b117-971533c5abb0, one artifact at a time; Irene
   decides each change. Then tell the product owner in PR #1 which REQs
   changed.
2. The answers of the product owner to the open points.
3. Tick task 10; journal entry for the walkthrough (HK a1.6, g1.3, g1.7,
   g1.8; reason, alternatives, reflection from Irene); a1 draft 1.3.7,
   3.1 and the number of REQs.
4. Irene's own review of all GOL, RSK, REQ and UC (journal entry a1.5,
   a1 draft 1.3.4).
5. Weekly report W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5).

### 2026-12-10 16:40:00.000Z - Handover: walkthrough with the client, part 1

State: `setup/specmgr` has the commit with this entry and the first
answers of the requirements walkthrough (task 10 of the plan, QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7). PR #6 and PR #7 are merged; the
branch `docs/requirements-rules` is deleted. PR #1 is open (approval
expected by 2026-12-11). The local AI usage log is at the new place
(`docs/txt/en/3b/`) and parses again. efz-validation-2027 is at c00c1a5
(journal entry a1.7 and section 1.3.8 and A8 of the a1 draft updated
after the review of DEC 31b07d53), pushed.

Walkthrough with the client (2026-12-10), part 1: 0.0010, 1.0010 and
1.0020 are answered; the findings are in the QA under More Information.
The walkthrough stopped before 1.0030 and continues later.

How to continue the walkthrough: Irene sits with the client and types
the answers. Go through the QA in the order of its agenda, ONE question
at a time: show the question (with the artifacts in its comment),
suggest at most a few points with their source, write Irene's answer
into the QA in place of `TODO: answer pending`, add a finding line,
then show the next question. Order: 1.0030, 1.0040, 1.0050, 1.0070,
1.0060, 2.0010, 4.0010, 4.0020, 5.0010, 6.0010, 6.0020, 3.0010, 3.0020,
8.0010, and 0.0020 at the end. In the questions, SET is a supported type
since specmgr 0.39.0 (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3) and ADR
no longer exists. Write "can be selected", not "clickable" (keyboard
only, REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7).

After the walkthrough, in this order:

1. Carry the findings over into the REQs, the UCs and GOL
   b81c9c0c-8f80-4265-b117-971533c5abb0 (also the open changes from the
   second review of PR #1 listed in the QA); tell the product owner in
   PR #1 which REQs changed.
2. Tick task 10 in the plan; journal entry for the walkthrough (HK a1.6,
   g1.3, g1.7, g1.8; reason, alternatives, reflection from Irene); a1
   draft 1.3.7, 3.1 and the number of REQs.
3. Irene's own review of all GOL, RSK, REQ and UC (journal entry a1.5,
   a1 draft 1.3.4).
4. Weekly report W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5).

Lessons for agents:

- specmgr `edit` writes CRLF line endings. A second `edit` on the same
  doc with `\n` in `old_str` then fails; use the file Edit tool for it.
- The PR #7 merge without a second approval is the maintainer's matter;
  Irene decided not to comment on it.

### 2026-12-10 07:00:00.000Z - specmgr 0.39.0: docs moved, pull first

The product owner converted the docs to specmgr 0.39.0 (breaking
changes) on `setup/specmgr` and merged the result into
`docs/requirements-rules` (PR #6). Before you continue, pull both
branches; work that is based on the old layout is invisible to the
specmgr tools.

- Layout: every doc is in `docs/{type}/en/{id[:2]}/{id}-{slug}.md` (no
  `req-`/`dec-` prefix in the file name); a translation is in
  `docs/{type}/{language}/{id[:2]}/`. A flat file is invisible to every
  specmgr tool. `specmgr lint --all` reports a wrong place (`layout=N`).
- REQ: the section Level holds the ISO 29148 kind (SRS for product
  requirements, StRS for project and process requirements). The
  obligation (MUST, MUST NOT, SHOULD) is only the RFC 2119 keyword in the
  statement.
- New type SET (bundles references to artifacts), supported in the first
  version (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3). The type ADR no
  longer exists.
- The rendered diagrams in `docs/img/` are named after the doc without
  the type prefix (for example `d7a57676-...-specvwr-project-charter-1.svg`);
  the links in the docs are `../../../img/...`.
- The local AI usage log must move to
  `docs/txt/en/3b/3b1b136f-b508-4eac-814e-87f7a7f25397-ai-usage-in-the-specvwr-project.md`;
  `.gitignore` ignores it in the old and in the new place.

### 2026-12-09 15:15:00.000Z - Handover: task 41 in PR #6, client is the Auftraggeberin

State: `setup/specmgr` is at 883bfe6 (full time in December, shadowing
notes; both from another session) plus this entry. Branch
`docs/requirements-rules` (based on 883bfe6) has 79af4dc (DEC
31b07d53-07e5-4054-bfcb-d7aaa1fb39c9, task 41) and 9c946a8 (task 39
ticked in the plan); it is pushed, and PR #6 into `setup/specmgr` waits
for the review of the product owner (`dfch`, requested). PR #1 is open,
approval expected by 2026-12-11. efz-validation-2027: 74f2b5e (journal
entry a1.7) is pushed; four files are changed and not committed (HK
questionnaire 0.0020 and a2.1, a1 report draft, task list, journal entry
"Kundin als Auftraggeberin"). The AI usage log is up to date.

Done today in this session:

- Task 41: Irene dropped a draft SOP because its rules had no source
  (criticality tag, status meanings, more references). DEC 31b07d53 maps
  each HK a1.7 property to specmgr, git, AGENTS.md or QA 0.0063 and adds
  no rule. The product owner is accountable and approves it in PR #6; the
  project lead is responsible. Criticality is covered by the RSKs.
- Task 39 (shadowing) ticked in the plan (in PR #6).
- Irene clarified: the client (key user) is the Auftraggeberin, because
  by HERMES the Auftraggeber comes from the Stammorganisation (the client
  side). The EFZ documents are changed to match.

How to work with Irene (her request): walk her through the open points
ONE BY ONE. For each point, give the facts, a concrete suggestion (text,
option or command) and a recommendation, then wait for her answer before
the next point. Never invent rules, reasons, alternatives or reflections;
mark suggestions as suggestions and name the source of every rule.

Open points for Irene, in this order:

1. Commit and push the four changed files in efz-validation-2027
   (suggestion: one commit "docs: name the client as Auftraggeberin").
2. Evidence journal: alternatives and reflection for "Kundin als
   Auftraggeberin" (a1.1, a2.1), for the full time in December and for
   the CISO meeting are "offen".
3. Project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles):
   should it name the client as Auftraggeberin (sponsor)? If yes: topic
   branch, PR, review by the product owner.
4. PR #6: after the approval, set DEC 31b07d53 to `accepted`, tick task
   41 in the plan, merge, and update the a1.7 journal entry and row A8 /
   section 1.3.8 of the a1 report draft (TXT d9e9c346) to DEC 31b07d53.
5. Requirements walkthrough (task 10, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7):
   get the result from Irene, carry the findings over into the REQs and
   UCs, tell the product owner in PR #1 which REQs changed.
6. Meeting with the product owner on 2026-12-10 (changed REQs, personas,
   task 7); OIA II on 2026-12-10 at 08:30.
7. Weekly report W50 (TXT 42c04dbb-56e5-4275-af0e-ca6f405b75b5): fill the
   TODO marks (walkthrough result, hours); publish with an issue at the
   end of the week only when Irene says so.
8. Task 8 (as-is process in BPMN) uses the shadowing observations (TXT
   848751d0-747b-499b-be16-07df1f32af06).

Lessons for agents:

- Before you write a rule into a specmgr document, name its source (a
  stakeholder answer, a DEC, specmgr, AGENTS.md). Without a source, ask
  Irene; do not add it.
- The older handover entries call the superior "Auftraggeber" or
  "client"; both are wrong. The client is the key user, and she is the
  Auftraggeberin.
- specmgr `edit` writes CRLF line endings; git converts them to LF on
  commit, so the diff stays clean.
- `specmgr lint` is not on the PATH in this shell; check a doc with the
  specmgr `get_<type>` tool (it reports parse failures).

### 2026-12-09 08:15:00.000Z - Handover: roles made clear, org chart, walkthrough next

State: branch `setup/specmgr`, in sync with origin after the commit of
this entry; the CI check of PR #1 passes. Today: 3fd4f8f (decisions of
the product owner on the CISO results, by the product owner), 5fffd5a
(roles made clear), eb76305 (org chart), a4d5cb7 (handover), 80aa704
(correction entry in the W49 report TXT
60951a8f-b40d-4bd5-b84b-7d57ca92eb8c, draft of the W50 report). Nothing
else is uncommitted (the AI usage log is ignored by git).
efz-validation-2027: `main`, last commit fe5efa3 (evidence journal entry
of 2026-12-09, a1.1, roles made clear), in sync. No new activity in PR #1
since the comment of the product owner of 2026-12-09 07:27 UTC.

Roles (project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles,
with the org chart `-2.svg`): the client (key user) and the users
(business analysts, architects, testers) work for a customer of d-fens,
not for d-fens. Irene is project lead, business analyst and requirements
engineer, and developer. Her superior is the line manager (not a project
role) and decides on changes to the effort or the deadline. The product
owner (maintainer) is also reviewer, code owner and team member. The CISO
and the maintainers after the project are at d-fens. The Gantt chart of
the charter is now `-1.svg`.

Where to continue:

1. Requirements walkthrough with the client (task 10, QA
   a3dbc7a1-c850-44d6-b436-4a16ce7494e7): 0.0010 is answered in part
   (a table belongs in a REQ or UC, not in the goal; the 20 seconds are a
   performance REQ, REQ 316a93c5-4a82-4ebf-8937-36d731c36924, and should
   leave GOL b81c9c0c-8f80-4265-b117-971533c5abb0); 18 questions are
   open. Then make the changes listed under More Information.
2. Tell the product owner in PR #1 which REQs the walkthrough changed;
   then he approves (by 2026-12-11). REQ c4c064eb is rejected; do not ask
   about it again. Merge with "Squash and merge" and delete the
   `Co-authored-by` lines from the squash message.
3. Evidence journal: the entry of 2026-12-09 is committed; the reason,
   the alternatives and the reflection are open (also for the CISO entry
   of 2026-12-08). After the walkthrough, add an entry for it (task 10). Older entries still call the superior
   "Auftraggeber"; Irene decides whether to correct them.
4. Weekly report 2026-W50: draft TXT
   42c04dbb-56e5-4275-af0e-ca6f405b75b5 (TODO marks: walkthrough result,
   hours of the project lead). Publish at the end of the week (TXT and
   issue like #3, assigned to `dfch`; create the issue only when Irene
   says so). The W49 hours (8 h) are correct; W49 has a correction entry
   (all open questions answered, "client", role of the author); its body
   stays as sent.
   OIA II on 2026-12-10 at 08:30.
5. Possible question for a later walkthrough: is the CISO of the customer
   involved, for example when SpecVwr is installed at the customer?

Lessons for agents:

- "Client" or "key user" is the person at the customer who will use
  SpecVwr; "business analysts" (plural) is the user group. Never call the
  superior the client.
- A text before the first `###` heading of a QA section breaks the QA
  structure; the specmgr tools then cannot read the doc. Fix it with a
  direct file edit, then go on with the tools.
- A second PlantUML block in a doc renames the SVGs to `-1.svg`, `-2.svg`;
  update the existing image link.
- Fetch before you change files: the product owner pushes to this branch
  himself.

### 2026-12-09 07:50:00.000Z - Roles made clear

Decided by Irene Hofstetter (the product owner knows of it and does not
need to review it): the client is the person who will use SpecVwr (key
user). Her job is business analyst, but Irene is the business analyst and
requirements engineer of this project, and also the project lead and the
developer. Irene's superior is not the client: as line manager, the
superior approves the working time and decides on changes to the effort
or the deadline. The product owner (maintainer) is not the client.

Changed: the charter (Roles, Cost, Communication,
escalation, Gantt labels, SVG rendered again), DEC d1e56d63 and five other
DECs, two GOLs, eleven REQs, UC abfa2eb2, the plan (TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3), QA 850d1d09 (with a correction
note under 0.0070), QA f1070db2, QA a3356be2 and the walkthrough guide QA
a3dbc7a1 (title, Introduction with a role note, "Audience: client"; the
file is renamed to "…-with-the-client.md").

Rule for agents: "client" or "key user" means the person who will use
SpecVwr; "business analysts" (plural, or "a business analyst (user)") is
the user group (with architects and testers) and stays as it is.
"Superior of the project lead" is the line manager. Older update entries,
verbatim answers and the weekly report 2026-W49 keep their original words.

Where to continue: the walkthrough with the client (QA a3dbc7a1, 0.0010
answered in part); then tell the product owner in PR #1 which REQs it
changed, so that he approves by 2026-12-11.

### 2026-12-09 07:30:00.000Z - Decisions of the product owner on the CISO results

From the third review of PR #1 by the product owner (he made the changes
himself):

- Classification: the CISO's decision applies (confirmed). SpecVwr shows
  the classification nowhere, also not in the formatted frontmatter (REQ
  58c1fdb8-871a-4bd7-99d3-13e95d29474a, REQ
  76b86c66-157a-49ef-be04-1c20d3cdb1d9, UC
  a16bd780-5710-4082-b4c7-68b71c4075d0, UC
  88392659-e2a7-4aff-9071-ebc40d7dbafb).
- REQ c4c064eb-3d97-442d-9d6a-a98790091728 is rejected: SpecVwr is an
  OpenCode plugin, not an MCP server, and cannot register MCP tools. The
  references in DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17, the system
  context and both guides are removed. Do not ask about it again.
- The logging REQs are accepted as they are.
- Task 21 of the plan estimates also the work from the CISO meeting.

Still open: the requirements walkthrough with the BA (task 10).

### 2026-12-08 10:55:00.000Z - Handover: CISO meeting carried over, walkthrough next

State: branch `setup/specmgr`, last commit 37e44e2 (CISO answers), in
sync with origin; the CI check of PR #1 passes. efz-validation-2027:
`main`, last commit 0dd9fc4 (evidence journal), in sync. The CISO meeting was held on 2026-12-08 in the morning
(task 3 done; QA f1070db2-2f12-4885-99ae-ad067904eb48, answers also in QA
850d1d09-40af-480b-b716-33295a157159). The CISO overrules the
classification column (the product owner confirmed); logs are the only
data that SpecVwr writes or sends (file and network, independently). Seven
new REQs, REQ 3c3b3a6e and REQ 3667bb3a changed, DEC 265b9a03 and DEC
d2b567df, charter, system context (I8, I9; SVG rendered) and plan tasks
17, 20, 32, 35, 38, 43 updated. The CI check of the commit messages runs
in PR #1 and passes.

Where to continue:

1. Requirements walkthrough with the BA (task 10, QA
   a3dbc7a1-c850-44d6-b436-4a16ce7494e7, about 105 minutes, new question
   6.0020 on logs). Then make the changes listed under More Information.
2. Tell the product owner in PR #1 which REQs the CISO meeting and the
   walkthrough changed (including the exception for network logs in REQ
   3667bb3a-a933-4212-8e65-c47856ee4fd4), and ask whether REQ
   c4c064eb-3d97-442d-9d6a-a98790091728 (no doc content to the AI model)
   stays. Then he approves PR #1 (by 2026-12-11).
3. Evidence journal: the CISO meeting (entry written, reason,
   alternatives and reflection open); the walkthrough.
4. Weekly report 2026-W50 (correct "all open questions answered"; new
   effort about 286 h until the release); OIA II on 2026-12-10 at 08:30.

Lessons for agents:

- Before the first commit in a new clone: `uv tool install
  pre-commit==4.7.0` and `pre-commit install` (AGENTS.md); on this
  computer, put `~/.local/bin` on the PATH. Never use `--no-verify`.
- Commit and push only after Irene says "commit and push"; a general
  "do everything" is not enough. After a push, check the CI run with
  `gh run list --repo dfensgmbh/biz.dfch.SpecVwr`.
- PR #1 must be merged with "Squash and merge" without `Co-authored-by`
  lines (two old commits, 6ea50b2 and db6b6a4, have such a trailer).
- In the evidence journal (efz-validation-2027), write reasons,
  alternatives and reflections only after Irene chose them; offer
  suggestions, marked as suggestions.
- Look up every full UUID before you write it; reference new REQs by
  UUID, not by title.
- New security REQs have priority 10, other REQs 20 (as the existing
  REQs).

### 2026-12-07 15:30:00.000Z - Handover: second review worked in, CISO meeting prepared

State: branch `setup/specmgr`, last commit dd12f4d (by the product
owner), in sync with origin. PR #1 has the second review of the product
owner (c6d0682 by the product owner; inline points done in 775a1a0). All
12 review threads are resolved; the PR description and a PR comment
answer the questions of the product owner. The product owner approves after the walkthrough and the CISO
meeting, by 2026-12-11. Merge only with "Squash and merge" and delete
every `Co-authored-by` line from the squash message (note in the PR
description). Issues #2, #3 and #4 are open; issue #4 is done on a topic
branch from `dev` after the merge.

Done today: residual probability 2 of RSK
77136291-c264-4a44-9e09-e00e7d3a711f confirmed; tasks 4 and 6 of the plan
done; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 has the review points;
new QA f1070db2-2f12-4885-99ae-ad067904eb48 (CISO meeting guide); plan
(TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): task 38 in P3, task 37 from
P3 on, b1.6 in task 23, g1.8 in task 10, new task 43 (data security and
roles concept); Gantt chart in the charter rendered again. The docs
index is in memory only (decided by the product owner in dd12f4d): task
12 compares own data structures with SQLite in memory; the index is
never written to the disk. The product owner is the team member for the
team tasks (about 8 h in P1, charter and RSK
4d714447-4ab2-484f-9d81-995a01ad2046).

Where to continue:

1. 2026-12-08: requirements walkthrough with the BA (task 10, QA
   a3dbc7a1, about 100 minutes); 30 minutes later the meeting with the
   CISO (task 3, QA f1070db2, about 60 minutes). Irene writes the
   answers into both guides.
2. Then: copy the CISO answers to QA
   850d1d09-40af-480b-b716-33295a157159 (6.0040 to 6.0150); make the
   changes listed under More Information in both guides (REQs, UCs, new
   REQs); tell the product owner in PR #1 which REQs changed; add entries
   to the evidence journal (a1.6, g1.3, g1.7, g1.8; a1.2, b3.1, c3.1,
   g3.1).
3. Weekly report 2026-W50 (TXT and issue, like TXT 60951a8f and issue
   #3): correct "all open questions answered" (the CISO questions were
   open until 2026-12-08); Irene gives her hours (more than 8 h).
4. No second developer: the product owner is the team member for the
   tasks that need a team (tasks 7, 17, 20, 21; role in the charter).
   Plan these sessions early in P1, because he is also the only reviewer
   (RSK 4d714447-4ab2-484f-9d81-995a01ad2046).
5. Done on 2026-12-07: the client confirmed the about 8 h of the product
   owner as team member (charter, Cost). Name the new effort (about 286 h
   until the release, about 565 h in total) in the weekly report 2026-W50.
6. OIA II on 2026-12-10 at 08:30 (efz-validation-2027).

Lessons for agents: look up every full UUID before you write it (a typed
UUID was wrong once today); change specmgr documents, also PlantUML
blocks, with the specmgr tools; the CISO interview is task 3, not task 8;
texts on GitHub (PR descriptions, comments) must not mention AI tools,
also not in a note about the merge; run `gh` with `--repo` from a
temporary folder outside the repository.

### 2026-12-07 13:05:00.000Z - Handover: walkthrough prepared

State: branch `setup/specmgr`, last commit fc4c4eb. PR #1 has the review
of the product owner (comments worked in, dc02053) but no approval yet;
it must not be merged without his approval. Issue #2 (open items) and
issue #3 (weekly report 2026-W49) are open. The walkthrough guide is QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (agenda, 15 questions, check
criteria of a1.6).

A second agent session (started in efz-validation-2027) works on the same
documents: at handover it had uncommitted changes to the system context
(TXT 096aa39b and its SVG) and the project plan (TSK f7468942). Do not
commit files of another session; stage only your own files.

Where to continue:

1. 2026-12-08: requirements walkthrough with the BA (task 10 of the
   plan). Irene writes the answers into QA a3dbc7a1; then carry the
   findings over into the REQs and UCs, and add an entry to the evidence
   journal (a1.6, g1.3).
2. The product owner confirms the residual probability 2 of RSK
   77136291 (asked in PR #1) and approves PR #1 (by 2026-12-11).
3. Weekly report 2026-W50 (TXT and issue, like TXT 60951a8f and issue
   #3) at the end of the week; Irene gives her hours.
4. Then the CISO interview (task 3), the requirements management rules
   (task 41 of the plan), and the proof of concept in P1.

Lessons for agents: look up the full UUID before each reference; check
the result of `specmgr lint` (run it with `PYTHONIOENCODING=utf-8`)
before each commit; never merge without the approval of the reviewer.

### 2026-12-07 10:30:00.000Z - Review of PR #1 worked in

The product owner reviewed PR #1 on 2026-12-07, fixed the read-only reason
and the keyboard wording himself (commit 6f80d36) and confirmed both risks
(commit 7c22480; RSK 77136291 with residual 3 x 4). The other review
comments are worked in; Irene decided that the new functions are MUST:

- DECs 29aeb2a0 (neutral marker for unsupported types), d3449452
  (fallback for unknown types, CI type check), 47ea1248 (missing language,
  matching, reference target), f2633a37 (errors for setup problems,
  warning filter and count), 265b9a03 (classification column, no tools
  for the AI model).
- REQs 12682c70 (explicit type list with SVG), 7dceb03d, 3c3b3a6e,
  19241fc9, 0eeae506; new REQ 8cc825b6, 76b86c66, 31d2ae86, 840cc1d4,
  c4c064eb.
- Checkpoint at the end of P1 (task 42 of the plan, milestone in the
  Gantt chart); RSK 77136291 residual probability 2, the product owner
  confirms.

Where to continue: the requirements walkthrough with the business analyst
on 2026-12-08 (task 10 of the plan), including the new REQs; the product
owner approves PR #1.

### 2026-12-07 09:50:00.000Z - Task 22 done: risks confirmed by the product owner

The product owner confirmed both risks on 2026-12-07:

- RSK 4d714447-4ab2-484f-9d81-995a01ad2046 (only one reviewer): confirmed
  without changes; initial and residual 3 x 3, strategy accept.
- RSK 77136291-c264-4a44-9e09-e00e7d3a711f (no scope buffer): confirmed
  with one change; initial 3 x 4, residual 3 x 4 (not 2 x 4), because the
  mitigation mainly finds delays early. The residual probability can go
  down to 2 when the project plan has the checkpoint at the end of P1 that
  the product owner requested in the review of PR #1.

### 2026-12-06 12:05:00.000Z - Maintainer meeting held and carried over

Irene held the meeting with the maintainer on 2026-12-06; the answers are
in QA 850d1d09-40af-480b-b716-33295a157159 (commit 6d45078). Carried over:

- DECs: eleven decisions accepted (including DEC
  d1e56d63-ef11-4b24-b226-8b2be1047175, the process model, and DEC
  29aeb2a0-ddf1-4011-a7d2-ff08f049259a with SYSRS); DEC
  d2b567df-ca4d-499b-b1c5-b9420659df25 stays draft until the proof of
  concept (no second SpecMgr instance; specmgr CLI calls are acceptable).
- REQs: types without ADR, FEAT and SYSRS (REQ 12682c70, title and file
  renamed); references are structured references and UUIDs in the free
  text (REQ 9e0ff2f5, d3310bd9); public npm package (REQ 4234b4d7); the
  CI gates (REQ 0eeae506); new REQ 5d94e14a (99 % line coverage) and REQ
  37f868d0 (architecture model, Rozanski and Woods, Structurizr). All
  requirements stay MUST (0.0062).
- Charter: effort of all roles (confirmed by the client), no other costs,
  quality goals, product owner, no backup reviewer, method final, weekly
  report, escalation.
- GOL d637f63d, b81c9c0c, fcb3a8e1 updated. New RSK 4d714447 (only one
  reviewer, accepted) and RSK 77136291 (no scope buffer).
- AGENTS.md: commit scope, weekly report, Structurizr exception.
- Tasks 11, 13, 14 and 15 are done; new tasks 20 to 22.

Where to continue: the weekly report (task 20, the first one this week);
the maintainer reviews PR #1 until 2026-12-11 (task 4); review the REQs
and UCs with Irene (task 17), then the requirements walkthrough (task 10
of the plan) and the CISO interview (task 8). P0 ends on 2026-12-18. P1
starts with the proof of concept (tasks 12 and 13 of the plan).

### 2026-12-05 18:05:00.000Z - Handover: state and where to continue

State: all work is on the branch `setup/specmgr` (last commit 9f43cfb),
pushed and clean. PR #1 (setup/specmgr into dev) waits for the review of
the maintainer (GitHub `dfch`, requested). GitHub issue #2 lists all open
items for the maintainer, assigned to `dfch`. No code exists yet.

Done on 2026-12-05: the project charter is reviewed (all three blocks;
client: Irene's superior; product owner, reviewer and code owner: the
maintainer); the four GOL are reviewed (HK a1.6); QA a3356be2 is cancelled
and task 41 of the plan changed; the QA 850d1d09 has the meeting agenda
and new questions 0.0062, 0.0063, 0.0130, 0.0140, 0.0150; the charter has a
Gantt chart of the plan; P2 starts on 2027-01-04, P1 ends on 2027-01-01.
AGENTS.md: every chart and diagram is PlantUML, the repository has SVG
only.

Where to continue:

1. The maintainer meeting of 2026-12-05: Irene writes the answers into QA
   850d1d09 (agenda in its introduction). Then write the answers in full
   sentences (Irene checks them) and carry them over: DECs to `accepted`
   (only after the go of the maintainer, which Irene reports), REQ levels
   after 0.0062 (also DEC 47ea1248), priority ranges after 0.0063 (task 41),
   DEC d2b567df after 3.0060 (task 16), charter and GOL open points, close
   the items in issue #2.
2. Done: Irene got the approval of the budget (charter section Cost) from
   her superior on 2026-12-05.
3. Review the drafts with Irene: DECs, then REQs in groups, UCs, the system
   context. Write the requirements management rules as a DEC or SOP (task
   41).
4. Then the CISO interview (task 8 here, task 3 of the plan), the
   requirements walkthrough (task 10 of the plan) and the process model
   (task 11 of the plan). P0 ends on 2026-12-18.

### 2026-12-05 17:30:00.000Z - Meeting with the maintainer prepared

The maintainer meeting is on 2026-12-05. QA
850d1d09-40af-480b-b716-33295a157159 has the agenda in its introduction
and new questions 0.0063 (meaning of the priority), 0.0130 (accept the ten
proposed DECs), 0.0140 (commit scope, task 15) and 0.0150 (review of PR
#1). QA a3356be2-3423-4433-9ba8-435d2f9f1b7c is cancelled (see TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3, task 41). The maintainer gives the
go for the status `accepted`; Irene reports it.

All open items for the maintainer are also in GitHub issue #2 (assigned
to the maintainer), with links to the questions, the DECs and PR #1.

Where to continue: Irene writes the answers into QA 850d1d09 during the
meeting. After the meeting: write the answers in full sentences, set the
accepted DECs to `accepted`, change the REQ levels after 0.0062, update
the charter, the GOL and the task lists.

### 2026-12-05 13:20:00.000Z - GOL reviewed

Irene reviewed the four GOL against the criteria of HK a1.6. GOL 7ce2584e
is renamed to "Find SpecMgr Docs in OpenCode" and has measurable criteria
(search, filter, sort, open a doc); following references is only in GOL
b81c9c0c. GOL d637f63d names the product owner as the one who accepts and
has an open point: the minimum scope. New QA 850d1d09 0.0062 asks the
maintainer to change three REQs (or parts) to SHOULD: 0e5b76b5, 472493f8,
7dceb03d. The REQ levels change only after the answer. GOL fcb3a8e1: the
maintainer agreed to make the test change in P4. The meaning of the
priority score is still open (QA a3356be2, 0.0050).

Where to continue: review the DECs, then the REQs in groups, the UCs and
the system context.

### 2026-12-05 12:40:43.000Z - Charter block 3 reviewed, task 18 done

Irene reviewed block 3 of the project charter (TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af). Roles: her superior approves her
working time and is the client; the maintainer is the product owner, the
reviewer and the code owner. Method: provisional phase model (P0 to P4)
with three iterations of two weeks in P2; the final choice stays task 11
of the project plan. Communication: receivers, channels, frequency and the
escalation path. QA 0.0070 and 0.0090 now ask the maintainer to confirm the
product owner role and to name a backup reviewer.

Task 18 done: the maintainer (GitHub `dfch`) is requested as reviewer of
PR #1. Task 4 stays open until the approval and the merge.

Where to continue: the charter is reviewed (all three blocks). Next, review
the drafts with Irene: GOL, DEC, REQ (in groups), UC and the system
context. Then prepare the meeting with the maintainer (QA 0.0070 to 0.0120,
1.0080, QA a3356be2, the review of the DECs, QA 3.0060 and 1.0010). Irene
gets the approval of the budget (charter section Cost) from her superior,
the client. P0 ends on 2026-12-18.

### 2026-11-30 21:25:00.000Z - Project charter: block 2 reviewed, handover

Irene reviewed block 2 of the project charter (TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af): Cost has her effort estimate (2
days per week, 3 in December 2026; about 220 hours until 2027-02-20, 256
hours in P4), offered to the maintainer as a suggestion in QA 0.0080.
Quality is split into Product and Process.

Where to continue: block 3 of the charter (roles: who approves Irene's
working time and is therefore the client, a backup reviewer; method:
provisional phase model with iterations until task 11; communication:
receivers, channels, escalation). The suggestions are in TSK
867208c3-9706-4985-a7c2-d0498b8c26de in the efz-validation-2027
repository. Then prepare the meeting with the maintainer (QA 0.0070 to
0.0120, 1.0080).

### 2026-11-30 21:15:00.000Z - Project charter: block 1 reviewed

Irene reviewed block 1 of the project charter (TXT
d7a57676-d5e3-48f2-88ba-c8673ad181af: goals, scope, time). Changes: Out of
Scope as a list, new section Constraints, measurable
criteria in GOL b81c9c0c and GOL fcb3a8e1, new REQ
d3310bd9-8c77-48d1-9073-6b05127dfb62 (incoming references, MUST), QA
1.0080 for the maintainer (added to task 11), P4 ends on 2027-06-11, plan
tasks 7, 8, 39 and 40 moved to P1 (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

This changes "Where to continue" of the handover below: step 2 continues
with block 2 (cost, quality) and block 3 (roles, method, communication) of
the charter; step 3 also includes QA 1.0080; in step 4, shadowing and the
time jump (plan tasks 39 and 40) are now in P1, not before the end of P0.

### 2026-11-30 20:40:00.000Z - Handover: state and where to continue

State: all work is on the branch `setup/specmgr`. PR #1 (setup/specmgr into
dev) has an updated description and waits for the review of the owner, who
agreed to review it (task 4; task 18: request him as reviewer in GitHub).
The specification is drafted: 11 DEC (10 proposed, 1 draft), 4 GOL, 27 REQ,
5 UC, the project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af), the
system context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d), the questions
for the maintainer (QA 850d1d09-40af-480b-b716-33295a157159, 0.0070 to
0.0120; QA a3356be2-3423-4433-9ba8-435d2f9f1b7c) and for the CISO (6.0040
to 6.0140). The project plan is TSK f7468942-1f7e-4f56-ae74-a143c498b8e3.
No code exists yet.

PlantUML: a local renderer is being installed (script in
biz.dfch.LlmOps, feat-57, PR #58; local copy
`%USERPROFILE%\tools\staging\install-plantuml-windows.ps1`). After the
install and a restart of the tools, `SPECMGR_PLANTUML_JAR` is set and
specmgr `validate_plantuml` can render diagrams.

Where to continue:

1. Check the PlantUML install (feat-57 ACC-001 to ACC-005 in LlmOps) and
   render the context diagram of TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d.
2. Review the drafts with Irene, in this order: project charter and roles,
   GOL, DEC, REQ (in groups), UC and the system context.
3. Prepare the meeting with the maintainer: QA 0.0070 to 0.0120, QA
   a3356be2, the review of the DECs (status accepted), QA 3.0060 and
   1.0010, the system context.
4. Then the CISO interview, shadowing and time jump (plan tasks 39 and 40)
   and the requirements walkthrough (plan task 10). P0 ends on 2026-12-18.

### 2026-11-30 19:50:00.000Z - PR #1 description updated, review agreed

The description of PR #1 now covers all 13 commits (elicitation,
specification, planning) and has review notes: `docs/dec/` needs the review
of the code owner, and all specification artifacts are drafts. The owner
agreed to review PR #1. Task 18 added: request the owner as reviewer in
GitHub. Task 4 stays open until the approval and the merge.

### 2026-11-30 19:30:00.000Z - Task 17 drafted

The answered QA questions are now 4 GOL, 27 REQ and 5 UC artifacts with
status draft (see the newest entry of TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3). Task 17 stays open until the review
with the maintainer and the BA. New open questions are in QA
850d1d09-40af-480b-b716-33295a157159 (0.0070 to 0.0120 for the
maintainer, 6.0040 to 6.0140 for the CISO) and in QA
a3356be2-3423-4433-9ba8-435d2f9f1b7c (requirements management rules).
QA 1.0010 (artifact and reference types) still has no answer; several
REQs depend on it.

### 2026-11-30 19:15:00.000Z - Decisions recorded as DEC artifacts

The decisions from the interviews are now DEC artifacts in `docs/dec/`:
ten with status `proposed` (OpenCode v2 plugin, table instead of diagram,
deadline before scope, read-only, TUI only, no ADRs and FEATs, new types
through a code change, one row per artifact with a language cell, warnings
for invalid artifacts and missing data, all docs shown and all data kept
local) and one with status `draft`: DEC
d2b567df-ca4d-499b-b1c5-b9420659df25 ("How SpecVwr Reads the SpecMgr
Docs"), the DEC of task 16. Its outcome stays open until the answer to
3.0060.

Next steps: the maintainer reviews the ten `proposed` DECs and sets them to
`accepted`. Changes to `docs/dec/` need the review of the code owner
(AGENTS.md).

### 2026-11-30 18:50:00.000Z - Project plan created

The project plan from initiation to operation is in TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3 ("SpecVwr Project Plan"). It has five
phases (P0 to P4, deadline 2027-02-20, operation until June 2027) and maps
each task to the competencies of the Informatiker/-in EFZ 2021 validation.
This task list stays the place for the setup and the interviews; tasks 13,
16 and 17 here are also tasks 24, 14 and 9 in the plan.

Where to continue: the P0 tasks of the plan (CISO interview, charter,
context diagram, personas, process model, REQ and UC), and here tasks 4,
8 and 11.

### 2026-11-29 16:57:30.000Z - BA interview recorded, 3.0060 researched

A business analyst was interviewed; the answers are in the QA. The only
other interview will be with the CISO (task 7 done; task 8 stays open until
then). Decisions: the first page loads within 20 seconds, each next page
within 7 seconds; search, filter and sort are best effort within these
limits. Missing data and invalid artifacts show a warning.

Research for 3.0060 (OpenCode commit f04bba6, note in the QA): a plugin can
give data to its TUI part through its own RPC methods; no OpenCode API calls
MCP tools, but a plugin can probably talk to the SpecMgr MCP server itself.
3.0060 waits for the maintainer.

The language answers 3.0040 and 3.0041 are merged in a decision in the QA.
The deadline stays 2027-02-20; the BA needs SpecVwr in early June 2027
(0.0061). Question 4.0020 was dropped.

State (checked 2026-11-30): all work is on the branch `setup/specmgr`, which
is pushed. PR #1 (setup/specmgr into dev) is open, has no merge conflicts
and waits for the approval of a second person (task 4). No code exists yet.

Still open: 3.0060 (task 11); the CISO interview (task 8). Where to
continue: the answer to 3.0060, then task 16 (decision on how SpecVwr reads
the docs). Conventions are in AGENTS.md.

### 2026-11-29 16:10:00.000Z - Task 11: eight of nine answers recorded

The maintainer answered 1.0060 (TUI), 1.0070, 2.0030, 3.0050, 4.0030,
5.0020, 5.0030 and 6.0030; the answers are in the QA. Main results: the
first version supports the TUI only, and not ADRs (deprecated) or FEATs.
Each page must load within 7 seconds. Keyboard-only use must be possible.
Invalid artifacts and missing references show a warning.

Still open: 3.0060 (may SpecVwr start the SpecMgr MCP server itself?).
Task 11 stays open until it has an answer.

Where to continue: get the answer to 3.0060, then task 16 (decision on how
SpecVwr reads the docs). Tasks 7 and 8 can run in parallel. The answered
questions can already go into task 17.

### 2026-11-22 17:55:42.322Z - Task 12 done: plugins cannot call MCP tools

Checked in the OpenCode source code (branch `dev`, commit 6d978e2): the
plugin API has no function that calls an MCP tool. The result is in the note
of QA 1.0040. Not tested: whether a plugin can start the SpecMgr MCP server
itself; follow-up question 3.0060 now asks the maintainer about this.

State: all work is on the branch `setup/specmgr`, which is pushed. PR #1
(setup/specmgr into dev) is open, has no merge conflicts and waits for the
approval of a second person (task 4). No code exists yet; the project is in
requirements elicitation.

Where to continue: task 11 (maintainer answers, now including the changed
3.0060), then task 16 (decision on how SpecVwr reads the docs). Tasks 7 and
8 can run in parallel. Conventions are in AGENTS.md.

### 2026-11-22 17:50:58.910Z - Handover: current state and where to continue

State: the repository setup is done. All work is on the branch
`setup/specmgr`, which is pushed; PR #1 (setup/specmgr into dev) is open and
waits for the approval of a second person. No code exists yet; the project
is in requirements elicitation.

Done so far: the maintainer interview (2026-11-22) and its review; nine
follow-up questions are in the QA. The user interviews have not started.

Where to continue: first get the maintainer's answers to the follow-up
questions (task 11) and confirm the OpenCode MCP question (task 12),
because the decision about how SpecVwr reads the docs (task 16) depends on
both. In parallel, name the users and interview them (tasks 7 and 8). Then
turn the answers into GOL, REQ and UC artifacts (task 17).

Conventions for the next agent are in AGENTS.md (branches, pull requests,
commit messages, English only, no AI attribution, the local AI usage log).

### 2026-11-22 17:47:20.724Z - Tasks 5, 6, 9 and 10 done

Added nine follow-up questions to the QA, set the maintainer interview date,
added the commit and review rules to AGENTS.md, and updated the local AI
usage log. Added task 11 for the answers to the follow-up questions.

### 2026-11-22 17:45:12.672Z - Task list created

Created from the open items after the maintainer interview and the review of
its answers. Tasks 1 to 3 are already done.
