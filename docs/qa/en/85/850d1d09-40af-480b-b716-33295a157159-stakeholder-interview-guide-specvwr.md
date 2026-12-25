---
classification: null
created: '2026-11-22T17:12:51.304+01:00'
id: 850d1d09-40af-480b-b716-33295a157159
status: draft
type: qa
updated: '2026-12-24T19:29:39.720+01:00'
version: 1.0.0
---

# Stakeholder Interview Guide SpecVwr

## General

### Introduction

This guide prepares the stakeholder interviews for SpecVwr (competencies a1
and g1: clarify goals, constraints, system context, interfaces, goal
conflicts, personas and acceptance criteria).

Three stakeholder groups are interviewed:

- **M**: the specmgr maintainer (supplies the artifacts and the data format);
- **U**: the people who will work with SpecVwr (users);
- **C**: the CISO (security and data protection).

Each question has an HTML comment that names its audience (M, U or C). A
question for both groups is split into one question per group: the M
question keeps its number, the U question gets the next number. Questions
with the comment "follow-up from the review" were added after the review of
the maintainer answers.

Interviewer: Irene Hofstetter. Dates:

- Maintainer: 2026-11-22 (answers recorded); follow-up questions open.
- Users: the client (key user; her job is business analyst) on 2026-11-29 (answers recorded).
- Maintainer: meeting on 2026-12-06 (answers recorded; agenda below).
- CISO: meeting on 2026-12-08 in the morning (answers recorded; questions 6.0040 to 6.0150; guide QA
  f1070db2-2f12-4885-99ae-ad067904eb48 with the current state of each
  question).

Agenda of the maintainer meeting (planned for 2026-12-05, held on
2026-12-06), sorted by priority. Blocks
1 and 2 are the minimum; the rest can follow by mail.

1. Decisions that block the concept: 3.0060 (how SpecVwr reads the docs;
   read the research note first; DEC d2b567df-ca4d-499b-b1c5-b9420659df25),
   1.0010 (artifact and reference types), 1.0080 (incoming references),
   0.0062 (minimum scope), 0.0063 (meaning of the priority).
2. Roles and project charter: 0.0070 (product owner), 0.0090 (backup
   reviewer), 0.0100 (progress reports), 0.0120 (project method), 0.0080
   (stakeholder effort, other costs), 0.0110 (quality goals), 0.0150
   (review of PR #1).
3. The proposed decisions: 0.0130.
4. If time is left: 7.0020 (delivery as an npm package), 7.0010 (CI gates
   of biz.dfch.SpecMgrDemo that apply), 0.0140 (commit scope), the system
   context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).

### Raw Requirements

Taken from the README: SpecVwr is an MCP server that shows specmgr artifacts
(GOL, REQ, UC, ADR, DEC, RSK, TSK …) as a clickable diagram. Nodes are
artifacts, edges are references. A click on a node opens the artifact with
links to the connected artifacts. The first version is read-only. No other
raw requirements exist yet.

Correction after the maintainer interview (0.0020, 1.0040, 3.0010):
SpecVwr is an OpenCode plugin, not an MCP server. It shows the artifacts in
a spreadsheet-like table, not in a diagram. A cell is clickable when an
artifact refers to another artifact.

## Elicitation Context

<!-- Audience: M -->

> **0.0010**: Maintainer: What is your role in the specmgr environment, and
> how often do you work with specmgr artifacts?

Daily. I define the functionality of the biz.dfch.SpecMgr MCP server, and
SpecVwr helps to visualise these artifacts. So I have a great say in what
SpecVwr must do.

<!-- Audience: U -->

> **0.0011**: User: What is your role in the specmgr environment, and how
> often do you work with specmgr artifacts?

I am a business analyst (BA) and work with the programme on a daily basis.
I conduct interviews and create SpecMgr artifacts. These artifacts are the
foundation for the future architecture work of the architects.

<!-- Audience: M -->

> **0.0020**: Maintainer: Which problem should SpecVwr solve for you, and how
> will you know that the project is a success (goals)?

At this time, SpecMgr writes artifacts to a docs folder (configured in the
.env file). We use a code editor to show the docs. SpecVwr must make it much
easier to show the docs and their references and relationships in OpenCode.
SpecVwr shows the docs in a spreadsheet-like table, not in a diagram. A cell
is clickable when a doc refers to another doc. The project is a success when
I can search, filter, sort and track references in SpecMgr docs.

<!-- Audience: U -->

> **0.0021**: User: Which problem should SpecVwr solve for you, and how will
> you know that the project is a success (goals)?

I want to get a quick and thorough overview of the various SpecMgr
artifacts. I want to see the relations between artifacts more easily and
more quickly. If I can navigate between referenced artifacts, this is a
huge plus.

<!-- Audience: M -->

> **0.0030**: Maintainer: Which constraints apply (deadlines, budget, licence,
> required technologies, operating systems)?

