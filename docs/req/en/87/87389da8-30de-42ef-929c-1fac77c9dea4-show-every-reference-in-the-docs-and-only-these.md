---
classification: null
created: '2026-12-16T12:47:20.582+01:00'
id: 87389da8-30de-42ef-929c-1fac77c9dea4
status: draft
type: req
updated: '2026-12-25T15:04:04.825+01:00'
version: 1.0.0
---

# Show Every Reference in the Docs and Only These

SpecVwr MUST show every reference to another doc that is in the docs, and MUST NOT show a reference that is not in the docs. A reference is a structured reference or a lower-case specmgr id (a UUID) in the free text (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994, QA 850d1d09-40af-480b-b716-33295a157159, 1.0010).

## Description

A structured reference is an entry in the lists of `## Related Artifacts`. The answers of the product owner to the cases of the test set define what else counts (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040 to 1.0080):

- A reference of a doc to itself is not shown (1.0060).
- A UUID in upper case or inside a word is not a reference; a link such as `.../<uuid>-slug.md` and a reference such as `REQ <uuid>:` are references (1.0070).
- A UUID in a fenced code block is a reference like any other (1.0080).
- In a typed reference (`<TYPE> <uuid>`, for example `REQ <uuid>`), a
  line break between the type and the UUID counts as a space when both
  are in the same paragraph or in the same list item, also on its
  indented continuation line. It does not count across a blank line, a
  heading, a table row, the start of the next list item, or the start or
  end of a fenced code block; there the UUID is an untyped reference
  (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020).
- A reference to an id that two docs have (not language variants of one doc) is shown with a warning and offers both docs (1.0040).
- A doc outside the folder layout is shown with a warning, and references to it resolve to it (1.0050).

The architect uses SpecVwr as the foundation of the architecture work and must be able to trust it completely: no glitches, no invented and no forgotten items. The tester needs the complete view (personas TXT 85c935ea-7d2f-422d-a057-5ed80e381a61, session of the project lead with the product owner on 2026-12-16).

This applies to the outgoing references of a doc and to the docs that refer to a doc (incoming references). A reference to a doc that does not exist is shown with a warning, not left out.

## Characteristics

1. Functional Suitability

## Level

SRS

## Priority

20

## Tags

- references
- completeness

## Source

TXT 85c935ea-7d2f-422d-a057-5ed80e381a61, personas of the architect and the tester (product owner, 2026-12-16); GitHub issue #33; text confirmed by the product owner on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0010)

## Related Artifacts

### Requirements

- REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994: Follow a Reference to the Referenced Doc
- REQ d3310bd9-8c77-48d1-9073-6b05127dfb62: Show the Docs That Refer to a Doc
- REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937: Show a Warning for a Missing Referenced Doc
- REQ e5afbfa8-8c8b-4a58-a047-e17275703744: Show a Warning for an Invalid Doc

### Goals

- GOL b81c9c0c-8f80-4265-b117-971533c5abb0: See the Relations Between Artifacts Quickly

## Notes

2026-12-25: the rule for a line break inside a typed reference is new. The docs are hard-wrapped, and 292 typed references in 54 docs of this repository have a line break between the type and the UUID (spike B, TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 9). The product owner decided that the line break counts as a space (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020) and, on the same day, the boundaries that it does not cross. specmgr 0.40.0 accepts only spaces, tabs and dashes between the type and the UUID, so it does not count these references as typed; the product owner accepts the difference. The cases `ref-linebreak` and `ref-linebreak-boundary` of the test set test the rule. GitHub issue #125.

2026-12-16: added from the personas (feature feat-33-complete-references-and-drift). The priority is a proposal; the product owner confirms it.

2026-12-17: the product owner agreed with the text that says "another doc" and "lower-case specmgr id", and confirmed the priority 20 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0010 and 1.0030; issue #33).

2026-12-20: the product owner decided in the review of PR #54: in the first version, only a UUID in the free text is a specmgr id; a FEAT id (`feat-<NNN>-<slug>`) in the free text is not a reference. The statement cites the full UUID of QA 850d1d09-40af-480b-b716-33295a157159 instead of the short form of the answer, so that the citation is itself a reference.
