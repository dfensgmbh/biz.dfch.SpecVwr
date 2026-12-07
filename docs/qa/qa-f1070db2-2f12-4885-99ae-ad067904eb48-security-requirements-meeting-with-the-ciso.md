---
classification: null
created: '2026-12-07T15:15:51.484+01:00'
id: f1070db2-2f12-4885-99ae-ad067904eb48
status: draft
type: qa
updated: '2026-12-07T16:32:58.453+01:00'
version: 1.0.0
---

# Security Requirements Meeting With the CISO

## General

### Introduction

This guide is for the meeting with the CISO on 2026-12-08 (task 3 of the
project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; competencies a1.2,
b3.1, c3.1, g3.1). Interviewer: Irene Hofstetter. Interviewee: the CISO of
d-fens. Time: 30 minutes after the end of the requirements walkthrough
with the BA on the same day (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7,
about 100 minutes). Duration: about 60 minutes. Use the break to note the
findings of the walkthrough that touch security (for example 3.0020, no
clipboard over SSH, or 6.0010).

Goal: the CISO answers the open security questions 6.0040 to 6.0140 of
the interview guide QA 850d1d09-40af-480b-b716-33295a157159. The answers
decide the security requirements of the first version, the threat model
(task 17), the security review (task 32) and the advice to the users on
classified docs (task 38).

