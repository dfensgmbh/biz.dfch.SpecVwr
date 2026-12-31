---
classification: null
created: '2026-12-12T21:18:43.321+01:00'
id: 8271c906-b305-45b9-b7a2-2447efb8f8d5
status: draft
type: txt
updated: '2026-12-27T16:42:40.933+01:00'
version: 1.0.0
---

# Sequence Diagrams of the SpecVwr Use Cases

<!-- One PlantUML sequence diagram for each UC, made from the specmgr skeleton (get_uc_sequence_skeleton) with the UNATTRIBUTED lines attributed as in the specmgr example. Rendered locally to docs/img/ with scripts/render-diagrams.sh. When a UC changes, make the skeleton again and update its diagram. -->

## UC 88392659: Browse the Docs in the Table

UC 88392659-e2a7-4aff-9071-ebc40d7dbafb.

```plantuml
@startuml Browse the Docs in the Table

actor "The user" as p1
actor "OpenCode v2" as p2
actor "File system" as p3
participant SpecVwr

note left of p1
  The current OpenCode 2 version runs in a terminal of at least 113 columns and 19 rows, with the SpecVwr plugin installed (REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ a01a22dc-2a00-4301-b8ce-287302ffc76a).
  The project has a SpecMgr docs folder (SPECMGR_DOCS_DIR or docs).
end note

p1 -> SpecVwr: The user wants to see all the SpecMgr docs of the project.
p1 -> p2: The user enters the command in OpenCode v2 to open SpecVwr (REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90).
p2 -> SpecVwr: OpenCode v2 starts SpecVwr.
SpecVwr -> p3: SpecVwr gets the docs folder from SPECMGR_DOCS_DIR in the .env file in the file system, or uses docs.
alt The .env file exists but cannot be read
SpecVwr -> SpecVwr: SpecVwr shows an error that names the .env file.
note right
  The use case ends.
end note
end
SpecVwr -> p3: SpecVwr reads the docs in the docs folder in the file system, except ADR, FEAT and SYSRS.
alt A doc is not valid
SpecVwr -> SpecVwr: SpecVwr shows the row of the doc with a warning, highlighted in colour.
note right
  Continue with step 5.
end note
end
alt The docs folder does not exist
SpecVwr -> SpecVwr: SpecVwr shows an error with the folder that it looked for.
note right
  The use case ends.
end note
end
alt A doc has a type that SpecVwr does not know
SpecVwr -> SpecVwr: SpecVwr shows the row of the doc with its frontmatter (without the field classification) and its raw Markdown, marked “unsupported type”.
note right
  Continue with step 5.
end note
end
alt A doc has a format version that SpecVwr does not support
SpecVwr -> SpecVwr: SpecVwr shows the row of the doc with a warning that names the format version that it found.
note right
  Continue with step 5.
end note
end
alt The docs folder has no docs
SpecVwr -> SpecVwr: SpecVwr shows an empty table with a note that the docs folder has no docs (REQ f01dad12-61b1-4ffd-a50f-c6f511188409).
note right
  The use case ends.
end note
end
SpecVwr -> SpecVwr: SpecVwr shows the first page of the table: one row per doc in the selected language (default English). Each row has two lines and a language cell with the languages of the doc (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0). SpecVwr shows the page number with the number of pages (for example “page 1 of 12”) and the number of docs in the table (for example “1,250 of 1,250 docs”; after a search or a filter, “42 of 1,250 docs”) (REQ f37bc57a-0585-42ef-aab2-69d1e418fb58, REQ 303c5812-5deb-487f-8a98-6f8bbbab7694).
alt A doc does not exist in the selected language
SpecVwr -> SpecVwr: SpecVwr shows the row in the language of the doc with a warning that the selected language is missing, and does not hide the row.
note right
  Continue with step 6.
end note
end
p1 -> SpecVwr: The user goes to the next page.
alt The user goes back to the previous page
SpecVwr -> SpecVwr: SpecVwr shows the previous page with the page number.
note right
  Continue with step 6.
end note
end
SpecVwr -> SpecVwr: SpecVwr shows the next page.

note left of p1
  SpecVwr shows the first page of the table with one row per doc in the selected language.
  The user can go to each next page and back to the previous page.
  SpecVwr shows the page number with the number of pages and the number of docs in the table.
end note
note left of p1
  SpecVwr shows an error that explains why it cannot show the docs (for example, no docs folder).
end note
@enduml
```

