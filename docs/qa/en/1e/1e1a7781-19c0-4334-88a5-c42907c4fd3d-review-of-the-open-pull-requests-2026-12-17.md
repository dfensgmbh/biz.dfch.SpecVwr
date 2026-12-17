---
classification: null
created: '2026-12-17T07:20:26.684+01:00'
id: 1e1a7781-19c0-4334-88a5-c42907c4fd3d
status: draft
type: qa
updated: '2026-12-17T12:52:31.282+01:00'
version: 1.0.0
---

# Review of the Open Pull Requests 2026-12-17

## General

### Introduction

This QA holds the questions from the review of the open pull requests of
SpecVwr on 2026-12-17, for the product owner, the maintainer and the code
owner (GitHub `dfch`). The review was made with an AI assistant (Claude
Code) on request of the product owner: five reviewers checked the PRs by
topic and one checked the PRs against each other, with a merge simulation
of all PRs into `dev`. The important findings were checked again before
they were written here.

Reviewed: PR #21, #22, #25, #27, #29, #32, #35, #36, #39, #40, #42, the
drafts #44 and #46, and the draft weekly report #18. Also the open
questions in issue #5, #33 and #37, and the five questions of the test set
(PR #17, comment 7713911547).

Each question gives the facts, the options with pros, cons and
consequences, and a recommendation with the reason. Write the answer below
the question, in place of `TODO: answer pending`. A short answer ("as
recommended", "option B", "no, because ...") is enough. The contradictions
between the PRs and the recommended merge order are in the section More
Information.

Verdicts in short:

| PR | Unit | Verdict |
|---|---|---|
| #22 | feat-19 reuse-lint on Windows | approve |
| #21 | feat-8 test set and gate | approve after small changes (7.0010) |
| #32 | feat-31 install OpenCode 2 | request changes (6.0010, 7.0020) |
| #29 | feat-28 workstation | approve with nits (0.0070, 6.0090) |
| #27 | feat-26 as-is and to-be process | approve after two lines are fixed (0.0060) |
| #36 | feat-30 personas | approve after fixes; confirm the personas (0.0080) |
| #25 | feat-24 Gantt progress | request changes (0.0040) |
| #35 | feat-34 client as Auftraggeberin | request changes (0.0050) |
| #39 | feat-38 proof of concept | approve after the TXT states the limits (2.0010) |
| #40 | feat-37 assessment of the variants | approve after text changes (0.0110) |
| #42 | feat-41 system context and C4 VP01 | approve with nits (7.0030 to 7.0050) |
| #44 | feat-43 weighted scoring (draft) | not yet ready for 2026-12-21 (0.0120) |
| #46 | feat-45 threat model (draft) | nearly ready for 2026-12-21 (6.0030 to 6.0080) |
| #18 | feat-14 weekly report W51 (draft) | drop the change of TXT 6eeeb7ec (0.0030) |

### Raw Requirements

None. The sources are the pull requests, the issues and the documents
named in each question.

## Elicitation Context

<!-- Audience: product owner; all PRs -->

> **0.0010**: Do you agree with this merge order?
> 22, 21, 32, 29, 27, 36, 25, 35, 39, 40, feat-33, 42, then 44 and 46 after
> the session of 2026-12-21, then the work unit "tick tasks 12 and 13 and
> update the Gantt chart", and 18 last.
>
> Facts: the merge simulation found textual conflicts in the project plan
> (#27, #29, #36), the charter (#25, #35), the `justfile` (#21, #32),
> `REUSE.toml` (#21, #18) and TXT 6eeeb7ec (#40, #18). All except the last
> are fixed by keeping both entries, newest first. In the project plan,
> #36 must be fixed line by line: if one side is taken whole, task 7 or
> task 8 loses its tick. #42 refers to REQ d86aa7cc of feat-33, which is
> not committed yet.
>
> Pros: each conflict is fixed once, on the branch that is merged second;
> no reference stays open. Cons: #42 waits for your answer to 1.0010.
> Alternative: merge #42 before feat-33 and accept one open reference for
> some days.
>
> Recommendation: this order, because it has the fewest conflicts and no
> open references.

OK

<!-- Audience: product owner; PR #22 -->

> **0.0020**: PR #22 (feat-19): approve and merge?
>
> Facts: only the feature plan changes. Its statements are correct: PR #20
> was merged as 400c45d with all CI jobs green, issue #19 is closed, and
> `scripts/gates/reuse-lint.sh` uses `reuse[charset-normalizer]`. Nits: no
> update entry for the closure; a second PR for one work unit (the plan
> could have been changed in PR #20); `charset-normalizer` is not pinned
> (already noted in the plan).
>
> Recommendation: approve. The nits are not worth another round.

OK

<!-- Audience: product owner; PR #18 -->

> **0.0030**: PR #18 (weekly report W51) holds work of other units. Do you
> accept this, and must #18 drop its change of TXT 6eeeb7ec?
>
> Facts: AGENTS.md says that the branch of the weekly report holds the
> report and nothing else. #18 also has section C of TXT 6eeeb7ec (task 12,
> 739d048), the burndown tooling (`scripts/burndown.py`, tests, `justfile`,
> `REUSE.toml`, `docs/data/burndown.csv`) and a change of TXT d11e959d. You
> allowed an exception on 2026-12-15 for the work already planned in
> feat-14. #40 took over section C (3b75cdd) and added the assessment; the
> two versions conflict in any merge order.
>
> Options: (A) #18 resets TXT 6eeeb7ec to `dev`, the rest stays under the
> exception; (B) #18 also moves the burndown tooling to its own work unit;
> (C) keep everything.
> Pros of A: removes the only blocking conflict with little work. Cons of
> A: the burndown tooling stays on the report branch. B is clean but costs
> a new issue, feature and PR before Friday. C leaves a conflict with two
> Status lines and a leftover TODO.
>
> Recommendation: A, and no further exceptions for W52.

A

<!-- Audience: product owner; PR #25 -->

> **0.0040**: PR #25 (Gantt progress) shows tasks 7, 8 and 23 in red
> (late), but #36, #27 and #29 tick them as done. How must the chart show a
> task that is done but was late?
>
> Facts: charter lines 177 to 179 on the branch colour T7, T8 and T23
> "Tomato". The rule of #25 itself is: a ticked task is 100 % and green.
> The PlantUML source matches the SVG.
>
> Options: (A) rebase #25 after #27, #29 and #36; T7, T8 and T23 become
> green, `today` moves to the merge date. (B) as A, plus a third colour
> "done late", so that a slip stays visible. (C) merge as is and fix it in
> the follow-up unit "tick 12 and 13, Gantt".
> Pros of B: the history of slips is evidence for the checkpoint on
> 2026-12-31 (RSK 77136291-c264-4a44-9e09-e00e7d3a711f). Cons of B: one
> more legend entry and rule. A is simplest but hides the slips. C merges a
> chart that contradicts the plan.
>
> Recommendation: B.

B

<!-- Audience: product owner; PR #35 -->

> **0.0050**: PR #35 names the client the Auftraggeberin in the sense of
> HERMES 2022, but gives all duties of that role to others. Which role
> model do you want?
>
> Facts: charter line 227 on the branch: the superior of the project lead
> approves the working time and decides on effort and deadline; the product
> owner sets the goals and the scope and accepts the release; the client
> "is informed at each milestone". In HERMES, the Auftraggeber has the
> overall responsibility: decisions at the milestones, resources, goals,
> acceptance. The decision is from the project lead (2026-12-09, kept on
> 2026-12-16).
>
> Options:
> (1) The client is the Anwendervertreterin (user representative), a
> HERMES role that fits a key user; the Auftraggeber is the person who
> decides on time and budget (the product owner, or the superior of the
> project lead). Pros: coherent with HERMES and with who really decides.
> Cons: the charter, the org chart and the communication table change
> again; the decision of the project lead changes.
> (2) The client stays the Auftraggeberin and gets real decisions (release
> of the phases, final acceptance). Pros: smaller change. Cons: does not
> match reality, because the product owner accepts the release.
> (3) Merge as is. Pros: no work. Cons: a known contradiction in a
> document that an expert can question.
>
> Recommendation: option 1.

I, the PO, are in contact with the client and Auftraggeber. The Auftraggeber does not have direct access to this system. So, when the Auftraggeber decides, I talk to him and update here. Does this change your recommendation?

Reply of the reviewer: yes. If the Auftraggeber is a person of the
customer other than the client, the charter of #35 names the wrong
person; option 1 becomes stronger.

Answer of the product owner (2026-12-17): the Auftraggeber and the client
are co-leads, he and she: both together have the role of the Auftraggeber
in the sense of HERMES 2022; she is also the key user. The product owner
is in contact with both and brings their decisions into the project. The
charter of #35 is changed accordingly.

<!-- Audience: product owner; PR #27 -->

> **0.0060**: PR #27 (task 8): approve after two fixes?
>
> Facts: the to-be diagram matches its SVG and UC
> abfa2eb2-c1f0-4043-8edc-f91969ca891e (steps 1 to 7, extensions 4a and
> 7a); the tick of task 8 is justified. But the to-be TXT b2f03546 says on
> lines 13 and 15 "not yet seen by the client", while its update entry
> says that she saw it. The feature plan status is from 2026-12-15. The
> timeline is tight: the TXT was created at 20:55 CET on 2026-12-15, the
> project lead checked it at 22:15 CET, and the client saw it on the same
> day.
>
> Recommendation: approve after lines 13 and 15 and the plan status are
> fixed, and the date on which the client saw the to-be process is
> confirmed.

NOTE: at this time, the client saw it. Does this change your recommendation?

Reply of the reviewer: the date needs no further check, but lines 13 and
15 of TXT b2f03546 still say "not yet seen by the client" and must be
fixed. Answer of the product owner (2026-12-17): fix it.

<!-- Audience: product owner; PR #29 -->

> **0.0070**: PR #29 (task 23): approve with nits?
>
> Facts: the desk and the chair are recorded from the description of the
> project lead only, which covers the plan wording. The feature plan
> status is stale ("no pull request yet"). TXT bbf7604b line 74 says
> "OpenCode not installed on Windows"; #32 and #39 installed it later. WSL
> 2 has npm 9.2.0 (probably the npm of Ubuntu, not the one of Node 22).
> The question about disk encryption is 6.0090.
>
> Recommendation: approve; the OpenCode line gets an update entry in a
> later unit or in this PR before the merge.

OK

<!-- Audience: product owner; PR #36 -->

> **0.0080**: PR #36 (task 7): do you confirm the three personas (ACC-002)?
>
> Facts and fixes needed first: TXT 85c935ea lines 32 and 64 say
> "assumption A5, not yet confirmed by the client", but #27 records A1 to
> A5 as confirmed on 2026-12-15. Line 19 says "Confirmed by: not yet
> confirmed", although task 7 is ticked; it needs your name and the date.
>
> Business analyst (primary): well grounded in the answers of the client
> and the shadowing. Gap: her technical skills are "unknown", the biggest
> gap for a keyboard-only TUI in OpenCode. Some details (experience, "several
> times every day") come from the session with you, not from her.
> Architect (secondary): useful; its priority "complete trust, no drift"
> led to issue #33. But it is a portrait of you (30+ years, CISA), you
> confirm it yourself, and your profile goes into a public repository.
> Tester (secondary): honestly marked as not based on an interview; it is a
> proto-persona. Low risk for version 1, but the test concept (task 25)
> will rest on assumptions.
>
> Options: (A) confirm as is; (B) confirm with conditions; (C) not confirm
> until the client checked the business analyst persona.
> Recommendation: B, with three conditions: A5 is fixed; the tester is
> marked provisional and checked with one real tester before task 25; you
> decide whether the architect persona is made more general (see
> 0.0081).

B

<!-- Audience: product owner; PR #36 -->

> **0.0081**: Must the architect persona stay a portrait of you, or be made
> more general?
>
> Pros of general: no personal profile in the public repository; the
> persona is not confirmed by the person it describes. Cons: less concrete;
> one more change before the merge.
>
> Recommendation: more general (for example "senior architect, more than
> 20 years"), and keep the priorities as they are.

More general.

<!-- Audience: product owner; issue #5 -->

> **0.0090**: Issue #5: do you confirm the session dates? Tasks 14
> (scoring) and 17 (threat model) on Mon 2026-12-21, task 20 (platform) on
> 2026-12-29, task 21 (estimates) on 2026-12-30, task 42 (checkpoint) on
> 2026-12-31.
>
> Facts: the project plan on `dev` and the W51 report (#18, line 63) still
> say Fri 2026-12-18 for task 14; #40, #42, #44 and #46 say Mon
> 2026-12-21. The scoring needs the results of the proof of concept.
>
> Recommendation: confirm. Then the project plan gets an entry, and #18
> records the move.

OK

<!-- Audience: product owner; issue #5 -->

> **0.0100**: Issue #5: do you keep the fallback (task 20 moves to the
> first week of P2) as a reserve?
>
> Pros: it costs nothing until it is used; RSK 77136291 is still 3 x 4.
> Cons: none until it is used; then the platform work comes later.
>
> Recommendation: keep it as a reserve.

OK

<!-- Audience: product owner; PR #40 -->

> **0.0110**: PR #40 (task 12): approve after these text changes?
>
> (1) The PR says "Closes #37", but issue #37 holds your open question
> about the JSON command (3.0010). Remove "Closes", or move the question to
> its own issue.
> (2) The rejection of A2 rests on the informal numbers of 2026-12-14 (no
> recorded generator options); DEC d2b567df-ca4d-499b-b1c5-b9420659df25
> says that the proof of concept compares A1 and A2, but it did not
> measure A2. The TXT should say that A2 was rejected for the schedule
> (issue #5) on preliminary data.
> (3) A1 is "suitable" for parsing only; validation and structured
> references were not measured. Add a conformance test with `specmgr lint`
> as the reference (see 3.0010).
> (4) Lines 45, 65, 66 and 81 still name points as open that #39 answered.
>
> Recommendation: approve after (1), (2) and (4); (3) as a note in the TXT.

OK

<!-- Audience: maintainer; PR #44 -->

> **0.0120**: PR #44 (draft, scoring on 2026-12-21): do you agree with
> these changes before the session?
>
> (1) A2 is excluded by M5 (TXT b048e07f line 36) with no rule to bring it
> back; with the question of issue #37 open, group A is decided before the
> scoring. Change: "A2 excluded with specmgr 0.40.0; assessed again if
> specmgr gets a JSON command".
> (2) C4 is excluded by M6, but cleaning would let it pass, as for C1.
> Give a real reason (Markdown escaping is open-ended).
> (3) K1, K2 and K3 (65 % together) all reward "less own code"; this
> favours B2 and C1. K5 (15 %) does not separate the variants: all are 40
> to 1000 times below the limits.
> (4) Mark which criteria apply to each group (K2 hardly applies to group
> A, K5 hardly to group C); add a rule for a tie.
>
> Options for the weights: (A) as proposed; (B) K5 5 to 10 %, K2 only
> "coverage of the requirements", the rest to K1 and K4.
> Recommendation: (1), (2), (4), and B, plus a sensitivity check of +/- 5 %
> per weight, because B1 and B2 are close.

OK

<!-- Audience: product owner; process, added after the answers -->

> **0.0130**: Who fixes the findings of this review, without a further
> round with the project lead, and how does this fit the rule of
> AGENTS.md that a person other than the developer approves each PR?
> Options: (a) suggested changes in the review, the project lead applies
> them; (b) the product owner pushes the fixes, the project lead confirms
> them; (c) an exception: the product owner pushes the fixes and approves
> them.

Answer of the product owner (2026-12-17): (c). The product owner (with
the AI assistant) fixes text and code on the PR branches and approves
these changes himself; this is an exception for the findings of this
review. Before a push, a note on the PR tells the project lead to pull
first. The changes that must be tested on the machines of the project
lead (the script of #32) and the REQs of feat-33 (not committed) stay
with the project lead. The product owner (with the AI assistant) also
merges the PRs in the order of 0.0010 and fixes the conflicts.

<!-- Audience: product owner; process, added after the answers -->

> **0.0140**: Does this QA need its own GitHub issue and specmgr feature?

Answer of the product owner (2026-12-17): no. The QA is merged with a
short PR from the branch `review/open-prs-2026-12-17`, with a commit
without scope; this is an exception to "Work units" of AGENTS.md. The AI
usage log is not used for this review.

## Functional Suitability

<!-- Audience: product owner; issue #33, feat-33 -->

> **1.0010**: Issue #33: do you agree with REQ
> 87389da8-30de-42ef-929c-1fac77c9dea4 "Show Every Reference in the Docs
> and Only These"? Text: "SpecVwr MUST show every reference that is in the
> docs, and MUST NOT show a reference that is not in the docs."
>
> Pros: it turns the priority "complete trust" of the architect and tester
> personas into a requirement that can be tested. Cons: read literally, it
> contradicts the answers to 1.0060, 1.0070 and 1.0080 (a self reference,
> an upper-case UUID or a UUID in a word is "in the docs"). It needs a
> definition of "reference".
> Alternative text: "SpecVwr MUST show every reference to another doc that
> is in the docs, and MUST NOT show a reference that is not in the docs. A
> reference is a structured reference or a lower-case specmgr id in the
> free text (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994, QA 850d1d09,
> 1.0010)."
>
> Recommendation: agree with the alternative text.

OK

<!-- Audience: product owner; issue #33, feat-33 -->

> **1.0020**: Issue #33: do you agree with REQ
> d86aa7cc-c7b5-451c-9745-06e0d4acf46d "Show a Note When the Docs on Disk
> Changed"? Text: "SpecVwr MUST show a note when docs in the docs folder
> were created, changed or deleted after SpecVwr read the docs the last
> time."
>
> Pros: it fits the F5 model (REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61);
> the user knows when the table is old. Cons: it needs a watcher or a
> check; the proof of concept found the event `filesystem.changed` but did
> not test it. Alternative: SHOULD instead of MUST; but all other
> requirements stayed MUST (0.0062 of QA 850d1d09).
>
> Recommendation: agree; the PR of feat-33 names the method of detection
> as open.

At this time, no watcher. Make it SHOULD.

Note of the reviewer: this is the first REQ with SHOULD; on 2026-12-06 all
requirements stayed MUST (QA 850d1d09, 0.0062). A note is possible without
a watcher (for example a check of the file dates on F5). Answer of the
product owner (2026-12-17): SHOULD stays; this decision replaces 0.0062 of
QA 850d1d09 for REQ d86aa7cc.

<!-- Audience: product owner; issue #33, feat-33 -->

> **1.0030**: Issue #33: is the priority 20 correct for both REQs?
>
> Facts: 20 is the most frequent value of the REQs of the SRS; by DEC
> 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9 the priority does not decide what is
> in the first version.
>
> Recommendation: 20.

OK

<!-- Audience: product owner; PR #21, PR #17 comment 7713911547, question 1 -->

> **1.0040**: Test set, question 1: two docs with the same id (not language
> variants). Suggestion of the PR: both rows get a warning that names the
> other file; a reference to that id gets a warning, because it is
> ambiguous (REQ e5afbfa8-8c8b-4a58-a047-e17275703744).
>
> Pros: no doc is hidden. Cons: `specmgr lint` says valid, so SpecVwr warns
> about something that specmgr accepts. Consequence: the EN and DE variants
> of one doc must not trigger it. No conflict with REQ 87389da8 if the
> reference is shown with the warning and offers both targets.
>
> Recommendation: accept.

OK

<!-- Audience: product owner; PR #21, question 2 -->

> **1.0050**: Test set, question 2: a doc outside the folder layout.
> Suggestion: a row with a warning that names the correct path, as
> `specmgr lint` does.
>
> Pros: no doc is hidden; same as specmgr. Alternative: hide the doc. Cons
> of that: references to it get a false "missing" warning. Consequence: the
> scan is recursive, and references resolve to this doc.
>
> Recommendation: accept.

OK

<!-- Audience: product owner; PR #21, question 3 -->

> **1.0060**: Test set, question 3: a reference of a doc to itself.
> Suggestion: not shown as a reference, no warning.
>
> Pros: useless for navigation; QA 850d1d09, 1.0010, says "the UUID of
> another doc". Cons: the UUID is in the doc, so it conflicts with a
> literal REQ 87389da8. Alternative: show it with a neutral marker "this
> doc".
>
> Recommendation: accept, and write "another doc" into REQ 87389da8
> (1.0010).

OK

<!-- Audience: product owner; PR #21, question 4 -->

> **1.0070**: Test set, question 4: a UUID in upper case, or inside a word.
> Suggestion: not a reference.
>
> Inside a word: accept; the rule must still count links like
> `.../<uuid>-slug.md` and `REQ <uuid>:`. Upper case: specmgr ids are lower
> case, and the docs of this repository have 0 upper-case UUIDs; no false
> warnings for foreign GUIDs. Cons: an id written in upper case by a
> person is lost as a reference.
>
> Recommendation: accept, and write "lower-case specmgr id" into REQ
> 87389da8 (1.0010).

OK

<!-- Audience: product owner; PR #21, question 5 -->

> **1.0080**: Test set, question 5: a UUID in a fenced code block.
> Suggestion: not a reference (in inline code it is a reference).
>
> Facts: the fenced blocks of the docs on `dev` hold 15 UUIDs of real docs
> and 1 false one (checked again in QA a3dbc7a1: 3 real, 1 example UUID
> 9f3a1c22). AGENTS.md requires diagrams as PlantUML blocks, so the
> suggestion drops real references from diagrams. It also needs a full
> CommonMark parser (`~~~`, indented code, fences in lists).
> Options: (A) the suggestion; (B) count UUIDs in fenced blocks like any
> other, and replace the one example UUID with a placeholder that is not a
> valid UUID; (C) a UUID in a fenced block counts only when it resolves to
> a doc (no false warnings, but not symmetric with REQ
> 19241fc9-6d27-4295-a56f-56e9d1ca0937).
>
> Recommendation: B; reject the suggestion.

OK

## Performance Efficiency

<!-- Audience: product owner; PR #39 -->

> **2.0010**: PR #39 (proof of concept): must TXT 57546c95 state the limits
> of the measurements before the merge?
>
> Facts: the numbers add up (A1 about 190 ms on Windows, about 25 ms in WSL
> 2). Limits not stated: the file cache was warm (no cold first start);
> A3 includes the start of `uvx` and Python; only 3 calls (2 in WSL 2;
> lines 33 and 49 differ); B2 kept 2,987 of 3,285 rows (`INSERT OR
> IGNORE`); the A1 measurement reads in parallel, the table path reads one
> after another; C1 loads slower in WSL 2 (1,238 ms) with no explanation;
> "`bun:sqlite` works in the plugin" depends on OpenCode running on Bun,
> not on the plugin API.
>
> Pros of fixing now: #40, #42, #44 and #46 cite this TXT. Cons: a short
> delay. None of the limits changes a verdict of #40 or #44.
>
> Recommendation: fix the TXT before the merge; the Bun dependency goes
> into K4 of the scoring.

You fix it.

## Compatibility

<!-- Audience: maintainer of specmgr; issue #37 -->

> **3.0010**: Issue #37: will you add a command to the specmgr CLI that
> prints all docs of the docs folder as JSON in one call?
>
> For SpecVwr. Pros: one source of truth for parsing and validation; no
> copy of the rules of specmgr in SpecVwr. Cons: one Python process per
> read (about 3 s to start), the Windows problems (`PYTHONUTF8=1`, the
> extra `[mcp]`), a coupling of versions; with full validation (about
> 0.08 s per doc) it would still miss the limit of 20 s (REQ
> 316a93c5-4a82-4ebf-8937-36d731c36924).
> For specmgr. Pros: other tools (CI, reports) can use it. Cons: a public
> JSON contract to keep stable.
> Options: (A) no; SpecVwr stays with A1. (B) yes, SpecVwr uses it at run
> time. (C) yes, a versioned `export --format json` with a parse-only mode
> and an optional `--validate`; SpecVwr stays with A1 in version 1 behind a
> reader interface and uses the command in CI as the reference for a
> conformance test.
>
> Recommendation: C. A2 is measured again only if a parse-only export of
> 3,000 docs takes 5 s or less.

Not sure on this one. We do a spike first and find out how this really works best.

Consequence (2026-12-17): the spike is an issue in the repository
biz.dfch.SpecMgr, assigned to Sechmet. Issue #37 stays open until the
spike is done; #40 does not close it. In #44, A2 is excluded with specmgr
0.40.0 and assessed again after the spike (0.0120).

## Interaction Capability

## Reliability

## Security

<!-- Audience: code owner; PR #32 -->

> **6.0010**: PR #32: must the install script be changed for the npm
> install scripts and the npm in WSL 2?
>
> Facts: `scripts/install-opencode.sh` passes
> `--allow-scripts=@opencode/cli` without `--ignore-scripts`. npm 11.20
> knows the setting, but `strict-allow-scripts` is `false` by default; it
> is not confirmed that install scripts of other packages are blocked, so
> "allowed for @opencode/cli only" may claim more than npm does. WSL 2 has
> npm 9.2.0 (#29), which does not know the flag. In WSL 2, `command -v
> npm` can find the npm of Windows under `/mnt/c`; the script guards
> against this for `opencode2`, but not for `npm`. There is no lockfile.
>
> Options: (A) confirm the npm behaviour and correct the text; (B) use
> `--ignore-scripts` and run the reviewed `postinstall.mjs` explicitly;
> (C) merge as is.
> Recommendation: B, plus: reject an npm under `/mnt/`, and write in the
> TXT that the dependencies are resolved at install time.

B

<!-- Audience: product owner; PR #39 -->

> **6.0020**: PR #39: the RPC of the proof of concept reads any folder
> (`docsDir` is not checked against the project folder, `index.ts` lines 58
> and 70), and the method `measure` starts `uvx`. Is a follow-up issue
> enough?
>
> Pros: it is a proof of concept and does not ship. Cons: the code becomes
> the base of the prototype (task 18, measure 3 of issue #5), so the gap
> can carry over.
>
> Recommendation: a follow-up issue now; the product checks that the path
> stays in the configured folder, and `measure` does not ship. T10 of the
> threat model refers to it.

OK

<!-- Audience: product owner; PR #46, open question 1 -->

> **6.0030**: Threat model, question 1: which protection level does
> SpecVwr have?
>
> Facts: the CISO decides, not the product owner. A higher level means
> signed releases, a penetration test and more effort.
>
> Recommendation: forward it to the CISO with "normal" (Grundschutz) as the
> proposal; record the answer of the CISO.

The CISO confirmed in a meeting today, "normal".

Recorded (2026-12-17): the CISO confirmed the protection level "normal"
in a meeting with the product owner on 2026-12-17. Also recorded in QA
f1070db2-2f12-4885-99ae-ad067904eb48 and TXT 1d93c08a (#46).

<!-- Audience: product owner; PR #46, open question 2 -->

> **6.0040**: Threat model, question 2: must SpecVwr use the OpenCode
> server only with access protection, or is this the task of the user
> (T10)?
>
> Options: (A) the task of the user, in the user guide; (B) A plus a
> warning at the start when the server listens on an address that is not
> local or has no password; (C) an own token on the RPC.
> Pros of B: little code, the risk is visible. Cons of C: own
> authentication is effort and risk in version 1. Note: T10 "gives no more
> than the user can read" holds only for the same OS user; another local
> account that reaches the port reads the docs with the rights of this
> user.
>
> Recommendation: B.

B

<!-- Audience: product owner; PR #46, open question 3 -->

> **6.0050**: Threat model, question 3: does the OpenCode server accept
> calls from other local processes without a password by default?
>
> Facts: this is a fact, not a decision. The proof of concept used
> `OPENCODE_PASSWORD` for a private server (feat-38 plan, line 65; not in
> TXT 57546c95, which T10 cites).
>
> Recommendation: the team checks it in the source of OpenCode 2.5.1
> before 2026-12-21 and removes it from your list; T10 cites the feat-38
> plan or TXT 57546c95 gets the fact.

OK

<!-- Audience: product owner; PR #46, open question 4 -->

> **6.0060**: Threat model, question 4: who has the rights to publish the
> package on npm, and is two-factor authentication required?
>
> Options: (A) personal accounts with 2FA; (B) an npm scope of the
> organisation, at least 2 owners, 2FA required, publishing only from CI
> with trusted publishing (OIDC) and provenance.
> Pros of B: closes most of T11 (supply chain); no publish token on a
> workstation. Cons of B: setup effort in task 43.
>
> Recommendation: B.

B

<!-- Audience: product owner; PR #46, open question 5 -->

> **6.0070**: Threat model, question 5: is an encrypted connection to the
> log server enough, or does the CISO require more?
>
> Facts: encryption alone does not authenticate the server. Options: (A)
> TLS only; (B) TLS 1.2 or higher with a check of the certificate, the
> address set only in the configuration of the user (never in the
> repository), optional authentication headers, no content of docs in the
> logs; (C) no logging over the network in version 1 (but REQ
> 47ab37a7-dc8b-4fb9-9955-221695c08f2b asks for it).
>
> Recommendation: B; the CISO confirms.

CISO answer: B

Recorded (2026-12-17): answer of the CISO in the meeting with the product
owner on 2026-12-17. Also recorded in QA f1070db2 and TXT 1d93c08a (#46).

<!-- Audience: product owner; PR #46 -->

> **6.0080**: Threat model: must these gaps be added before the session of
> 2026-12-21?
>
> (1) High: the address of the log server, or the switch for logging over
> the network, must never come from a `.env` file in the repository;
> otherwise a malicious PR sends the logs to itself. Spoofing of the log
> server is missing.
> (2) Medium: `uvx` can download from PyPI while SpecVwr runs (a call over
> the network and a supply chain at run time); the Python supply chain and
> npm install scripts are missing in T09 and T11.
> (3) Medium: T10 for other OS users (see 6.0040).
> (4) Medium: a renderer that loads remote images or PlantUML URLs breaks
> REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4; too many lint calls in the
> background (denial of service); lint output and error messages must be
> cleaned before they are shown.
> (5) Controls: 8.19 fits T09 badly (better 8.28 with 8.7); T13 add 8.11;
> T11 add 8.4, 5.19 and 5.20.
>
> Recommendation: add (1) to (4) before the session; (5) as nits.

OK, we will discuss it.

<!-- Audience: product owner; PR #29 -->

> **6.0090**: PR #29: the workstation runs Windows 11 Home, and TXT
> bbf7604b says nothing about disk encryption, the screen lock or an
> account without admin rights. Must these be recorded?
>
> Facts: Windows 11 Home has no BitLocker (only device encryption on some
> hardware). The project works with docs that can be classified, and d-fens
> follows the Grundschutz (QA f1070db2-2f12-4885-99ae-ad067904eb48,
> 6.0040).
>
> Recommendation: yes; record the state, and if there is no disk
> encryption, an RSK or a measure.

BitLocker etc are not relevant. This the dev system anyway.

Follow-up answer of the product owner (2026-12-17): there are no customer
docs on the development system. The reason is written into TXT bbf7604b
(#29).

## Maintainability

<!-- Audience: code owner; PR #21 -->

> **7.0010**: PR #21 (feat-8): which changes do you require before the
> merge?
>
> Facts: the gate was run; it passes, and it fails when a fixture or the
> specmgr pin is changed. The CI job is safe (checkout pinned to a full
> SHA, `contents: read`, no secrets).
> (1) Medium: `scripts/gates/check-reference-docs.py` lines 93 to 99
> ignore the exit code and stderr of `specmgr lint` and read only the
> lines with a cross; when specmgr fails or changes its output, the gate
> gives misleading messages or parses nothing.
> (2) The verdict is per case, not per file (case `de-invalid`: the EN file
> can break without notice).
> (3) `typer>=0.12` is not pinned; all other tools are.
> (4) The generator writes "specmgr lint 0.40.0" into its output, not the
> pinned version.
> (5) The feature plan has the status `planning`; no `timeout-minutes` in
> the CI job.
>
> Recommendation: require (1) and (3); (2), (4) and (5) in a follow-up
> issue.

(3) pin, (1), maybe the rest as follow-up

Follow-up answer of the product owner (2026-12-17): OK, (2), (4) and (5)
go into a follow-up issue.

<!-- Audience: code owner; PR #32 -->

> **7.0020**: PR #32: must an install script for OpenCode 2 be in the
> repository, and must TXT 5830083d be corrected before the merge?
>
> Facts: TXT 5830083d says that there is no official guide for plugins
> (lines 15, 72, 79); it checked `opencode.ai/build/plugins` (404). The
> guide is at `opencode.ai/docs/build/plugins` (200, checked on
> 2026-12-17); #39 cites it.
> Script in the repository. Pros: pinned, reviewed in PRs; it avoids three
> traps (the official install script replaces OpenCode 1; the npm package
> `opencode2` is a placeholder; the Windows PATH in WSL 2); `--check` gives
> evidence. Cons: tooling for one workstation (ARM64, Git Bash); no CI
> covers it; it is listed by `just` like a gate; each change needs the
> code owner.
> Alternatives: an SOP with three commands; `mise` or `.tool-versions`;
> the script in `scripts/dev/`.
>
> Recommendation: keep the script; correct the TXT before the merge; move
> the recipe out of the gate recipes of the `justfile`, or mark it as a
> tool for developers.

OK, you do the correction.

<!-- Audience: code owner; PR #42 -->

> **7.0030**: PR #42: do you accept the export through
> `-f plantuml/structurizr`, which AGENTS.md does not name?
>
> Facts: AGENTS.md allows "directly to SVG, or to C4-PlantUML". The
> Structurizr CLI 2026.10.26 cannot export SVG without network, and
> `c4plantuml` drops the styles. The export runs locally in containers
> with `--network none`.
> Options: (A) accept, and change AGENTS.md in its own work unit; (B)
> require `c4plantuml`.
>
> Recommendation: A.

A

<!-- Audience: code owner; PR #42 -->

> **7.0040**: PR #42: where must the architecture model live?
>
> Facts: the Structurizr workspace is in
> `.specmgr/feat/feat-41-task-5-system-context/`, a folder for one work
> unit; the model grows with task 19 (viewpoints VP02 to VP07). Nothing
> finds drift between the DSL and the SVG.
> Options: (A) leave it; move it in task 19. (B) move it now to a
> permanent path (for example `docs/architecture/`) with a `--check` gate,
> as for `scripts/render-diagrams.sh`.
>
> Recommendation: B; the gate can come with task 24.

B

<!-- Audience: product owner; PR #42 -->

> **7.0050**: PR #42: do you want two context diagrams (PlantUML in TXT
> 096aa39b and the C4 view), with "a change goes into both"?
>
> Pros of both: the PlantUML diagram shows details the C4 view does not.
> Cons: two diagrams of one thing drift. Alternative: keep only the C4 view
> (it is part of the architecture model, REQ 37f868d0).
> Also small: the `.env` file, the log files, the clipboard and the docs
> folder are drawn as "Software System"; the images are pinned by tag, not
> by digest.
>
> Recommendation: keep only the C4 view; the small points as nits.

C4 only

## Flexibility

## Safety

## More Information

### Contradictions Between the Pull Requests

| # | Contradiction | Severity | Fix in |
|---|---|---|---|
| A1 | #18 and #40 both change section C of TXT 6eeeb7ec (739d048 and 3b75cdd); conflict in any order | blocking | #18 (0.0030) |
| A2 | #25 shows T7, T8, T23 red; #36, #27, #29 tick them | should fix | #25 (0.0040) |
| A3 | A5 "not yet confirmed" (#36) against "confirmed on 2026-12-15" (#27) | should fix | #36 (0.0080) |
| A4 | "no official plugin guide" (#32, TXT 5830083d) against "the guide exists" (#39, TXT 57546c95) | should fix | #32 (7.0020) |
| A5 | scoring on Fri 2026-12-18 (plan on `dev`, #18) against Mon 2026-12-21 (#40, #42, #44, #46) | should fix | issue #5 (0.0090) |
| A6 | #46 cites TXT 57546c95 for `OPENCODE_PASSWORD`; the TXT does not say it | cosmetic | #46 (6.0050) |
| A7 | "OpenCode not installed on Windows" (#29) against installed (#32, #39) | cosmetic | #29 (0.0070) |
| A8 | #40 names points as open that #39 answered | cosmetic | #40 (0.0110) |
| A9 | #27: to-be TXT "not yet seen by the client" against its own update entry | cosmetic | #27 (0.0060) |

Consistent across all PRs (checked): the measurements (395 and 134 ms,
lint 5.4 s, 12.5 s and 1.3 s, 3,285 docs, 296 s), the verdicts of the
variants, the versions and names of OpenCode, and the roles. All commit
subjects use the feature id of their branch. Only REQ 87389da8 and REQ
d86aa7cc resolve nowhere (feat-33, not committed).

### Merge Simulation

Textual conflicts: project plan (#27, #29, #36), charter (#25, #35),
`justfile` (#21, #32), `REUSE.toml` (#21, #18), TXT 6eeeb7ec (#40, #18).
After the fixes, `scripts/render-diagrams.sh --check` passed on the merged
tree.