The questions were written on 2026-11-30. Since then the product owner
made decisions that change some of them (meeting of 2026-12-06, reviews
of PR #1 on 2026-12-07). Each question below starts with the current
state, so that the CISO can agree, change or extend it.

Write the answer below each question, in place of `TODO: answer pending`.
After the meeting, copy each answer to the question with the same number
in QA 850d1d09-40af-480b-b716-33295a157159, and write the findings that
change a requirement into the list under More Information.

Rule for this meeting: do not show or quote the content of classified
docs. Talk about the classification levels and the rules, not about
documents.

Agenda (about 60 minutes), sorted by priority. Blocks 1 and 2 are the
minimum; block 3 can follow by mail if time is short.

1. Rules that apply (6.0040), 5 minutes.
2. Block 1, decisions that affect the concept and the proof of concept in
   P1 (6.0050, 6.0060, 6.0070, 6.0100), 25 minutes.
3. Block 2, threats and data (6.0080, 6.0090, 6.0110), 15 minutes.
4. Block 3, release and operation (6.0120, 6.0130, 6.0140), 10 minutes.
5. At the end: review of the security requirements (6.0150), 5 minutes.

Before the meeting, send the CISO the invitation with this agenda and the
short description of SpecVwr under Raw Requirements.

### Raw Requirements

SpecVwr is an OpenCode v2 plugin that shows the SpecMgr docs of a project
in a table in the terminal (DEC 1c383064-b767-4329-b02b-6ce2159da815). It
only reads the docs and never changes them (REQ
c2f70569-d631-49ed-8d81-060b5e4334f4). The users are the specmgr
maintainer, business analysts, architects and testers.

Current security requirements and decisions:

- All data stays on the local computer, with no exception (REQ
  3667bb3a-a933-4212-8e65-c47856ee4fd4).
- SpecVwr shows all docs, regardless of the classification, and shows
  the classification in a column (REQ
  3c3b3a6e-1b64-40d1-8651-a55c273ba772, DEC
  265b9a03-c075-4e66-8eef-1e55c44aaf17).
- SpecVwr MUST NOT register tools or other interfaces that give doc
  content to the AI model of OpenCode (REQ
  c4c064eb-3d97-442d-9d6a-a98790091728). The product owner said that the
  CISO can extend this rule.
- SpecVwr does not prevent the user from pasting doc content into the
  OpenCode chat (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).
- SpecVwr is published as a public npm package (QA
  850d1d09-40af-480b-b716-33295a157159, 7.0020).
- How SpecVwr reads the docs (directly or through the specmgr CLI) is
  decided by a proof of concept in P1 (DEC
  d2b567df-ca4d-499b-b1c5-b9420659df25).

## Elicitation Context

<!-- Audience: CISO. Agenda point 1. -->

> **6.0040**: Which security rules and guidelines of d-fens apply to
> SpecVwr (for example an information security policy, a classification
> scheme, rules for software development)? Can we get them, or the parts
> that apply?

TODO: answer pending

## Functional Suitability

## Performance Efficiency

## Compatibility

## Interaction Capability

## Reliability

## Security

<!-- Audience: CISO. Block 1. Show REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 and DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17. -->

> **6.0050**: Current state: SpecVwr shows all docs, regardless of the
> classification, and shows the classification of each doc in a column.
> Which classification levels do SpecMgr docs have, and who may see which
> level? Do you agree with this rule, or must SpecVwr also warn, ask for a
> confirmation, or hide the content of some levels?

TODO: answer pending

<!-- Audience: CISO. Block 1. Show DEC d2b567df-ca4d-499b-b1c5-b9420659df25. The answer is an input for the proof of concept (task 13). -->

> **6.0060**: Current state: SpecVwr reads the docs from the local disk
> and sends no data outside the computer. To be fast with some thousand
> docs, SpecVwr uses an index. The product owner decided on 2026-12-07
> that this index is in memory only (own data structures or SQLite in
> memory) and is never written to the disk. Do you agree? May SpecVwr
> write other data to the disk, for example a log file with doc titles
> or content? If yes, which protection is necessary (location, access
> rights, encryption, deletion)?

TODO: answer pending

<!-- Audience: CISO. Block 1. Show REQ c4c064eb-3d97-442d-9d6a-a98790091728. -->

> **6.0070**: Current state: OpenCode sends the chat content to an AI
> model provider. SpecVwr does not give doc content to the AI model (no
> tools), but it does not prevent the user from pasting content into the
> chat; the classification column helps the user to decide. Do you agree,
> or do you want to extend the rule? Which rules apply to the users for
> classified docs in OpenCode (we will advise the users on them in task
> 38)?

TODO: answer pending

<!-- Audience: CISO. Block 1. QA 850d1d09-40af-480b-b716-33295a157159, 7.0020. -->

> **6.0100**: Current state: SpecVwr is published as a public npm
> package. OpenCode can also load a plugin from a local folder, which can
> help in classified environments without internet access. How must
> SpecVwr be installed in classified environments: from the public npm
> registry, from a local folder, or from an internal registry? Which rules
> apply to dependencies (pinned versions, SBOM, permitted licences,
> vulnerability scans)?

TODO: answer pending

<!-- Audience: CISO. Block 2. The answer is an input for the threat model (task 17). -->

> **6.0080**: Which threats do you see for a tool like SpecVwr? Our first
> list: harmful content in a doc (for example terminal control characters
> or links; SpecVwr also shows the raw Markdown of docs of an unknown
> type), a docs path that points outside the project, a call of the
> specmgr command line tool (one variant of the proof of concept), a
> changed or harmful package in the supply chain, and doc content in the
> clipboard. What is missing? Which sources do you recommend (for example
> OWASP)?

TODO: answer pending

<!-- Audience: CISO. Block 2. REQ 0e5b76b5-a109-4b53-8339-e25586372c77 (copy the UUID). -->

> **6.0090**: SpecVwr can copy the UUID of a doc to the clipboard, for
> example to ask the AI agent to change the doc. Is this permitted? May
> SpecVwr copy other content (for example titles) to the clipboard? In a
> terminal over SSH, the copy can go through the terminal to the computer
> of the user: is this permitted?

TODO: answer pending

<!-- Audience: CISO. Block 2. -->

> **6.0110**: Can SpecMgr docs contain personal data (for example names of
> interview partners)? If yes, which data protection rules (nDSG) apply to
> SpecVwr?

TODO: answer pending

<!-- Audience: CISO. Block 3. Plan: CI gates (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024), security review (task 32). -->

> **6.0120**: Current plan: CI gates for each pull request and a security
> review of the implementation before the release (task 32). Which
> security checks are necessary before the release (for example a code
> review, SAST, a dependency scan, a penetration test), and who approves
> the release from a security point of view?

TODO: answer pending

<!-- Audience: CISO. Block 3. The repository is public (licence AGPL-3.0-only). -->

> **6.0130**: SpecVwr is open source in a public repository. How must
> security problems be reported and fixed after the release (for example
> a contact or a security policy in the repository, a reaction time,
> update obligations for OpenCode and the dependencies)?

TODO: answer pending

<!-- Audience: CISO. Block 3; acceptance criteria. Acceptance test: task 35. -->

> **6.0140**: How will you know at the acceptance that SpecVwr meets your
> security requirements? Do you want to take part in the acceptance test?

TODO: answer pending

<!-- Audience: CISO. Agenda point 5. -->

> **6.0150**: After this meeting we update the security requirements. Do
> you want to review the updated list (for example in a pull request or a
> short meeting)? By when?

TODO: answer pending

## Maintainability

## Flexibility

## Safety

## More Information

Findings (write one line for each finding: question, requirement, what
changes):

- TODO