![Sequence diagram: Browse the Docs in the Table](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-1.svg)

## UC 54fc7288: Find Docs With Search, Filter and Sort

UC 54fc7288-f870-4b0d-93dc-a4c200f35429.

```plantuml
@startuml Find Docs With Search, Filter and Sort

actor "The user" as p1
participant SpecVwr

note left of p1
  SpecVwr shows the table (Browse the Docs in the Table).
end note

p1 -> SpecVwr: The user wants to find the docs for a task.
p1 -> SpecVwr: The user sets a filter on a column: select values from a list, “contains a text”, or a date range.
SpecVwr -> SpecVwr: SpecVwr shows the first page of the docs that match the filter.
p1 -> SpecVwr: The user sets a filter on a second column.
SpecVwr -> SpecVwr: SpecVwr shows the first page of the docs that match both filters.
p1 -> SpecVwr: The user searches for a text, or a part of a word, in the values of all columns or of one column (not in the body of a doc); upper and lower case do not matter.
SpecVwr -> SpecVwr: SpecVwr shows the matching docs with the number of docs (for example “42 of 1,250 docs”) and highlights the hits.
alt No doc matches
SpecVwr -> SpecVwr: SpecVwr shows that no doc matches.
p1 -> SpecVwr: The user removes or changes a filter or the search.
note right
  Continue with step 2.
end note
end
p1 -> SpecVwr: The user sorts the table by one column.
SpecVwr -> SpecVwr: SpecVwr shows the first page in the new order.

note left of p1
  The table shows only the docs that match all filters and the search, in the selected sort order, and the search hits are highlighted.
end note
note left of p1
  The table shows that no doc matches, and the user can remove the filters.
end note
@enduml
```

![Sequence diagram: Find Docs With Search, Filter and Sort](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-2.svg)

## UC a16bd780: Read a Doc

UC a16bd780-5710-4082-b4c7-68b71c4075d0.

```plantuml
@startuml Read a Doc

actor "The user" as p1
actor "Operating system clipboard" as p2
participant SpecVwr

note left of p1
  SpecVwr shows the table with the doc.
end note

p1 -> SpecVwr: The user wants to read a doc.
p1 -> SpecVwr: The user selects a doc in the table and opens it.
SpecVwr -> SpecVwr: SpecVwr shows the formatted frontmatter (without the field classification), the title and the formatted Markdown body.
alt The user wants the UUID of the doc
p1 -> SpecVwr: The user copies the UUID.
SpecVwr -> p2: SpecVwr puts the UUID on the operating system clipboard and confirms it.
note right
  Continue with step 3.
end note
end
alt The user wants another language of the doc
p1 -> SpecVwr: The user selects another language in which the doc exists (REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0).
SpecVwr -> SpecVwr: SpecVwr shows that language variant of the doc.
note right
  Continue with step 3.
end note
end
alt The doc is not valid
SpecVwr -> SpecVwr: SpecVwr shows the doc as far as it can, with a warning highlighted in colour.
note right
  Continue with step 3.
end note
end
alt The user copies the UUID, but the copy to the clipboard is not possible (for example in a terminal over SSH)
SpecVwr -> p1: SpecVwr shows the UUID so that the user can select and copy it.
note right
  Continue with step 3.
end note
end
p1 -> SpecVwr: The user scrolls through the doc.
p1 -> SpecVwr: The user closes the doc.
SpecVwr -> SpecVwr: SpecVwr shows the table again at the same position.

note left of p1
  SpecVwr shows the formatted frontmatter (without the field classification), the title and the formatted body of the doc, and the user can scroll through it.
end note
@enduml
```

![Sequence diagram: Read a Doc](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-3.svg)

## UC a788d4f7: Follow a Reference to a Related Doc

UC a788d4f7-6040-496b-a85d-9b9b0df076b6.

