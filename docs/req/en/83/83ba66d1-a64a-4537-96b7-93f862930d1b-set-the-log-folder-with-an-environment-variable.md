---
classification: null
created: '2026-12-08T11:22:43.262+01:00'
id: 83ba66d1-a64a-4537-96b7-93f862930d1b
status: draft
type: req
updated: '2026-12-26T19:08:45.833+01:00'
version: 1.0.0
---

# Set the Log Folder With an Environment Variable

SpecVwr MUST write the local log file to the folder that an environment variable sets, and to the current working directory when the variable is not set.

## Description

Decided by the CISO in the meeting of 2026-12-08 (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060). The current working directory is often the folder of a project in a git repository; REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d makes sure that the log files are not pushed.

The variable (`SPECVWR_LOG_DIR`) comes only from the environment of the process or the configuration of the user, never from a `.env` file in the repository, so that a changed repository cannot make SpecVwr write to another folder; SpecVwr writes only its own log files and never overwrites a file that it did not create (product owner, 2026-12-20, review of PR #46; threat T18 of TXT 1d93c08a-effd-4bda-9277-385b80143147).

## Characteristics

1. Flexibility

## Level

SRS

## Priority

20

## Tags

- logging

## Source

QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0060 (CISO, 2026-12-08)

## Related Artifacts

### Requirements

- REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0: Write the Logs With OpenTelemetry

## Notes

Open: the name of the environment variable; to be decided in the concept (task 19 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3).

2026-12-26: the source of the variable (T18) is added from the threat model (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0030). The threat model and QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 6.0010 use the name `SPECVWR_LOG_DIR`; the concept confirms it.