- OpenCode: SpecVwr must work with OpenCode v2 (NOT v1).
- Operating systems: Linux and Windows (where OpenCode runs too).
- Maintainability: SpecVwr must be easy to maintain.
- Deadline: 2027-02-20 (90 days from 2026-11-22).
- Licence: AGPL v3.0 ONLY (SPDX: `AGPL-3.0-only`).
- Technology: given by OpenCode, that is Node.js with JavaScript/TypeScript.
- SpecMgr: SpecVwr must work with our
  [SpecMgr MCP server](https://github.com/dfch/biz.dfch.SpecMgr).

<!-- Audience: U -->

> **0.0031**: User: Which constraints apply (deadlines, budget, licence,
> required technologies, operating systems)?

I have nothing to do with any of these. The project manager is responsible
for them.

<!-- Audience: M -->

> **0.0040**: Which other people or groups should we interview or inform?

Users are mainly business analysts, architects and testers. They can
contribute to this QA.

We have interviewed the architect (the maintainer) and a user (a business
analyst). The only other interview will be with the CISO.

<!-- Audience: U; personas -->

> **0.0050**: Describe a typical situation in which you would open SpecVwr:
> who are you in that situation, what do you want to know, and how much time
> do you have?

During or after my interviews, I create SpecMgr artifacts. Then I want to
see the relations between the artifacts. SpecVwr helps me here. In
addition, when artifacts already exist and I conduct a new interview or a
follow-up, I want to see how the new artifacts relate to the existing ones.
SpecVwr also helps me to find contradictions in the specification.

<!-- Audience: M; goal conflicts -->

> **0.0060**: Maintainer: Which goals are in conflict from your point of view
> (for example scope against deadline, overview against level of detail)?
> Which one has priority?

Scope against deadline. The deadline is fixed and has priority 1. Reduced
functionality is acceptable.

<!-- Audience: U; goal conflicts -->

> **0.0061**: User: Which goals are in conflict from your point of view (for
> example scope against deadline, overview against level of detail)? Which
> one has priority?

I, the BA, am only interested in the functionality of the app. It just has
to work when I need it, and that is in 6 months (early June 2027).

Decision 2026-11-29: the deadline stays 2027-02-20 (see 0.0030 and 0.0060).
The client does not need SpecVwr that early; the client needs it in early June
2027\.

<!-- Audience: M; goal conflicts, minimum scope (GOL d637f63d-b85e-4898-845c-578a38e19c1b) -->

> **0.0062**: Maintainer: Reduced functionality is acceptable (0.0060),
> but 26 of the 27 requirements have the level MUST, so nothing can be
> dropped when the deadline is at risk. Do you agree to change these
> requirements to SHOULD? Suggestion: (1) REQ
> 0e5b76b5-a109-4b53-8339-e25586372c77, copy the UUID to the clipboard:
> the whole requirement; (2) REQ 472493f8-07c9-43b9-8dba-c187a2362bf1:
> filter on one column stays MUST, filter on more than one column at the
> same time becomes SHOULD; (3) REQ
> 7dceb03d-f390-46a9-afa5-a1fcf76236c0: one row per doc in English stays
> MUST, the language cell with the other languages becomes SHOULD.

Answer of the maintainer (meeting of 2026-12-06): no. All three
requirements stay MUST.

<!-- Audience: M; priority of REQ and GOL, moved from QA a3356be2-3423-4433-9ba8-435d2f9f1b7c, 0.0050 -->

> **0.0063**: Maintainer: specmgr gives REQ and GOL a priority from 0 to 99
> (lower number is higher priority), but does not say what the ranges
> mean. Do you agree with these ranges? Suggestion: 0 to 9 = needed for
> the deadline and the acceptance; 10 to 29 = core functions of the first
> version; 30 to 49 = first version if time permits; 50 and higher = later
> versions. As product owner, you set the priorities.

Answer of the maintainer (meeting of 2026-12-06): a MUST requirement is a
MUST regardless of its priority. The priority does not decide whether a
requirement is in the first version. How the priority is used (for
example the order of the work in the iterations) is decided in the
project plan (task 21 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

<!-- Audience: M; project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af) -->

> **0.0070**: Maintainer: The superior of the developer approves the
> working time for SpecVwr and is therefore the client. Do you agree to be
> the product owner, who decides on the scope, the priorities and the
> acceptance?

Answer of the maintainer (meeting of 2026-12-06): yes, the maintainer is
the product owner.

Correction of 2026-12-09 (Irene Hofstetter): the superior of the developer
is not the client. The client is the key user, who was interviewed on
2026-11-29; the superior approves the working time as line manager
(project charter TXT d7a57676-d5e3-48f2-88ba-c8673ad181af, Roles). The
answer of the maintainer does not change.

<!-- Audience: M; project charter -->

> **0.0080**: Maintainer: How much time do you and the client
> plan for interviews, reviews and the acceptance? Are there other costs,
> for example licences, an AI model subscription or a Linux test computer,
> and who pays them? For information (project charter TXT
> d7a57676-d5e3-48f2-88ba-c8673ad181af, section Cost): the developer works
> 2 days per week, 3 days per week in December 2026; about 220 hours until
> 2027-02-20 and 256 hours until 2027-06-11. The superior of the
> developer approves this effort.

Answer of the maintainer (meeting of 2026-12-06): the equipment (for
example a Linux test computer) and the subscriptions are available; there
are no other costs.

Effort of the stakeholders: estimate from the tasks of the project plan,
reviewed by the developer (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3). The superior
of the developer confirmed these hours for all roles on
2026-12-06.

| Role | Until the release (P0 to P3) | P4 | Total |
|---|---|---|---|
| Developer and project lead | about 220 h | 256 h | about 475 h |
| Maintainer (product owner, reviewer, code owner) | about 40 h | about 16 h | about 56 h |
| Client (key user) | about 14 h | about 8 h | about 22 h |
| CISO (security advisor) | about 3.5 h | none | about 3.5 h |
| Total | about 278 h | about 280 h | about 557 h |

Maintainer until the release: weekly reports (3 h), pull request reviews
(18 h), requirements walkthrough (2 h), spike result and weighted scoring
(2 h), personas, time jump and threat model review (3 h), concept
presentation (2 h), three iteration plannings and reviews (6 h),
acceptance criteria and acceptance test (4 h). In P4: weekly reports
(4 h), pull request reviews (8 h), test change with only the
documentation (4 h, GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9).

Client until the release: walkthrough, shadowing, time jump and
prototype review (6.5 h), three iteration reviews (3 h), training and
acceptance test (4.5 h). In P4: feedback and support requests (8 h).

CISO: interview, review of the security concept and security review
before the release (3.5 h).

The largest uncertainty is the pull request reviews in P2, because there
is no backup reviewer (0.0090).

<!-- Audience: M; project charter -->

> **0.0090**: Maintainer: Do you agree with the suggested roles in the
> project charter (TXT d7a57676-d5e3-48f2-88ba-c8673ad181af)? You are
> suggested as reviewer and code owner. Who reviews the pull requests when
> you are not available (backup reviewer)?

Answer of the maintainer (meeting of 2026-12-06): no backup reviewer. Pull
requests wait for the maintainer. The risk of delays is accepted (risk
strategy "accept").

<!-- Audience: M; project charter -->

> **0.0100**: Maintainer: How and how often do you want to get the
> progress of the project? Suggestion: a short written report after each
> two-week iteration and at each milestone.

Answer of the maintainer (meeting of 2026-12-06): a weekly report, written
as a SpecMgr TXT document. For each report, create a GitHub issue that
links to the TXT and is assigned to the product owner.

<!-- Audience: M; project charter -->

> **0.0110**: Maintainer: Besides the acceptance criteria (1.0070), the CI
> gates (7.0010) and the load times (2.0030), which quality goals are
> important to you (for example documentation, test coverage)?

Answer of the maintainer (meeting of 2026-12-06):

- All quality goals in the section Quality of the project charter (TXT
  d7a57676-d5e3-48f2-88ba-c8673ad181af): CI gates, a second reviewer, a
  test concept, a security review, an acceptance test with a written
  record, and the developer documentation (GOL
  fcb3a8e1-db52-455e-94c1-33b4c359c0a9).
- An architecture model after the viewpoint model of Rozanski and Woods,
  made with C4 and Structurizr: all seven viewpoints (Context,
  Functional, Information, Concurrency, Development, Deployment,
  Operational). The model is written in the Structurizr DSL; the
  Structurizr CLI runs locally in a container and the views are exported
  to SVG.
- Test coverage of 99 % (line coverage).

<!-- Audience: M; project charter, process model -->

> **0.0120**: Maintainer: Does d-fens require a project method (for
> example HERMES or Scrum), or can the project choose its own?

Answer of the maintainer (2026-12-06): the project can choose its own
method. The maintainer agrees with the proposed hybrid method and its
reasons:

- Method: HERMES 2022 as the frame (phases P0 to P4 with milestones),
  with the realization in three iterations of two weeks in the style of
  Scrum.
- Reasons:
  - One developer works on the project. Pure Scrum needs three roles
    (product owner, Scrum Master, developers) and a team. The maintainer
    is the product owner (0.0070), so the hybrid method has a clear
    client for the milestones and the acceptance.
  - The requirements still change (open questions in this guide). The
    iterations deliver a tested increment and let the requirements
    change between the iterations.
  - The deadline is fixed and comes before the scope (DEC
    59fa2ac3-762a-45df-844f-a211fde6a2c9). The HERMES phases and
    milestones give a plan for the full project, and the iterations
    give regular control of progress.
  - The HERMES phases give a clear start (goals, variants, decisions)
    and a clear end (acceptance criteria, handover, closing).
  - HERMES 2022 supports tailoring and an agile approach.
- Alternatives that were not selected:
  - Pure Scrum: not suitable for one person, and no clear project start
    and handover.
  - Kanban: no iteration planning and no estimates, and no milestones
    for the reports and the acceptance.
  - Pure HERMES (classic approach): no iterative development, so changed
    requirements are more difficult to include.
- The decision is recorded in DEC d1e56d63-ef11-4b24-b226-8b2be1047175
  (task 11 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

<!-- Audience: M; decisions in docs/dec/ -->

> **0.0130**: Maintainer: Do you accept the ten proposed decisions (status
> `accepted`)? If not, which ones do you want to change? DEC
> 1c383064-b767-4329-b02b-6ce2159da815 (OpenCode v2 plugin), DEC
> 265b9a03-c075-4e66-8eef-1e55c44aaf17 (all docs shown, all data local),
> DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a (no ADRs and FEATs), DEC
> 31ec07ed-0384-4379-94a2-9bafd9cc291a (TUI only), DEC
> 47ea1248-18ba-4dc2-8bea-3ff50ca2addd (one row per artifact in the
> selected language; depends on 0.0062), DEC
> 55a9631b-a606-4bcb-9c98-964b47fb3053 (read-only), DEC
> 59fa2ac3-762a-45df-844f-a211fde6a2c9 (deadline before scope), DEC
> 6aebed76-8d20-4fe1-be22-f5f36eec0e0b (table instead of diagram), DEC
> d3449452-ae91-4f67-b9c8-821a92985add (new types through a code change),
> DEC f2633a37-873f-4ed7-b7d6-eb3d68986061 (warnings for invalid
> artifacts and missing data).

Answer of the maintainer (meeting of 2026-12-06): accepted, with these
notes:

- DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a: accepted with a change; SYSRS
  is also not supported in the first version (1.0010).
- DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17: accepted; the CISO interview
  can extend it.
- DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd: accepted as it is; the
  language cell stays MUST (0.0062).
- DEC 59fa2ac3-762a-45df-844f-a211fde6a2c9: accepted. When the deadline is
  at risk, the maintainer decides at that time what is dropped or whether
  the deadline moves; all requirements stay MUST (0.0062). The escalation
  path is in the section Communication of the project charter.
- The other six DECs: accepted as they are.
- DEC d1e56d63-ef11-4b24-b226-8b2be1047175 (process model, 0.0120): the
  maintainer accepts the method and the tailoring as written.
- DEC d2b567df-ca4d-499b-b1c5-b9420659df25 stays draft until the proof of
  concept (3.0060).

<!-- Audience: M; AGENTS.md, task 15 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9 -->

> **0.0140**: Maintainer: Commit messages use the specmgr feature number as
> scope, for example `feat(feat-001): …` (7.0010). Which scope do commits
> get that belong to no feature (setup, documentation, configuration)?
> Suggestion: no scope, for example `docs: add the task list` (the current
> rule in AGENTS.md).

Answer of the maintainer (meeting of 2026-12-06): no scope, as suggested.

Replaced on 2026-12-15 by the product owner: every commit belongs to a work unit and has its feature id as scope (AGENTS.md, "Work units"). One exception was granted by the product owner on 2026-12-17: the commit without a scope of the review of the open pull requests (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 0.0140; commit 003f9fd).

<!-- Audience: M; task 4 of TSK 99136108-dccf-45ba-a974-ded247d4a2c9 -->

> **0.0150**: Maintainer: You are requested as reviewer of PR #1
> (setup/specmgr into dev; elicitation, specification and planning). When
> can you review it?

Answer of the maintainer (meeting of 2026-12-06): this week (until
2026-12-11).

## Functional Suitability

<!-- Audience: U -->

> **1.0010**: Which artifact types and which reference types must be visible
> in the table, and which can be left out?

Answer of the maintainer (meeting of 2026-12-06): all artifact types
except ADR, FEAT and SYSRS. References: both types, the structured
references (the lists in `## Related Artifacts`) and the UUIDs of other
docs in the free text.

<!-- Audience: U -->

> **1.0020**: Which functions do you need in the table (filter, search, sort,
> colour by status, only the artifacts that one artifact refers to)?

Filter by column, on multiple columns at a time. Search in columns, one
column at a time. Search hits are highlighted. I think of sort and filter
functions similar to common spreadsheet apps (for example Microsoft Excel).

<!-- Audience: U -->

> **1.0030**: What should be shown after a click on an artifact or a
> reference cell (the full artifact, a summary, only the frontmatter)?

When I click on an artifact, I want to see the formatted frontmatter, the
title and a rich, scrollable Markdown view of the artifact.

<!-- Audience: M -->

> **1.0040**: Maintainer: Is "read-only" correct for the first version? Which
> write functions would be necessary later?

SpecVwr will stay read-only for the foreseeable future. This is because the
OpenCode plugin framework cannot make tool calls into MCP servers, and the
SpecMgr MCP server is the only system that is permitted to change SpecMgr
docs.

Note: checked in the OpenCode source code on 2026-11-22 (repository
`anomalyco/opencode`, branch `dev`, commit
[6d978e2](https://github.com/anomalyco/opencode/tree/6d978e2ee5aea27a87ff57a65859db87e72857e1/packages/plugin/src)).
Result: the plugin API has no function that calls a tool of an MCP server.

- `ctx.mcp` (`MCPDomain` in `promise/mcp.ts`) has only `list`, `transform`
  (change the MCP server configuration) and `reload`.
- `ctx.tool` (`ToolDomain` in `promise/tool.ts`) can add, change, remove and
  list tools, and has hooks before and after a tool runs. It has no
  function that calls a tool.
- `ctx.session.prompt` can start a session prompt, so that the AI model
  calls the tool. This is not permitted for SpecVwr, because the content
  then goes to the AI model provider (see 6.0020).

So the reason in this answer is confirmed for the OpenCode plugin API.

Not checked: plugins run in the OpenCode process ("in-process" in the
plugin API README), and the source code shows no sandbox. A plugin could
then possibly start the SpecMgr MCP server itself (as `uvx ... specmgr mcp`,
see `.mcp.json`) and call its tools with an MCP client library, without
the OpenCode API. This was not tested. See 3.0060.

<!-- Audience: U -->

> **1.0041**: User: Is "read-only" correct for the first version? Which write
> functions would be necessary later?

I don't understand the question. Ask the architect.

Note: the architect (the maintainer) answered this question in 1.0040.

<!-- Audience: M -->

> **1.0050**: Maintainer: Which functions does SpecVwr need in addition to
> the table (for example copy to the clipboard)?

SpecVwr supports the clipboard, so that a user can copy the UUID of a
document.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **1.0060**: Maintainer: 7.0010 names both the terminal interface
> (`@opencode/plugin/tui`) and the desktop app (`./gui-experimental`). Which
> one must the first version support? Is the other one needed before the
> deadline?

The terminal interface (TUI).

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **1.0070**: Maintainer: Which acceptance criteria must the first version
> meet? Draft from 0.0020: a user can search, filter and sort the docs, and
> follow the references between them.

Yes, these are the acceptance criteria for the first version.

<!-- Audience: M; follow-up from the review of the project charter -->

> **1.0080**: Maintainer: The client wants to see how new
> artifacts relate to the existing ones (0.0021, 0.0050). SpecVwr follows
> the references of a doc (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994), but
> does not show which docs refer to it. These incoming references show
> which docs are impacted by a change, one of the main reasons for SpecVwr.
> Do you confirm that the first version MUST show them (REQ
> d3310bd9-8c77-48d1-9073-6b05127dfb62, priority 10), and that they become
> part of the acceptance criteria in 1.0070?

Answer of the maintainer (meeting of 2026-12-06): confirmed. The first
version MUST show the incoming references; they are part of the
acceptance criteria.

## Performance Efficiency

<!-- Audience: M -->

> **2.0010**: How many artifacts and references does a large specmgr
> repository have today, and how many do you expect in two years?

Several hundreds to some thousands of docs. Each doc can have multiple
references (about 20 on average). Tables must support paging.

<!-- Audience: U -->

> **2.0020**: How long can it take until the table is shown?

I want to see the first page within 20 seconds.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **2.0030**: Maintainer: Search, filter and sort must cover all docs, not
> only the page that is shown (see 2.0010). How long can a search, a filter
> or a sort take with some thousands of docs?

The first page must load within 20 seconds (see 2.0020). Each next page
must load within 7 seconds. Search, filter and sort are best effort within
these limits.

## Compatibility

<!-- Audience: M; interfaces, system context -->

> **3.0010**: Through which interface should SpecVwr read the artifacts:
> directly from the Markdown files, through the specmgr Python API or through
> the specmgr MCP server?

Directly from the Markdown files on disk. SpecVwr cannot call the SpecMgr MCP
server (see 1.0040). It gets the docs path from the `SPECMGR_DOCS_DIR`
variable in the .env file, or it uses the same default path as SpecMgr
(`docs`).

<!-- Audience: M -->

> **3.0020**: How stable is the specmgr artifact and reference format, and
> how will we learn about changes?

The format is stable. Every type is an AST. The field `version` in the
frontmatter is the meta version (the version of the document format), NOT
the version of the document. SpecMgr changes are listed in its
[changelog](https://github.com/dfch/biz.dfch.SpecMgr/blob/main/CHANGELOG.md).

<!-- Audience: U; system context -->

> **3.0030**: In which tools should SpecVwr run (Opencode, Claude Code,
> browser, other MCP clients)?

Only in OpenCode v2. (Answered by the maintainer as a user: an architect.)

<!-- Audience: M -->

> **3.0040**: Maintainer: Must translated artifacts (for example docs/req/de/)
> be shown, and how?

Yes. The user sees only the docs of one selected language. The default
language is EN. For each doc shown, SpecVwr shows the other languages that
are available.

<!-- Audience: U -->

> **3.0041**: User: Must translated artifacts (for example docs/req/de/) be
> shown, and how?

The table should list the artifacts in all languages and have a cell that
shows the available languages of each artifact.

Decision 2026-11-29 (merges 3.0040 and 3.0041): the table shows one row per
artifact, in the selected language (default EN). When an artifact exists in
more than one language, the language cell shows all additional languages,
and each one opens that language variant.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **3.0050**: Maintainer: `SPECMGR_DOCS_DIR` does not apply to all types:
> ADRs use `SPECMGR_ADR_DIR` (default `docs/adr`) and FEATs use
> `SPECMGR_FEAT_DIR` (default `.specmgr/feat`). Must SpecVwr show ADRs and
> FEATs, and must it read these variables too?

ADRs are deprecated; SpecVwr does not support them. The first version does
not support FEATs.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **3.0060**: Maintainer: The OpenCode plugin API cannot call MCP tools (see
> the note in 1.0040). SpecVwr could possibly start the SpecMgr MCP server
> itself and read the docs through it, instead of parsing the Markdown
> files itself. Is this permitted, and is it preferred?

Answer of the maintainer (meeting of 2026-12-06): first a proof of concept
(spike), then this question is answered. SpecMgr is always a dependency
of SpecVwr, so Python is always available on the computer of the user.
SpecVwr must not start a second SpecMgr instance. Short calls of the
specmgr CLI are acceptable. Which variant SpecVwr uses is decided with
the spike.

Note: checked in the OpenCode source code on 2026-11-29 (repository
`anomalyco/opencode`, branch `dev`, commit
[f04bba6](https://github.com/anomalyco/opencode/tree/f04bba69c15c60d09a8d02c090dce1d4adfc5d86/packages/plugin/src)).
Nothing was built or run.

- RPC (`ctx.rpc`, `promise/rpc.ts`): a plugin registers its own RPC methods
  and events with `ctx.rpc.register(definition, handlers)`. A client calls
  them with `client.rpc(definition)`. A TUI plugin gets the client as
  `context.client` (`tui/context.ts`). OpenCode uses this pattern itself:
  the goal feature of the TUI calls `context.client.rpc(Goal.Definition)`.
  So the server part of SpecVwr can read the docs, and its TUI part can get
  them through RPC, without the AI model.
- RPC does not call MCP tools. It only calls methods that a plugin
  registered.
- MCP (`ctx.mcp`, `promise/mcp.ts`): still only `list`, `transform` and
  `reload`, as in 1.0040. The client API also has `mcp.resource.catalog`
  (a list of MCP resources). No API calls an MCP tool.
  `@opencode/client/mcp` works in the other direction: a client gives tools
  to the AI model.
- OpenCode's own web search plugin (`core/src/plugin/websearch/mcp.ts`)
  sends `tools/call` requests to an MCP server with its own HTTP client,
  outside the OpenCode MCP API. So a plugin that talks to an MCP server
  itself is a pattern that OpenCode uses.
- The plugin README describes no sandbox, and the plugin code runs in the
  OpenCode process. So the server part of SpecVwr can probably start the
  SpecMgr MCP server (`uvx ... specmgr mcp`, see `.mcp.json`) as a child
  process and call its tools with an MCP client library. This was not
  tested.

Possible design: the server part of SpecVwr reads the docs (from the
Markdown files or through its own SpecMgr MCP connection) and gives them to
the TUI part through RPC.

## Interaction Capability

<!-- Audience: U -->

> **4.0010**: Which language should the user interface have, and which
> accessibility requirements apply (keyboard, contrast, colour blindness)?

The main user interface is EN ONLY. (Answered by the maintainer as a user:
an architect.)

<!-- Audience: U -->

> **4.0020**: Which existing tools show tables the way you want? What do you
> dislike about these tools?

Dropped on 2026-11-29.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **4.0030**: Maintainer: 4.0010 answers only the language. 7.0010 asks for
> end-to-end tests with an accessibility check. Which accessibility
> requirements apply (for example keyboard-only use, contrast, colour
> blindness, screen readers, a standard such as WCAG)?

Keyboard-only use must be possible.

## Reliability

<!-- Audience: M -->

> **5.0010**: Maintainer: What should happen when an artifact is invalid or a
> reference points to a missing artifact?

Show a warning. If SpecMgr gives an error, show the error.

<!-- Audience: U -->

> **5.0011**: User: What should happen when an artifact is invalid or a
> reference points to a missing artifact?

It must show a warning, highlighted in colour.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **5.0020**: Maintainer: 5.0010 says "If SpecMgr gives an error, show the
> error". SpecVwr reads the files directly and does not call SpecMgr (see
> 3.0010). Which errors do you mean?

If SpecVwr uses SpecMgr and SpecMgr gives an error, SpecVwr shows it. If
SpecVwr does not use SpecMgr, this point is obsolete.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **5.0030**: Maintainer: 5.0010 says that an invalid artifact or a missing
> reference shows a warning, and 9.0010 says that missing data shows an
> error. When does SpecVwr show a warning, and when an error?

SpecVwr shows a warning.

## Security

<!-- Audience: M -->

> **6.0010**: Do the artifacts contain confidential content (classification)?
> Must SpecVwr show the classification or hide content?

Yes, docs can contain classified information. The field `classification` in
the frontmatter shows the level. SpecVwr shows all docs, regardless of their
classification, because SpecMgr and SpecVwr operate in classified
environments.

<!-- Audience: M -->

> **6.0020**: Can SpecVwr send data outside the local computer, for example
> to a diagram service?

No. No data leaves the local computer. There is no exception.

<!-- Audience: M; follow-up from the review of the maintainer answers -->

> **6.0030**: Maintainer: OpenCode sends the content of the chat to an AI
> model provider. Must SpecVwr make sure that the content of the docs never
> gets into the chat (for example as a tool result), so that classified
> content does not leave the computer?

No. SpecVwr does not have to deal with this.

<!-- Audience: C -->

> **6.0040**: CISO: Which security rules and guidelines of d-fens apply to
> SpecVwr (for example an information security policy, a classification
> scheme, rules for software development)?

CISO meeting of 2026-12-08 (guide QA f1070db2-2f12-4885-99ae-ad067904eb48): At d-fens we adopt the Grundschutz and Cyber Security Weisung Kanton Bern. You can find it on the internet.

<!-- Audience: C -->

> **6.0050**: CISO: Which classification levels do SpecMgr docs have, and
> who may see which level? The maintainer decided that SpecVwr shows all
> docs, regardless of the classification (6.0010). Do you agree, or must
> SpecVwr show the classification, warn, or hide content?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48):

1. We do not want the classification to show in the SpecVwr.
2. We show all documents regardless of the classification without a warning. Since the user can anyway only see the documents that are free for him to see.
3. You can find in SpecMgr MCP what classifications are possible.

Clarified after the meeting: the CISO overrules the classification column of the product owner (2026-12-07); the product owner confirmed this. SpecVwr supports any classification; in SpecMgr the field is free text. REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 changed.

<!-- Audience: C -->

> **6.0060**: CISO: SpecVwr reads the docs from the local disk and sends no
> data outside the computer (6.0020). May SpecVwr write data to the disk,
> for example an index, a cache or a log file with doc titles or content?
> If yes, which protection is necessary (location, access rights,
> encryption, deletion)?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48):

1. In general, SpecVwr does not write data except for logging.
2. SpecVwr uses OTel for its logging framework.
3. An env var defines the log location. If no env var, logs go to CWD.

Clarified after the meeting with the CISO: a `.gitignore` entry prevents that log files with sensitive data are pushed to a repository; logging to a local file and over the network are supported independently (one, the other or both). New REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d; REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 changed.

<!-- Audience: C -->

> **6.0070**: CISO: OpenCode sends the chat content to an AI model
> provider. The maintainer decided that SpecVwr does not have to keep doc
> content out of the chat (6.0030). Do you agree? Which rules apply to the
> users for classified docs in OpenCode?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): SpecMgr and SpecVwr operate in the security context of the currently logged in user. SpecVwr does not show the classification of the document. SpecVwr handles all documents equally regardless of classification. SpecVwr cannot show more data than the currently logged on user can see anyway, this is why SpecVwr does not care about what the user pastes into the chat window.

<!-- Audience: C -->

> **6.0080**: CISO: Which threats do you see for a tool like SpecVwr? Our
> first list: harmful content in a doc (for example terminal control
> characters or links), a docs path that points outside the project, a
> changed or harmful package in the supply chain, and doc content in the
> clipboard. What is missing?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): The risk we see is md injection in the md renderer of SpecVwr. OWASP is not really good for a local MCP. New REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65.

<!-- Audience: C -->

> **6.0090**: CISO: SpecVwr can copy the UUID of a doc to the clipboard
> (1.0050). Is this permitted? May SpecVwr copy other content (for
> example titles) to the clipboard?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): The UUID is not sensitive or protectable information; on the contrary, it is an abstract reference to the artifact. We want it to be possible to copy it. The user already has access to this info, and SpecVwr runs in the security context of the currently logged on user.

<!-- Audience: C -->

> **6.0100**: CISO: How must SpecVwr be installed in classified
> environments: from the npm registry, from a local folder, or from an
> internal registry? Which rules apply to dependencies (pinned versions,
> SBOM, permitted licences, vulnerability scans)?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): Scope Version 1: we only support public npm.

