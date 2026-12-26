---
classification: null
created: '2026-12-08T11:22:43.457+01:00'
id: 6d2bb968-598d-4418-b06c-7c617b8bbc65
status: draft
type: req
updated: '2026-12-26T19:08:27.267+01:00'
version: 1.0.0
---

# Protect the Doc View Against Markdown Injection

SpecVwr MUST show the content of a doc, in the table and in the doc view, so that the content cannot inject terminal control sequences or change the display outside the view of that doc.

## Description

The CISO named Markdown injection in the Markdown renderer of SpecVwr as the main risk (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0080). Examples: terminal control characters and escape sequences in the text, links that open without a user action, and the raw Markdown of a doc of an unknown type (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9). The threat model (TXT 1d93c08a-effd-4bda-9277-385b80143147, task 17 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3) lists the cases and the measures:

- SpecVwr cleans each value before it shows it, in the table cells and in the doc view: it removes CSI and OSC sequences, C0 and C1 control characters, and bidi and zero-width characters (T01, T02).
- A value that SpecVwr changed has a mark (the proof of concept uses `!`).
- SpecVwr shows links as text and never opens them itself; OSC 8 links are removed (T03).
- The raw Markdown of a doc of an unknown type goes through the same cleaning (T04).
- SpecVwr never loads a remote resource: images and diagrams are shown as text, and a URL is not opened (T20; REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4).
- Error messages go through the same cleaning, because they can contain doc content (T22).

## Characteristics

1. Security

## Level

SRS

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
- REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4: Keep All Data on the Local Computer

## Notes

2026-12-26: the measures of the threat model are added (TXT 1d93c08a-effd-4bda-9277-385b80143147, T01 to T04, T20, T22; product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0030); the statement names the table. The project lead chose this REQ for T20 and T22, not REQ 3667bb3a (6.0030 left the choice to her). Without A3 (Vnext), there is no output of `specmgr lint` to clean (6.0020).
