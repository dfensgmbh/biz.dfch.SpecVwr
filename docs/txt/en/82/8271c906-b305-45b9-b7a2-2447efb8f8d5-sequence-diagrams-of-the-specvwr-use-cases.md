---
classification: null
created: '2026-12-12T21:18:43.321+01:00'
id: 8271c906-b305-45b9-b7a2-2447efb8f8d5
status: draft
type: txt
updated: '2026-12-12T21:20:28.420+01:00'
version: 1.0.0
---

# Sequence Diagrams of the SpecVwr Use Cases

<!-- One PlantUML sequence diagram for each UC, made from the specmgr skeleton (get_uc_sequence_skeleton) with the UNATTRIBUTED lines attributed as in the specmgr example. Rendered locally to docs/img/ with scripts/render-diagrams.sh. When a UC changes, make the skeleton again and update its diagram. -->

## UC 88392659: Browse the Docs in the Table

UC 88392659-e2a7-4aff-9071-ebc40d7dbafb.

```plantuml
@startuml Browse the Docs in the Table

actor User
actor "OpenCode v2" as p2
actor "File system" as p3
participant SpecVwr

note left of User
  OpenCode 2.0 or later runs in a terminal of at least 113 columns and 19 rows, with the SpecVwr plugin installed (REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ a01a22dc-2a00-4301-b8ce-287302ffc76a).
  The project has a SpecMgr docs folder (SPECMGR_DOCS_DIR or docs).
end note

' Attribution (was UNATTRIBUTED trigger): the user acts; receiver fixed to the system.
User -> SpecVwr: The user opens SpecVwr in OpenCode.
' Attribution (was UNATTRIBUTED step 1): the user enters the command in OpenCode.
User -> SpecVwr: The user opens SpecVwr in OpenCode with a command (REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90).
SpecVwr -> SpecVwr: SpecVwr gets the docs folder from SPECMGR_DOCS_DIR in the .env file, or uses docs.
alt The .env file exists but cannot be read
SpecVwr -> SpecVwr: SpecVwr shows an error that names the .env file.
note right
  The use case ends.
end note
end
SpecVwr -> SpecVwr: SpecVwr reads the docs in the docs folder, except ADR, FEAT and SYSRS.
alt A doc is not valid
SpecVwr -> SpecVwr: SpecVwr shows the row of the doc with a warning, highlighted in colour.
note right
  Continue with step 4.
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
  Continue with step 4.
end note
end
alt The docs have a format version that SpecVwr does not support
SpecVwr -> SpecVwr: SpecVwr shows an error with the format version that it found.
note right
  The use case ends.
end note
end
alt The docs folder has no docs
SpecVwr -> SpecVwr: SpecVwr shows an empty table with a note that the docs folder has no docs (REQ f01dad12-61b1-4ffd-a50f-c6f511188409).
note right
  The use case ends.
end note
end
SpecVwr -> SpecVwr: SpecVwr shows the first page of the table: one row per doc in the selected language (default English). Each row has two lines and a language cell with the languages of the doc (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0).
alt A doc does not exist in the selected language
SpecVwr -> SpecVwr: SpecVwr shows the row in the language of the doc with a warning that the selected language is missing, and does not hide the row.
note right
  Continue with step 5.
end note
end
' Attribution (was UNATTRIBUTED step 5): the user acts on the table.
User -> SpecVwr: The user goes to the next page.
SpecVwr -> SpecVwr: SpecVwr shows the next page.

note left of User
  SpecVwr shows the first page of the table with one row per doc in the selected language.
  The user can go to each next page.
end note
note left of User
  SpecVwr shows an error that explains why it cannot show the docs (for example, no docs folder).
end note
@enduml
```

![Sequence diagram: Browse the Docs in the Table](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-1.svg)

## UC 54fc7288: Find Docs With Search, Filter and Sort

UC 54fc7288-f870-4b0d-93dc-a4c200f35429.

```plantuml
@startuml Find Docs With Search, Filter and Sort

actor User
participant SpecVwr

note left of User
  SpecVwr shows the table (Browse the Docs in the Table).
end note

' Attribution (was UNATTRIBUTED trigger): the user acts; receiver fixed to the system.
User -> SpecVwr: The user wants to find specific docs.
' Attribution (steps 1, 3, 5, 7 and ext 6a step 2): each is an action of the user on the table.
User -> SpecVwr: The user sets a filter on a column: select values from a list, “contains a text”, or a date range.
SpecVwr -> SpecVwr: SpecVwr shows the first page of the docs that match the filter.
User -> SpecVwr: The user sets a filter on a second column.
SpecVwr -> SpecVwr: SpecVwr shows the first page of the docs that match both filters.
User -> SpecVwr: The user searches for a text, or a part of a word, in all columns or in one column; upper and lower case do not matter.
SpecVwr -> SpecVwr: SpecVwr shows the matching docs and highlights the hits.
alt No doc matches
SpecVwr -> SpecVwr: SpecVwr shows that no doc matches.
User -> SpecVwr: The user removes or changes a filter or the search.
note right
  Continue with step 2.
end note
end
User -> SpecVwr: The user sorts the table by a column.
SpecVwr -> SpecVwr: SpecVwr shows the first page in the new order.

note left of User
  The table shows only the docs that match all filters and the search, in the selected sort order, and the search hits are highlighted.
end note
note left of User
  The table shows that no doc matches, and the user can remove the filters.
end note
@enduml
```

