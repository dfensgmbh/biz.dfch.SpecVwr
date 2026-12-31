---
classification: null
created: '2026-12-15T20:55:57.007+01:00'
id: b2f03546-0ead-40e9-8dea-b175e5791c7c
status: draft
type: txt
updated: '2026-12-21T13:20:24.263+01:00'
version: 1.0.0
---

# To-Be Process of the Business Analyst

<!-- Task 8 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK b4.1 to b4.4), to-be part. UML activity diagram in PlantUML instead of BPMN (decided by the project lead, 2026-12-12). As-is process: TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3. Feature feat-26-task-8-as-is-and-to-be-process, GitHub issue #26. Checked by the project lead and seen by the client on 2026-12-15 (task 8); the diagram for the first version seen by the client on 2026-12-21 (task 42, feature feat-76-task-42-checkpoint-p1, GitHub issue #76). -->

Status: draft of 2026-12-15, checked by the project lead on 2026-12-15; seen by the client on 2026-12-15, who had no further remarks; the diagram for the first version and the difference seen by the client on 2026-12-21, who is happy with it as it is. This TXT models how a business analyst (the users of SpecVwr) will work with SpecMgr docs when SpecVwr is in use: the same elicitation process as in the as-is process (TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3), from the interview to the artifacts that the architects use. The roles, the trigger and the result stay the same; SpecVwr replaces the search in the file tree of the code editor. Roles are swimlanes; tools and outputs are notes. Each step has a source (UC, REQ or QA); the five UC artifacts describe the steps in detail.

## Diagram

```plantuml
@startuml
title To-Be: Elicitation Process of the Business Analyst (with SpecVwr)
skinparam shadowing false

|Business analyst|
start
:Plan an interview or a follow-up interview;
note right
  Trigger: a new topic, or new questions
  to existing artifacts
end note
|Stakeholder|
:Answer the questions in the interview;
|Business analyst|
:Create SpecMgr artifacts during or after the interview;
note right
  Tool: OpenCode with the SpecMgr MCP server
  Output: new docs in the docs folder
  (unchanged)
end note
:Open SpecVwr in OpenCode and press the refresh key;
note right
  Tool: SpecVwr (OpenCode plugin, keyboard only)
  SpecVwr reads the docs again and marks
  the rows of the new and changed docs
end note
:Find the new artifacts with the filter
for new and changed rows;
note right
  Or: a filter on the date of the last change,
  or a search for the name.
  The table shows the titles, not only the UUIDs.
end note
repeat
  :Read a new artifact in SpecVwr;
  :Follow its references to the existing artifacts,
  and see the docs that refer to it (incoming references);
  note right
    No search for the UUID in the editor:
    the reference cells and the incoming
    references cell (←) of the row
  end note
  :Compare the artifacts and note contradictions;
repeat while (More new artifacts?) is (yes) not (no)
if (Something seems amiss?) then (yes)
  :Set the filter "only rows with warnings";
  note right
    Missing references, invalid docs
    and docs of an unsupported type
  end note
else (no)
endif
if (Contradiction or gap found?) then (yes)
  :Change the artifacts;
  note right
    Tool: the AI agent in OpenCode with
    SpecMgr (unchanged, A2); then the
    refresh key in SpecVwr
  end note
else (no)
endif
|Architect|
:Use the artifacts for the architecture work;
note right
  Result: the specification
  (SpecMgr docs) for the architects;
  the architects can use SpecVwr too
end note
stop
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![To-be process of the business analyst](../../../img/b2f03546-0ead-40e9-8dea-b175e5791c7c-to-be-process-of-the-business-analyst-1.svg)

## Diagram for the First Version

The diagram above has the refresh key and the marks and the filter of new and changed docs. The product owner moved them to Vnext, the next version (2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020); the diagram above stays as the process of Vnext. This diagram is the process of the first version, after UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 (Check New Artifacts After an Interview in the First Version); proposed by the project lead on 2026-12-18, decided by the product owner on 2026-12-20 (PR #67). The client saw the diagram above on 2026-12-15. On 2026-12-21, the project lead showed her this diagram and the difference to the diagram above (task 42 of the project plan, feature feat-76-task-42-checkpoint-p1, GitHub issue #76): the client is happy with the process of the first version as it is, so the release is accepted against this process.

```plantuml
@startuml
title To-Be in the First Version: Elicitation Process of the Business Analyst (with SpecVwr, without Vnext)
skinparam shadowing false

|Business analyst|
start
:Plan an interview or a follow-up interview;
note right
  Trigger: a new topic, or new questions
  to existing artifacts
end note
|Stakeholder|
:Answer the questions in the interview;
|Business analyst|
:Create SpecMgr artifacts during or after the interview;
note right
  Tool: OpenCode with the SpecMgr MCP server
  Output: new docs in the docs folder
  (unchanged)
end note
:Open SpecVwr in OpenCode;
note right
  Tool: SpecVwr (OpenCode plugin, keyboard only)
  SpecVwr reads the docs when it is opened;
  if it is already open, close it and open it again.
  No refresh key and no marks for new and
  changed docs in the first version (Vnext)
end note
:Sort the table by the date of the last change,
newest first, and find the new artifacts at the top;
note right
  Or: a filter on the date of the last change,
  or a search for the name.
  The date is the updated field of specmgr.
  The table shows the titles, not only the UUIDs.
end note
repeat
  :Read a new artifact in SpecVwr;
  :Follow its references to the existing artifacts,
  and see the docs that refer to it (incoming references);
  note right
    No search for the UUID in the editor:
    the reference cells and the incoming
    references cell (←) of the row
  end note
  :Compare the artifacts and note contradictions;
