---
classification: null
created: '2026-12-25T09:49:47.989+01:00'
id: 9d185645-99f7-482f-b0c7-66e1b116da60
status: draft
type: txt
updated: '2026-12-25T10:13:09.578+01:00'
version: 1.0.0
---

# UI Mockups of SpecVwr

## Purpose

UI mockups of the first version of SpecVwr for task 18 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3), for the review with the client on Mon 2026-12-28 (GitHub issue #111, feature feat-111-task-18-ui-mockups). They show the table, the filter, the list of references, the doc view and the special states, at the minimum terminal size of 113 columns and 19 rows (REQ a01a22dc-2a00-4301-b8ce-287302ffc76a). The mockup of the table in QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 (1.0060) is the starting point.

The mockups show what the requirements ask; they do not decide how it is built. Open in these mockups, and decided in task 19 (realisation concept): the name of the command (REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90) and the keys other than the arrow keys, Enter, Esc and F5 (REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7, REQ 8533534e-649e-4d14-864d-81fd9dd403db). They are shown as `/specvwr` and `<key>`.

The UUIDs in the mockups are shortened (for example `67443692-c8cf-…`): a full UUID in the text of a doc is a reference (REQ 87389da8-30de-42ef-929c-1fac77c9dea4), and the product owner decided that examples use placeholders (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0080). Most titles are titles of real docs of this repository; the RSK "Docs folder too large …", the doc of the type `xyz`, the TXT "Invalid frontmatter" and their UUIDs are made up; the numbers, the languages and the shortened body text in mockup 4 are examples.

## 1. The Table

```plantuml
@startsalt
title 1. The table (selected language EN, sorted by Updated, page 1)
{+
  { <b>SpecVwr</b> | . | Docs folder: docs | . | Language: | ^EN^ | . | Search: | "          " | . | [Filter] | . | 128 of 128 docs | . | <color:#C62828><b>⚠ 3 warnings</b></color>}
  ==
  {#
  <b>Type | <b>Title | * | * | * | *
  <b>Status | <b>Updated ▼ | <b>Language | <b>References | <b>Warning | <b>UUID
  <back:#1E88E5><color:#FFFFFF> UC </color></back> | <back:#FFF59D>Browse the Docs in the Table</back> | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-20 | <b>EN</b> | ← 2  → 5 | . | 88392659-…
  <back:#E53935><color:#FFFFFF> RSK </color></back> | Docs folder too large for the first page within 20 seconds | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-19 | <b>EN</b> | ← 0  <back:#FFCDD2>→ 3</back> | <color:#C62828><b>⚠ missing doc in → (1 of 3)</b></color> | 5c1e09aa-…
  <back:#757575><color:#FFFFFF> xyz </color></back> | Draft of a new doc type | * | * | * | *
  draft | 2026-12-18 | <b>EN</b> | ← 0  → 0 | <color:#C62828><b>⚠ unsupported type</b></color> | 3b2c512d-…
  <back:#8E24AA><color:#FFFFFF> DEC </color></back> | Show a Warning for Invalid Artifacts and Missing Data | * | * | * | *
  <back:#43A047><color:#FFFFFF> accepted </color></back> | 2026-12-13 | <b>EN</b> | ← 9  → 3 | . | f2633a37-…
  <back:#1E88E5><color:#FFFFFF> REQ </color></back> | Show the Docs in a Table | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-11 | <b>EN</b> DE | ← 6  → 3 | . | 67443692-…
  <back:#00897B><color:#FFFFFF> TXT </color></back> | Invalid frontmatter | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-10 | <b>EN</b> | ← 0  → 0 | <color:#C62828><b>⚠ invalid: no id in the frontmatter</b></color> | (from the file name) 7b5493a3-…
  }
  ==
  {page 1 of 19 | . | ↑ ↓ move | . | Enter open | . | ← → column | . | PgUp PgDn page | . | Esc close | . | F5 read again | . | <key> sort, filter, copy UUID (open, task 19)}
}
@endsalt
```

![Mockup 1: the table](../../../img/9d185645-99f7-482f-b0c7-66e1b116da60-ui-mockups-of-specvwr-1.svg)

- Each doc uses two lines (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd): line 1 = type and title (the title wraps), line 2 = status, date of the last change, languages, references, warning and UUID. Type and status are colour coded, and their text stays visible, so the table is clear without colour.
- The header shows the docs folder, the language, the search, the filter, "128 of 128 docs" (REQ 303c5812-5deb-487f-8a98-6f8bbbab7694) and the number of warnings (REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8). The selected row is highlighted. The arrow in the column header shows the sort (REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c); the footer shows the page (REQ f37bc57a-0585-42ef-aab2-69d1e418fb58). At the minimum size, a page shows about 7 docs.
- ← n is the number of docs that refer to this doc (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62), → n the number of references in it (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994); select them to see the list (mockup 3).
- Warnings, clear also without colour (DEC f2633a37-873f-4ed7-b7d6-eb3d68986061): a missing referenced doc names the reference and marks its cell (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937); a doc of an unknown type is "unsupported type" and counts as a warning (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9); an invalid doc names the problem (REQ e5afbfa8-8c8b-4a58-a047-e17275703744).
- The language cell shows the variants that exist; select a language to open it (REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0). The mockup of QA a3dbc7a1 (1.0060) shows a doc whose selected language is missing.

## 2. Search and Filter

```plantuml
@startsalt
title 2. A search for the text table and a filter on two columns
{+
  { <b>SpecVwr</b> | . | Docs folder: docs | . | Language: | ^EN^ | . | Search: | "table     " | . | [Filter: 2] | . | 3 of 128 docs | . | <color:#C62828><b>⚠ 3 warnings</b></color>}
  ==
  {+
  <b>Filter (applies to all docs, not only to this page)
  {
    Type | {[X] REQ | [X] UC | [ ] DEC | [ ] RSK | [ ] TXT | [ ] …}
    Status | {[X] draft | [X] review | [ ] accepted | [ ] …}
    Text in the title | "          "
    Updated from | "2026-12-01" | to | "          "
    Warnings | [ ] only rows with warnings
  }
  [Apply] | [Clear all filters]
  }
  ==
  {#
  <b>Type | <b>Title | * | * | * | *
  <b>Status | <b>Updated ▼ | <b>Language | <b>References | <b>Warning | <b>UUID
  <back:#1E88E5><color:#FFFFFF> UC </color></back> | Browse the Docs in the <back:#FFEB3B><b>Table</b></back> | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-20 | <b>EN</b> | ← 2  → 5 | . | 88392659-…
  <back:#1E88E5><color:#FFFFFF> REQ </color></back> | Show the <back:#FFEB3B><b>Table</b></back> Again at the Same Position | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-12 | <b>EN</b> | ← 1  → 2 | . | 0890636c-…
  <back:#1E88E5><color:#FFFFFF> REQ </color></back> | Show the Docs in a <back:#FFEB3B><b>Table</b></back> | * | * | * | *
  <back:#FFB300> draft </back> | 2026-12-11 | <b>EN</b> DE | ← 6  → 3 | . | 67443692-…
  }
  ==
  {page 1 of 1 | . | Enter apply | . | Esc close the filter}
}
@endsalt
```

![Mockup 2: search and filter](../../../img/9d185645-99f7-482f-b0c7-66e1b116da60-ui-mockups-of-specvwr-2.svg)

- The search looks in all columns or in one column, finds a part of a word, ignores upper and lower case, and highlights the hits (REQ 80be3836-6781-4659-b3c1-d66bb3f51cad). It does not look in the body of a doc in the first version.
- The filter works on one or more columns at the same time, with three kinds: select values from a list, "contains a text", and a date range (REQ 472493f8-07c9-43b9-8dba-c187a2362bf1). "Only rows with warnings" is a filter of its own (REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8).
- Search and filter apply to all docs; the header shows "3 of 128 docs" (REQ 303c5812-5deb-487f-8a98-6f8bbbab7694).

## 3. The References of a Doc

```plantuml
@startsalt
title 3. The references of RSK "Docs folder too large …" (after selecting → 3 or ← 0 in the table)
{+
  { <b>SpecVwr</b> | . | Table › RSK Docs folder too large for the first page within 20 seconds | . | References}
  ==
  {
  <b>→ References in this doc (3)
  {#
  <b>Type | <b>Title | <b>Status | <b>UUID | <b>Note
  <back:#1E88E5><color:#FFFFFF> REQ </color></back> | Show the First Page Within 20 Seconds | draft | 316a93c5-… | .
  <back:#FFCDD2><color:#C62828><b>⚠</b></color></back> | <color:#C62828><b>missing doc</b></color> | . | 9d41c7e0-… | <color:#C62828><b>⚠ no doc with this UUID</b></color>
  FEAT | feat-24-gantt-progress | . | . | <color:#757575>FEAT - not shown</color>
  }
  .
  <b>← Docs that refer to this doc (0)
  {
  <color:#757575>No doc refers to this doc.</color>
  }
  }
  ==
  {↑ ↓ move | . | Enter open the doc | . | Esc back to the table}
}
@endsalt
```

![Mockup 3: the references of a doc](../../../img/9d185645-99f7-482f-b0c7-66e1b116da60-ui-mockups-of-specvwr-3.svg)

- The outgoing references are the structured references and the UUIDs in the free text of the doc (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994); the incoming references are the docs that refer to this doc (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62). The user can open each of them.
- A missing doc is a warning that names the reference (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937). A reference to an ADR, a FEAT or a SYSRS has a neutral marker, for example "FEAT - not shown", and no warning (REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f). The count "→ n" counts all references in the doc, also those with a neutral marker, so that the number in the table and the list always match (decided by the project lead on 2026-12-25; no REQ says how they are counted).

## 4. The Doc View

```plantuml
@startsalt
title 4. The doc view: DEC f2633a37 opened from RSK 5c1e09aa through a reference
{+
  { <b>SpecVwr</b> | . | Table › RSK Docs folder too large … › <b>DEC Show a Warning for Invalid Artifacts and Missing Data</b>}
  ==
  {
  <b>DEC</b> | <back:#43A047><color:#FFFFFF> accepted </color></back> | updated 2026-12-13 | . | Language: <b>EN</b> | . | UUID f2633a37-… | [Copy UUID]
  }
  ==
  {S
  <b><size:14>Show a Warning for Invalid Artifacts and Missing Data</size></b>
  .
  <b>Context and Problem Statement</b>
  A doc can be invalid, or a reference can point to a doc that does not exist …
  .
  <b>Decision Outcome</b>
  • Show the doc in the table with the symbol ⚠ and name the problem …
  .
  <b>Related Artifacts</b>
  [REQ Show a Warning for an Invalid Doc]
  [REQ Show a Warning for a Missing Referenced Doc]
  [QA Requirements Walkthrough With the Client]
  }
  ==
  {<back:#C8E6C9> ✔ UUID copied to the clipboard </back>}
  ==
  {↑ ↓ PgUp PgDn scroll | . | Enter open the selected reference | . | Esc back to RSK 5c1e09aa | . | <key> straight back to the table (open, task 19)}
}
@endsalt
```

![Mockup 4: the doc view](../../../img/9d185645-99f7-482f-b0c7-66e1b116da60-ui-mockups-of-specvwr-4.svg)

- The view shows the formatted frontmatter without the field classification, the title and the body as a scrollable, formatted Markdown view (REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a, REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772). Escape sequences, HTML and links in the doc have no effect (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
- A reference in the doc is a cell that the user can select to open the referenced doc (REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994). The trail at the top shows the docs that the user opened; Esc goes back one step, up to the table (REQ dc61158b-38ce-4236-8be3-4a4e5613fe38), and one key goes straight back to the table (REQ 068f7348-209a-469c-a024-8f6a97aa33df). The table is then at the same position, with the same search, filter and sort (REQ 0890636c-5b70-4ffa-ac48-ebeb312744a4).
- "Copy UUID" copies the UUID and confirms it (REQ 0e5b76b5-a109-4b53-8339-e25586372c77, REQ 7a9e0259-9eb4-4ede-87fe-64396fa6a393). When the copy is not possible, for example in a terminal over SSH, SpecVwr shows the UUID so that the user can select and copy it.

## 5. Special States

```plantuml
@startsalt
title 5a. An empty docs folder
{+
  { <b>SpecVwr</b> | . | Docs folder: docs | . | Language: | ^EN^ | . | 0 of 0 docs}
  ==
  {
  .
  <b>The docs folder has no docs.</b>
  Docs folder: C:\Users\…\project\docs
  .
  }
  ==
  {F5 read again | . | Esc close}
}
@endsalt
```

![Mockup 5a: an empty docs folder](../../../img/9d185645-99f7-482f-b0c7-66e1b116da60-ui-mockups-of-specvwr-5.svg)

```plantuml
@startsalt
title 5b. The setup is not usable: the docs folder is not found
{+
  { <b>SpecVwr</b>}
  ==
  {
  .
  <color:#C62828><b>✖ The docs folder is not found.</b></color>
  Docs folder: C:\Users\…\project\specs (SPECMGR_DOCS_DIR in C:\Users\…\project\.env)
  SpecVwr cannot show the docs. Check the docs folder, then press F5.
  .
  }
  ==
  {F5 read again | . | Esc close}
}
@endsalt
```

![Mockup 5b: the setup is not usable](../../../img/9d185645-99f7-482f-b0c7-66e1b116da60-ui-mockups-of-specvwr-6.svg)

- An empty docs folder is not an error: SpecVwr shows an empty table with a note (REQ f01dad12-61b1-4ffd-a50f-c6f511188409).
- When the docs folder is not found, the `.env` file cannot be read, or the docs have a format version that SpecVwr does not support, SpecVwr shows an error that names the problem, marked with the symbol ✖ (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd). The docs folder comes from `SPECMGR_DOCS_DIR`, else from the `.env` file, else `docs` (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f).

## Questions for the Review With the Client

The project lead checked these points on 2026-12-25; her view is given in brackets.

- Is the information on line 2 of a row in the right order, and are the colours of type and status readable in her terminal? (The order is right for now.)
- Is the filter panel above the table (mockup 2) easy enough, or should it be a separate view? (A panel above the table, as in the mockup.)
- Is the trail at the top of the doc view (mockup 4) clear for the way back? (Yes.)

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-25 09:12:00.000Z - Checked by the project lead

The project lead checked the mockups: the order on line 2 of a row is right for now, the filter stays a panel above the table, and the trail of the doc view is clear. She decided that the count "→ n" counts all references, also those to ADR, FEAT and SYSRS with a neutral marker, so that the number and the list match; mockups 1 and 3 show "→ 3".

### 2026-12-25 08:49:00.000Z - Draft created

Draft of the five mockups from the REQs of the first version, for task 18; not yet checked by the project lead or seen by the client.