<!-- Audience: C -->

> **6.0110**: CISO: Can SpecMgr docs contain personal data (for example
> names of interview partners)? If yes, which data protection rules (nDSG)
> apply to SpecVwr?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): SpecVwr only SHOWS documents. It has no documents of its own.

<!-- Audience: C -->

> **6.0120**: CISO: Which security checks are necessary before the release
> (for example a code review, SAST, a dependency scan, a penetration test),
> and who approves the release from a security point of view?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): The checks will be analog to the checks for dfch / biz.dfch/specmgr/demo where applicable. The product owner reviews and approves (he will get the confirmation of the CISO for this, this is not your concern).

<!-- Audience: C -->

> **6.0130**: CISO: How must security problems be reported and fixed after
> the release (for example a contact, a reaction time, update obligations
> for OpenCode and the dependencies)?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): We support the current and the previous version. We provide a SECURITY.md and CONTRIBUTING.md and we adapt the documents from SpecMgr demo. New REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5, REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480.

<!-- Audience: C; acceptance criteria -->

> **6.0140**: CISO: How will you know at the acceptance that SpecVwr meets
> your security requirements?

CISO meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48): I delegate this to the PO.

<!-- Audience: C; added in the guide QA f1070db2-2f12-4885-99ae-ad067904eb48 -->

