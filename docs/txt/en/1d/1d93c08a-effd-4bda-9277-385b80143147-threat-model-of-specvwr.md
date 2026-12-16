---
classification: null
created: '2026-12-16T20:03:14.950+01:00'
id: 1d93c08a-effd-4bda-9277-385b80143147
status: draft
type: txt
updated: '2026-12-16T20:22:57.733+01:00'
version: 1.0.0
---

# Threat Model of SpecVwr

<!-- Task 17 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g3.1 to g3.5, c3.2 to c3.4), feature feat-45-task-17-threat-model, GitHub issue #45. Draft for the review of the project lead and the session with the product owner on Mon 2026-12-21. -->

Status: draft of 2026-12-16, reviewed by the project lead on 2026-12-16 without changes; ready for the session with the product owner on 2026-12-21. This TXT lists the threats to SpecVwr, the measures against them and the risk that stays. The remaining risks become RSK artifacts and the measures go into the REQ artifacts after the review (feat-45, Phase 300).

## Sources and Method

- Rules: the CISO named the Grundschutz and the Cyber Security Weisung of the Kanton Bern (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0040); on 2026-12-16 he said that they correspond to ISO/IEC 27001 and its Annex A (same QA, More Information).
- Main threat: Markdown injection in the renderer of SpecVwr (6.0080; REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65). The CISO finds OWASP not a good fit (6.0080).
- First list of threats: harmful content in a doc (terminal control characters, links, the raw Markdown of a doc of an unknown type), a docs path outside the project, a call of the specmgr CLI, a changed or harmful package in the supply chain, doc content in the clipboard (6.0080).
- System context: TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d (version after the proof of concept, PR #42), interfaces I1 to I9.
- Facts of the proof of concept: TXT 57546c95-4db4-4221-abaf-336607ce7b5e.
- Method (chosen by the project lead on 2026-12-16): STRIDE (Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege) for each element and interface of the system context; the measures refer to the controls of ISO/IEC 27001:2022 Annex A. The project lead checked the numbers of the controls against Annex A on 2026-12-16.

## Scope and Assumptions

From the answers of the CISO (QA f1070db2-2f12-4885-99ae-ad067904eb48):

- SpecVwr runs in the security context of the logged-in user and cannot show more than the user can read anyway (6.0070, 6.0090). Threats that need more rights than the user has are out of scope, except where SpecVwr itself could give these rights (elevation of privilege).
- SpecVwr only shows docs; it has no data of its own (6.0110) and writes no data except logs (6.0060). It does not change the docs (REQ c2f70569-d631-49ed-8d81-060b5e4334f4).
- SpecVwr does not show the classification and treats all docs the same (6.0050, 6.0070).
- The UUID of a doc is not sensitive (6.0090).
- Version 1 is installed from the public npm registry only (6.0100).
- Out of scope: OpenCode itself, the AI model provider, the SpecMgr MCP server, the operating system and the terminal program; they are outside the system boundary (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d).

## Elements and Trust Boundaries

| Id | Element or interface | Trust boundary |
|---|---|---|
| E1 | Doc content in the docs folder (I3): frontmatter, title, body, file names | Untrusted input: anyone who can change a doc in the repository (for example through a pull request) controls it |
| E2 | Docs path (I4): `SPECMGR_DOCS_DIR` in `.env`, or the plugin option | Configuration of the user or of the repository |
| E3 | Display in the terminal: table and doc view (I1) | Output to the terminal program of the user |
| E4 | RPC `specvwr` between the TUI part and the server part (I2) | Inside OpenCode, local |
| E5 | specmgr CLI call (I5, A3, optional) | A child process |
| E6 | Clipboard (I6) | Output to the operating system |
| E7 | SpecVwr package and its dependencies from npm (I7) | Supply chain |
| E8 | Log files (I8) | Local disk |
| E9 | Log server (I9, optional) | Network, outside the local computer |

## Threats and Measures

Remaining risk: low, medium or high; a proposal for the review of the project lead. Source "STRIDE" means that the threat was found with the method, not named by a stakeholder.

| Id | Element | STRIDE | Threat | Source | Measure | Annex A | Remaining risk |
|---|---|---|---|---|---|---|---|
| T01 | E1, E3 | T, S | A doc contains terminal escape sequences (CSI, OSC) or control characters in its title, frontmatter or body; the terminal executes them (for example changes the window title, the colours, writes the clipboard through OSC 52, or draws false content). The OpenTUI TextTable does not filter them. | 6.0080; REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; TXT 57546c95-4db4-4221-abaf-336607ce7b5e (edge case `inj-title`) | SpecVwr cleans each value before it shows it, in the table and in the doc view: remove CSI and OSC sequences and C0 and C1 control characters, mark a changed value (the proof of concept uses `!`); tests with the injection cases of feat-8 | 8.28, 8.29 | low |
| T02 | E1, E3 | S | Bidi and zero-width characters make a title or an id look like another doc. | STRIDE | The same cleaning as T01 removes bidi and zero-width characters | 8.28 | low |
| T03 | E1, E3 | T | A link in a doc opens without a user action, or shows a target that is not the real one (OSC 8). | 6.0080; REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65 | SpecVwr shows links as text and never opens them itself; OSC 8 is removed (T01) | 8.28 | low |
| T04 | E1, E3 | T | A doc of an unknown type is shown as raw Markdown and carries the content of T01 to T03. | 6.0080; REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9 | The raw Markdown goes through the same cleaning as T01 | 8.28 | low |
| T05 | E1 | E | The frontmatter parser runs code or changes objects of the program (for example custom YAML tags or prototype pollution). | STRIDE | Parse YAML with a safe schema (no custom types), never evaluate content as code; dependency scan (T11) | 8.28, 8.8 | low |
| T06 | E1 | D | Very large docs, very many docs or content that makes the parsing slow (for example long lines for the search of UUIDs) block SpecVwr. | STRIDE; TXT d11e959d-9b19-4147-974f-eb2d8966d910 (largest doc 61,430 bytes) | Limits for the length of a shown value (the proof of concept cuts titles to 120 characters); linear search of UUIDs; tests with the large set of feat-8 | 8.6, 8.29 | low |
| T07 | E2 | I | The docs path points outside the project (for example to the home folder); SpecVwr reads and shows other files. | 6.0080 | SpecVwr reads only docs of the supported types in the specmgr layout (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3) and shows an error when the setup is not usable (REQ 31d2ae86-09f0-48bb-ab80-76c08a279afd); it reads only what the user can read anyway (6.0070) | 8.3 | low |
| T08 | E1, E2 | T | SpecVwr changes or deletes a doc by mistake. | STRIDE; REQ c2f70569-d631-49ed-8d81-060b5e4334f4 | Open files read-only; no write code for the docs folder; code review | 8.28 | low |
| T09 | E5 | E, T | The specmgr call runs a different program (a `specmgr` or `uvx` found first in the search path or, on Windows, in the current folder), or a file name with special characters changes the command. | 6.0080 (call of the specmgr CLI) | Start the process without a shell and with the arguments as a list; find the program by a full path; a pinned specmgr version; A3 stays optional | 8.28, 8.19 | medium |
| T10 | E4 | I | Another local process calls the RPC `specvwr` of the OpenCode server and reads the docs. | STRIDE; TXT 57546c95-4db4-4221-abaf-336607ce7b5e (a private server needs `OPENCODE_PASSWORD`) | The RPC only reads and gives no more than the user can read (6.0070); it depends on the access protection of the OpenCode server | 8.5, 8.20 | low (open point Q3) |
| T11 | E7 | T, E | A changed or harmful version of the SpecVwr package or of a dependency is installed. | 6.0080; 6.0100 | Pinned versions of all dependencies; CI gates (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024); dependency scan; protected publishing rights on npm (task 43); security policy and fixes for the current and the previous version (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5) | 5.21, 8.8, 8.25, 8.32 | medium |
| T12 | E6 | I | Doc content goes to the clipboard, also through the terminal over SSH. | 6.0080; 6.0090 | SpecVwr copies only the UUID (REQ 0e5b76b5-a109-4b53-8339-e25586372c77), which is not sensitive (6.0090); OSC 52 from doc content is removed (T01) | 5.14 | low |
| T13 | E8 | I | The logs contain doc titles or content; a log file in the current folder is committed to a repository. | 6.0060 | `.gitignore` entry for the log files (REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d); log ids, counts and errors, not doc content (new, see Proposed Changes) | 8.15, 8.12 | low |
| T14 | E8, E3 | T | Doc content with line breaks or escape sequences gets into a log line and makes false log entries, or runs in the terminal when the log is shown. | STRIDE | Clean values before they are logged, like T01 | 8.15, 8.28 | low |
| T15 | E9 | I | The logs are read on the way to the log server or by the operator of the log server. | 6.0060; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b | Off by default; only when the user switches it on; an encrypted connection (new, see Proposed Changes); no doc content in the logs (T13) | 8.15, 8.24, 5.14 | low |
| T16 | all | R | Repudiation: SpecVwr only reads and has no actions that a user could deny later. | STRIDE | None needed; the logs are for diagnosis, not for evidence | 8.15 | none |

## Proposed Changes of the REQ Artifacts

For Phase 300 of feat-45, after the review:

- REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65: name the table cells (not only the doc view), the kinds of characters that are removed (T01, T02), the links (T03), the raw Markdown (T04) and the mark for a changed value.
- REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0 or a new REQ: no doc content in the logs, and clean values before they are logged (T13, T14).
- REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b: an encrypted connection to the log server (T15).
- A new REQ for the specmgr call, if A3 is chosen: no shell, full path, pinned version (T09).
- A new REQ for the safe parsing of the frontmatter (T05).

Candidates for RSK artifacts (remaining risk medium): T09 and T11.

## Open Questions for the Product Owner

1. Which protection level does SpecVwr have? The CISO's answers (user rights, no own data) point to a low level; the CISO decides.
2. Must SpecVwr use the OpenCode server only with access protection, or is this the task of the user (T10)?
3. Does the OpenCode server accept calls from other local processes without a password by default (T10)? To check in the documentation of OpenCode.
4. Who has the rights to publish the package on npm, and is two-factor authentication required (T11, task 43)?
5. Is an encrypted connection to the log server enough, or does the CISO require more (T15)?

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-16 19:22:48.000Z - Reviewed by the project lead

The project lead reviewed the threat model and accepted the threats, the measures and the proposed remaining risks without changes; it goes to the product owner in the session of 2026-12-21 as it is.

### 2026-12-16 19:02:34.000Z - Draft created

Draft of the threat model with STRIDE and ISO/IEC 27001:2022 Annex A: 9 elements, 16 threats with measures and proposed remaining risks, proposed changes of the REQs and open questions. To be reviewed by the project lead. Later on 2026-12-16, the project lead checked all numbers of the Annex A controls against the standard.
