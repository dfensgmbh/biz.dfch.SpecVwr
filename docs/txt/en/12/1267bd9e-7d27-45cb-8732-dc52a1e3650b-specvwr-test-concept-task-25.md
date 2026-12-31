---
classification: null
created: '2026-12-27T14:22:21.712+01:00'
id: 1267bd9e-7d27-45cb-8732-dc52a1e3650b
status: draft
type: txt
updated: '2026-12-31T15:00:11.805+01:00'
version: 1.0.0
---

# SpecVwr Test Concept (Task 25)

<!-- Task 25 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g6.1 to g6.4), not task 25 of TSK 99136108. Feature feat-143-task-25-test-concept, GitHub issue #143. Work package WP-25.1 of the work breakdown TXT 5b758a4f-6470-4e12-af12-00922f9f73de. Draft of 2026-12-27; the project lead checks it point by point. -->

Status: draft of 2026-12-27. Every rule names its source; what no source decides is under "Open for the Product Owner".

## Purpose

This document says how SpecVwr is tested: the test environment, the test types with their tools and gates, the test cases from the use cases of the first version with their expected results, and the test data. Task 28 (automated tests, performance tests) and task 35 (acceptance test) build on it; task 24 (CI pipeline, feat-144) runs the tests as gates.

## Sources

