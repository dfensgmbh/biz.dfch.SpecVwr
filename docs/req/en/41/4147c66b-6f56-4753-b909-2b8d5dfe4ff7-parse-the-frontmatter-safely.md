---
classification: null
created: '2026-12-26T19:33:13.159+01:00'
id: 4147c66b-6f56-4753-b909-2b8d5dfe4ff7
status: draft
type: req
updated: '2026-12-26T19:33:13.159+01:00'
version: 1.0.0
---

# Parse the Frontmatter Safely

SpecVwr MUST parse the frontmatter of a doc with a safe YAML schema that creates no custom types, and MUST NOT run any content of a doc as code.

## Description

The frontmatter of a doc is untrusted input: anyone who can change a doc in the repository controls it (element E1 of TXT 1d93c08a-effd-4bda-9277-385b80143147). A parser that knows custom YAML tags, or that changes objects of the program (for example prototype pollution), can run code with the rights of the user (threat T05). SpecVwr reads only a static set of fields (rule 1 of "A1 light", DEC d2b567df-ca4d-499b-b1c5-b9420659df25), and the dependency scan of the supply chain covers the parser (threat T11).

## Characteristics

1. Security

## Level

SRS

## Priority

10

## Tags

- security
- parsing

## Source

TXT 1d93c08a-effd-4bda-9277-385b80143147 (T05); QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0030 (product owner, 2026-12-25)

## Related Artifacts

### Requirements

- REQ e5afbfa8-8c8b-4a58-a047-e17275703744: Show a Warning for an Invalid Doc

### Decisions

- DEC d2b567df-ca4d-499b-b1c5-b9420659df25: How SpecVwr Reads the SpecMgr Docs
