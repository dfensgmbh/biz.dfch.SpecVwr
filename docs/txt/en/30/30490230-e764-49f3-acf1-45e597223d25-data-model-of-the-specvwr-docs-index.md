---
classification: null
created: '2026-12-18T17:09:43.116+01:00'
id: 30490230-e764-49f3-acf1-45e597223d25
status: draft
type: txt
updated: '2026-12-28T22:07:02.866+01:00'
version: 1.0.0
---

# Data Model of the SpecVwr Docs Index

<!-- Task 16 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK c1.5 to c1.7, c2.1), not task 16 of TSK 99136108. Feature feat-55-task-16-data-model, GitHub issue #55. Draft, reviewed by the project lead on 2026-12-18 and changed by the product owner on 2026-12-20; B1 chosen by the product owner on 2026-12-25. -->

Status: draft of 2026-12-18, reviewed by the project lead on 2026-12-18, changed by the product owner on 2026-12-20 (see Updates). The product owner chose B1 on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010; DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f); there was no session on 2026-12-21.

## Purpose

The docs index is what SpecVwr builds in memory from the docs folder when SpecVwr is opened: each time the user opens the SpecVwr view, also when OpenCode keeps the server part of SpecVwr loaded (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1; product owner, 2026-12-20, PR #67). In the first version there is no refresh: the refresh key (REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61) is in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020). The table, the search, the filters, the references and the warnings all read from it. The index is in memory only and is never written to the disk (decided by the product owner on 2026-12-07, task 12 of the project plan). This TXT describes the logical model once and its form for both variants of the index: B1 (own data structures in memory) and B2 (SQLite in memory). The scoring (task 14 of the project plan, TXT b048e07f-429c-4cbb-81f0-70080b62c52c) chose B1 (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f); the section of B2 stays as the variant that was not chosen, with the reason (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0010).

## Facts That Shape the Model

- A doc has the same UUID in all its language variants, so the UUID alone is not a key of a variant. The proof of concept with the UUID as primary key lost docs: B2 kept 2,987 of 3,285 (TXT 57546c95-4db4-4221-abaf-336607ce7b5e, Findings).
- The table shows one row per doc in the selected language, English by default; the language cell lists the languages of the doc; a missing language gives a warning, not a hidden row (REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0, DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd).
- Most references are UUIDs in the free text: 537 of 656 in the real folder, only 119 in `## Related Artifacts` (TXT d11e959d-9b19-4147-974f-eb2d8966d910). A UUID in the text is not always a doc: it can be in another repository, in a file that git ignores, or an example.
- The table shows the number of incoming and outgoing references of each doc (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd) and opens the docs that refer to a doc (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62). The references must be complete and correct (REQ 87389da8-30de-42ef-929c-1fac77c9dea4, feat-33, PR #54).
- A missing referenced doc gives a warning (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937); a reference to a type that SpecVwr does not support (ADR, FEAT, SYSRS) gives a neutral marker, not a warning (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f, DEC 29aeb2a0-ddf1-4011-a7d2-ff08f049259a). So SpecVwr also reads the id and the type of the docs of the unsupported types, but shows no row for them (decided by the project lead in the review of 2026-12-18).
- An invalid doc gives a warning and does not block the view (REQ e5afbfa8-8c8b-4a58-a047-e17275703744); a doc of an unknown type is shown as unsupported (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9). The supported types are in REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3.
- The marks and the filter for the docs that are new or changed since SpecVwr was opened (REQ 21b5b56d-04bb-4a39-b468-e4cb5933cd02, REQ c8844346-90d4-4dd7-a1bb-ee6b0c509b73) and the note when the docs on disk changed (REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d) are in Vnext, not in the first version (product owner, 2026-12-18, QA 9b4d0dec, 1.0020). The model of the first version has no data for them; see the section Vnext.
- The search looks in the values of all columns or of one column, finds a part of a word and ignores the case; in the first version it does not look in the body of a doc (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad).
- All docs are shown regardless of their classification (REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772).
- Size: up to 3,000 docs (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010); the real folder has 414 KiB, 4.6 KiB per doc on average, the largest doc 61,430 bytes (TXT d11e959d).

## Logical Model

```plantuml
@startuml
hide circle
skinparam linetype ortho

entity "Doc" as doc {
  * uuid : UUID <<key>>
  --
  * type : DocType
  * supported : boolean <<computed>>
}

entity "Variant" as variant {
  * path : string <<key>>
  --
  * uuid : UUID <<ref Doc>>
  * language : ISO 639-1
  status : string
  title : string
  created : timestamp
  updated : timestamp
  version : string
  classification : string
  body : text
}

entity "Reference" as ref {
  * sourcePath : string <<ref Variant>>
  * targetUuid : UUID
  * place : RelatedArtifacts | FreeText
  * line : integer
  * column : integer
}

entity "Finding" as finding {
  * path : string <<ref Variant>>
  * kind : FindingKind
  * cell : string
  * detail : string
  --
  * message : string
}

doc ||--|{ variant : "has 1..n"
variant ||--o{ ref : "refers (outgoing)"
ref }o..o| doc : "target, if it exists"
variant ||--o{ finding : "has"

note bottom of finding
  Reference and Finding are computed by SpecVwr.
  All other attributes without <<computed>> are read
  from the file that specmgr wrote; SpecVwr never
  changes them (DEC 55a9631b).
end note
@enduml
```

Rendered image (generated from the block above with `scripts/render-diagrams.sh`; do not edit it by hand, render it again after each change of the block):

![Logical data model of the SpecVwr docs index](../../../img/30490230-e764-49f3-acf1-45e597223d25-data-model-of-the-specvwr-docs-index.svg)

### Read From the Files or Computed

SpecVwr only reads the docs and never changes them (DEC 55a9631b-a606-4bcb-9c98-964b47fb3053, REQ c2f70569-d631-49ed-8d81-060b5e4334f4). The model has two kinds of data:

- Read from the files that specmgr wrote: the UUID, the type, the language (from the folder; `en`, the default language, for a doc outside the folder layout), the path, the frontmatter fields (status, created, updated, version, classification), the H1 title and the body.
- A date without quotes in the frontmatter (for example `created: 2026-12-07`, a date in YAML 1.1) is shown as specmgr shows it, as the date only (`2026-12-07`), not as a time in UTC. specmgr writes the dates with quotes, so only a doc that was edited by hand has such a value (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 8; decided by the project lead on 2026-12-26).
- Computed by SpecVwr when it reads the files: whether the type is supported, the references (see below), and the findings (the warnings). They exist only in memory.

What is a reference (REQ 87389da8-30de-42ef-929c-1fac77c9dea4; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040 to 1.0080; product owner, 2026-12-20, review of PR #54):

- An entry in the lists of `## Related Artifacts`, or a UUID in lower case in the free text, also in a link such as `.../<uuid>-slug.md` and in a fenced code block (1.0070, 1.0080).
- A typed reference is `<TYPE> <uuid>` (for example `REQ 87389da8-30de-42ef-929c-1fac77c9dea4`); every other UUID in lower case is an untyped reference; the entries of `## Related Artifacts` are typed references (rule 3 of "A1 light", product owner, 2026-12-20, review of PR #72; DEC d2b567df-ca4d-499b-b1c5-b9420659df25). Between the type and the UUID, a line break counts as a space inside one paragraph or one list item (also its indented continuation line), not across a blank line, a heading, a table row, the next list item or a code fence (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020; REQ 87389da8). The numbers in the table count typed and untyped references together.
- Not a reference: a UUID in upper case, a UUID inside a word (a letter or digit directly before or after it; a `-` after it does not count, so that a link such as `.../<uuid>-slug.md` is a reference, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0070), and a UUID of the doc itself (1.0060).
- Only a UUID is a specmgr id: a FEAT id (`feat-<NNN>-<slug>`) in the free text is not a reference in the first version. A FEAT has no UUID, so SpecVwr does not read FEAT documents; the neutral marker of REQ 8cc825b6 applies to the unsupported types with a UUID (for example ADR, SYSRS).

Duplicate ids and docs outside the folder layout (QA 1e1a7781, 1.0040 and 1.0050):

- Two different files with the same UUID and language (not language variants of one doc) are both kept and both shown, each with a finding "duplicate id"; a reference to this UUID offers both docs. Therefore the key of a Variant is its path, not the UUID and the language.
- A doc outside the folder layout is kept with the language `en`, shown with a finding "outside the folder layout" on its path, and references to it resolve to it.

### Entities

| Entity | Key | Content | Source |
|---|---|---|---|
| Doc | `uuid` | The logical doc: its type and whether SpecVwr supports the type. The type is the type of the EN variant, or of the first variant when there is no EN variant (decided by the project lead in the review of 2026-12-18, after the rule of DEC 47ea1248-18ba-4dc2-8bea-3ff50ca2addd that EN is the fallback). A variant whose type differs from the type of the EN variant of the same doc gets a finding "invalid doc" on the type cell (product owner, 2026-12-20, open question 4; confirmed on 2026-12-28, D1 of the review of PR #56: the list of problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 covers the checks of one file and does not revoke it; the REQ change is GitHub issue #156). Without an EN variant there is no such finding. The schema is checked by specmgr. A Doc of an unsupported type (ADR, FEAT, SYSRS) is kept without rows, only so that a reference to it gets the neutral marker. | REQ 12682c70, REQ 8cc825b6, REQ 76b86c66 |
| Variant | `path` (`uuid` + `language` is not unique: duplicate ids, 1.0040) | One file of a doc in one language: the path, the frontmatter fields, the H1 title and the body (read from the file; the body is kept for the doc view, so that the doc view and the table show the same state, decided by the project lead in the review of 2026-12-18; the search does not look in it). Whether a variant is valid is not stored: it is invalid when it has a finding "invalid doc" (decided by the project lead in the review of 2026-12-18). | TXT 57546c95 (key), REQ 7dceb03d, REQ e5afbfa8, REQ 80be3836 |
| Reference | `sourcePath` + `targetUuid` + `place` + `line` + `column` (the same UUID twice on one line gives two references) | One UUID in a variant, by the rules above, with the place (`## Related Artifacts` or free text). The target is a UUID, not a foreign key: it may be missing. | TXT d11e959d, REQ 87389da8, REQ 19241fc9 |
| Finding | `path` + `kind` + `cell` + `detail` (the detail tells two findings of the same kind in one cell apart, for example the UUID of each missing referenced doc) | A warning of a row: invalid doc, missing referenced doc, missing selected language, unknown type, duplicate id, outside the folder layout. The cell is mandatory, because each warning marks the cell with the problem (REQ e5afbfa8, REQ 19241fc9): the field that is wrong, the reference cell, the language cell or the type cell (decided by the project lead in the review of 2026-12-18). | REQ e5afbfa8, REQ 19241fc9, REQ 7dceb03d, REQ 76b86c66, DEC f2633a37-873f-4ed7-b7d6-eb3d68986061 |

An unsupported format version (`version`) is a finding "invalid doc" on the version cell of the variant, not an error of the setup; SpecVwr keeps the supported format versions for each type (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030; REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd).

Derived, not stored: whether a variant is valid, the outgoing and incoming references of a doc, their numbers in the table, the row of a doc in the selected language (rule of DEC 47ea1248), and the marker of a reference (doc exists, missing, unsupported type).

## Server Part and TUI Part

The server part reads the docs and builds the index. It sends all rows of the selected language to the TUI part once, through the RPC; the TUI part searches, filters, sorts and pages them and needs no call to the server part for each page (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0040). The search of the first version does not look in the body of a doc (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad), so the rows hold all that the TUI part needs for the table.

## B1: Own Data Structures in Memory

- `docs: Map<uuid, Doc>`, `variants: Map<path, Variant>` and `byId: Map<"uuid|language", Variant[]>` (more than one entry is a duplicate id).
- `outgoing: Map<path, Reference[]>` and `incoming: Map<targetUuid, Reference[]>`, both built in one pass when the docs are read; the proof of concept built the index with incoming references in 10 ms on Windows and 4 ms in WSL 2 (3,285 docs, TXT 57546c95).
- `findings: Map<path, Finding[]>`.
- Search: in the TUI part, over the rows of the selected language that the server part sent (see "Server Part and TUI Part"); in the values of the columns only, not in the body (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad). The lower-case values are stored once per row; the proof of concept converted them for each query (TXT 57546c95, Limits). The conversion must also fold the case of umlauts (for example Ä to ä), because docs can be in German; `toLowerCase` of JavaScript does this, a fold of ASCII letters only does not.
- Integrity is the task of the code: one builder fills all maps from one read, and the tests of the edge cases of feat-8 check that no reference or finding points to a variant that is not in the index.

## B2: SQLite in Memory (Not Chosen)

Not chosen (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f; QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010): B2 meets the search of REQ 80be3836-6781-4659-b3c1-d66bb3f51cad only with extra work or an unchecked feature (see "Risk of B2 for the search" below), and it depends on `bun:sqlite`, a detail of the runtime of OpenCode that the plugin API does not promise. B1 got 4.61 points, B2 2.88. The section stays as the variant that was not chosen.

A normalised schema in `bun:sqlite` (`:memory:`), built in one transaction when SpecVwr is opened; no migration is needed, because the schema is built again each time (task 16 of the project plan).

- `doc(uuid PRIMARY KEY, type NOT NULL, supported NOT NULL)`
- `variant(path PRIMARY KEY, uuid NOT NULL REFERENCES doc(uuid), language NOT NULL, status, title, created, updated, version, classification, body)`; an index (not unique) on `(uuid, language)`, because two files can have the same id (1.0040).
- `reference(source_path NOT NULL REFERENCES variant(path), target_uuid NOT NULL, place NOT NULL, line NOT NULL, column NOT NULL, PRIMARY KEY (source_path, target_uuid, place, line, column))`; `target_uuid` has no foreign key, because a target may be missing; an index on `target_uuid` for the incoming references.
- `finding(path NOT NULL REFERENCES variant(path), kind NOT NULL, cell NOT NULL, detail NOT NULL, message NOT NULL, PRIMARY KEY (path, kind, cell, detail))`
- `PRAGMA foreign_keys = ON`; after the import, a check that the number of variants equals the number of files read (the loss of the proof of concept would then fail at once).

Import when SpecVwr is opened (proposal for B2; B1 fills its maps in the same order):

1. Walk the docs folder once and read each file of a supported or unsupported type with a UUID; a file that cannot be parsed is still a variant with what can be read and a finding "invalid doc" (REQ e5afbfa8).
2. In one transaction: insert all docs and variants; a file outside the folder layout gets the language `en` and a finding "outside the folder layout"; then find the duplicate ids with the index on `(uuid, language)` and add a finding "duplicate id" to each of them.
3. Extract the references of each variant by the rules above and insert them; then add a finding "missing referenced doc" for each target that is not in `doc` (one finding per target, `detail` = the target UUID).
4. Add the findings "missing selected language" and "unknown type"; commit; check the count of variants.
- Search: in the values of the columns only (REQ 80be3836); no full-text index on the body.

Risk of B2 for the search (criterion K2 of the scoring, TXT b048e07f-429c-4cbb-81f0-70080b62c52c): the search must find a part of a word ("conf" finds "Configuration", also "figur" inside it) and ignore the case (REQ 80be3836). FTS5 with its default tokenizer finds whole words and the start of a word only. FTS5 with the `trigram` tokenizer finds parts of words but needs SQLite 3.34 or later; not checked in `bun:sqlite`. `LIKE '%…%'` finds parts of words, but SQLite ignores the case only for ASCII letters, not for umlauts. B2 needs one of these with a check, or the case folding in the code as in B1.

The proof of concept built the B2 index with FTS5 in 177 ms on Windows and 92 ms in WSL 2; `bun:sqlite` works only because OpenCode 2.5.1 runs plugins in Bun, a platform risk (criterion K4 of the scoring, TXT 57546c95). The searches of the proof of concept looked in the title and the body, not in the columns, so their times give only the order of magnitude for the search of REQ 80be3836.

## Open Questions for the Product Owner

Answered by the product owner on 2026-12-20 in the review of PR #56. The choice of B1 or B2 (task 14 of the project plan) was answered on 2026-12-25 in writing: B1 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030 and 1.0010).

1. Do the numbers ← and → in the table count each referring doc once, or each reference (a doc can name the same UUID several times)? Proposal: each doc once. Answer: each doc once; the detail view can list every place of a reference.
2. Do the references of a doc count for all its language variants together, or only for the variant in the selected language? Proposal: the variant that the row shows. Answer: the variant that the row shows, because a reference that is only in another language variant is not in the text that the user sees (REQ 87389da8).
3. Which date shows "the date of the last change" in line 2 of the table (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd): the `updated` field or the date of the file? Proposal (decided by the project lead in the review of 2026-12-18): the `updated` field that specmgr wrote, because git changes the date of a file at each checkout. (What "changed" means for the filter of new and changed docs is a question for Vnext, see the section Vnext.) Answer: the `updated` field.
4. Does the product owner accept the decisions of the project lead in the review of 2026-12-18: a doc of an unsupported type with a UUID is read without a row, only for the neutral marker of REQ 8cc825b6; the type of a doc is the type of its EN variant, else of its first variant, and a variant with another type gets a finding "invalid doc"? Answer: yes, both. Confirmed by the product owner on 2026-12-28 (D1 of the review of PR #56): the finding "invalid doc" for a variant with another type than the EN variant stays; the list of problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 covers the checks of one file and does not revoke it (see Entities, Doc; the change of 2026-12-26 is taken back).
5. Does a doc outside the folder layout get the language `en` (the default language), with a finding "outside the folder layout"? Proposed by the product owner on 2026-12-20 for 1.0050. Answer: yes; when the doc is moved into the layout, its language comes from the folder.

## Vnext

Not in the first version (product owner, 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020): the refresh key (REQ 7a88b78e), the marks and the filter of new and changed docs (REQ 21b5b56d, REQ c8844346) and the note when the docs on disk changed (REQ d86aa7cc), all with the tag `vnext` (DEC 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9; product owner, 2026-12-20). Kept from the review of the project lead on 2026-12-18 for Vnext: Variant gets two computed fingerprints, a hash of the content of the file at the first read and at the last read; a doc is new or changed when they differ or the first is missing, so that every change counts, also a change by hand that does not set `updated`. The refresh builds the index again and keeps the fingerprints of the first read. Whether the event `filesystem.changed` of OpenCode can be used is checked in Vnext.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-28 21:06:46.000Z - A variant with another type is an invalid doc

Decided by the product owner on 2026-12-28 (D1 of the review of PR #56): a variant whose type differs from the type of the EN variant of the same doc gets the finding "invalid doc" on the type cell, as he accepted on 2026-12-20 (open question 4). The list of problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 covers the checks of one file and does not revoke it. The change of 2026-12-26 (no finding) is taken back in Entities (Doc) and in open question 4. The REQ change and the test case are GitHub issue #156.

### 2026-12-28 18:40:20.000Z - A UUID inside a word

The rule "inside a word" named a `-` directly before or after the UUID, so a link such as `.../<uuid>-slug.md` would not be a reference. That contradicts the answer of the product owner, which says that the rule must still count such links (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0070). The rule now names a letter or digit; the reader of the server part (feat-153) and the test set of feat-8 follow it (decided by the project lead on 2026-12-28).

### 2026-12-26 18:01:01.000Z - Server part and TUI part; format version

After the comment of the product owner on PR #56 (2026-12-25) on his answers 1.0030 and 1.0040 (QA 04c20099-b200-46ad-a919-2e82f8b10f70): a new section says that the server part sends all rows of the selected language once and the TUI part searches, filters, sorts and pages them; the search of B1 runs in the TUI part. An unsupported format version is a finding "invalid doc" on the version cell, with the supported versions for each type (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd).

### 2026-12-26 17:45:05.000Z - B1 chosen; typed references, type and date

After the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0030, 1.0010 and 1.0020) and with the decisions of the project lead of 2026-12-26:

- B1 is chosen (DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f); the section of B2 is marked "not chosen" and gives the reason.
- The rules of a reference have the typed reference of "A1 light" (rule 3, review of PR #72) and the line break between the type and the UUID (1.0020).
- A variant with another type than the EN variant gets no finding any more, because the list of problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 (review of PR #72, later than the answer to open question 4) does not have it.
- A date without quotes in the frontmatter is shown as specmgr shows it, as the date only (spike B, finding 8).

The diagram is unchanged.

### 2026-12-20 15:05:00.000Z - Changed by the product owner before the session

The product owner reviewed PR #56 and changed the model himself, after his answers of 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040 to 1.0080) and his decision of 2026-12-20 in the review of PR #54 (only a UUID is a specmgr id):

- The key of a Variant is its path, so that two files with the same UUID and language are both kept and shown with a finding "duplicate id" (1.0040); before, B2 failed on the primary key and B1 lost the first file.
- A doc outside the folder layout gets the language `en` and a finding "outside the folder layout" (1.0050).
- The rules of a reference are written down (1.0060 to 1.0080; UUID only, no FEAT id); a Reference has a column, so that the same UUID twice on one line counts twice.
- A Finding has a detail in its key, so that two missing referenced docs of one doc give two findings.
- B2 has a proposal for the import when SpecVwr is opened.
- Open question 4 (a UUID in a code block) is answered by 1.0080 and removed; the Vnext REQs have the tag `vnext` (DEC 31b07d53).
- The product owner answered the open questions 1 to 3 as proposed, accepted the decisions of the project lead of 2026-12-18 (question 4) and the language `en` for a doc outside the folder layout (question 5). Only B1 or B2 stays for the session.

Diagram rendered again.

### 2026-12-18 19:55:00.000Z - First version without Vnext

After the meeting of 2026-12-18 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020): the refresh key and the marks, the filter and the note for new and changed docs are in Vnext. The model of the first version has no fingerprints; the index is built when SpecVwr is opened. The fingerprint design of the review moved to the new section Vnext. Open question 3 is now only about the date in the table. Diagram rendered again.

### 2026-12-18 16:50:00.000Z - Reviewed by the project lead

The project lead reviewed the draft section by section and decided:

- SpecVwr also reads the id and the type of unsupported docs, but shows no row for them.
- `valid` is removed; a variant is invalid when it has a finding "invalid doc".
- The cell of a finding is mandatory.
- The type of a doc is the type of the EN variant; another type in a variant is a finding.
- Attributes are marked as read from the file (written by specmgr, never changed) or computed by SpecVwr.
- The search looks only in the columns (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad); the body is kept for the doc view.
- No FTS5 on the body; the search of B2 is recorded as a risk for the scoring.
- The filter of changed docs uses a hash; the date in the table is the `updated` field.

### 2026-12-18 16:10:00.000Z - Draft created

Draft for task 16 of the project plan, for the review of the project lead and the session of 2026-12-21 (feature feat-55-task-16-data-model, issue #55), requested by Irene on 2026-12-18.