repeat while (More new artifacts?) is (yes) not (no)
if (Something seems amiss?) then (yes)
  :Set the filter "only rows with warnings";
  note right
    Missing references, invalid docs
    and docs of an unsupported type
  end note
else (no)
endif
if (Contradiction or gap found?) then (yes)
  :Change the artifacts;
  note right
    Tool: the AI agent in OpenCode with
    SpecMgr (unchanged, A2); then close
    SpecVwr and open it again
  end note
else (no)
endif
|Architect|
:Use the artifacts for the architecture work;
note right
  Result: the specification
  (SpecMgr docs) for the architects;
  the architects can use SpecVwr too
end note
stop
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![To-be process of the business analyst in the first version](../../../img/b2f03546-0ead-40e9-8dea-b175e5791c7c-to-be-process-of-the-business-analyst-2.svg)

## Sources of the Steps

| Step | Source |
|---|---|
| Plan an interview, answer the questions, create SpecMgr artifacts | Unchanged from the as-is process (TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3) |
| Open SpecVwr in OpenCode | UC 88392659-e2a7-4aff-9071-ebc40d7dbafb (Browse the Docs in the Table), step 1 |
| Press the refresh key; SpecVwr marks the new and changed rows | UC abfa2eb2-c1f0-4043-8edc-f91969ca891e (Check New Artifacts After an Interview), steps 2 and 3; QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0050 and 1.0070 |
| Find the new artifacts with the filter for new and changed rows, a date filter or a search | UC abfa2eb2-c1f0-4043-8edc-f91969ca891e, step 4 and extension 4a; UC 54fc7288-f870-4b0d-93dc-a4c200f35429 (Find Docs With Search, Filter and Sort) |
| Read a new artifact | UC a16bd780-5710-4082-b4c7-68b71c4075d0 (Read a Doc); UC abfa2eb2-c1f0-4043-8edc-f91969ca891e, step 5 |
| Follow the references; see the incoming references | UC a788d4f7-6040-496b-a85d-9b9b0df076b6 (Follow a Reference to a Related Doc), main scenario and extension 1a; REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 |
| Compare the artifacts and note contradictions | UC abfa2eb2-c1f0-4043-8edc-f91969ca891e, step 7: the business analyst finds the contradictions, SpecVwr does not (review of PR #1, answer 5) |
| Filter "only rows with warnings" | UC abfa2eb2-c1f0-4043-8edc-f91969ca891e, extension 7a |
| Change the artifacts with the AI agent in OpenCode and SpecMgr | Assumption A2 of the as-is process, confirmed by the client on 2026-12-15; UC abfa2eb2-c1f0-4043-8edc-f91969ca891e, assumptions (SpecVwr is read-only) |
| The architects can use SpecVwr too | The users of SpecVwr are business analysts, architects and testers (primary actor of UC 88392659-e2a7-4aff-9071-ebc40d7dbafb) |

## Comparison With the As-Is Process

| As-is (without SpecVwr) | To-be (with SpecVwr) | Problem that SpecVwr solves |
|---|---|---|
| Open the docs folder in the file tree of VS Code | Open SpecVwr in OpenCode and refresh | The business analyst stays in OpenCode, where she creates the artifacts |
| Scroll through the file list and read the file names | Filter for new and changed rows, a date filter or a search | The title is visible at a glance; finding a doc is fast with many REQs (shadowing notes TXT 848751d0-747b-499b-be16-07df1f32af06) |
| Search for the UUID of a reference in the editor (A1) | Select the reference cell | No manual search for a UUID |
| No way to see the docs that refer to a doc, other than a search for its UUID (A5) | The incoming references cell (←) | The business analyst sees how the new artifacts relate to the existing ones (QA 850d1d09-40af-480b-b716-33295a157159, 0.0050; REQ d3310bd9-8c77-48d1-9073-6b05127dfb62) |
| No overview of invalid docs or missing references | The filter "only rows with warnings" | Missing references and invalid docs are visible |
| Change the artifacts with the AI agent (A2) | Unchanged, then the refresh key | SpecVwr is read-only; the way to change artifacts stays the same |

Unchanged: the interview, the creation of the artifacts with the SpecMgr MCP server, the comparison of the artifacts by the business analyst (A4: she does it alone) and the result for the architects.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-21 12:20:00.000Z - Seen by the client for the first version

On 2026-12-21, the project lead showed the client the diagram for the first version and the difference to the diagram of 2026-12-15; the client is happy with it as it is (told by Irene, 2026-12-21; task 42 of the project plan, feature feat-76-task-42-checkpoint-p1, GitHub issue #76). The diagrams are unchanged.

### 2026-12-18 20:10:00.000Z - Proposal for the first version

Added a second diagram for the first version, without the refresh key and the marks and filter of new and changed docs, which the product owner moved to Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020); after UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934; requested by Irene on 2026-12-18 as a proposal for the product owner (GitHub issue #66, split from PR #62 by the product owner on 2026-12-20). The first diagram is unchanged; its SVG is now numbered 1, because the TXT has two diagrams.

### 2026-12-17 11:55:00.000Z - Status line corrected

The status line and the comment below the title still said that the client had not seen the to-be process; corrected (review of PR #27, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0060).

### 2026-12-16 11:00:00.000Z - Seen by the client

On 2026-12-15, the project lead showed the client the to-be process and the as-is process again, to point out the differences. The client was satisfied and had no further remarks.

### 2026-12-15 21:15:00.000Z - Checked by the project lead

The project lead checked the draft: correct. Next: the client sees the as-is and the to-be process (task 8).

### 2026-12-15 21:05:00.000Z - Draft created

Draft of the to-be process from the five UC artifacts and the as-is process, after the client confirmed the assumptions A1 to A5 on 2026-12-15. Planned for 2026-12-28; made on 2026-12-15 at the request of the project lead. The project lead checks it, then the client sees it.
