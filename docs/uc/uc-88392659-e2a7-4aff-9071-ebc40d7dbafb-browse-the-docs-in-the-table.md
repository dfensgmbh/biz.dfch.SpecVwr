---
classification: null
created: '2026-11-30T20:10:13.773+01:00'
id: 88392659-e2a7-4aff-9071-ebc40d7dbafb
status: draft
type: uc
updated: '2026-11-30T20:10:13.773+01:00'
version: 1.0.0
---

# Browse the Docs in the Table

## Characteristic Information

### Goal in Context

A user (business analyst, architect or tester) wants an overview of all SpecMgr docs of the project without leaving OpenCode.

### Scope

SpecVwr (OpenCode v2 plugin, terminal user interface)

### Level

User Goal

### Preconditions

- OpenCode v2 runs in the terminal with the SpecVwr plugin installed.
- The project has a SpecMgr docs folder (SPECMGR_DOCS_DIR or docs).

### Success End Condition

- SpecVwr shows the first page of the table with one row per doc in the selected language.
- The user can go to each next page.

### Failed End Condition

- SpecVwr shows a message that explains why it cannot show the docs (for example, no docs folder).

### Primary Actor

User (business analyst, architect or tester)

### Secondary Actors

- OpenCode v2 (host of the plugin)
- File system (docs folder and .env file)

### Trigger

The user opens SpecVwr in OpenCode.

### Frequency

Several times per day for each user.

### Priority

Top

### Performance Target

First page within 20 seconds, each next page within 7 seconds.

### Channels to Primary Actor

- OpenCode terminal user interface, keyboard only

### Related Use Cases

- Find Docs With Search, Filter and Sort
- Read a Doc
- Follow a Reference to a Related Doc

## Main Success Scenario

1. The user opens SpecVwr in OpenCode.
2. SpecVwr gets the docs folder from SPECMGR_DOCS_DIR in the .env file, or uses docs.
3. SpecVwr reads the docs of the supported types.
4. SpecVwr shows the first page of the table: one row per doc in the selected language (default English), with a language cell for the additional languages.
5. The user goes to the next page.
6. SpecVwr shows the next page.

## Extensions

### Extension 3a. A doc is not valid

1. SpecVwr shows the row of the doc with a warning, highlighted in colour.
2. Continue with step 4.

### Extension 3b. The docs folder does not exist or is empty

1. SpecVwr shows a message with the folder that it looked for.
2. The use case ends.

## Open Issues

- Which columns the table shows.
- How many rows a page has.
- How the user opens SpecVwr in OpenCode (command, key, panel).

## Related Information

### Notes

- Requirements: REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ f37bc57a-0585-42ef-aab2-69d1e418fb58, REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0, REQ e5afbfa8-8c8b-4a58-a047-e17275703744.
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0020, 0.0021, 2.0010 to 2.0030, 3.0010.

### Assumptions

- The user has read access to the docs folder.
