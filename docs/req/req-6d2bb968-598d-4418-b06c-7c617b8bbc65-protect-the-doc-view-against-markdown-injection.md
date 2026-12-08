---
classification: null
created: '2026-12-08T11:22:43.457+01:00'
id: 6d2bb968-598d-4418-b06c-7c617b8bbc65
status: draft
type: req
updated: '2026-12-08T11:22:43.457+01:00'
version: 1.0.0
---

# Protect the Doc View Against Markdown Injection

SpecVwr MUST show the content of a doc so that the content cannot inject terminal control sequences or change the display outside the view of that doc.

## Description

The CISO named Markdown injection in the Markdown renderer of SpecVwr as the main risk (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0080). Examples: terminal control characters and escape sequences in the text, links that open without a user action, and the raw Markdown of a doc of an unknown type (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9). The threat model (task 17 of TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) lists the cases and the measures.

## Characteristics

1. Security

## Level

MUST

## Priority

10

## Tags

- security
- rendering

## Source

QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0080 (CISO, 2026-12-08)

## Related Artifacts

### Requirements

- REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9: Show a Doc of an Unknown Type as Unsupported
