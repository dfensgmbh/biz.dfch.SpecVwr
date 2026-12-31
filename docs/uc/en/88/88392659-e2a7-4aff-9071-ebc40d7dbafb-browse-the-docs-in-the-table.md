---
classification: null
created: '2026-11-30T20:10:13.773+01:00'
id: 88392659-e2a7-4aff-9071-ebc40d7dbafb
status: draft
type: uc
updated: '2026-12-31T15:17:24.000+01:00'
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

- The current OpenCode 2 version runs in a terminal of at least 113 columns and 19 rows, with the SpecVwr plugin installed (REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ a01a22dc-2a00-4301-b8ce-287302ffc76a).
- The project has a SpecMgr docs folder (SPECMGR_DOCS_DIR or docs).

### Success End Condition

- SpecVwr shows the first page of the table with one row per doc in the selected language.
- The user can go to each next page and back to the previous page.
- SpecVwr shows the page number with the number of pages and the number of docs in the table.

### Failed End Condition

- SpecVwr shows an error that explains why it cannot show the docs (for example, no docs folder).

### Primary Actor

The user (business analyst, architect or tester)

### Secondary Actors

- OpenCode v2 (host of the plugin)
- File system (docs folder and .env file)

### Trigger

The user wants to see all the SpecMgr docs of the project.

### Frequency

Several times per day for each user.

### Priority

Top

### Performance Target

First page within 20 seconds, each next page and each previous page within 7 seconds.

### Channels to Primary Actor

- OpenCode terminal user interface, keyboard only

### Related Use Cases

- Find Docs With Search, Filter and Sort
- Read a Doc
- Follow a Reference to a Related Doc

## Main Success Scenario

1. The user enters the command in OpenCode v2 to open SpecVwr (REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90).
2. OpenCode v2 starts SpecVwr.
3. SpecVwr gets the docs folder from SPECMGR_DOCS_DIR in the .env file in the file system, or uses docs.
4. SpecVwr reads the docs in the docs folder in the file system, except ADR, FEAT and SYSRS.
5. SpecVwr shows the first page of the table: one row per doc in the selected language (default English). Each row has two lines and a language cell with the languages of the doc (REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0). SpecVwr shows the page number with the number of pages (for example "page 1 of 12") and the number of docs in the table (for example "1,250 of 1,250 docs"; after a search or a filter, "42 of 1,250 docs") (REQ f37bc57a-0585-42ef-aab2-69d1e418fb58, REQ 303c5812-5deb-487f-8a98-6f8bbbab7694).
6. The user goes to the next page.
7. SpecVwr shows the next page.

## Extensions

### Extension 3a. The .env file exists but cannot be read

1. SpecVwr shows an error that names the .env file.
2. The use case ends.

### Extension 4a. A doc is not valid

1. SpecVwr shows the row of the doc with a warning, highlighted in colour.
2. Continue with step 5.

### Extension 4b. The docs folder does not exist

1. SpecVwr shows an error with the folder that it looked for.
2. The use case ends.

### Extension 4c. A doc has a type that SpecVwr does not know

1. SpecVwr shows the doc in one row marked "unsupported type"; its doc view shows only its frontmatter (without the field classification) and its raw text, cleaned (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9).
2. Continue with step 5.

### Extension 4d. A doc has a format version that SpecVwr does not support

1. SpecVwr shows the row of the doc with a warning that names the format version that it found.
2. Continue with step 5.

### Extension 4e. The docs folder has no docs

1. SpecVwr shows an empty table with a note that the docs folder has no docs (REQ f01dad12-61b1-4ffd-a50f-c6f511188409).
2. The use case ends.

### Extension 5a. A doc does not exist in the selected language

1. SpecVwr shows the row in the language of the doc with a warning that the selected language is missing, and does not hide the row.
2. Continue with step 6.

### Extension 6a. The user goes back to the previous page

1. SpecVwr shows the previous page with the page number.
2. Continue with step 6.

## Open Issues

- How many rows a page has, or whether the page size follows the size of the terminal (REQ f37bc57a-0585-42ef-aab2-69d1e418fb58; about 7 docs at the minimum terminal size).
- The name of the command that opens SpecVwr (REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90).

## Related Information

### Notes

- Sequence diagram: TXT 8271c906-b305-45b9-b7a2-2447efb8f8d5 (Sequence Diagrams of the SpecVwr Use Cases).
- 2026-12-31: extension 4c follows the decision of the product owner of 2026-12-28 on REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9 (comment on PR #147): one row in the table; the frontmatter and the cleaned raw text only in the doc view.
- 2026-12-27 (GitHub issue #146): extension 4d follows the decision of the product owner of 2026-12-25: a format version that SpecVwr does not support is a warning of the doc, not an error of the setup (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030; REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd, changed with PR #122). The test concept found the difference (TXT 1267bd9e-7d27-45cb-8732-dc52a1e3650b, TC-BRW-13).
- Requirements: REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ f37bc57a-0585-42ef-aab2-69d1e418fb58, REQ 316a93c5-4a82-4ebf-8937-36d731c36924, REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0, REQ e5afbfa8-8c8b-4a58-a047-e17275703744, REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd, REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9, REQ c61eb452-905b-4133-87f2-ce2aca714e52, REQ a01a22dc-2a00-4301-b8ce-287302ffc76a, REQ f01dad12-61b1-4ffd-a50f-c6f511188409, REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90, REQ 303c5812-5deb-487f-8a98-6f8bbbab7694.
- 2026-12-12 (review of PR #1 by the product owner, answer 2): the user can go back to the previous page (extension 6a); SpecVwr shows the page number with the number of pages and the number of docs in the table, also after a search or a filter (step 5, REQ f37bc57a-0585-42ef-aab2-69d1e418fb58, REQ 303c5812-5deb-487f-8a98-6f8bbbab7694). 2026-12-13 (Irene, project lead): the previous page has the same limit of 7 seconds as the next page (REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e).
- 2026-12-12 (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 3.0020 and 5.0010, client): the user opens SpecVwr with a command; an empty docs folder shows an empty table with a note, not an error (extension 4e).
- 2026-12-12 (review of PR #1 by the developer): the steps name the secondary actors (OpenCode v2 starts SpecVwr as new step 2; the file system in steps 3 and 4), the primary actor is "The user", so that the specmgr sequence skeleton draws the arrows (ASD-STE100: articles kept); the trigger is the wish of the user, not a copy of step 1; the steps and extensions after step 1 are renumbered.
- 2026-12-07 (review of PR #1): problems with the whole setup are errors (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd); a doc of an unknown type gets a row marked "unsupported type" (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9).
- 2026-12-11: the columns and the layout of a row are decided (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 1.0010 and 1.0060; REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd).
- Source: QA 850d1d09-40af-480b-b716-33295a157159, 0.0020, 0.0021, 2.0010 to 2.0030, 3.0010.

### Assumptions

- The user has read access to the docs folder.
