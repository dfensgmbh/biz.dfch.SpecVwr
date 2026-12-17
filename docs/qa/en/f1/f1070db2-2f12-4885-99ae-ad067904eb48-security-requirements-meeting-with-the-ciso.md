---
classification: null
created: '2026-12-07T15:15:51.484+01:00'
id: f1070db2-2f12-4885-99ae-ad067904eb48
status: draft
type: qa
updated: '2026-12-17T13:02:04.819+01:00'
version: 1.0.0
---

# Security Requirements Meeting With the CISO

## General

### Introduction

This guide is for the meeting with the CISO on 2026-12-08 (task 3 of the
project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; competencies a1.2,
b3.1, c3.1, g3.1). Interviewer: Irene Hofstetter. Interviewee: the CISO of
d-fens. Planned 30 minutes after the requirements walkthrough with the client;
held on 2026-12-08 in the morning, before the walkthrough (QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7). Duration: about 60 minutes. The
answers below were written by Irene during the meeting.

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

At d-fens we adopt the Grundschutz and Cyber Security Weisung Kanton Bern. You can find it on the internet.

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

1. We do not want the classification to show in the SpecVwr
2. We show all documents regardless of the classification without a warning. Since the user can anyway only see the documents that are free for him to see.
3. You can find in SpecMgr MCP what classifications are possible

<!-- Audience: CISO. Block 1. Show DEC d2b567df-ca4d-499b-b1c5-b9420659df25. The answer is an input for the proof of concept (task 13). -->

> **6.0060**: Current state: SpecVwr reads the docs from the local disk
> and sends no data outside the computer. To be fast with some thousand
> docs, SpecVwr uses an index. The product owner decided on 2026-12-07
> that this index is in memory only (own data structures or SQLite in
> memory) and is never written to the disk. Do you agree? May SpecVwr
> write other data to the disk, for example a log file with doc titles
> or content? If yes, which protection is necessary (location, access
> rights, encryption, deletion)?

1. In general, SpecVwr does not write data except for logging.
2. SpecVwr uses OTel for its logging framework.
3. An env var defines the log location. If no env var, logs go to CWD


<!-- Audience: CISO. Block 1. Show REQ c4c064eb-3d97-442d-9d6a-a98790091728. -->

> **6.0070**: Current state: OpenCode sends the chat content to an AI
> model provider. SpecVwr does not give doc content to the AI model (no
> tools), but it does not prevent the user from pasting content into the
> chat; the classification column helps the user to decide. Do you agree,
> or do you want to extend the rule? Which rules apply to the users for
> classified docs in OpenCode (we will advise the users on them in task
> 38)?

SpecMgr and SpecVwr operate in the security context of the currently logged in user. SpecVwr does not show the classification of the document. SpecVwr handles all documents equally regardless of classification. SpecVwr cannot show more data than the currently logged on user can see anyway, this is why SpecVwr does not care about what the user pastes into the chat window.

<!-- Audience: CISO. Block 1. QA 850d1d09-40af-480b-b716-33295a157159, 7.0020. -->

> **6.0100**: Current state: SpecVwr is published as a public npm
> package. OpenCode can also load a plugin from a local folder, which can
> help in classified environments without internet access. How must
> SpecVwr be installed in classified environments: from the public npm
> registry, from a local folder, or from an internal registry? Which rules
> apply to dependencies (pinned versions, SBOM, permitted licences,
> vulnerability scans)?

Scope Version 1: we only support public npm

<!-- Audience: CISO. Block 2. The answer is an input for the threat model (task 17). -->

> **6.0080**: Which threats do you see for a tool like SpecVwr? Our first
> list: harmful content in a doc (for example terminal control characters
> or links; SpecVwr also shows the raw Markdown of docs of an unknown
> type), a docs path that points outside the project, a call of the
> specmgr command line tool (one variant of the proof of concept), a
> changed or harmful package in the supply chain, and doc content in the
> clipboard. What is missing? Which sources do you recommend (for example
> OWASP)?

The risk we see is md injection in the md renderer of SpecVwr
OWASP is not really good for a local MCP

<!-- Audience: CISO. Block 2. REQ 0e5b76b5-a109-4b53-8339-e25586372c77 (copy the UUID). -->

> **6.0090**: SpecVwr can copy the UUID of a doc to the clipboard, for
> example to ask the AI agent to change the doc. Is this permitted? May
> SpecVwr copy other content (for example titles) to the clipboard? In a
> terminal over SSH, the copy can go through the terminal to the computer
> of the user: is this permitted?

The UUID is not sensitive or protectable information; on the contrary, it is an abstract reference to the artifact. We want it to be possible to copy it. The user already has access to this info, and SpecVwr runs in the security context of the currently logged on user.

<!-- Audience: CISO. Block 2. -->

> **6.0110**: Can SpecMgr docs contain personal data (for example names of
> interview partners)? If yes, which data protection rules (nDSG) apply to
> SpecVwr?

SpecVwr only SHOWS documents. It has no documents of its own.

<!-- Audience: CISO. Block 3. Plan: CI gates (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024), security review (task 32). -->

> **6.0120**: Current plan: CI gates for each pull request and a security
> review of the implementation before the release (task 32). Which
> security checks are necessary before the release (for example a code
> review, SAST, a dependency scan, a penetration test), and who approves
> the release from a security point of view?

The checks will be analog to the checks for dfch / biz.dfch/specmgr/demo where applicable
the product owner reviews and approves. (he will get the confirmation of the CISO for this, this is not your concern)

<!-- Audience: CISO. Block 3. The repository is public (licence AGPL-3.0-only). -->

> **6.0130**: SpecVwr is open source in a public repository. How must
> security problems be reported and fixed after the release (for example
> a contact or a security policy in the repository, a reaction time,
> update obligations for OpenCode and the dependencies)?

