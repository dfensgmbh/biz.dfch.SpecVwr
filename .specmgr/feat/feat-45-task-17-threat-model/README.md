---
classification: null
created: '2026-12-16T19:12:42.874+01:00'
id: feat-45-task-17-threat-model
status: progress
type: feat
updated: '2026-12-26T19:37:26.043+01:00'
version: 1.0.0
---

# Feature: Task 17 - Threat Model

## Plan

### Overview

Task 17 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, P1, HK g3.1 to g3.5, c3.2 to c3.4): a threat model of SpecVwr with the sources that the CISO named (Grundschutz and Cyber Security Weisung of the Kanton Bern, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0040) and further community sources (the CISO finds OWASP not a good fit, 6.0080). The main threat is Markdown injection in the renderer (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65). The risks become RSK artifacts, the REQ artifacts are updated, and the product owner as team member gets the security measures explained and reviews them (g3.4). The session with the product owner is on Mon 21.12. GitHub issue #45.

### Requirements

- REQ-001: The threat model names its sources and its method, and lists the threats of SpecVwr with the measures.
- REQ-002: Each threat that stays a risk is recorded as an RSK artifact.
- REQ-003: The REQ artifacts are updated with the measures (for example REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
- REQ-004: The product owner gets the security measures explained and reviews them.

### Acceptance Criteria

- [x] ACC-001: Irene reviewed the draft of the threat model before the session.
- [x] ACC-002: The RSK artifacts are created with the specmgr tool `create_rsk`. Done on 2026-12-26: only T11 becomes an RSK (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0040): RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5.
- [x] ACC-003: The product owner reviewed the measures; his feedback is recorded. Done on 2026-12-26: his review of 2026-12-20 and his written answers of 2026-12-25 (QA 04c20099, 6.0010 to 6.0040) are recorded in TXT 1d93c08a-effd-4bda-9277-385b80143147.
- [x] ACC-004: The gates pass (`just validate`, `just reuse-lint`, `just commit-check`). Done on 2026-12-26, also `just check-reference-docs`.

### Scope

#### Included

- The threat model, the RSK artifacts and the changes of the REQ artifacts.

#### Explicitly Out Of Scope

- The weighted scoring (task 14, feat-43).
- The implementation of the measures (P2) and the security review before the release (task 32).

### Dependencies

#### Depends On

- feat-38-task-13-proof-of-concept (PR #39): the finding that the table does not filter escape sequences (TXT 57546c95-4db4-4221-abaf-336607ce7b5e).
- feat-41-task-5-system-context (PR #42): the system context and its boundary.

#### Blocks

- Task 32 (security review) and the security REQs of P2.

### Design Notes

The work is done in the main folder on the branch of this feature, without a worktree (decided by Irene on 2026-12-16). Inputs: the first list of threats in 6.0080 (harmful content in a doc, a docs path outside the project, a call of the specmgr CLI, the supply chain, doc content in the clipboard), the answers of the CISO (6.0050 to 6.0130) and the system context (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).

### Task List

#### Phase 100: Sources and method

- [x] Task 100.100: Find the Grundschutz and the Cyber Security Weisung of the Kanton Bern, note the parts that apply to SpecVwr, and choose the method of the threat model with Irene. Done on 2026-12-16: the CISO said that these rules correspond to ISO/IEC 27001 and its Annex A (QA f1070db2-2f12-4885-99ae-ad067904eb48, More Information). Irene chose STRIDE to find the threats, for each element and trust boundary of the system context, with the controls of ISO/IEC 27001:2022 Annex A as the measures; she did not choose ISO/IEC 27005 as the frame, an attack tree, PASTA, LINDDUN, OCTAVE Allegro, the BSI threat catalogue or a checklist only.

#### Phase 200: Draft of the threat model

- [x] Task 200.100: Write the threat model as a TXT: the assets, the trust boundaries (from the system context), the threats and the measures. Done on 2026-12-16: draft in TXT 1d93c08a-effd-4bda-9277-385b80143147 (9 elements, 16 threats T01 to T16, proposed remaining risks, proposed REQ changes, 5 open questions for the product owner).
- [x] Task 200.110: Irene reviews the draft. Done on 2026-12-16: Irene checked all Annex A numbers against the standard and accepted the threat model without changes for the session with the product owner.

#### Phase 300: Risks and requirements

- [x] Task 300.100: Record the remaining risks as RSK artifacts and update the REQ artifacts. Done on 2026-12-26: RSK 5699d19b (T11; probability 3, impact 4, residual 2 and 4, owner the project lead, decided by Irene); REQ 6d2bb968, REQ 47ab37a7 and REQ 83ba66d1 changed; REQ 3d8e233b-3b28-4210-be16-974a0ca703e8 (logs, priority 20) and REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7 (frontmatter, priority 10) new. The choices of 6.0030 by Irene: a new REQ for the logs; T20 and T22 in REQ 6d2bb968. E5, T09 and T21 moved to "Not in the First Version" (6.0020).

#### Phase 400: Review with the product owner

- [x] Task 400.100: Explain the security measures to the product owner in the session of Mon 21.12. and record his feedback. Done on 2026-12-26: there was no session; the measures were explained to him in QA 04c20099 (6.0010 to 6.0040) and his written answers of 2026-12-25 are recorded. He reviews the REQs and the RSK in PR #46.

## Progress

### Current Status

**As of 2026-12-26**: Phases 300 and 400 done from the written answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0010 to 6.0040): TXT 1d93c08a updated, RSK 5699d19b (T11), three REQs changed and two new. The branch is rebased on `dev` (7e36b7a). Next: ACC-004 (the gates), the commit and the push, then PR #46 ready for the review of the product owner; task 17 of the project plan is ticked after the merge.

**As of 2026-12-16**: Phase 100 done (method: STRIDE with ISO/IEC 27001:2022 Annex A); Phases 100 and 200 done (TXT 1d93c08a-effd-4bda-9277-385b80143147, reviewed by Irene); the session with the product owner on Mon 21.12. (Phase 400) comes before Phase 300, so that the RSKs and REQs include his feedback. On 2026-12-17 the product owner answered the open questions 1, 2, 4 and 5 (1 and 5 confirmed by the CISO, recorded in QA f1070db2 as 6.0160 and 6.0170) and listed further points for the session (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0030 to 6.0080). Question 3 was answered on 2026-12-18 from the source of OpenCode 2.5.1.

**As of 2026-12-20**: the product owner reviewed PR #46 and changed TXT 1d93c08a himself: the further points of 6.0080 are threats T17 to T22 (with T18 for `SPECVWR_LOG_DIR`), the supply chain at install time is in T09 and T11, the controls of 6.0080 are taken over, and the scope has two assumptions (a process of the same user is trusted; settings that send data out or write outside the project never come from a `.env` file in the repository). T09 and T11 become RSKs in Phase 300. Next: the session on Mon 2026-12-21 (Phase 400), then Phase 300; the pull request stays a draft until then.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-26T18:34:18.000Z - Phase 300 done

The branch is rebased on `dev`. After the answers of the product owner (QA 04c20099, 6.0010 to 6.0040): TXT 1d93c08a updated; RSK 5699d19b for T11; REQ 6d2bb968, 47ab37a7 and 83ba66d1 changed; REQ 3d8e233b and REQ 4147c66b new. Decided by Irene: a new REQ for the logs; T20 and T22 in REQ 6d2bb968; priority 20 for the logs and 10 for the frontmatter; the RSK with probability 3 and impact 4, residual 2 and 4, owner the project lead.

#### 2026-12-18T15:45:00.000Z - Question 3 answered

Open question 3 of the threat model (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0050) is answered in TXT 1d93c08a from the source of OpenCode 2.5.1 (tag v2.5.1, commit d98c6c18) and a test with two local servers on Windows: every server has a password and checks it on every API route.

#### 2026-12-16T18:12:30.000Z - Feature created

GitHub issue #45 and branch `feat-45-task-17-threat-model` from `dev`, in the main folder without a worktree (decided by Irene).