- Use cases of the first version (no tag `vnext`): UC 88392659-e2a7-4aff-9071-ebc40d7dbafb, UC 54fc7288-f870-4b0d-93dc-a4c200f35429, UC a788d4f7-6040-496b-a85d-9b9b0df076b6, UC a16bd780-5710-4082-b4c7-68b71c4075d0, UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934. UC abfa2eb2-c1f0-4043-8edc-f91969ca891e is in Vnext and is not tested.
- The 53 REQ artifacts without the tag `vnext` in `docs/req/`. The four REQs with the tag `vnext` (REQ c8844346-90d4-4dd7-a1bb-ee6b0c509b73, REQ 21b5b56d-04bb-4a39-b468-e4cb5933cd02, REQ 7a88b78e-a8f4-401a-bde3-1b4413540f61, REQ d86aa7cc-c7b5-451c-9745-06e0d4acf46d) are not tested.
- The gates: QA 850d1d09-40af-480b-b716-33295a157159, 7.0010; REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024; REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c.
- The test set of feat-8: `tests/fixtures/reference-docs/` and its `CASES.md`.
- The threat model TXT 1d93c08a-effd-4bda-9277-385b80143147 (resolves after PR #46 is merged).
- The answers of the client of 2026-12-27: QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31.
- QA eee0d81d resolves after PR #129, TXT 5b758a4f after PR #137, TXT 1d93c08a, REQ 3d8e233b and REQ 4147c66b after PR #46, and TXT f66c44fd after PR #115 are merged.

## Test Environment

| Item | Rule | Source |
|---|---|---|
| Operating systems | Windows 11 and Linux; the Linux test machine is WSL 2 on the workstation of the project lead. Each end-to-end, performance and acceptance test runs on both, manual or automated (decided by the project lead on 2026-12-27). | REQ 055b79d7-6787-4607-a178-c9b59f8c527d; TXT bbf7604b-956e-4164-b4ab-d2d3d3931d77 |
| OpenCode | The version that `scripts/install-opencode.sh` pins (`OPENCODE_VERSION`, now 2.6.6); a raise of the pin runs the end-to-end tests again. | REQ c61eb452-905b-4133-87f2-ce2aca714e52; TXT 5830083d-28ff-4b1e-a2de-262646870225 |
| Terminal | The minimum size of 113 columns and 19 rows, and a larger one; the Windows Terminal and the terminal of WSL 2. | REQ a01a22dc-2a00-4301-b8ce-287302ffc76a |
| Test project | A project folder like `poc/try` with an `opencode.jsonc` that loads SpecVwr and a `.env` file with `SPECMGR_DOCS_DIR` that points to the test data. | feat-131 (PR #132) |
| Test data | The test set of feat-8 for the functions and the edge cases; a generated and anonymised corpus of some thousand docs for the performance tests. | `tests/fixtures/reference-docs/`; task 28 of the project plan |
| Network | None for the tests, except the test of the logs over the network, which sends to a local OTel receiver on 127.0.0.1. | REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b |

## Test Types

| Test type | What it tests | Tool | Gate | Source |
|---|---|---|---|---|
| Unit test | The logic of the server part and the TUI part without OpenTUI: the reader, the index, the references, the search, the filter, the sort, the trail, the cleaning of values | `node --test` in the prototype today; the tool of P2 follows from task 24 (feat-144) | from P2: 99 % line coverage in the CI | REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c; feat-131 |
| Integration test | The RPC between the TUI part and the server part with the test set: the rows, a doc, the path check | the unit-test tool, with the server part started in the test | CI | TXT f66c44fd-04ff-424d-8a9d-dd6726404988, layer model (resolves after PR #115 is merged); GitHub issue #48 |
| End-to-end test | Each use case with the keyboard only, in OpenCode, on Windows and Linux | `@microsoft/tui-test` (pinned exactly to 0.1.2, MIT, installed with `--ignore-scripts`; accepted by the product owner on 2026-12-28, comment on PR #147) with `opencode --standalone` at 113 × 19; tried on Windows on 2026-12-27 with OpenCode 2.6.6 and the prototype (it reads the screen and the cell colours and sends the keys); the CI setup is a short time box in task 24 (feat-144): install OpenCode, an empty global config, no update, the Linux run; until the CI job runs, a manual test with a protocol (decided by the project lead on 2026-12-27) | from P2, as decided in task 24 | REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7; QA 850d1d09-40af-480b-b716-33295a157159, 7.0010 |
| Performance test | The first page, the next and previous page, the result of a search, filter or sort, with the corpus | a measurement in OpenCode, as in spike B | the results are recorded (task 28) | REQ 316a93c5-4a82-4ebf-8937-36d731c36924; REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e; REQ 10e41b79-c642-4adf-8fec-9f2060315680; TXT 7b899d46-8d99-465b-bbd2-f060d635b532 |
| Security test | Markdown injection, escape sequences and controls in every value, the path check, no data out | the injection cases of the test set in the unit and end-to-end tests; the security checks of biz.dfch.SpecMgrDemo | CI; the security review of task 32 | REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; TXT 1d93c08a-effd-4bda-9277-385b80143147; QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0120 |
| Gate checks | The rules for the repository: licences, pins, workflows, secrets, diagrams, commit messages | the recipes of the `justfile` | CI on each pull request | REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024; `AGENTS.md` |
| Acceptance test | The use cases with the client, after the agreed criteria | a protocol | task 35 | Task 33 and task 35 of the project plan |

The unit tests run in Node (`node --test`), because the computer of the project lead has no Bun outside OpenCode; SpecVwr itself runs in the Bun that OpenCode has built in: Bun 1.4.4 in OpenCode 2.6.6 (read from the executable `@opencode/cli/bin/opencode.exe` on 2026-12-27). The CI also runs the unit tests in this Bun version (task 24, feat-144); until then, the end-to-end tests in OpenCode cover the difference, and they run again on each raise of the OpenCode pin (decided by the project lead on 2026-12-27).

## Test Cases

Each test case names its use case step, its REQs, the precondition or input, the expected result and the test type (U unit, I integration, E end-to-end, P performance, S security). Where a case of the test set fits, it is named (see "Test Data").

### UC 88392659: Browse the Docs in the Table

| Test | UC step | REQs | Precondition or input | Expected result | Type |
|---|---|---|---|---|---|
| TC-BRW-01 | 1 to 2 | REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90 | OpenCode with SpecVwr; the user types the command | SpecVwr opens its view | E |
| TC-BRW-02 | 3 | REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f | `.env` with `SPECMGR_DOCS_DIR`; and without it | SpecVwr reads the folder of `SPECMGR_DOCS_DIR`, or `docs` when it is not set | U, I |
| TC-BRW-03 | 4 | REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3 | the test set (cases `sysrs`, `adr-folder`, `not-a-doc`, `type-mismatch`) | ADR, FEAT and SYSRS docs are not shown; the other types are; a doc whose frontmatter type differs from its folder has the type of the folder, without its own warning (D2, comment on PR #140) | U |
| TC-BRW-04 | 5 | REQ 67443692-c8cf-4827-93e2-c9ada1ecabdd, REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0, REQ 303c5812-5deb-487f-8a98-6f8bbbab7694 | the test set | one row per doc in English, two lines per doc and an empty line between the docs (Phase 127 of feat-131), a language cell; the number of docs | U, E |
| TC-BRW-05 | 5 to 7 | REQ f37bc57a-0585-42ef-aab2-69d1e418fb58 | more docs than one page | "page n of m"; the next page with the next docs | U, E |
| TC-BRW-06 | 6a | REQ f37bc57a-0585-42ef-aab2-69d1e418fb58 | page 2 | the previous page with its page number | E |
| TC-BRW-07 | 5 | REQ 316a93c5-4a82-4ebf-8937-36d731c36924 | the corpus; the view opens | the first page within 20 seconds | P |
| TC-BRW-08 | 6, 6a | REQ a3ad3ca0-bffc-4fb7-9963-32fc9ba05c2e | the corpus; next and previous page | each within 7 seconds | P |
| TC-BRW-09 | 3a | REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd | a `.env` file that cannot be read | an error marked ✖ that names the `.env` file | U, E |
| TC-BRW-10 | 4b | REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd | `SPECMGR_DOCS_DIR` points to a missing folder | an error marked ✖ with the folder and where it comes from, and the steps what to do | U, E |
| TC-BRW-11 | 4a | REQ e5afbfa8-8c8b-4a58-a047-e17275703744 | the invalid cases of the test set (`no-frontmatter`, `open-frontmatter`, `no-id`, `id-mismatch`, `bad-yaml`, `no-title`, `empty-file`, `not-utf8`, `layout`, `duplicate-id`, `bom`) | each row with a ⚠ warning that says the problem; the other docs are shown | U |
| TC-BRW-12 | 4c | REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9 | case `unknown-type` | one row marked "unsupported type"; the doc view shows only the frontmatter and the raw text, cleaned (decided by the product owner on 2026-12-28, comment on PR #147) | U, S |
| TC-BRW-13 | 4d | REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd, REQ e5afbfa8-8c8b-4a58-a047-e17275703744 | a doc with a format version that SpecVwr does not support | a ⚠ warning on the row of the doc, and the use case continues (UC changed on 2026-12-27, GitHub issue #146) | U |
| TC-BRW-14 | 4e | REQ f01dad12-61b1-4ffd-a50f-c6f511188409 | an empty docs folder | an empty table with a note | U, E |
| TC-BRW-15 | 5a | REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0 | case `de-only`, English selected | the row in German with a warning that English is missing | U |
| TC-BRW-16 | 5 | REQ 3c3b3a6e-1b64-40d1-8651-a55c273ba772 | the cases `cls-internal`, `cls-confidential`, `cls-secret`, `cls-free-text` | all docs are shown without a warning; the classification is not shown | U |
| TC-BRW-17 | 5 | REQ a01a22dc-2a00-4301-b8ce-287302ffc76a | a terminal of 113 × 19, and a wider one | the table, the header and the footer fit; no line is cut off the screen; 4 docs per page at 113 × 19; no column is wider than the window; a warning is shown in full when it fits, and the ⚠ counts as two columns (tries of the project lead on 2026-12-27, findings G1 and G2 of the review of PR #132) | U, E |

### UC 54fc7288: Find Docs With Search, Filter and Sort

| Test | UC step | REQs | Precondition or input | Expected result | Type |
|---|---|---|---|---|---|
| TC-FND-01 | 1 to 2 | REQ 472493f8-07c9-43b9-8dba-c187a2362bf1 | a filter on one column: values from a list, "contains a text", a date range | the first page of the docs that match | U, E |
| TC-FND-02 | 3 to 4 | REQ 472493f8-07c9-43b9-8dba-c187a2362bf1 | a second filter on another column | the docs that match both filters | U, E |
| TC-FND-03 | 5 to 6 | REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 303c5812-5deb-487f-8a98-6f8bbbab7694 | a part of a word, in upper and lower case, with umlauts (case `search-word`); in all columns and in one column | the matching docs with "n of m docs"; the hits are highlighted; the body of a doc is not searched | U, E |
| TC-FND-04 | 7 to 8 | REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c | sort by each column, both directions (the client asked for it on 2026-12-27, QA eee0d81d-fa21-4537-aa1a-1d00eaab8f31, 0.0010) | the first page in the new order | U, E |
| TC-FND-05 | 2, 6, 8 | REQ 10e41b79-c642-4adf-8fec-9f2060315680 | the corpus; a search, a filter, a sort | the first page of the result within 7 seconds | P |
| TC-FND-06 | 6a | REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad | a search that matches no doc | SpecVwr shows that no doc matches; the user can remove the search or the filter | U, E |
| TC-FND-07 | all | REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 | search, filter and sort with the keyboard only | every function works without a mouse | E |
| TC-FND-08 | 5 to 6 | REQ 80be3836-6781-4659-b3c1-d66bb3f51cad | a search for "in", "out" or a single digit | only the docs whose values contain the text; the labels of the references are not searched (regression test for finding E1 of the review of PR #132) | U |
| TC-FND-09 | 6a | REQ 80be3836-6781-4659-b3c1-d66bb3f51cad, REQ 9cd9aa50-cce0-443a-9399-2fbb57b739f7 | a search without hits, then ↓, PgDn and ↑ | the selection never goes below the first row, and ↑ reaches the search line again (regression test for finding E2) | U, E |

### UC a788d4f7: Follow a Reference to a Related Doc

| Test | UC step | REQs | Precondition or input | Expected result | Type |
|---|---|---|---|---|---|
| TC-REF-01 | 1 to 2 | REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994, REQ 87389da8-30de-42ef-929c-1fac77c9dea4 | a doc with typed and untyped references (cases `many-out`, `self-and-special-refs`, `ref-linebreak`, `ref-linebreak-boundary`) | every reference in the doc is shown, and no other; the selected one opens | U, E |
| TC-REF-02 | 3 to 6 | REQ dc61158b-38ce-4236-8be3-4a4e5613fe38 | three docs opened along references | the trail shows them with type and title; Esc goes back one step at a time | U, E |
| TC-REF-03 | 1a | REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 | case `hub` (40 incoming references) | the docs that refer to the doc are listed and can be opened | U, E |
| TC-REF-04 | 2a | REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937 | cases `missing-ref`, `example-uuid` | a ⚠ warning with the reference that is not found | U |
| TC-REF-05 | 2b | REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f | case `unsupported-refs` | a neutral marker such as "ADR - not shown" for the ADR and the SYSRS (REQ 8cc825b6 is narrowed to ADR and SYSRS, decided by the product owner on 2026-12-28, comment on PR #147, GitHub issue #148), no warning, the doc does not open; `FEAT feat-99-lorem-ipsum` is no reference (only a UUID is a specmgr id) | U |
| TC-REF-06 | 5a | REQ 068f7348-209a-469c-a024-8f6a97aa33df | several docs open; the key Home | the table is shown | E |

### UC a16bd780: Read a Doc

| Test | UC step | REQs | Precondition or input | Expected result | Type |
|---|---|---|---|---|---|
| TC-READ-01 | 1 to 2 | REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a | a doc with frontmatter and Markdown (case `large-doc`) | the frontmatter without the field classification, the title and the body | U, E |
| TC-READ-02 | 3 | REQ 58c1fdb8-871a-4bd7-99d3-13e95d29474a | a long doc | the user scrolls line by line and page by page | E |
| TC-READ-03 | 4 to 5 | REQ 0890636c-5b70-4ffa-ac48-ebeb312744a4 | the doc is closed | the table at the same position (page, row and cell) | U, E |
| TC-READ-04 | 2a | REQ 0e5b76b5-a109-4b53-8339-e25586372c77, REQ 7a9e0259-9eb4-4ede-87fe-64396fa6a393 | the user copies the UUID | the UUID is on the clipboard, and SpecVwr confirms it | E |
| TC-READ-05 | 2d | REQ 0e5b76b5-a109-4b53-8339-e25586372c77 | a terminal without clipboard access (for example over SSH) | the UUID is shown, so that the user can select it | E |
| TC-READ-06 | 2b | REQ 7dceb03d-f390-46a9-afa5-a1fcf76236c0 | cases `en-de`, `de-other-status` | the selected language variant with its own status and title | U, E |
| TC-READ-07 | 2c | REQ e5afbfa8-8c8b-4a58-a047-e17275703744 | case `de-invalid` | the doc as far as possible, with a ⚠ warning | U |
| TC-READ-08 | 2 | REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 | the injection cases (`inj-ansi`, `inj-osc8`, `inj-control`, `inj-unicode`, `inj-html`, `inj-links`, `inj-long-line`, `inj-nesting`, `inj-title`, `inj-svg`, `inj-cells`) | the content is shown without the effect of a sequence; no link opens, nothing is loaded, nothing runs | U, S, E |
| TC-READ-09 | all | REQ c2f70569-d631-49ed-8d81-060b5e4334f4 | the test set before and after a session | no file of the docs folder is changed, created or deleted | I |

### UC 72ed8ae2: Check New Artifacts After an Interview in the First Version

| Test | UC step | REQs | Precondition or input | Expected result | Type |
|---|---|---|---|---|---|
| TC-CHK-01 | 1 to 2 | REQ fba74ea5-eef9-402d-a90c-8f6be85a1e90 | a doc is changed while the view is closed; the view is opened again, OpenCode keeps the server part loaded | the table shows the change, and the read time in the header is new | E |
| TC-CHK-02 | 3 | REQ 15c537b0-6922-4690-9eb8-0af7ce4b037c | sort by the date of the last change (`updated`), newest first | the newest docs at the top | U, E |
| TC-CHK-03 | 3a | REQ 472493f8-07c9-43b9-8dba-c187a2362bf1, REQ 80be3836-6781-4659-b3c1-d66bb3f51cad | a date filter, or a search for a name | the new artifacts | U, E |
| TC-CHK-04 | 4 to 6 | REQ 9e0ff2f5-ea1d-4217-8649-b111ee3ca994, REQ d3310bd9-8c77-48d1-9073-6b05127dfb62 | a new artifact | it opens; its outgoing and incoming references open | E |
| TC-CHK-05 | 5a | REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937 | a reference to a missing artifact | a ⚠ warning | U, E |
| TC-CHK-06 | 6a | REQ 840cc1d4-081c-48ed-92a7-0e1a77a441a8 | the filter "only rows with warnings" | only the rows with warnings, also "unsupported type", and the number of warnings | U, E |

### Requirements Without a Use Case Step

| Test | REQs | Precondition or input | Expected result | Type |
|---|---|---|---|---|
| TC-NFR-01 | REQ 8533534e-649e-4d14-864d-81fd9dd403db | the keymap of SpecVwr | SpecVwr does not use Ctrl+Shift+C, Ctrl+Shift+V, Alt+Shift+Enter, Ctrl+A, Ctrl+E and Ctrl+L | U, E |
| TC-NFR-02 | REQ c4c064eb-3d97-442d-9d6a-a98790091728 | the plugin | SpecVwr registers no tool or other interface that gives doc content to the AI model | U |
| TC-NFR-03 | REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4 | a session with the network logs switched off | no network connection | E, S |
| TC-NFR-04 | REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b | each of: file only, network only, both, none | the logs go only where they are switched on, in OpenTelemetry format | U, I |
| TC-NFR-05 | REQ 83ba66d1-a64a-4537-96b7-93f862930d1b | with and without the environment variable for the log folder | the log file is in that folder, or in the current working directory | U |
| TC-NFR-06 | REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d | a log file in the project | git does not see it (`.gitignore`) | I |
| TC-NFR-07 | REQ 884270b0-5c16-4827-acd5-2e72f3835012 | every screen and message | the user interface is in English | E |
| TC-NFR-08 | REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 | the logs with the injection cases | no doc content in the logs, and no sequence in them | U, S |
| TC-NFR-09 | REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 | the injection cases in the id, the title and the other values, in the table, the references list (also an incoming doc) and the trail | each value is cleaned before it is shown (regression test for finding E3 of the review of PR #132) | U, S |

The logs REQ 3d8e233b-3b28-4210-be16-974a0ca703e8 and the frontmatter REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7 are new in PR #46; when it is merged, TC-NFR-08 also names REQ 3d8e233b and TC-BRW-11 REQ 4147c66b.

## Test Data

- The test set of feat-8 is the source of the expected results of the unit and integration tests: the column "SpecVwr" of `tests/fixtures/reference-docs/CASES.md` is the expected result of each case, and the column "REQ" names its requirements. A test reads the case, runs SpecVwr on its files, and compares the result with that column.
- The test set is generated and checked by the gate `check-reference-docs`; a change of an expectation is a change of the generator (`.specmgr/feat/feat-8-reference-doc-generator/bin/`) and needs the review of the code owner (`AGENTS.md`).
- PR #140 changes six expectations after the decisions of 2026-12-20 (the cases `bad-status`, `type-mismatch`, `de-invalid`, `inj-html`, `inj-svg`, `unsupported-refs`); the tests use the expectations after that merge.
- The corpus of the performance tests is generated and anonymised, with some thousand docs (task 28); it is not stored in the repository when it can be generated again.

## Traceability

Each of the 53 REQs of the first version is in at least one test case above, or is checked by a gate or a review:

| REQs | Checked by |
|---|---|
| REQ c123cdb2-e89f-410a-9bc6-5a58ea25c319 (REUSE), REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f (AGPL) | gate `reuse-lint` |
| REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024 (CI gates), REQ 5d94e14a-5632-4d7b-ad14-eb27b06bf24c (coverage) | the CI of each pull request (task 24) |
| REQ 37f868d0-a671-4a02-8316-0a46c52b3007 (architecture model) | the export of the views and their check (task 24 of the project plan) |
| REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480 (SECURITY.md, CONTRIBUTING.md), REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5 (fixes for two versions) | the review of task 43 and task 32 |
| REQ 4234b4d7-8b63-487e-ade3-4afab3e52b82 (npm package), REQ 555544de-a3a9-40bd-b066-eefef50b410a (plugin conventions), REQ c61eb452-905b-4133-87f2-ce2aca714e52 (OpenCode v2), REQ 055b79d7-6787-4607-a178-c9b59f8c527d (Linux and Windows) | the installation from the package in the end-to-end and acceptance tests on both systems (task 31, task 35) |

## Open for the Product Owner

1. Done on 2026-12-27, no question: UC 88392659, extension 4d, said that a format version that SpecVwr does not support is an error of the setup; the product owner had already decided that it is a warning of the doc (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030), so the UC and its diagram follow his decision (GitHub issue #146, decided by the project lead).
2. Decided by the product owner on 2026-12-28 (comment on PR #147): one row marked "unsupported type" in the table; the doc view shows the frontmatter and the cleaned raw text only; REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9 is changed. The question was: UC 88392659, extension 4c, says that a doc of an unknown type shows its frontmatter and raw Markdown; REQ e5afbfa8 lists an unknown type as an invalid doc with a warning. TC-BRW-12 tests the row marked "unsupported type"; is the raw Markdown in the table or only in the doc view? View of the project lead (2026-12-27): the table shows one row with the warning; the doc view shows the frontmatter and the raw text, cleaned (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
3. Decided by the product owner on 2026-12-28 (comment on PR #147): `@microsoft/tui-test` is accepted, pinned exactly and installed with `--ignore-scripts`; the native `koffi` goes under threat T11 (RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5). The question was: the tool for the end-to-end tests in the terminal: the project lead chose `@microsoft/tui-test` on 2026-12-27 after a try on Windows (see "Test Types"); its risks: a 0.x API (pinned exactly) and a native library (`koffi`, a supply-chain point, threat T11). Does the product owner accept it?
4. Decided by the product owner on 2026-12-28 (D2, comment on PR #140): the type of the folder, without its own warning, as specmgr 0.40.0 does; the rule is in REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3. The question was: the case `type-mismatch`: which type SpecVwr shows, the one of the frontmatter or the one of the folder, is not in the REQs (feat-108, PR #140). View of the project lead (2026-12-27): the type of the folder, without a warning, as specmgr 0.40.0 does (it takes the type from the folder; the docs folder follows SpecMgr, REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f); after his answer, the rule goes into REQ e5afbfa8 or REQ 12682c70 and into the row of `CASES.md`.

## For the Check by the Project Lead

- Are the test cases per use case complete, and are the expected results right?
- Is a manual end-to-end test with a protocol acceptable until a tool is chosen, or should task 24 choose a tool before P2? Decided by the project lead on 2026-12-27: `@microsoft/tui-test`, set up in the CI in task 24; manual until then.
- Does each end-to-end test run on both systems, or only a part of them on Linux? Decided by the project lead on 2026-12-27: all on both.
- Should the acceptance test (task 35) use these test cases, or a shorter list with the client? Decided by the project lead on 2026-12-27: a short list of about 10 test cases from this concept: the main flow of each of the five use cases, along UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934 as in the time jump of 2026-12-27, and the special states (empty folder, folder not found, a doc with a warning); the other test cases are checked by the CI and by the project lead before the acceptance; the list is agreed with the maintainer in task 33.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-31 14:00:11.887Z - Decisions of the product owner of 2026-12-28

The test concept follows the decisions of the product owner of 2026-12-28 (comment on PR #147; D2, comment on PR #140):
- TC-BRW-03 has the case `type-mismatch`: the type of the folder, without its own warning (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3).
- TC-BRW-12: one row marked "unsupported type"; the doc view shows only the frontmatter and the cleaned raw text (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9).
- TC-REF-05: REQ 8cc825b6-57c1-4282-9f0b-fc2d6f46982f is narrowed to ADR and SYSRS (GitHub issue #148).
- The end-to-end tool `@microsoft/tui-test` is accepted, pinned exactly and installed with `--ignore-scripts`.
- The open questions 2, 3 and 4 are decided.

### 2026-12-28 14:00:00.000Z - Example of the neutral marker in TC-REF-05

TC-REF-05 gave "FEAT - not shown" as the example of the marker for the ADR and the SYSRS reference; a FEAT id is no reference (REQ 87389da8-30de-42ef-929c-1fac77c9dea4), so the example is now "ADR - not shown". Found in the review for the product owner.

### 2026-12-27 15:44:41.000Z - Checked by the project lead

Irene checked the draft point by point and decided:
- The unit tests run in Node; the CI also runs them in Bun 1.4.4, the Bun of OpenCode 2.6.6.
- There are three new regression test cases (TC-FND-08, TC-FND-09, TC-NFR-09) and two changed ones (TC-BRW-04, TC-BRW-17), for 56 test cases in total.
- The end-to-end tests use `@microsoft/tui-test`, after a try on Windows with OpenCode and the prototype.
- All end-to-end, performance and acceptance tests run on both systems.
- The acceptance test uses a short list of about 10 test cases.
- UC 88392659, extension 4d, follows the decision of the product owner (GitHub issue #146).
- The test concept has a view of the project lead on the open questions 2 and 4.

### 2026-12-27 13:20:44.000Z - Draft

Draft from the five use cases of the first version, the 53 REQs without the tag `vnext`, the gates and the test set of feat-8, for the check by the project lead.