We support the current and the previous version. We provide a SECURITY.md and CONTRIBUTING.md and we adapt the documents from SpecMgr demo.

<!-- Audience: CISO. Block 3; acceptance criteria. Acceptance test: task 35. -->

> **6.0140**: How will you know at the acceptance that SpecVwr meets your
> security requirements? Do you want to take part in the acceptance test?

I delegate this to the PO

<!-- Audience: CISO. Agenda point 5. -->

> **6.0150**: After this meeting we update the security requirements. Do
> you want to review the updated list (for example in a pull request or a
> short meeting)? By when?

I delegate this to the PO and I will be in contact with him directly

<!-- Audience: CISO. From the threat model (TXT 1d93c08a-effd-4bda-9277-385b80143147, open question 1); asked by the product owner in a meeting with the CISO on 2026-12-17. -->

> **6.0160**: Which protection level does SpecVwr have? Proposal: "normal"
> (Grundschutz).

Answer of the CISO, given to the product owner in a meeting on
2026-12-17: "normal" (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0030).

<!-- Audience: CISO. From the threat model (TXT 1d93c08a-effd-4bda-9277-385b80143147, open question 5, threat T15); asked by the product owner in a meeting with the CISO on 2026-12-17. -->

> **6.0170**: Is an encrypted connection to the log server enough, or do
> you require more? Proposal: TLS 1.2 or higher with a check of the
> certificate of the server; the address of the log server is set only in
> the configuration of the user, never in the repository; optional
> authentication headers; no content of docs in the logs.

Answer of the CISO, given to the product owner in a meeting on
2026-12-17: as proposed (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d,
6.0070, option B).

## Maintainability

## Flexibility

## Safety

## More Information

Clarified by Irene with the CISO and the product owner after the meeting
(2026-12-08):

- 6.0050: the CISO overrules the decision of the product owner on the
  classification column; the product owner confirmed this. SpecVwr shows
  all docs and does not show the classification.
- 6.0050: SpecVwr supports any classification. In SpecMgr, the field
  `classification` is free text without a closed list of values.
- 6.0060: a `.gitignore` entry prevents that log files with sensitive
  data are pushed to a repository (confirmed by the CISO).
- 6.0060: SpecVwr supports logging to a local file and logging over the
  network (OTel export), independently: one, the other or both
  (confirmed by the CISO).

Findings (one line for each finding: question, requirement, what
changes):

- 6.0050: REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 and DEC
  265b9a03-c075-4e66-8eef-1e55c44aaf17: remove the classification column;
  SpecVwr still shows all docs, without a warning.
- 6.0060: REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 (no data leaves the
  computer): add the exception for the logs sent over the network when
  the user switches this on.
- 6.0060: new REQs: logging with OTel; log location set by an
  environment variable, else the current working directory; local file
  and network logging independently; a `.gitignore` entry for the log
  files.
- 6.0070: REQ c4c064eb-3d97-442d-9d6a-a98790091728 (no doc content to
  the AI model): the CISO does not ask for it, because SpecVwr runs with
  the rights of the user. Decided by the product owner on 2026-12-09:
  rejected, because SpecVwr is an OpenCode plugin, not an MCP server, and
  cannot register MCP tools.
- 6.0070: task 38 (advice on classified docs in the chat) loses its
  basis; base the advice on the Grundschutz and the Cyber Security
  Weisung of the Kanton Bern (6.0040) instead.
- 6.0080: new security REQ against Markdown injection in the renderer
  (for example terminal control characters and links); the main threat
  for the threat model (task 17); sources: the rules of 6.0040 instead of
  OWASP.
- 6.0100: version 1 is installed from the public npm registry only; task
  20 no longer needs the local plugin folder for offline environments.
- 6.0120: the security checks follow biz.dfch.SpecMgrDemo (REQ
  0eeae506-a7e9-4f41-8bf7-141aaa21c024); the product owner approves the
  release from a security point of view (task 32).
- 6.0130: new REQs: support of the current and the previous version; a
  `SECURITY.md` and a `CONTRIBUTING.md` adapted from SpecMgrDemo.
- 6.0140 and 6.0150: delegated to the product owner (security part of
  the acceptance, task 35; review of the updated security REQs).

Carried over on 2026-12-08: answers copied to QA
850d1d09-40af-480b-b716-33295a157159 (6.0040 to 6.0150); REQ
3c3b3a6e-1b64-40d1-8651-a55c273ba772 and REQ
3667bb3a-a933-4212-8e65-c47856ee4fd4 changed; new REQ
aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ
47ab37a7-dc8b-4fb9-9955-221695c08f2b, REQ
83ba66d1-a64a-4537-96b7-93f862930d1b, REQ
343d6750-6cfe-4491-bab9-51ffb6fa033d, REQ
6d2bb968-598d-4418-b06c-7c617b8bbc65, REQ
a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5 and REQ
73056625-a01a-4e1d-ba9e-a2287bfd9480; DEC
265b9a03-c075-4e66-8eef-1e55c44aaf17, DEC
d2b567df-ca4d-499b-b1c5-b9420659df25, the project charter, the system
context and tasks 3, 17, 20, 32, 35, 38 and 43 of the plan updated.
REQ c4c064eb-3d97-442d-9d6a-a98790091728: rejected by the product owner
on 2026-12-09 (review of PR #1). The classification is also not shown in
the formatted frontmatter (REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a, REQ
76b86c66-157a-49ef-be04-1c20d3cdb1d9).

Clarified by Irene with the CISO on 2026-12-16 (input for the threat
model, task 17): 6.0040: the Grundschutz and the Cyber Security Weisung
of the Kanton Bern correspond to ISO/IEC 27001 and its Annex A.
