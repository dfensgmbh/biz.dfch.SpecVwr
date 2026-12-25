---
classification: null
created: '2026-12-16T12:31:19.312+01:00'
id: 85c935ea-7d2f-422d-a057-5ed80e381a61
status: draft
type: txt
updated: '2026-12-21T14:00:30.835+01:00'
version: 1.0.0
---

# Personas of the SpecVwr Users

<!-- Personas of the users of SpecVwr (task 7 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, feature feat-30-task-7-personas, GitHub issue #30). Developed by the project lead in a team with the product owner on 2026-12-16. -->

The personas describe the typical users of SpecVwr: the business analyst, the architect and the tester (QA 850d1d09-40af-480b-b716-33295a157159, 0.0040). The business analyst is the primary persona; the architect and the tester are secondary personas. When the needs of the personas are in conflict, the needs of the primary persona have priority (IREB CPRE Advanced Level Elicitation and Consolidation, EU 2.1.4).

Each statement names its source in brackets. "Session" is the session of the project lead with the product owner on 2026-12-16. "QA" is the stakeholder interview guide QA 850d1d09-40af-480b-b716-33295a157159 with the number of the question. A statement without a source is marked "unknown".

Confirmed by: the product owner on 2026-12-17, in the review of PR #36 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0080 and 0.0081), with two conditions: the tester persona is provisional (see there), and the architect persona is general. The tester persona was checked with a tester and is no longer provisional (told by the project lead on 2026-12-21).

The check of the personas against the requirements found no requirement for complete and correct references and none for a note when the docs on disk changed (priorities of the architect and the tester). This is GitHub issue #33.

## Business Analyst

| Field | Content |
|---|---|
| Role | Business analyst |
| Priority | Primary persona (session) |
| Short profile | Several years of experience as a business analyst, background in business informatics (session). Works with SpecMgr every day, conducts interviews and creates SpecMgr artifacts; the artifacts are the foundation for the architecture work of the architects (QA 0.0011). |
| Typical situation | During or after an interview, opens SpecVwr to see the relations between the new artifacts, and between the new and the existing artifacts; uses SpecVwr also to find contradictions in the specification (QA 0.0050). Uses SpecVwr several times every day (session). Duration of a use: unknown. |
| Goals | A quick and thorough overview of the artifacts; see the relations between artifacts more easily and more quickly; navigate between referenced artifacts (QA 0.0021). Filter on multiple columns, search in one column with highlighted hits, sort as in a spreadsheet app (QA 1.0020). After a click on an artifact, see the formatted frontmatter, the title and a rich, scrollable Markdown view (QA 1.0030). |
| Pain points | Searches for docs in the file tree of the explorer of VS Code and reads the file names; the name of a doc is not visible at a glance, because the file name starts with the UUID; this is slow with many REQs (shadowing TXT 848751d0-747b-499b-be16-07df1f32af06). Cannot see which docs refer to a doc, other than with a search for its UUID (as-is process TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3, assumption A5, confirmed by the client on 2026-12-15). |
| Environment | Windows (session). Today the explorer of VS Code (shadowing). SpecVwr runs only in OpenCode v2 (QA 3.0030). Technical skills: unknown. |
| Priorities | Only the functionality is important; SpecVwr must work when it is needed, in early June 2027 (QA 0.0061). Deadlines, budget and licence are the task of the project manager (QA 0.0031). The first page is shown within 20 seconds (QA 2.0020). |
| Quote | "I want to see the relations between artifacts more easily and more quickly." (QA 0.0021, shortened; confirmed in the session) |
| Related REQ and UC | UC abfa2eb2-c1f0-4043-8edc-f91969ca891e "Check New Artifacts After an Interview", UC 54fc7288-f870-4b0d-93dc-a4c200f35429 "Find Docs With Search, Filter and Sort", UC 88392659-e2a7-4aff-9071-ebc40d7dbafb "Browse the Docs in the Table", UC a16bd780-5710-4082-b4c7-68b71c4075d0 "Read a Doc", UC a788d4f7-6040-496b-a85d-9b9b0df076b6 "Follow a Reference to a Related Doc"; GOL b81c9c0c-8f80-4265-b117-971533c5abb0 "See the Relations Between Artifacts Quickly", GOL 7ce2584e-06f3-48de-8d7e-100c04963d54 "Find SpecMgr Docs in OpenCode". |

## Architect

| Field | Content |
|---|---|
| Role | Architect |
| Priority | Secondary persona (session) |
| Short profile | Senior enterprise architect with many years of experience, also in audits (session; made general by the product owner on 2026-12-17). Uses the SpecMgr artifacts of the business analyst as the foundation for the architecture work (QA 0.0011). |
| Typical situation | Opens SpecVwr to read the artifacts of the business analyst and their relations before and during the architecture work (session). Uses SpecVwr three times a week (session). Duration of a use: unknown. |
| Goals | The same as for the business analyst (session): search, filter, sort and track references in SpecMgr docs (QA 0.0020); copy the UUID of a doc to the clipboard (QA 1.0050). |
| Pain points | The same as for the business analyst (session). Today a code editor shows the docs; their references and relationships are not easy to see (QA 0.0020). |
| Environment | Linux and Windows (session). SpecVwr runs only in OpenCode v2 (QA 3.0030). Technical skills: unknown. |
| Priorities | SpecVwr must be completely trustworthy: it shows the docs as they are, without glitches, without drift, without invented and without forgotten items (session). |
| Quote | "SpecVwr must make it much easier to show the docs and their references and relationships in OpenCode." (QA 0.0020; confirmed in the session) |
| Related REQ and UC | UC 54fc7288-f870-4b0d-93dc-a4c200f35429 "Find Docs With Search, Filter and Sort", UC a16bd780-5710-4082-b4c7-68b71c4075d0 "Read a Doc", UC a788d4f7-6040-496b-a85d-9b9b0df076b6 "Follow a Reference to a Related Doc" (confirmed in the session). |

## Tester

Based on the session with the product owner on 2026-12-16. It was provisional (a proto-persona) until the project lead checked it with a tester, as the product owner asked before the test concept (task 25 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; product owner, 2026-12-17): the persona is right as it is and is no longer provisional (told by the project lead on 2026-12-21; GitHub issue #81). "Suggestion" marks a statement that the project lead suggested and the product owner confirmed in the session.

| Field | Content |
|---|---|
| Role | Tester |
| Priority | Secondary persona (session) |
| Short profile | Experience and background: unknown. |
| Typical situation | Opens SpecVwr to write test cases from the REQs and UCs, or to check that a test covers a requirement (session, suggestion). How often and duration of a use: unknown. |
| Goals | See all REQs of one UC and the acceptance criteria (session, suggestion). |
| Pain points | The same as for the business analyst (session): Searches for docs in the file tree of the explorer of VS Code and reads the file names; the name of a doc is not visible at a glance, because the file name starts with the UUID; this is slow with many REQs (shadowing TXT 848751d0-747b-499b-be16-07df1f32af06). Cannot see which docs refer to a doc, other than with a search for its UUID (as-is process TXT 20ef9e72-3a6c-4779-83c7-86a83c0f15c3, assumption A5, confirmed by the client on 2026-12-15). |
| Environment | Linux and Windows (session). SpecVwr runs only in OpenCode v2 (QA 3.0030). Technical skills: unknown. |
| Priorities | The complete view (session). |
| Quote | Unknown. |
| Related REQ and UC | All use cases (session): UC abfa2eb2-c1f0-4043-8edc-f91969ca891e "Check New Artifacts After an Interview", UC 54fc7288-f870-4b0d-93dc-a4c200f35429 "Find Docs With Search, Filter and Sort", UC 88392659-e2a7-4aff-9071-ebc40d7dbafb "Browse the Docs in the Table", UC a16bd780-5710-4082-b4c7-68b71c4075d0 "Read a Doc", UC a788d4f7-6040-496b-a85d-9b9b0df076b6 "Follow a Reference to a Related Doc". |

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-21 13:15:00.000Z - Tester persona checked with a tester

The project lead checked the tester persona with a tester: it is right as it is, without changes; the mark "provisional" is removed (told by the project lead on 2026-12-21; GitHub issue #81, feature feat-81-tester-persona-checked). This meets the condition of the product owner of 2026-12-17 before task 25 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0080 and 0.0081).

### 2026-12-17 11:56:00.000Z - Confirmed by the product owner

The product owner confirmed the three personas in the review of PR #36 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0080 and 0.0081). Changed by the product owner: the short profile of the architect is general; the tester persona is provisional and is checked with a tester before task 25; assumption A5 is confirmed by the client (2026-12-15, TXT 20ef9e72).

### 2026-12-16 11:31:19.312Z - Created

Created with the persona of the business analyst, developed by the project lead with the product owner (feature feat-30-task-7-personas).