> **6.0150**: CISO: After this meeting we update the security
> requirements. Do you want to review the updated list (for example in a
> pull request or a short meeting)? By when?

CISO meeting of 2026-12-08: I delegate this to the PO and I will be in contact with him directly.

## Maintainability

<!-- Audience: M -->

> **7.0010**: Who maintains SpecVwr after the project, and which rules apply
> to code, tests and documentation?

Employees of the d-fens organisation maintain SpecVwr.

Code: SpecVwr follows the OpenCode V2 plugin conventions:

- TypeScript with ES modules.
- The entry file exports `Plugin.define({ id, setup })` from
  `@opencode/plugin`. `setup` can return a cleanup function.
- The plugin configuration comes from `ctx.options`.
- `effect` (`^4.0.0`) is a `peerDependency` and a `devDependency`, never a
  bundled dependency. Schemas use `Schema` from `effect`.
- The user interface uses `@opencode/plugin/tui` (terminal) or the
  `./gui-experimental` export (OpenCode Desktop).

Sources: [OpenCode plugins](https://opencode.ai/docs/plugins/) and
[plugin API README](https://github.com/anomalyco/opencode/blob/dev/packages/plugin/src/README.md).
OpenCode gives no rules for tests or linting.

Process and CI: the same rules as biz.dfch.SpecMgrDemo
(`.github/workflows/ci.yml`, `justfile`, `.github/CODEOWNERS`):

- All work is done on a topic branch. Changes go to `dev` and `main` only
  through a pull request.
- A person other than the developer must approve each pull request.
- CI runs for each pull request to `dev` and `main`. Each job runs one
  `just` recipe, and each action is pinned to a full commit SHA.
- Gates: valid specmgr docs, Conventional Commits with the feature number as
  scope, permitted licences (SBOM), lint, unit tests, end-to-end tests with
  an accessibility check, mutation tests, architecture tests, traceability,
  and scans for vulnerabilities, secrets and workflows.
- CODEOWNERS: a change to the CI configuration, the `justfile`, the gate
  scripts or the decisions (`docs/dec/`) needs the review of the owner.

Gates for SpecVwr, decided by the maintainer (meeting of 2026-12-06): all
gates of biz.dfch.SpecMgrDemo except the gates for its Java backend, plus
`scripts/render-diagrams.sh --check`. The unit tests have a coverage
target of 99 % (0.0110). The end-to-end tests check that all functions
work with the keyboard only (REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7)
instead of a browser accessibility check. The maintainer chose this full
set, not the proposal to introduce the gates step by step over the three
iterations.

Former TODO: select the SpecMgrDemo gates that apply to SpecVwr (SpecMgrDemo also
has gates for its Java backend).

<!-- Audience: M -->

> **7.0020**: How should SpecVwr be delivered (PyPI package, uvx, Opencode
> plugin)?

As an OpenCode plugin, in the way that OpenCode recommends.

Confirmed by the maintainer (meeting of 2026-12-06): SpecVwr is published
as a public npm package (npmjs.com). The CISO interview (6.0100) can
still add conditions for classified environments.

Suggestion that was confirmed: publish SpecVwr as an npm package that is
built with the OpenCode plugin API (`@opencode/plugin`, see 7.0010). Users
add it to the `plugins` list in `opencode.json(c)` with a pinned version
(for example `<package>@1.0.0`), or they install it with
`opencode plugin add`. OpenCode can also load a plugin from a Git repository
or from a local folder (`.opencode/plugins/`); this can help in classified
environments without internet access. Source:
[OpenCode plugins](https://opencode.ai/docs/plugins/).

## Flexibility

<!-- Audience: M -->

> **8.0010**: Will new artifact types be added in the future, and should
> SpecVwr show them without code changes?

Yes. We will then update SpecVwr. No automatic discovery.

## Safety

<!-- Audience: M -->

> **9.0010**: Maintainer: Can an incorrect or incomplete view cause wrong
> decisions? How should SpecVwr show that data is missing?

Not known at this time. Missing data will show an error.

Update 2026-11-29: missing data shows a warning, not an error (see 5.0030
and 9.0011).

<!-- Audience: U -->

> **9.0011**: User: Can an incorrect or incomplete view cause wrong decisions?
> How should SpecVwr show that data is missing?

Missing data must show a warning.

## More Information

Acceptance criteria: at the end of each interview, ask: "How will you know at
acceptance that SpecVwr meets your requirements?" The answers are added here
and later transferred into REQ and UC artifacts.

- Acceptance criteria maintainer: TODO
- Acceptance criteria users: TODO
- Acceptance criteria CISO: delegated to the product owner (6.0140, 2026-12-08)
