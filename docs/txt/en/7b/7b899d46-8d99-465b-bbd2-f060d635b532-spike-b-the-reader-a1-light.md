---
classification: null
created: '2026-12-22T08:20:33.879+01:00'
id: 7b899d46-8d99-465b-bbd2-f060d635b532
status: draft
type: txt
updated: '2026-12-25T09:15:40.938+01:00'
version: 1.0.0
---

# Spike B: The Reader A1 Light

<!-- Spike B, task 46 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3); GitHub issue #83; feature feat-83-spike-b-reader-a1-light. -->

This TXT reports the results of spike B (task 46 of the project plan, TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; GitHub issue #83; feature feat-83-spike-b-reader-a1-light). After spike A, the product owner decided that SpecVwr reads the files directly, but only a fixed part of the format ("A1 light"), so that it does not repeat the parsing and the validation of specmgr (review of PR #72, 2026-12-20; TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc). Spike B builds this reader in the proof of concept and measures it with the test set of feat-8. The JSON output of specmgr (dfch/biz.dfch.SpecMgr#310) is not needed for the first version.

The spike was planned for Tue 2026-12-22; the code was written on Mon 2026-12-21. The details, with the sources, are in the Design Notes of the feature plan.

## Set-Up

- OpenCode 2.6.6 (pinned in `scripts/install-opencode.sh`, PR #84) on Windows 11 (ARM64) and in WSL 2 (aarch64); the proof of concept in `poc/specvwr-poc`, started in `poc/try`.
- The reader: `src/reader.ts` (the reader), `src/docsdir.ts` (the docs folder), `src/index.ts` (the RPC `rows`), `src/tui.tsx` (the columns Refs and Warning); based on the path check of the RPC (issue #48, PR #85).
- The YAML parser: the npm package `yaml` 2.9.1, pinned exactly, in YAML 1.1 mode (decided by the project lead on 2026-12-21). specmgr 0.40.0 reads the frontmatter with python-frontmatter 1.3.0 and the `SafeLoader` of PyYAML 6.0.5, which follows YAML 1.1; so both read the same values (for example an unquoted date).
- The test set of feat-8 with the reference command of TXT 57546c95-4db4-4221-abaf-336607ce7b5e (`--total 3000 --seed 42 --de 0.1 --dangling 0.02 --cases`), generated outside the repository: 3,347 files, 3,345 of them with a UUID in the file name. The fixed edge cases and setup cases in `tests/fixtures/`.
- Running SpecMgr servers during the measurement in OpenCode: on Windows, only the servers of the OpenCode session of the test, with no Claude Code session open (the project lead, 2026-12-22); in WSL 2 also no other session (the project lead, 2026-12-22).

## Answers

### REQ-001 to REQ-004: The Rules of A1 Light

The reader follows the four rules of the decision:

1. The frontmatter with a safe YAML parser and the static fields `id`, `type`, `status`, `created`, `updated`, `version`. YAML 1.1 has no custom tags in the parser; no code runs; at most 100 aliases (against a "billion laughs" document); duplicate keys are invalid (threat T05 of TXT 1d93c08a-effd-4bda-9277-385b80143147).
2. The title is the first H1 outside a fenced code block; for an SVG doc it is the `<title>` element, and the frontmatter is in `<metadata id="specmgr">`.
3. References: every `<TYPE> <uuid>` is typed, every other lower-case UUID is untyped, the entries of `## Related Artifacts` are typed; a reference to the doc itself, a UUID in upper case and a UUID inside a word are not references; a UUID in a fenced block is a reference (REQ 87389da8-30de-42ef-929c-1fac77c9dea4; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0060 to 1.0080).
4. The types are a static list (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3); ADR, FEAT and SYSRS are read for the neutral marker but get no row.

44 unit tests check the rules with the edge cases of feat-8 and with small inline docs (`node --test src/*.test.ts`, Node.js 24.19.0 on Windows): 43 pass, 1 is skipped on Windows (an unreadable `.env` needs Linux). The Node.js of WSL 2 (22.22.1) has no TypeScript support, so the unit tests run on Windows only.

### REQ-005: Invalid Docs

The reader reports the problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 (changed on 2026-12-20) and nothing else: not UTF-8, no frontmatter or a frontmatter that is not closed, not valid YAML, no `id`, no `type`, an unsupported type, an `id` that differs from the file name, an unsupported format version, no title. A doc outside the folder layout gets a warning too (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 1.0050). In the test set, these are 10 docs, the edge cases that are still invalid under the changed REQ.

### REQ-006: The Docs Folder

The docs folder is `SPECMGR_DOCS_DIR` from the environment, else from the first `.env` file upward from the location directory, else `docs`, resolved against the location directory (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f, note of 2026-12-20). The plugin option `docsDir` of the proof of concept is removed; `poc/try/.env` sets the docs folder. The setup cases of feat-8 pass: `env-docs-dir`, `env-without-docs-dir`, `no-env`, and an error marked with ✖ that names the folder for `env-missing-docs-dir` and `no-docs-dir` (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd).

### REQ-007: Measurement

Times of the server part: list the files, read and parse them, build the index of the references.

| Docs | Where | Files | Server | Read | Index | Total | Source |
|---|---|---|---|---|---|---|---|
| This repository | Windows, OpenCode | 122 | 21.5 ms | 16.2 ms | 0.7 ms | 28 ms | the project lead, 2026-12-21 |
| This repository | WSL 2, OpenCode (`/mnt/c`) | 122 | 115.4 ms | 56.5 ms | 1.2 ms | 128 ms | the project lead, 2026-12-21 |
| Test set | Windows, Node.js outside OpenCode (3 runs) | 3,345 | 1.55 to 1.73 s | 1.23 to 1.41 s | 14 to 20 ms | | 2026-12-22 |
| Test set | Windows, OpenCode, first run | 3,345 | 2,442.6 ms | 2,395.2 ms | 13.3 ms | 2,473 ms | the project lead, 2026-12-22 |
| Test set | Windows, OpenCode, runs 2 and 3 | 3,345 | 261.4 to 273.5 ms | 215.8 to 222 ms | 10.9 to 11.9 ms | 312 to 315 ms | the project lead, 2026-12-22 |
| Test set | WSL 2, OpenCode (`/mnt/c`, 3 runs) | 3,345 | 3,175.4 to 3,471.5 ms | 2,163.1 to 2,238.8 ms | 10 to 12.8 ms | 3,223 to 3,510 ms | the project lead, 2026-12-22 |

In OpenCode on Windows, the test set gave 3,343 rows, 2 hidden files and 279 rows with ⚠ in all three runs. The ⚠ count includes the rows with a missing referenced doc (the dangling references of `--dangling 0.02`), not only the 10 invalid docs of REQ-005. The first run read the files from a cold cache. In runs 2 and 3, the read in OpenCode (216 to 222 ms) was faster than the read with Node.js outside OpenCode (1.23 to 1.41 s); the spike did not examine the cause.

In WSL 2, the test set gave the same 3,343 rows, 2 hidden files and 279 rows with ⚠ in all three runs. All three runs took 3.2 to 3.5 s; there was no faster warm run as on Windows. The read through `/mnt/c` (2.16 to 2.24 s) took about 10 times as long as the warm read on Windows, but the first page is still well within the 20 seconds of REQ 316a93c5-4a82-4ebf-8937-36d731c36924. The rest of the server time, about 1 s in WSL 2 against about 35 ms on Windows, is mainly the list of the files through `/mnt/c` (the header does not show the list time `listMs` of the server).

For comparison: the direct read of spike A took 1 to 3.5 s for 3,285 docs, the way through MCP 34 to 475 s (TXT 7abbcc52-a11b-41d8-9a4f-296feaf528dc); the first page must be shown within 20 seconds (REQ 316a93c5-4a82-4ebf-8937-36d731c36924).

## Findings

1. OpenCode gives the plugin `@opencode/plugin` and the TUI packages itself. A plain `npm install` in the plugin also installed `@opencode/plugin` 2.5.1 and its tree of 296 packages, which would give the plugin a second copy of the API and of Solid. So `@opencode/plugin` is a peer dependency now, and the install is `npm install --ignore-scripts --omit=peer --no-package-lock`: only `yaml` (no dependencies, no install script). There is no lockfile, because npm writes the 304 packages of the peer tree into it. How the release ships its own dependencies is open (task 31 of the project plan, threat T11).
2. CASES.md of feat-8 was generated before REQ e5afbfa8 changed on 2026-12-20: it still expects a warning for `bad-status`, `type-mismatch`, `de-invalid`, `inj-html` and `inj-svg`, which the reader does not give any more, because SpecVwr does not check the schema.
3. CASES.md expects a neutral marker for `FEAT feat-99-lorem-ipsum`; under "only a UUID is a specmgr id" (product owner, 2026-12-20) a FEAT id is not a reference.
4. The rendered diagrams in `docs/img/*.svg` have a file name that starts with a UUID but no specmgr metadata. The reader treats an SVG without `<metadata id="specmgr">` as not a doc; before this rule, they gave 13 rows with warnings in the docs of this repository. This rule was a proposal of the spike and is not taken over: the project lead decided on 2026-12-24 that the REQs stay, because more warnings do not matter. An SVG without specmgr metadata is an invalid doc with a warning (no frontmatter, REQ e5afbfa8-8c8b-4a58-a047-e17275703744), and the server part (task 26) follows the REQ; the reader of the spike is not changed. The reader reads no references from an SVG doc; the one SVG doc of this repository (VP01) holds only its own UUID, so the server part (task 26) decides whether SpecVwr reads the references in the text of an SVG.
5. An unsupported format version is a warning of one doc in REQ e5afbfa8 but an error of the setup in REQ 31d2ae86 and in the setup case `unsupported-version`; the reader gives the warning, and the rule for the error is open.
6. In the docs of this repository, 8 docs have references to 26 docs that are not in the folder; none of them is a broken reference: docs on the branches of the draft pull requests #44, #46 and #56 (TXT b048e07f-429c-4cbb-81f0-70080b62c52c, TXT 1d93c08a-effd-4bda-9277-385b80143147, TXT 30490230-e764-49f3-acf1-45e597223d25), docs in the repository efz-validation-2027, and the example UUID that PR #80 replaces. SpecVwr shows a warning for each, as REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937 asks.
7. After a change of the plugin code, OpenCode kept the old code until `opencode2 service stop` and `start`; OpenCode must be started in `poc/try` (tests of issue #48, 2026-12-21).
8. A date without quotes in the frontmatter (for example `created: 2026-12-07`) is a date in YAML 1.1. The reader shows it as ISO text in UTC (`2026-12-07T00:00:00.000Z`), specmgr as `2026-12-07`. specmgr writes the dates with quotes, so only a doc that is edited by hand is affected. The data model (task 16) decides how SpecVwr shows such a value (review of the code by the project lead, 2026-12-22).
9. The reader finds the references line by line. In a hard-wrapped paragraph, a line break between the type and the UUID (`(QA` at the end of a line, the UUID at the start of the next one) makes a typed reference an untyped one: 292 references in 54 docs of this repository. The count in the column Refs does not change, because it counts typed and untyped references together. In Markdown, a line break in a paragraph counts as a space. Whether a typed reference can have a line break between the type and the UUID is a question for the product owner; if yes, the server part (task 26) must find it. The reader requires exactly one space between the type and the UUID; two spaces or a tab do not occur in the docs of this repository (review of the code by the project lead, 2026-12-22).
10. The reader reads only a part of the `.env` format: `[export ]KEY=VALUE`, a value in single or double quotes, a plain value with a ` #` comment. python-dotenv, which specmgr uses, also replaces escapes in double quotes (`"C:\new\docs"` has a line break for specmgr), `${VAR}` and values over several lines. For a plain path, both give the same folder. The server part (task 26) decides whether SpecVwr reads the full format or gives a warning for a value that it does not read (review of the code by the project lead, 2026-12-22).
11. The reader finds the docs folder like specmgr 0.40.0 in the usual setup, with two differences. (1) When `SPECMGR_DOCS_DIR` is set but empty in the environment and the `.env` file has a value, the reader uses the value of the `.env` file; specmgr uses `docs`, because python-dotenv does not overwrite a variable that is set, and specmgr treats an empty value as not set. (2) specmgr looks for the `.env` file upward from its own installation folder first and only then from the working directory (`find_dotenv(usecwd=False) or find_dotenv(usecwd=True)`); the reader looks only from the location of OpenCode, as REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f says. With a `.env` file in a folder above the installation of specmgr, both can show different folders. The server part (task 26) decides how SpecVwr handles both cases (review of the code by the project lead, 2026-12-22).
12. One doc file that cannot be read (no read permission, a lock of another program) makes the RPC `rows` fail as a whole, because the files are read with `Promise.all`; the table shows no doc. The server part (task 26) reads each file on its own and shows a file that cannot be read as a row with ⚠, as for the other problems of REQ e5afbfa8-8c8b-4a58-a047-e17275703744 (review of the code by the project lead, 2026-12-22).
13. When the frontmatter of a doc is not valid YAML or has no `id`, the index of the proof of concept does not know the doc: the docs that refer to it get "missing referenced doc", its row shows `←0` and an empty id. The UUID at the start of the file name is known. The server part (task 26) uses it as the id of such a doc, so that only the doc itself gets the ⚠ (review of the code by the project lead, 2026-12-22).
14. The column Refs counts an incoming reference once for each file that refers to the doc, so an English doc and its German variant with the same references count twice (`←2` for one referring doc). The docs of this repository have no German variants; the test set has 313. The data model (task 16, Doc and Variant) decides whether a reference counts once for each doc or for each variant (review of the code by the project lead, 2026-12-22).
15. The proof of concept starts the read of all files at the same time (`Promise.all`). In WSL 2 the limit of open files is 10,240 (`ulimit -Sn`), so the 3,345 files of the test set were read; with the usual limit of 1,024 on Linux, a larger docs folder can fail with `EMFILE`, unless the runtime raises the limit (not checked for Bun). The server part (task 26) reads the files with a limited number at the same time (for example 64), and the performance test (task 28) runs on the Linux test machine with the usual limit (review of the code by the project lead, 2026-12-22).
16. The TUI cuts a long title (120) and the warning (48) by UTF-16 code units; a cut in the middle of an emoji or another character outside the Basic Multilingual Plane leaves half a character (`�`). The TUI part (task 27) cuts by characters, or better by the width in the terminal, because CJK characters take two cells (review of the code by the project lead, 2026-12-22).

## Recommendation

A1 light shows the first page well within the 20 seconds of REQ 316a93c5-4a82-4ebf-8937-36d731c36924: for the 3,345 files of the test set, the server part took 0.26 to 0.27 s warm and 2.4 s cold on Windows, and 3.2 to 3.5 s in WSL 2 through `/mnt/c`. It needs one small dependency (`yaml` 2.9.1, without dependencies of its own). The recommendation of the project lead:

1. Task 14 (group A): keep A1 light for the first version, as decided after spike A (DEC d2b567df-ca4d-499b-b1c5-b9420659df25). The measurement gives no reason to score group A again; this supports the proposal of QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010.
2. Task 16 (data model): decide the id of a doc whose frontmatter cannot be read (finding 13), whether an incoming reference counts once for each doc or for each variant (finding 14), and how an unquoted date is shown (finding 8).
3. Task 26 (server part): read each file on its own and with a limited number at the same time (findings 12 and 15); find the docs folder and read the `.env` file like specmgr (findings 10 and 11); find typed references across a line break if the product owner agrees (finding 9, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0020); show an SVG without specmgr metadata as an invalid doc (finding 4).
4. Task 27 (TUI part): cut text by its width in the terminal (finding 16), and show the list time.
5. Task 28 (performance tests): measure on the Linux test machine with a docs folder in the Linux file system and with a limit of 1,024 open files.
6. The expectations of the test set are changed after the decisions of 2026-12-20 (findings 2 and 3, issue #108); the product owner answers whether an unsupported format version is a warning or an error (finding 5, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030); task 31 decides how the package ships `yaml` (finding 1).

The project lead reviewed the code on 2026-12-22 and changed nothing in the spike: the proof of concept is not the code of SpecVwr, and some answers of the product owner are still open.

## Open Points

- Finding 5 for the product owner (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 1.0030); findings 2 and 3 for the test set (issue #108); finding 1 for task 31.
- Question 1.0020 of QA 04c20099-b200-46ad-a919-2e82f8b10f70 (typed references across a line break, finding 9).
- The answer to QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 (A3 in the first version) can change the scope.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-25 09:00:00.000Z - The SVG rule is not taken over

The project lead decided on 2026-12-24 not to ask the product owner about the SVG rule of finding 4: the REQs stay, and an SVG without specmgr metadata is an invalid doc with a warning. Findings 2 and 3 go to issue #108; finding 5 is question 1.0030 of QA 04c20099-b200-46ad-a919-2e82f8b10f70. Finding 4, the recommendation (3 and 6) and the open points are changed.

### 2026-12-22 15:40:00.000Z - Measurements, review and recommendation

The measurement of the test set in OpenCode on Windows and in WSL 2 without other sessions (REQ-007), the review of the code by the project lead (findings 8 to 16, the end of finding 4, question 1.0020 of QA 04c20099-b200-46ad-a919-2e82f8b10f70) and the recommendation of the project lead. No TODO is left; the report waits for the review of the product owner.

### 2026-12-22 07:30:00.000Z - Draft created

Draft with the results of 2026-12-21 and the measurement with Node.js; the measurement in OpenCode, the review of the code and the recommendation of the project lead are open.
