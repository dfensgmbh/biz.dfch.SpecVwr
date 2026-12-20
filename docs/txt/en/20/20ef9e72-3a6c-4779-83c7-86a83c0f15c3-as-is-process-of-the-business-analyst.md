---
classification: null
created: '2026-12-14T22:25:42.613+01:00'
id: 20ef9e72-3a6c-4779-83c7-86a83c0f15c3
status: draft
type: txt
updated: '2026-12-15T20:56:58.811+01:00'
version: 1.0.0
---

# As-Is Process of the Business Analyst

<!-- Task 8 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK b4.1 to b4.4), as-is part. UML activity diagram in PlantUML instead of BPMN (decided by the project lead, 2026-12-12). The to-be process with SpecVwr is in TXT b2f03546-0ead-40e9-8dea-b175e5791c7c. Checked by the client on 2026-12-15. -->

Status: draft of 2026-12-14, checked by the project lead on 2026-12-14 against her observations of the shadowing; checked by the client on 2026-12-15, who agreed with the assumptions A1 to A5 as written. This TXT models how a business analyst (the users of SpecVwr) works today with SpecMgr docs, without SpecVwr: the elicitation process from the interview to the artifacts that the architects use. Roles are swimlanes; tools and outputs are notes. Steps without a source are marked as assumptions (A1 to A5); the client confirms or corrects them when she checks the as-is process (task 8).

## Diagram

```plantuml
@startuml
title As-Is: Elicitation Process of the Business Analyst (without SpecVwr)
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
  (SPECMGR_DOCS_DIR in .env, default docs)
end note
:Open the docs folder in the code editor;
note right
  Tool: VS Code, explorer (file tree)
end note
repeat
  :Look for a doc: scroll through the file list
  and read the file names;
  note right
    Problem: the file name starts with the UUID;
    the title is not visible at a glance.
    Slow with many REQs.
  end note
  :Open the doc and read it;
  :Look for the docs that it refers to (A1);
  note right
    Assumption A1: search for the UUID
    of the reference in the editor
  end note
repeat while (More docs to check?) is (yes) not (no)
:Check how the new artifacts relate to the existing ones
and look for contradictions;
if (Contradiction or gap found?) then (yes)
  :Change the artifacts (A2);
  note right
    Assumption A2: with the AI agent
    in OpenCode and SpecMgr
  end note
else (no)
endif
|Architect|
:Use the artifacts for the architecture work;
note right
  Result: the specification
  (SpecMgr docs) for the architects
end note
stop
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![As-is process of the business analyst](../../../img/20ef9e72-3a6c-4779-83c7-86a83c0f15c3-as-is-process-of-the-business-analyst.svg)

## Sources of the Steps

| Step | Source |
|---|---|
| Plan an interview or a follow-up interview (trigger) | QA 850d1d09-40af-480b-b716-33295a157159, 0.0011 and 0.0050 (client) |
| Answer the questions in the interview | QA 850d1d09-40af-480b-b716-33295a157159, 0.0011 (client) |
| Create SpecMgr artifacts during or after the interview; docs in the docs folder | QA 850d1d09-40af-480b-b716-33295a157159, 0.0050 (client) and 0.0020 (maintainer: docs folder from `.env`) |
| Open the docs folder in the code editor (VS Code explorer) | QA 850d1d09-40af-480b-b716-33295a157159, 0.0020 (maintainer: "We use a code editor to show the docs"); shadowing notes TXT 848751d0-747b-499b-be16-07df1f32af06 |
| Look for a doc: scroll and read the file names; problem with the UUID at the start; slow with many REQs | Shadowing notes TXT 848751d0-747b-499b-be16-07df1f32af06 |
| Open the doc and read it | Shadowing notes TXT 848751d0-747b-499b-be16-07df1f32af06 (she looks for docs to read them) |
| Look for the docs that it refers to | QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0040: she may know only one doc and searches from there through the references; how she does it today: assumption A1 |
| Check the relations and look for contradictions | QA 850d1d09-40af-480b-b716-33295a157159, 0.0050 (client); QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0050 |
| Change the artifacts | QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0030: after reading a doc, she closes it or starts to work on it; the tool: assumption A2 |
| Use the artifacts for the architecture work (result) | QA 850d1d09-40af-480b-b716-33295a157159, 0.0011 (client: the artifacts are the foundation for the architects) |

## Assumptions for the Client

The client checks these points when she checks the as-is process (task 8). The project lead showed them to the client on 2026-12-15; the client agreed with all five as written (for A1: she searches for the UUID in the code editor).

- A1: To find a doc that a reference names, she searches for its UUID in the code editor. Or does she ask the AI agent in OpenCode?
- A2: She changes the artifacts with the AI agent in OpenCode and SpecMgr, not by hand in the editor.
- A3: She does not use another tool to see the docs (for example a Markdown preview or a search over all files). The diagram shows only the explorer.
- A4: She does the check of the relations alone; nobody else (for example an architect) reviews the artifacts before the architecture work.
- A5: Today she has no way to see which docs refer to a doc, other than a search for its UUID.

## Problems of the As-Is Process

- The title of a doc is not visible at a glance, because the file name starts with the UUID; finding a doc is slow when there are many REQs (shadowing notes TXT 848751d0-747b-499b-be16-07df1f32af06).
- Nothing in the as-is process shows which docs refer to a doc (incoming references; assumption A5); the client wants to see "how the new artifacts relate to the existing ones" (QA 850d1d09-40af-480b-b716-33295a157159, 0.0050). This is the main reason for REQ d3310bd9-8c77-48d1-9073-6b05127dfb62.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-15 21:00:00.000Z - Assumptions confirmed by the client

The project lead showed the as-is process and the assumptions A1 to A5 to the client on 2026-12-15, to make sure that the project is on track and that SpecVwr will help the client in her daily work. The client agreed with A1 to A5 as written. The to-be process is in TXT b2f03546-0ead-40e9-8dea-b175e5791c7c (feature feat-26-task-8-as-is-and-to-be-process, GitHub issue #26).

### 2026-12-14 21:50:00.000Z - Checked by the project lead

The project lead checked the diagram against her observations of the shadowing: correct. The assumptions A1 to A5 stay open for the client.

### 2026-12-14 21:45:00.000Z - Draft created

Draft of the as-is process from the shadowing notes and the interview answers; assumptions A1 to A5 for the client.
