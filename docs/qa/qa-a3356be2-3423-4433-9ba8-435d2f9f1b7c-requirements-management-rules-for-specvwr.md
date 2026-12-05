---
classification: null
created: '2026-11-30T20:12:13.690+01:00'
id: a3356be2-3423-4433-9ba8-435d2f9f1b7c
status: cancelled
type: qa
updated: '2026-12-05T18:29:48.437+01:00'
version: 1.0.0
---

# Requirements Management Rules for SpecVwr

## General

### Introduction

This QA prepares the rules for managing the goals, requirements and use
cases of SpecVwr (competency a1.7: version, identifier, description,
author, source, criticality, priority and status of each requirement).

Interviewer: Irene Hofstetter. Interviewee: the specmgr maintainer
(architect). Date: TODO.

specmgr already gives most attributes. The questions ask how SpecVwr uses
them and what is missing. Each question has a suggestion; the maintainer
accepts it or gives a different answer. The answers become a decision (DEC)
or a procedure (SOP) for requirements management, and the existing GOL,
REQ and UC artifacts are updated to match.

### Raw Requirements

Attributes that specmgr gives today:

- Frontmatter of all types: `id` (UUID), `status`, `created`, `updated`,
  `classification`, `version` (the version of the document format, NOT the
  version of the document; QA 850d1d09-40af-480b-b716-33295a157159,
  3.0020).
- REQ body: statement, Description, Characteristics (ISO/IEC 25010:2023),
  Level (RFC 2119: MUST, SHOULD, MUST NOT, SHOULD NOT, MAY), Priority
  (0 to 99, lower is higher), Tags, Source, Related Artifacts (REQ, DEC,
  GOL, RSK), More Information, Notes.
- GOL body: statement, Description, Priority, Tags, Source, Related
  Artifacts.
- UC body: Cockburn template, including Priority as free text.
- VCR: acceptance criteria for one REQ or UC (DTAIS methods).

Not given by specmgr: an author field, a version number of the document,
a criticality field.

Handbook text for a1.7: "Sie definieren die Eigenschaften für die
Verwaltung der einzelnen Projektziele und -anforderungen (z.B.
Versionierung, Identifikator zur Referenzierbarkeit, Beschreibung, Autor,
Quelle, Kritikalität, Priorität)."

## Elicitation Context

<!-- Audience: M. Identifier. -->

> **0.0010**: The identifier of each artifact is its UUID. Is the UUID
> enough, or do we also need a short ID for discussions (for example
> REQ-001)? Suggestion: the UUID only; in discussions we use the title,
> and SpecVwr can copy the UUID.

TODO: answer pending

<!-- Audience: M. Version. -->

> **0.0020**: The field `version` is the version of the document format,
> not of the document. How do we version a requirement? Suggestion: Git
> history plus the field `updated`; a change to an accepted requirement
> goes through a pull request.

TODO: answer pending

<!-- Audience: M. Author. -->

> **0.0030**: specmgr has no author field. Where do we record the author of
> a requirement? Suggestion: the Git author of the commit; the person who
> asked for the requirement is in Source.

TODO: answer pending

<!-- Audience: M. Source. -->

> **0.0040**: Is this format for Source correct:
> `QA uuid, question numbers (role)`, for example "QA 850d1d09-…, 1.0020
> (business analyst)"? Suggestion: yes; roles instead of names.

TODO: answer pending

<!-- Audience: M. Priority. -->

> **0.0050**: What does the Priority (0 to 99) mean for SpecVwr, and who
> sets it? Suggestion: 0 to 9 = needed for the deadline and for the
> acceptance; 10 to 29 = core functions of the first version; 30 to 49 =
> first version if time permits; 50 and higher = later versions. The
> maintainer sets the priority.

TODO: answer pending

<!-- Audience: M. Criticality. -->

> **0.0060**: How do we show the criticality of a requirement (the damage
> if it is not met)? Suggestion: the Level (MUST, SHOULD, MAY) gives the
> obligation; criticality is a tag (`criticality:high`, `medium`, `low`),
> and high criticality needs a risk (RSK).

TODO: answer pending

<!-- Audience: M. Status. -->

> **0.0070**: Which statuses do requirements go through, and who can set
> each status? Suggestion: draft (written by the developer), then proposed
> (ready for review), then accepted (after the review by the maintainer);
> rejected or deprecated when they are no longer valid.

TODO: answer pending

<!-- Audience: M. Classification. -->

> **0.0080**: Do the SpecVwr artifacts need a classification? Suggestion:
> no; the SpecVwr artifacts contain no classified information, so
> `classification` stays empty.

TODO: answer pending

<!-- Audience: M. Classification of the requirements by type (Kano). -->

> **0.0090**: Do we classify the requirements, for example with the Kano
> model (basic, performance, excitement)? Suggestion: yes, as a tag
> (`kano:basic`, `kano:performance`, `kano:excitement`), so that the
> priorities can be checked against it.

TODO: answer pending

<!-- Audience: M. Tags. -->

> **0.0100**: Do we use a fixed list of tags? Suggestion: a short fixed
> list for the functional areas (table, search, filter, sort, references,
> artifact-view, languages, warnings, performance, security, platform,
> delivery, process) plus the criticality and Kano tags.

TODO: answer pending

<!-- Audience: M. Traceability. -->

> **0.0110**: Which links must each artifact have? Suggestion: each REQ
> refers to at least one GOL or DEC; each UC names its REQs; each REQ
> with priority below 30 gets a VCR before the acceptance. The CI
> traceability gate (QA 850d1d09-…, 7.0010) checks this.

TODO: answer pending

<!-- Audience: M. Changes. -->

> **0.0120**: How are accepted requirements changed? Suggestion: a change
> goes through a pull request with the review of the maintainer; the
> reason goes into the Notes of the requirement; a change to a DEC needs
> the review of the code owner (AGENTS.md).

TODO: answer pending

## Functional Suitability

## Performance Efficiency

## Compatibility

## Interaction Capability

## Reliability

## Security

## Maintainability

## Flexibility

## Safety

## More Information

2026-12-05: cancelled by Irene Hofstetter before the interview. The specmgr
templates and schemas already define most attributes: the UUID as
identifier, `version` as format version (the history is in Git), Source,
the status values, Level (RFC 2119), and the priority scale 0 to 99 for REQ
and GOL (lower number is higher priority; UC priority is free text; RSK has
probability and impact instead, which covers the criticality; DEC has no
priority). The rules for changes are in AGENTS.md. The only open question
for the maintainer, the meaning of the priority ranges, moved to QA
850d1d09-40af-480b-b716-33295a157159, 0.0063. The maintainer gives the go
for the status `accepted`. The project conventions (tags, Kano, links) go
into a DEC or SOP that Irene writes (task 41 of the project plan TSK
f7468942-1f7e-4f56-ae74-a143c498b8e3).