```plantuml
@startuml Follow a Reference to a Related Doc

actor "The user" as p1
participant SpecVwr

note left of p1
  SpecVwr shows the table or a doc that has at least one reference.
end note

p1 -> SpecVwr: The user wants to see a doc that is related to the doc that SpecVwr shows.
p1 -> SpecVwr: The user selects a reference cell of a doc.
alt The user knows only one doc and looks for the docs that refer to it
p1 -> SpecVwr: The user selects the incoming references cell (←) of the row of the doc in the table.
SpecVwr -> SpecVwr: SpecVwr shows the docs that refer to this doc.
p1 -> SpecVwr: The user selects one of them.
note right
  Continue with step 2.
end note
end
SpecVwr -> SpecVwr: SpecVwr shows the referenced doc.
alt The referenced doc does not exist
SpecVwr -> SpecVwr: SpecVwr shows a warning, highlighted in colour, with the reference that it could not find.
note right
  The use case ends.
end note
end
alt The referenced doc is an ADR, a FEAT or a SYSRS
' Attribution (was UNATTRIBUTED ext 2b step 1): the system shows the marker; no other actor.
SpecVwr -> SpecVwr: The reference cell shows a neutral marker, for example “FEAT - not shown”, not a warning. SpecVwr does not open the referenced doc.
note right
  The use case ends.
end note
end
p1 -> SpecVwr: The user follows a reference of this doc.
SpecVwr -> SpecVwr: SpecVwr shows that doc.
p1 -> SpecVwr: The user goes back.
alt The user goes straight back to the table
SpecVwr -> SpecVwr: SpecVwr shows the table.
note right
  The use case ends.
end note
end
SpecVwr -> SpecVwr: SpecVwr shows the previous doc.

note left of p1
  SpecVwr shows the referenced doc, and the user can go back to where they started.
end note
note left of p1
  SpecVwr shows a warning that the referenced doc does not exist.
end note
@enduml
```

![Sequence diagram: Follow a Reference to a Related Doc](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-4.svg)

## UC abfa2eb2: Check New Artifacts After an Interview

UC abfa2eb2-c1f0-4043-8edc-f91969ca891e.

```plantuml
@startuml Check New Artifacts After an Interview

actor "The business analyst" as p1
actor "SpecMgr MCP server" as p2
participant SpecVwr

note left of p1
  The business analyst has created or changed artifacts with the SpecMgr MCP server.
end note

' Attribution (was UNATTRIBUTED trigger): the business analyst acts; receiver fixed to the system.
p1 -> SpecVwr: An interview or a follow-up interview is finished, or new artifacts were created during the interview.
p1 -> SpecVwr: The business analyst opens SpecVwr.
' Correction of step 2: the sentence names two receivers, so it is split:
' the change goes to the SpecMgr MCP server, the refresh key to SpecVwr.
p1 -> p2: The business analyst creates or changes artifacts with the SpecMgr MCP server
p1 -> SpecVwr: and presses the refresh key.
SpecVwr -> SpecVwr: SpecVwr reads the docs again and marks the rows of the new and changed docs.
p1 -> SpecVwr: The business analyst finds the new artifacts with the filter for new and changed rows.
alt The business analyst finds the new artifacts in another way
p1 -> SpecVwr: The business analyst uses a filter on the date of the last change, or searches for the name of an artifact.
note right
  Continue with step 5.
end note
end
p1 -> SpecVwr: The business analyst reads a new artifact.
p1 -> SpecVwr: The business analyst follows its references to the existing artifacts.
alt A reference points to a missing artifact
SpecVwr -> SpecVwr: SpecVwr shows a warning.
' Correction of ext 6a step 2: the business analyst works alone; a self-message.
p1 -> p1: The business analyst notes the missing artifact.
note right
  Continue with step 7.
end note
end
' Correction of step 7: work of the business analyst outside SpecVwr; a self-message.
p1 -> p1: The business analyst compares the artifacts and notes contradictions.
alt The business analyst has the feeling that something is amiss
p1 -> SpecVwr: The business analyst sets the filter “only rows with warnings”.
SpecVwr -> SpecVwr: SpecVwr shows only the rows with warnings, including the rows of an “unsupported type”, and the number of warnings.
note right
  Continue with step 5.
end note
end
' Correction of step 8: a repetition by the business analyst; a self-message.
p1 -> p1: The business analyst repeats steps 5 to 7 for each new artifact.

note left of p1
  The business analyst knows how the new artifacts relate to the existing ones and has found the contradictions that the references show.
end note
@enduml
```

![Sequence diagram: Check New Artifacts After an Interview](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-5.svg)

## UC 72ed8ae2: Check New Artifacts After an Interview in the First Version

UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, the UC of the first version, without the refresh key and the marks and filter of new and changed docs, which are in Vnext (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020); it replaces UC abfa2eb2 in the first version (product owner, 2026-12-20, PR #67).

```plantuml
@startuml Check New Artifacts After an Interview in the First Version

actor "The business analyst" as p1
participant SpecVwr

note left of p1
  The business analyst has created or changed artifacts with the SpecMgr MCP server.
end note

' Attribution (was UNATTRIBUTED trigger): the business analyst acts; receiver fixed to the system.
p1 -> SpecVwr: An interview or a follow-up interview is finished, or new artifacts were created during the interview.
p1 -> SpecVwr: The business analyst opens SpecVwr; if SpecVwr is already open, the business analyst closes it and opens it again.
SpecVwr -> SpecVwr: SpecVwr reads the docs and shows the table.
p1 -> SpecVwr: The business analyst sorts the table by the date of the last change, newest first, and finds the new artifacts at the top.
alt The business analyst finds the new artifacts in another way
p1 -> SpecVwr: The business analyst uses a filter on the date of the last change, or searches for the name of an artifact.
note right
  Continue with step 4.
end note
end
p1 -> SpecVwr: The business analyst reads a new artifact.
p1 -> SpecVwr: The business analyst follows its references to the existing artifacts.
alt A reference points to a missing artifact
SpecVwr -> SpecVwr: SpecVwr shows a warning.
' Correction of ext 5a step 2: the business analyst works alone; a self-message.
p1 -> p1: The business analyst notes the missing artifact.
note right
  Continue with step 6.
end note
end
' Correction of step 6: work of the business analyst outside SpecVwr; a self-message.
p1 -> p1: The business analyst compares the artifacts and notes contradictions.
alt The business analyst has the feeling that something is amiss
p1 -> SpecVwr: The business analyst sets the filter “only rows with warnings”.
SpecVwr -> SpecVwr: SpecVwr shows only the rows with warnings, including the rows of an “unsupported type”, and the number of warnings.
note right
  Continue with step 4.
end note
end
' Correction of step 7: a repetition by the business analyst; a self-message.
p1 -> p1: The business analyst repeats steps 4 to 6 for each new artifact.

note left of p1
  The business analyst knows how the new artifacts relate to the existing ones and has found the contradictions that the references show.
end note
@enduml
```

![Sequence diagram: Check New Artifacts After an Interview in the First Version](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-6.svg)

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-27 15:42:23.000Z - Extension 4d of UC 88392659

The diagram of UC 88392659-e2a7-4aff-9071-ebc40d7dbafb follows its changed extension 4d: a format version that SpecVwr does not support is a warning on the row of the doc, and the use case continues (decision of the product owner of 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030; GitHub issue #146).

### 2026-12-18 20:00:00.000Z - UC 72ed8ae2 for the first version

Added the sequence diagram of UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 (Check New Artifacts After an Interview in the First Version), made from the skeleton of `get_uc_sequence_skeleton` with the same corrections as for UC abfa2eb2 (the trigger attributed to the business analyst; comparing, noting and repeating as self-messages; "Continue with step N" as notes). Proposal for the product owner in GitHub issue #66, split from PR #62 by the product owner on 2026-12-20 (QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020).

### 2026-12-12 23:40:00.000Z - Answers of the product owner

Made again from the skeletons after the changes of UC 88392659 (step 5
with the page number and the number of docs, extension 6a for the
previous page, success end condition) and UC 54fc7288 (steps 5, 6 and 7:
search in the column values, number of docs, sort by one column), from
the answers of the product owner in the review of PR #1 (2026-12-12;
feat-12-product-owner-answers). The diagram of UC abfa2eb2 matches its
new skeleton and stays unchanged.

### 2026-12-12 20:40:00.000Z - Made again after the UC changes

The UCs name their secondary actors, the triggers are the wish of the
actor, and the primary actor is "The user" or "The business analyst"
(ASD-STE100: articles kept). The skeletons now attribute almost all
messages; the remaining markers are the resumption notes, the trigger of
UC abfa2eb2 and extension 2b of UC a788d4f7. Some positional
attributions are corrected (comments "Correction of ...").

### 2026-12-12 20:30:00.000Z - Created

One sequence diagram for each of the five UCs.
