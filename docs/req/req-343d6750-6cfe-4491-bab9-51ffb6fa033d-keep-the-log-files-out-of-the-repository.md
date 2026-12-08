---
classification: null
created: '2026-12-08T11:22:44.156+01:00'
id: 343d6750-6cfe-4491-bab9-51ffb6fa033d
status: draft
type: req
updated: '2026-12-08T11:22:56.270+01:00'
version: 1.0.0
---

# Keep the Log Files Out of the Repository

The log files of SpecVwr MUST have names that one `.gitignore` entry matches, and the user guide MUST name this entry, so that log files with sensitive data are not pushed to a repository.

## Description

The CISO confirmed after the meeting of 2026-12-08 that a `.gitignore` entry prevents that log files with sensitive data are pushed to a repository (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060). This is needed because the logs go to the current working directory when no log folder is set (REQ 83ba66d1-a64a-4537-96b7-93f862930d1b).

## Characteristics

1. Security

## Level

MUST

## Priority

10

## Tags

- logging
- security

## Source

QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060 (CISO, 2026-12-08; clarified by Irene with the CISO)

## Related Artifacts

### Requirements

- REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0: Write the Logs With OpenTelemetry
