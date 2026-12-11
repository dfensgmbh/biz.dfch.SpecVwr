---
classification: null
created: '2026-11-30T20:01:58.089+01:00'
id: 47ea1248-18ba-4dc2-8bea-3ff50ca2addd
status: accepted
type: dec
updated: '2026-12-11T12:32:55.506+01:00'
version: 1.0.0
---

# Show One Row per Artifact in the Selected Language

## Context and Problem Statement

specmgr docs can have translations (for example in `docs/req/de/`). The
maintainer wants the user to see only the docs of one selected language
(QA 3.0040). The client wants a list of the artifacts in all languages
(QA 3.0041). How must the table show the language variants?

## Decision Drivers

- The default language is EN (QA 3.0040).
- The user must see which other languages are available for each doc
  (QA 3.0040, 3.0041).
- The table must stay clear with some thousand docs (QA 2.0010).

## Considered Options

One row per artifact in the selected language; one row per language
variant.

## Decision Outcome

The table shows one row per artifact, in the selected language (default
EN). When an artifact exists in more than one language, the language cell
shows all additional languages, and each one opens that language variant.

### Consequences

- The number of rows does not grow with the number of languages.
- SpecVwr must find the language variants of each artifact. The variants
  of an artifact have the same UUID; each language has its own folder,
  also English, with a shard folder named by the first two characters of
  the UUID (specmgr 0.39.0: `docs/{type}/{language}/{id[:2]}/{id}-{slug}.md`,
  for example `docs/req/en/12/` and `docs/req/de/12/`).
- When an artifact does not exist in the selected language (for example
  only in DE), the row shows the artifact in its own language with a
  warning that the selected language is missing; the row is not hidden.
- The language cell shows only the languages in which the artifact
  exists; selecting a language opens that variant, so the table has no
  separate link column.
- A reference cell opens the variant in the selected language; when that
  variant does not exist, it opens the EN variant. When the referenced
  doc exists in neither language (for example only in DE), it opens the
  doc in its own language (the same rule as for the rows).

### Confirmation

Decision of 2026-11-29 that merges the answers 3.0040 and 3.0041.

## Roles and Responsibilities

### Accountable

The specmgr maintainer (architect).

### Responsible

- Irene Hofstetter (developer)

### Consulted

- The client (key user)

### Informed

- The users of SpecVwr (business analysts, architects, testers)

## Tags

- goal-conflict
- user-interface
- languages

## Source

QA 850d1d09-40af-480b-b716-33295a157159 (3.0040, 3.0041), decision of 2026-11-29.

## Pros and Cons

### Option 1: One row per artifact in the selected language

Pro: a clear table; all languages are visible and can be opened. Con: the
variants of other languages are one step away (the user selects the
language cell).

### Option 2: One row per language variant

Pro: all variants are directly in the table. Con: the table grows with
each language; the same artifact appears several times.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-11 11:40:00.000Z - Warning instead of a marker

The product owner decided after the mockup in QA
a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (1.0060): a missing selected
language is shown as a warning, not as a marker; the language cell shows
only the existing languages and opens the variants; there is no link
column. The decision itself (one row per artifact in the selected
language) is unchanged.

### 2026-12-10 07:00:00.000Z - Folder layout of specmgr 0.39.0

specmgr 0.39.0 keeps every language, also English, in its own folder with
a shard folder per UUID prefix (`docs/{type}/{language}/{id[:2]}/`). The
Decision Outcome now names this layout. The decision itself does not
change.

### 2026-12-07 14:00:00.000Z - Reference to a doc in neither language

Changed after the second review of the product owner (PR #1): a
reference to a doc that exists in neither the selected language nor EN
opens the doc in its own language. "One click away" is now "one step
away" (keyboard only, REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7).

### 2026-12-07 10:30:00.000Z - Missing language, matching, references

Changed after the review of the product owner (PR #1): how variants are
matched, what a row shows when the selected language is missing, and
where a reference cell leads.

### 2026-12-06 12:00:00.000Z - Accepted

Accepted by the product owner (the maintainer) in the meeting of
2026-12-06 (QA 850d1d09-40af-480b-b716-33295a157159, 0.0130). The
language cell stays MUST (0.0062).

### 2026-11-30 19:00:00.000Z - Created

Recorded from the decision of 2026-11-29 in QA
850d1d09-40af-480b-b716-33295a157159.
