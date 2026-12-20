---
classification: null
created: '2026-12-18T18:17:25.520+01:00'
id: 9b4d0dec-48d9-4a7d-b383-fb94959b33e6
status: draft
type: qa
updated: '2026-12-20T14:37:59.225+01:00'
version: 1.0.0
---

# Meeting With the Product Owner 2026-12-18

## General

### Introduction

This QA holds the open points for the meeting of the project lead with the product owner (the specmgr maintainer, GitHub `dfch`) on 2026-12-18, the end of P0. It brings together the points of issue #2 (block 5 and the comments of 2026-12-18), the review of the system context (comment of the product owner on PR #42, 2026-12-17 14:16Z; task 21 of TSK 99136108 and task 5 of the project plan) and the open questions of the handover of 2026-12-17 (TSK 99136108). GitHub issue #57, feature feat-57-meeting-2026-12-18.

Each question gives the facts and a proposal. The answer is written below the question, in place of `TODO: answer pending`. A short answer ("as proposed", "no, because ...") is enough.

Task numbers name their list: "task N of the project plan" (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) or "task N of TSK 99136108", because both lists use the numbers 1 to 23 for different tasks.

For information, no decision needed:

- PR #32 (install script of OpenCode 2): the changes of QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0010 are made and tested on Windows and in WSL 2; CI passes (94bc04e).
- PR #46 (threat model): question 3 is answered from the source of OpenCode 2.5.1 (1043513).
- PR #56 (draft): the data model of the docs index, task 16 of the project plan, for the session of Mon 2026-12-21; its four open questions are for that session.
- W51 report (PR #18): the results of this meeting are added before the PR is ready for review.

### Raw Requirements

None. The sources are named in each question.

## Elicitation Context

<!-- Audience: product owner; issue #2, comment of 2026-12-18 (issuecomment-7839511230) -->

> **0.0010**: May the project lead tick tasks 4, 8, 17 and 19 of TSK 99136108 and add the done date to the ticked tasks that have none?
>
> Facts: task 4 (PR #1 approved and merged on 2026-12-12); task 8 (the client is the user; her interview is in QA 850d1d09-40af-480b-b716-33295a157159); task 17 (done as task 9 of the project plan on 2026-12-13); task 19 (the recipe and the CI job `diagrams` are on `dev`, 2026-12-13). Without a date: tasks 1, 2 and 41 of the project plan and most ticked tasks of TSK 99136108. Task 10 of the project plan has nothing open: all its open points were decided on 2026-12-11 (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7).
>
> Proposal: tick them; take each date from its evidence and name the source; ask the project lead for a date that has no evidence.

yes

<!-- Audience: product owner; issue #2, comments of 2026-12-18 (issuecomment-7839635783 and issuecomment-7846471859) -->

> **0.0020**: Do you agree that the project plan becomes the only task list?
>
> Facts: TSK 99136108 (2026-11-22) and the project plan (2026-11-30) describe partly the same work and use the numbers 1 to 23 for different tasks; three setup tasks are open: 16 (covered by task 14 of the project plan), 21 (covered by task 5 of the project plan) and 23 (the specmgr pin above 0.40.0, no counterpart).
>
> Proposal: (1) TSK 99136108 is closed: the done tasks are ticked with their date and the plan task where there is one; 16, 21 and 23 get "moved to task N of the project plan"; the handover log stays. (2) Task 23 of TSK 99136108 becomes task 44 of the project plan. (3) AGENTS.md, "Where to continue": first the project plan, then the newest handover entry (review of the code owner). (4) New tasks go only into the project plan; a reference to a task always names its list.

yes

<!-- Audience: product owner; issue #2 -->

> **0.0030**: On which branch and with which scope are 0.0010 and 0.0020 done?
>
> Facts: AGENTS.md requires an issue, a feature and a branch for each work unit, and the feature id as the scope of each commit (decided by the product owner on 2026-12-15).
>
> Proposal: one work unit with its own issue and feature for both, because they change the same two documents.

yes

<!-- Audience: product owner; handover of 2026-12-17 (TSK 99136108) -->

> **0.0040**: When is the spike dfch/biz.dfch.SpecMgr#310 (JSON output of specmgr) due, and how much time does it get?
>
> Facts: the spike is assigned to the project lead; it is not in the project plan; issue #37 (task 12 of the project plan) stays open until it is done (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 3.0010).
>
> Proposal: a time box, and a task in the project plan with a date, so that the burndown and the schedule (issue #5) count it.

do we have all infos to do it? and if nothing is more urgent, we do it as soon as possible

Clarification (product owner, 2026-12-18, recorded by the project lead): first check again the finding of QA 850d1d09-40af-480b-b716-33295a157159, 1.0040 (the plugin API cannot call a tool of an MCP server) against OpenCode 2.5.1. If the spike is too big, it is split into several spikes.

<!-- Audience: product owner; PR #53 -->

> **0.0050**: Does the project lead review PR #53 (AGENTS.md: export of the architecture model)?
>
> Facts: PR #53 is from the product owner for issue #50; no reviewer is requested. AGENTS.md requires that a person other than the developer approves each pull request.

i have reviewed it already. i will close it when pr42 for feat41 is closed. 

## Functional Suitability

<!-- Audience: product owner; review of the system context, point 2 (PR #42) -->

> **1.0010**: Where does SpecVwr take the docs folder from: a plugin option (`docsDir`) or the `.env` file?
>
> Facts: REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f: "SpecVwr uses the same configuration and the same default as SpecMgr" (`SPECMGR_DOCS_DIR`, default `docs`). The proof of concept took `docsDir` as a plugin option, because it was simpler (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
>
> Proposal: the `.env` file, as the REQ says, found in the project folder in which OpenCode runs, as SpecMgr does it; no plugin option in the first version, because a second way could point to another folder than SpecMgr. Question: where exactly does SpecMgr look for the `.env` file?


if the plugin can talk to the mcp it can take it from there. this is what we want to claifiy with the spike

<!-- Audience: product owner; review of the system context, point 3 (PR #42) -->

> **1.0020**: Does SpecVwr use the event `filesystem.changed` of OpenCode for the note when the docs on disk changed?
>
> Facts: the event exists in OpenCode 2.5.1 (TXT 57546c95-4db4-4221-abaf-336607ce7b5e). REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d is a SHOULD, because SpecVwr has no watcher for the docs folder yet (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0020).
>
> Proposal: yes, instead of an own watcher; the prototype (task 18 of the project plan) checks whether the event reports the changes in the docs folder. If not, the REQ stays a SHOULD and moves out of the first version.

if we can use it from opencode, we use it. verify this in the spike too.
the whole theme about the filesystem change while specvwr is open should not be in version1. check if there is a REQ for this. Put everything in this context of checking for newer files and asking to update into version2 and take it out of version1 plan.

Clarification (product owner, 2026-12-18, recorded by the project lead): the name is Vnext (the next version), not version 2. Vnext gets REQ 21b5b56d-04bb-4a39-b468-e4cb5933cd02 (mark the new and changed docs), REQ c8844346-90d4-4dd7-a1bb-ee6b0c509b73 (filter the new and changed docs), REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d (note when the docs on disk changed) and REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61 (read the docs again on the refresh key F5). The REQs for Vnext stay in the state proposed, not yet confirmed.

Change (product owner, 2026-12-20, review of PR #60): the event `filesystem.changed` is not checked in spike A (issue #58); it is checked in Vnext, together with REQ d86aa7cc. In the review of PR #54 (2026-12-20), the product owner also decided that for the Vnext REQs the status shows the maturity and the tag `vnext` shows the version: they keep the status `draft` instead of `proposed`.

## Performance Efficiency

## Compatibility

<!-- Audience: product owner; review of the system context, point 4 (PR #42) -->

> **3.0010**: Which is the lowest OpenCode 2 version that SpecVwr supports?
>
> Facts: REQ c61eb452-905b-4133-87f2-ce2aca714e52 says 2.0 (product owner, 2026-12-11, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 3.0020). Only 2.5.1 is tested. The plugin package `@opencode/plugin` 2.0.0 already has the RPC module (checked on 2026-12-18), but it is not tested.
>
> Proposal: keep 2.0 as the REQ says, and add a test with OpenCode 2.0.0 to the test concept (task 25 of the project plan). Alternative: raise the lowest version to 2.5.1, the only tested one; this changes the REQ.

we always work with the current version. if while we do the project the current version changes, we will change too. we will go live with the version that is current when we release it. no reverse compatibilty needed. but if it makes it easier now, we can also fix a version now.

## Interaction Capability

## Reliability

## Security

<!-- Audience: product owner; review of the system context, point 5 (PR #42) -->

> **6.0010**: What is the name of the environment variable for the folder of the log files?
>
> Facts: the folder comes from an environment variable, else from the current working directory (CISO, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060; REQ 83ba66d1-a64a-4537-96b7-93f862930d1b). The default is decided: the log file is on, the logging over the network is off (product owner, 2026-12-11, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 6.0020; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b). Only the name is open.
>
> Proposal: `SPECVWR_LOG_DIR`, with the prefix of the tool, like `SPECMGR_DOCS_DIR` of SpecMgr.

accepted

## Maintainability

<!-- Audience: product owner; review of the system context, point 1 (PR #42) -->

> **7.0010**: Which part of SpecVwr, the server part or the TUI part, reads the `.env` file and writes the logs (interfaces I4, I8 and I9 of TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d)?
>
> Facts: in the proof of concept, the server part reads the docs and the TUI part shows them through the RPC (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
>
> Proposal: the server part does both. Then the access to the files and to the network is in one place, and the TUI part only shows data; the cleaning against Markdown injection also stays in one place.

TUI and server will not neceseraly be on the same machine. everything must be read by the server.

Clarification (product owner, 2026-12-18, recorded by the project lead): "not on the same machine" means containers on the same computer; the RPC still goes over 127.0.0.1. Nothing changes for the system context and the threat model.

## Flexibility

## Safety

## More Information

The answers are recorded in the documents that they change: the system context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d, PR #42), the task lists (TSK 99136108-dccf-45ba-a974-ded247d4a2c9, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3), the project plan for the spike, and the W51 report (TXT f33003f1-3db4-4511-9ff6-5620922810a1, PR #18). Issue #2, block 5, lists the same points.