![Sequence diagram: Find Docs With Search, Filter and Sort](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-2.svg)

## UC a16bd780: Read a Doc

UC a16bd780-5710-4082-b4c7-68b71c4075d0.

```plantuml
@startuml Read a Doc

actor User
actor "Operating system clipboard" as p2
participant SpecVwr

note left of User
  SpecVwr shows the table with the doc.
end note

' Attribution (was UNATTRIBUTED trigger and step 1): the same user action; receiver fixed to the system.
User -> SpecVwr: The user selects a doc in the table and opens it.
User -> SpecVwr: The user selects a doc in the table and opens it.
SpecVwr -> SpecVwr: SpecVwr shows the formatted frontmatter (without the field classification), the title and the formatted Markdown body.
alt The user wants the UUID of the doc
User -> SpecVwr: The user copies the UUID.
SpecVwr -> SpecVwr: SpecVwr puts the UUID on the clipboard and confirms it.
note right
  Continue with step 3.
end note
end
alt The user wants another language of the doc
User -> SpecVwr: The user selects another language in which the doc exists (REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0).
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
SpecVwr -> User: SpecVwr shows the UUID so that the user can select and copy it.
note right
  Continue with step 3.
end note
end
User -> SpecVwr: The user scrolls through the doc.
User -> SpecVwr: The user closes the doc.
SpecVwr -> SpecVwr: SpecVwr shows the table again at the same position.

note left of User
  SpecVwr shows the formatted frontmatter (without the field classification), the title and the formatted body of the doc, and the user can scroll through it.
end note
@enduml
```

![Sequence diagram: Read a Doc](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-3.svg)

## UC a788d4f7: Follow a Reference to a Related Doc

UC a788d4f7-6040-496b-a85d-9b9b0df076b6.

```plantuml
@startuml Follow a Reference to a Related Doc

actor User
participant SpecVwr

note left of User
  SpecVwr shows the table or a doc that has at least one reference.
end note

' Attribution (was UNATTRIBUTED trigger): the user acts; receiver fixed to the system.
User -> SpecVwr: The user selects a reference cell.
User -> SpecVwr: The user selects a reference cell of a doc.
alt The user knows only one doc and looks for the docs that refer to it
User -> SpecVwr: The user selects the incoming references cell (←) of the row of the doc in the table.
SpecVwr -> SpecVwr: SpecVwr shows the docs that refer to this doc.
User -> SpecVwr: The user selects one of them.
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
User -> SpecVwr: The user follows a reference of this doc.
SpecVwr -> SpecVwr: SpecVwr shows that doc.
User -> SpecVwr: The user goes back.
alt The user goes straight back to the table
SpecVwr -> SpecVwr: SpecVwr shows the table.
note right
  The use case ends.
end note
end
SpecVwr -> SpecVwr: SpecVwr shows the previous doc.

note left of User
  SpecVwr shows the referenced doc, and the user can go back to where they started.
end note
note left of User
  SpecVwr shows a warning that the referenced doc does not exist.
end note
@enduml
```

![Sequence diagram: Follow a Reference to a Related Doc](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-4.svg)

## UC abfa2eb2: Check New Artifacts After an Interview

UC abfa2eb2-c1f0-4043-8edc-f91969ca891e.

```plantuml
@startuml Check New Artifacts After an Interview

actor "Business analyst" as p1
actor "SpecMgr MCP server" as p2
participant SpecVwr

note left of p1
  The business analyst has created or changed artifacts with the SpecMgr MCP server.
end note

' Attribution (was UNATTRIBUTED trigger): the business analyst acts; receiver fixed to the system.
p1 -> SpecVwr: An interview or a follow-up interview is finished, or new artifacts were created during the interview.
p1 -> SpecVwr: The business analyst opens SpecVwr.
' Attribution (was UNATTRIBUTED step 2): the sentence names two receivers, so it is split:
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
' Attribution (was UNATTRIBUTED ext 6a step 2): the business analyst works alone; a self-message.
p1 -> p1: The business analyst notes the missing artifact.
note right
  Continue with step 7.
end note
end
' Attribution (was UNATTRIBUTED step 7): work of the business analyst outside SpecVwr; a self-message.
p1 -> p1: The business analyst compares the artifacts and notes contradictions.
alt The business analyst has the feeling that something is amiss
p1 -> SpecVwr: The business analyst sets the filter “only rows with warnings”.
SpecVwr -> SpecVwr: SpecVwr shows only the rows with warnings, including the rows of an “unsupported type”, and the number of warnings.
note right
  Continue with step 5.
end note
end
note right of p1
  Step 8: The business analyst repeats steps 5 to 7 for each new artifact.
end note

note left of p1
  The business analyst knows how the new artifacts relate to the existing ones and has found the contradictions that the references show.
end note
@enduml
```

![Sequence diagram: Check New Artifacts After an Interview](../../../img/8271c906-b305-45b9-b7a2-2447efb8f8d5-sequence-diagrams-of-the-specvwr-use-cases-5.svg)

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-12 20:30:00.000Z - Created

One sequence diagram for each of the five UCs.
