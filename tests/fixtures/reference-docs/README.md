# Reference Set of Test Docs

A fixed set of synthetic specmgr docs for the tests of SpecVwr (feat-8,
GitHub issue #8). It does not change with the docs of this repository.

All text is made up: lorem ipsum, invented titles and made-up German words.
There are no names, no customer data and no real secrets. The injection
cases contain harmless markers (`SPECVWR-TEST`), no working exploits; their
links point only to the reserved domain `example.invalid`.

## How It Is Made

The folder `docs/` and the file `CASES.md` are generated; do not edit them.
The generator is
`.specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py`;
its arguments for this set (`--total 130 --de 0.1 --cases --seed 42`) are
in `scripts/gates/check-reference-docs.py`. The same arguments give the
same files.

- `just check-reference-docs` (gate): generates the set again and compares
  it byte for byte with this folder, then lints each case and compares the
  result with the column "Lint" of `CASES.md`.
- `just reference-docs`: makes `docs/` and `CASES.md` again after a change
  of the generator; check the diff before the commit.

- 130 generated docs of all 13 supported types, with references between
  them, and 13 German variants.
- 50 edge cases in 58 files; `CASES.md` lists them with the requirement
  that each one tests, what SpecVwr must show and the result of
  `specmgr lint` 0.40.0.
- The setup cases (`.env`, missing or empty docs folder, format version)
  are in `../setup/`.
- The large set for the speed tests (3,000 docs) is not committed; make it
  with the same script and `--total 3000 --de 0.1` into a temporary folder.

## Findings

- `specmgr lint` 0.40.0 does not detect three invalid docs: a doc without
  frontmatter, a doc without an id, and a doc whose id differs from the id
  in the file name (cases `no-frontmatter`, `no-id`, `id-mismatch`). If
  SpecVwr reads the docs through the specmgr CLI, it must check these
  itself (input for task 12 of the project plan).
- `specmgr lint` rejects raw HTML in a Markdown doc and a `<script>` in an
  SVG doc; these docs are invalid, so SpecVwr shows a warning.
- `specmgr lint` 0.40.0 does not find the frontmatter of a doc that starts
  with a UTF-8 byte order mark (case `bom`: "expected heading h1, got
  h2"); a doc with CRLF line endings is valid (case `crlf`). For `crlf`,
  SpecVwr shows a normal row: CRLF is not one of the problems of REQ
  e5afbfa8, and SpecVwr does not repeat the checks of specmgr. For `bom`,
  SpecVwr reads the doc without the BOM and shows a warning that
  `specmgr lint` does not accept the file (REQ e5afbfa8; product owner,
  2026-12-25, GitHub issue #117). The doc of the case `crlf` is marked `-text` in `.gitattributes`,
  so that git keeps its line endings.
- The product owner answered the five cases that the requirements did not
  answer (2026-12-17, QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0040 to
  1.0080); `CASES.md` has the answers: two docs with the same id, a doc
  outside the folder layout, a reference to itself, a UUID in upper case or
  inside a word, and a UUID in a code block (it is a reference).

## Coverage of the Requirements

Each requirement of SpecVwr (`docs/req/`), with the cases or the set that
tests it. "Generated docs" means any doc of the set; "large set" means the
3,000 docs; "run time" means that the test changes a copy of this folder.

| REQ | Title | Tested with |
|---|---|---|
| 055b79d7 | Run on Linux and Windows | not with docs (platform) |
| 068f7348 | Go Straight Back to the Table | generated docs |
| 0890636c | Show the Table Again at the Same Position | generated docs |
| 0e5b76b5 | Copy the UUID of a Doc to the Clipboard | generated docs |
| 0eeae506 | Pass the CI Gates Before a Merge | not with docs (process) |
| 10e41b79 | Show the Result of a Search, Filter or Sort Within 7 Seconds | large set |
| 12682c70 | Support the SpecMgr Doc Types Except ADR, FEAT and SYSRS | generated docs (13 types); `sysrs`, `adr-folder`, `unknown-type`, `not-a-doc` |
| 15c537b0 | Sort the Table by a Column | `title-unicode`, `title-same`; generated docs |
| 19241fc9 | Show a Warning for a Missing Referenced Doc | `missing-ref`, `example-uuid`; large set with `--dangling` |
| 21b5b56d | Mark the New and Changed Docs | run time: add and change a doc in a copy |
| 303c5812 | Show the Number of Docs in the Table | generated docs and cases (count from `CASES.md`) |
| 316a93c5 | Show the First Page Within 20 Seconds | large set; `large-doc` |
| 31d2ae86 | Show an Error When the Setup Is Not Usable | `../setup/` (`env-missing-docs-dir`, `no-docs-dir`); run time: an unreadable `.env` |
| 343d6750 | Keep the Log Files Out of the Repository | not with docs (logging) |
| 3667bb3a | Keep All Data on the Local Computer | `inj-links` (a remote image must not load) |
| 37f868d0 | Document the Architecture With the Rozanski and Woods Viewpoints in Structurizr | not with docs (documentation) |
| 3c3b3a6e | Show All Docs Regardless of Classification | `cls-internal`, `cls-confidential`, `cls-secret`, `cls-free-text` |
| 3c42b28e | Publish Under AGPL-3.0-only | not with docs (licence) |
| 4234b4d7 | Deliver SpecVwr as an OpenCode Plugin Package | not with docs (delivery) |
| 472493f8 | Filter the Table on More Than One Column | generated docs (types, status, languages) |
| 47ab37a7 | Log to a Local File and Over the Network Independently | not with docs (logging) |
| 555544de | Follow the OpenCode v2 Plugin Conventions | not with docs (plugin) |
| 58c1fdb8 | Show the Content of a Doc | generated docs; `large-doc`; `inj-*` |
| 5d94e14a | Reach 99 Percent Line Coverage With the Unit Tests | not with docs (the unit tests use this set) |
| 67443692 | Show the Docs in a Table | generated docs; `title-long`, `many-out`, `hub`, `inj-title` |
| 6d2bb968 | Protect the Doc View Against Markdown Injection | `inj-ansi`, `inj-osc8`, `inj-control`, `inj-unicode`, `inj-html`, `inj-links`, `inj-long-line`, `inj-nesting`, `inj-title`, `inj-cells`, `inj-svg`, `unknown-type` |
| 73056625 | Provide a Security Policy and a Contribution Guide | not with docs (repository) |
| 76b86c66 | Show a Doc of an Unknown Type as Unsupported | `unknown-type` |
| 7a88b78e | Read the Docs Again on a Refresh Key | run time: change a doc in a copy, then refresh |
| 7a9e0259 | Confirm the Copy of the UUID | generated docs |
| 7dceb03d | Show One Row per Doc in the Selected Language | `en-de`, `de-only`, `de-invalid`, `de-other-status`; 13 generated German variants |
| 80be3836 | Search in the Columns and Highlight the Hits | `search-word`, `self-and-special-refs` |
| 83ba66d1 | Set the Log Folder With an Environment Variable | not with docs (logging) |
| 840cc1d4 | Filter the Rows With Warnings and Show the Number of Warnings | the invalid cases; `missing-ref` |
| 8533534e | Do Not Take Away the Keys of OpenCode and the Terminal | not with docs (keys) |
| 884270b0 | Show the User Interface in English | `en-de` (the user interface stays English with German docs) |
| 87389da8 | Show Every Reference in the Docs and Only These | `self-and-special-refs`, `example-uuid`, `missing-ref`, `ref-linebreak`, `ref-linebreak-boundary` |
| 8cc825b6 | Show a Neutral Marker for a Reference to an Unsupported Type | `unsupported-refs` |
| 9cd9aa50 | Use All Functions With the Keyboard Only | generated docs |
| 9e0ff2f5 | Follow a Reference to the Referenced Doc | generated docs; `many-out`, `self-and-special-refs` |
| a01a22dc | Work in a Terminal of at Least 113 Columns and 19 Rows | `title-long`, `many-out` |
| a3ad3ca0 | Show Each Next and Previous Page Within 7 Seconds | large set |
| a5b71ec1 | Fix Security Problems in the Current and the Previous Version | not with docs (process) |
| aac19c4e | Write the Logs With OpenTelemetry | not with docs (logging) |
| c2f70569 | Do Not Change the Docs | any set: compare the checksums of all files before and after a run |
| c4c064eb | Do Not Give Doc Content to the AI Model | rejected; not tested |
| c61eb452 | Run as an OpenCode v2 Terminal Plugin | not with docs (plugin) |
| c8844346 | Filter the New and Changed Docs | run time: add and change a doc in a copy |
| d3310bd9 | Show the Docs That Refer to a Doc | `hub` (40 incoming references); generated docs |
| dc61158b | Go Back Along the Trail of Opened Docs | generated docs (follow several references) |
| e445fab2 | Read the Docs Folder From the SpecMgr Configuration | `../setup/` (`env-docs-dir`, `env-without-docs-dir`, `no-env`) |
| e5afbfa8 | Show a Warning for an Invalid Doc | `no-frontmatter`, `open-frontmatter`, `bad-status`, `no-id`, `id-mismatch`, `bad-yaml`, `no-title`, `empty-file`, `type-mismatch`, `not-utf8`, `layout`, `de-invalid`, `crlf`, `bom`, `../setup/unsupported-version` |
| f01dad12 | Show an Empty Table With a Note When the Docs Folder Is Empty | `../setup/empty-docs-dir` |
| f37bc57a | Show the Table in Pages | generated docs (more than one page); large set |
| fba74ea5 | Open SpecVwr With a Command | not with docs (command) |
