---
classification: null
created: '2026-12-27T14:18:22.167+01:00'
id: feat-145-opentelemetry-library
status: planning
type: feat
updated: '2026-12-31T14:57:41.000+01:00'
version: 1.0.0
---

# Feature: Time Box: Choose the OpenTelemetry Library for the Logs

## Plan

### Overview

Work package WP-26.0 of the work breakdown (TXT 5b758a4f-6470-4e12-af12-00922f9f73de; 1 h, time box): compare established OpenTelemetry libraries for the logs of SpecVwr to a file and over the network (REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b, REQ 83ba66d1-a64a-4537-96b7-93f862930d1b, REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d, REQ 3d8e233b-3b28-4210-be16-974a0ca703e8) in the runtime of an OpenCode v2 plugin (Bun), choose one with reasons and record the choice, so that WP-26.6 rests on a known library. Started in P1 on 2026-12-27 (decided by the project lead). GitHub issue #145.

### Requirements

- REQ-001: Two to four libraries are compared against the REQs above and against the platform (Bun in OpenCode, Windows and Linux, pinned versions, licence compatible with AGPL-3.0-only, supply chain).
- REQ-002: The project lead chooses one with reasons; the choice is recorded as a DEC.

### Acceptance Criteria

- [x] ACC-001: The comparison is written; Irene checked it and chose. Done on 2026-12-27: option 1, line 3.x (DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6).
- [ ] ACC-002: The DEC is written; the product owner reviews and merges the pull request, which closes #145.

### Scope

#### Included

- The comparison and the DEC.

#### Explicitly Out Of Scope

- The implementation of the logs (WP-26.6, task 26).

### Dependencies

#### Depends On

- None.

#### Blocks

- WP-26.6 of the work breakdown.

### Design Notes

- Time box: 1 h of the project lead.

### Task List

#### Phase 100: Comparison

- [x] Task 100.100: Compare the libraries. Done on 2026-12-27: three options (the OpenTelemetry JS logs SDK, pino, an own writer), and a smoke test of option 1 in OpenCode 2.6.6 with Bun 1.4.4.
- [x] Task 100.110: Irene chooses one; write the DEC. Done on 2026-12-27: DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6 (accepted on 2026-12-28: the product owner accepted OTLP/HTTP only, D3), checked against all decisions.

#### Phase 200: Pull request

- [x] Task 200.100: Commit, push and open the pull request (closes #145). Done on 2026-12-27: draft PR #149.

## Progress

### Current Status

**As of 2026-12-31, 13:57Z**: The product owner answered on 2026-12-28 (D3, comment on PR #149): OTLP/HTTP only, no gRPC, is accepted. A log back end that accepts only gRPC or protobuf gets an OpenTelemetry Collector in between. DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6 is `accepted`. Next: the pull request ready for review (ACC-002).

**As of 2026-12-28**: Task 200.100 is done (draft PR #149, 2026-12-27). Next: the answer of the product owner on OTLP/HTTP only, then the pull request ready for review (ACC-002).

**As of 2026-12-27, 16:51Z**: Irene decided after the research and a smoke test: the OpenTelemetry library and format, option 1, the line 3.x pinned, OTLP/HTTP with JSON only, and the rules for WP-26.6. The decision is DEC 33c0b2c6-04b4-4182-9302-ea72307c29a6. It agrees with all other decisions, and the tension with DEC 8237ddad (no dependency) is named. Open for the product owner: OTLP/HTTP only (weekly report 2026-W53); the DEC stays `draft` until then. Next: Task 200.100 (draft PR, closes #145).

**As of 2026-12-27**: Work unit created (GitHub issue #145). Next: Task 100.100.

### Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

#### 2026-12-31 13:57:41.000Z - D3 of the product owner

The product owner accepted OTLP/HTTP only, no gRPC, on 2026-12-28 (D3, comment on PR #149). The DEC now says that a log back end that accepts only gRPC or protobuf gets an OpenTelemetry Collector in between, and its status is `accepted`.

#### 2026-12-27 16:51:43.000Z - Compared, tried and decided

Irene decided the following:
- It is the OpenTelemetry library and format (REQ aac19c4e).
- The logs go over the network with OTLP/HTTP only, as a question to the product owner.
- She chose the line 3.x after a smoke test in OpenCode 2.6.6 (Bun 1.4.4): the file and the network work, and a receiver that is down does not break the plugin.

She also asked to check the DEC against all other decisions: there is no contradiction, and the tension with DEC 8237ddad is named. While checking, two UUIDs written from memory were found and corrected.

#### 2026-12-27 13:17:44.000Z - Created

Work unit created: GitHub issue #145 and this feature (decided by Irene on 2026-12-27: do the time box now).
