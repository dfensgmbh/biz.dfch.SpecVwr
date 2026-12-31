---
classification: null
created: '2026-12-26T19:33:13.003+01:00'
id: 3d8e233b-3b28-4210-be16-974a0ca703e8
status: draft
type: req
updated: '2026-12-26T19:33:13.003+01:00'
version: 1.0.0
---

# Keep Doc Content Out of the Logs

SpecVwr MUST NOT write the content of a doc to its logs, and MUST clean every value before it writes it to a log.

## Description

The logs hold ids, counts, times and errors, not titles, frontmatter values or the body of a doc (threat T13 of TXT 1d93c08a-effd-4bda-9277-385b80143147; CISO, 2026-12-17, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0170: no content of docs in the logs). A value that SpecVwr writes to a log, for example a file name or an error message, is cleaned like the values in the table (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65): line breaks, escape sequences and control characters are removed, so that a doc cannot make false log entries or run code in the terminal when the log is shown (threat T14).

The project lead chose a REQ of its own, not a change of REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, which is about the format of the logs (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0030, left the choice to her).

## Characteristics

1. Security

## Level

SRS

## Priority

20

## Tags

- logging
- security

## Source

TXT 1d93c08a-effd-4bda-9277-385b80143147 (T13, T14); QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060 and 6.0170 (CISO); QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0030 (product owner, 2026-12-25)

## Related Artifacts

### Requirements

- REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0: Write the Logs With OpenTelemetry
- REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b: Log to a Local File and Over the Network Independently
- REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65: Protect the Doc View Against Markdown Injection
