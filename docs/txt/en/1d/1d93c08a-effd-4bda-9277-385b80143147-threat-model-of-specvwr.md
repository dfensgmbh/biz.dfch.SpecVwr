---
classification: null
created: '2026-12-16T20:03:14.950+01:00'
id: 1d93c08a-effd-4bda-9277-385b80143147
status: draft
type: txt
updated: '2026-12-31T19:41:24.054+01:00'
version: 1.0.0
---

# Threat Model of SpecVwr

<!-- Task 17 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3; HK g3.1 to g3.5, c3.2 to c3.4), feature feat-45-task-17-threat-model, GitHub issue #45. Reviewed by the project lead on 2026-12-16; answered by the product owner in writing on 2026-12-25 (there was no session on 2026-12-21). -->

Status: draft of 2026-12-16, reviewed by the project lead on 2026-12-16 without changes, changed by the product owner on 2026-12-20; there was no session on 2026-12-21: the product owner answered in writing on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0010 to 6.0040). This TXT lists the threats to SpecVwr, the measures against them and the risk that stays. Phase 300 of feat-45 (2026-12-26): the measures are in the REQ artifacts and T11 is RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5 (see "Changes of the REQ Artifacts").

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
- Out of scope: OpenCode itself, the AI model provider, the SpecMgr MCP server, the operating system and the terminal program; they are outside the system boundary (TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d). SpecVwr does not call the SpecMgr MCP server: it reads the files directly in the form "A1 light" (product owner, 2026-12-20, review of PR #72; DEC d2b567df-ca4d-499b-b1c5-b9420659df25), so the model has no element for it (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0020).
- Each user works on an own computer, not on a terminal server that several accounts share; T19 is low under this assumption (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0010).
- A process of the same user of the operating system is trusted: it can read what the user can read, also the password of the OpenCode server; SpecVwr cannot protect against it (product owner, 2026-12-20, review of PR #46).
- Settings that send data out of the computer or write outside the project (the log folder `SPECVWR_LOG_DIR`, the switch and the address of the log server) come only from the environment of the process or the configuration of the user, never from a `.env` file in the repository; the docs folder `SPECMGR_DOCS_DIR` stays in `.env` (product owner, 2026-12-20, review of PR #46).

## Elements and Trust Boundaries

| Id | Element or interface | Trust boundary |
|---|---|---|
| E1 | Doc content in the docs folder (I3): frontmatter, title, body, file names | Untrusted input: anyone who can change a doc in the repository (for example through a pull request) controls it |
| E2 | Docs path (I4): `SPECMGR_DOCS_DIR` in `.env`, or the plugin option | Configuration of the user or of the repository |
| E3 | Display in the terminal: table and doc view (I1) | Output to the terminal program of the user |
| E4 | RPC `specvwr` between the TUI part and the server part (I2) | Inside OpenCode, local; the TUI part and the server part can run in containers on the same computer, the RPC goes over 127.0.0.1 (product owner, 2026-12-18, QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 7.0010) |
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
| T10 | E4 | I | Another local process calls the RPC `specvwr` of the OpenCode server and reads the docs. | STRIDE; TXT 57546c95-4db4-4221-abaf-336607ce7b5e (a private server needs `OPENCODE_PASSWORD`); question 3 (each server of OpenCode 2.5.1 has a password and listens on 127.0.0.1 by default) | The RPC only reads and gives no more than the user can read (6.0070); it depends on the access protection of the OpenCode server; SpecVwr shows a warning at the start when the server listens on an address that is not local or has no password, and the user guide describes the access protection (product owner, 2026-12-17) | 8.5, 8.20 | low |
| T11 | E7 | T, E | A changed or harmful version of the SpecVwr package or of a dependency is installed; this includes the install scripts of npm packages at install time. Without A3 (Vnext), no specmgr is installed in production, so T11 covers only the npm packages, not the Python packages of specmgr (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0020). RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5 (6.0040). | 6.0080; 6.0100; product owner, 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080) | Pinned versions of all dependencies; CI gates (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024); dependency scan; protected publishing rights on npm (task 43): an npm scope of the organisation, at least two owners, two-factor authentication, publishing only from CI with trusted publishing and provenance (product owner, 2026-12-17); security policy and fixes for the current and the previous version (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5); install without the install scripts of npm, or only with a reviewed and pinned script (as `scripts/install-opencode.sh` does for OpenCode, feat-31) | 5.19, 5.20, 5.21, 8.4, 8.8, 8.25, 8.32 | medium |
| T12 | E6 | I | Doc content goes to the clipboard, also through the terminal over SSH. | 6.0080; 6.0090 | SpecVwr copies only the UUID (REQ 0e5b76b5-a109-4b53-8339-e25586372c77), which is not sensitive (6.0090); OSC 52 from doc content is removed (T01) | 5.14 | low |
| T13 | E8 | I | The logs contain doc titles or content; a log file in the current folder is committed to a repository. | 6.0060 | `.gitignore` entry for the log files (REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d); log ids, counts and errors, not doc content (REQ 3d8e233b-3b28-4210-be16-974a0ca703e8) | 8.11, 8.15, 8.12 | low |
| T14 | E8, E3 | T | Doc content with line breaks or escape sequences gets into a log line and makes false log entries, or runs in the terminal when the log is shown. | STRIDE | Clean values before they are logged, like T01 | 8.15, 8.28 | low |
| T15 | E9 | I | The logs are read on the way to the log server or by the operator of the log server. | 6.0060; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b | Off by default; only when the user switches it on; TLS 1.2 or higher with a check of the certificate; the address only in the configuration of the user, never in the repository; optional authentication headers (CISO, 2026-12-17; REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b); no doc content in the logs (T13) | 8.15, 8.24, 5.14 | low |
| T16 | all | R | Repudiation: SpecVwr only reads and has no actions that a user could deny later. | STRIDE | None needed; the logs are for diagnosis, not for evidence | 8.15 | none |
| T17 | E9 | S, I | A `.env` file in a changed repository switches on the logging over the network or sets the address of the log server; the logs go to a server of an attacker. | Product owner, 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080) | The switch and the address come only from the environment of the process or the configuration of the user, never from a `.env` file in the repository (product owner, 2026-12-20; CISO, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0170); off by default; in production, the firewall allows only certain servers; TLS with a check of the certificate (T15) | 8.15, 8.20, 8.24 | low |
| T18 | E8 | T | A `.env` file in a changed repository sets `SPECVWR_LOG_DIR` to a folder of the attacker's choice; SpecVwr writes or overwrites files there. | Product owner, 2026-12-20 (review of PR #46); QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 6.0010 | `SPECVWR_LOG_DIR` comes only from the environment of the process or the configuration of the user (product owner, 2026-12-20); SpecVwr writes only its own log files and never overwrites a file that it did not create | 8.3, 8.15 | low |
| T19 | E4 | I | Another account of the operating system on the same computer reaches the port of the OpenCode server and reads the docs with the rights of the user. | Product owner, 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080) | Each OpenCode server has a password (set or 32 random bytes) and checks it on every API route (question 3); the warning of T10 when there is no password; the user guide describes it for computers that several people use | 8.5, 8.20 | low |
| T20 | E1, E3 | I | A doc contains a remote image or a PlantUML URL; a renderer that loads it sends data out of the computer and breaks REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4. | Product owner, 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080) | SpecVwr never loads a remote resource: images and diagrams are shown as text, a URL is not opened (T03) | 5.14, 8.20 | low |
| T22 | E3 | T | An error message contains doc content with escape sequences or control characters, and the terminal executes them. Without A3 (Vnext), there is no output of `specmgr lint`; only the error messages stay (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0020). | Product owner, 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080) | The same cleaning as T01 for every text that SpecVwr shows, also for error messages (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65) | 8.28 | low |

## Not in the First Version

A3 (`specmgr lint` in the background) is not in the first version; it is in Vnext (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 0.0010 and 6.0020). Its element and threats are kept here for Vnext, with the ratings of the review; a rating applies when A3 comes (6.0010):

| Id | Element or interface | Trust boundary |
|---|---|---|
| E5 | specmgr CLI call (I5, A3) | A child process |

| Id | Element | STRIDE | Threat | Source | Measure | Annex A | Remaining risk |
|---|---|---|---|---|---|---|---|
| T09 | E5 | E, T | The specmgr call runs a different program (a `specmgr` or `uvx` found first in the search path or, on Windows, in the current folder), or a file name with special characters changes the command. | 6.0080 (call of the specmgr CLI) | Start the process without a shell and with the arguments as a list; find the program by a full path; a pinned specmgr version, installed beforehand (in production, `uvx` cannot download behind the network isolation) | 8.28, 8.7 | medium |
| T21 | E5 | D | Many calls of `specmgr lint` in the background, for example when the user moves fast through the table, block the computer. | Product owner, 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080) | At most one call at a time, a call only for the doc that the user opened, a call that is no longer needed is stopped | 8.6 | low |

Without A3, no REQ for the specmgr call is written (6.0030), and T09 does not become an RSK (6.0040). The part of T22 for the output of `specmgr lint` comes back with A3.

## Changes of the REQ Artifacts

Proposed for Phase 300 of feat-45, accepted by the product owner on 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0030), done on 2026-12-26. The choices marked "or" in the proposal were left to the project lead:

- REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65: the table cells (not only the doc view), the kinds of characters that are removed (T01, T02), the links (T03), the raw Markdown (T04) and the mark for a changed value; also no remote resource is loaded (T20) and error messages are cleaned (T22). For T20 and T22, the project lead chose this REQ, not REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4.
- REQ 3d8e233b-3b28-4210-be16-974a0ca703e8 (new): no doc content in the logs, and clean values before they are logged (T13, T14). The project lead chose a new REQ, not a change of REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0.
- REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b: TLS 1.2 or higher with a check of the certificate (T15); the switch and the address come only from the environment of the process or the configuration of the user, never from a `.env` file in the repository (T17).
- REQ 83ba66d1-a64a-4537-96b7-93f862930d1b: `SPECVWR_LOG_DIR` comes only from the environment of the process or the configuration of the user (T18).
- REQ 4147c66b-6f56-4753-b909-2b8d5dfe4ff7 (new): the safe parsing of the frontmatter (T05).

RSK artifacts: only T11 becomes an RSK, with the scope of the npm packages (6.0040): RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5. Its probability, impact and owner were proposed by the project lead on 2026-12-26.

## Open Questions for the Product Owner

Answered by the product owner on 2026-12-17 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0030 to 6.0070), before the session of 2026-12-21:

1. Which protection level does SpecVwr have? The CISO's answers (user rights, no own data) point to a low level; the CISO decides. Answer: "normal" (Grundschutz), confirmed by the CISO in a meeting with the product owner on 2026-12-17 (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0160).
2. Must SpecVwr use the OpenCode server only with access protection, or is this the task of the user (T10)? Answer: the task of the user, described in the user guide; SpecVwr shows a warning at the start when the OpenCode server listens on an address that is not local or has no password. No own authentication in the first version.
3. Does the OpenCode server accept calls from other local processes without a password by default (T10)? Not a decision of the product owner: the team checks it in the source of OpenCode 2.5.1 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0050). Answer (checked by the team on 2026-12-18 in the source at tag v2.5.1, commit d98c6c18, and with two local test servers): no. Every server that the CLI starts has a password: `OPENCODE_PASSWORD` when it is set, else 32 random bytes (`packages/cli/src/server-process.ts`; the standalone server of the TUI: `packages/cli/src/services/standalone.ts`). The background service keeps its password in its configuration file, written with the file mode 0600 (`packages/cli/src/services/service-config.ts`). The server listens on 127.0.0.1 unless a hostname is set. With a password, the server checks HTTP Basic authentication (user `opencode`) on every route; only connections with their own ticket or handshake (terminal and MCP connections, pairing and machine links, file reads, browser tunnel) are checked by their handler instead (`packages/server/src/middleware/authorization.ts`). Test on Windows: `GET /api/config` answers 401 without a password and with a wrong one, 200 with the right one, and 401 without a password also on a server with a random password. `/global/health` answers without a password. Consequence for T10: another local process needs the password; a process of the same user of the operating system can read it from the environment of OpenCode or from the configuration file of the service (see the further point on T10 below). Not checked: how the file mode 0600 protects the file on Windows. Checked again by the team on 2026-12-31 in the source at tag v2.6.6, commit bd15a6c2, and with two local test servers, at the request of the product owner (comment on PR #46, 2026-12-28; GitHub issue #159): all statements above still hold in OpenCode 2.6.6. Every server of the CLI has a password: `OPENCODE_PASSWORD` (or `OPENCODE_SERVER_PASSWORD`) when it is set, else 32 random bytes, and the server does not start without a password (`packages/server/src/process.ts`). The configuration file of the service is still written with the file mode 0600. The server listens on 127.0.0.1 unless a hostname is set. The same routes as in 2.5.1 skip the check of the password; no new route or option skips the check or switches off the password. A session cookie of a pairing link is no longer accepted in place of the password. `/global/health` is not a route of its own: the server shows the web shell without a password for every path outside `/api/`, `/auth/` and `/openapi.json` (`packages/cli/src/services/web-ui.ts`), as in 2.5.1; the web shell contains no docs and no data of the user. Test on Windows: both servers listen on 127.0.0.1 only; `GET /api/config` and `GET /api/event` answer 401 without a password, with a wrong password and with a wrong user name, and 200 with the right password. The consequence for T10 and T19 does not change. Not checked: how the file mode 0600 protects the file on Windows, and a test server in WSL 2.
4. Who has the rights to publish the package on npm, and is two-factor authentication required (T11, task 43)? Answer: an npm scope of the organisation with at least two owners, two-factor authentication required, and publishing only from CI with trusted publishing (OIDC) and provenance; no publish token on a workstation.
5. Is an encrypted connection to the log server enough, or does the CISO require more (T15)? Answer of the CISO (2026-12-17, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0170): TLS 1.2 or higher with a check of the certificate of the server; the address of the log server is set only in the configuration of the user, never in the repository; optional authentication headers; no content of docs in the logs.

Further points from the review of the product owner, to discuss in the session of 2026-12-21 (QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0080). On 2026-12-20, the product owner decided that all of them become threats in the table: T17 (log server from `.env`), T11 and T09 (supply chain at install time), T19 (another account), T20 (remote resources), T21 (many lint calls), T22 (output of specmgr and error messages), and T18 for `SPECVWR_LOG_DIR`; the controls below are taken over.

- The address of the log server, or the switch for the logging over the network, must never come from a `.env` file in the repository; otherwise a changed repository sends the logs to a server of an attacker. The spoofing of the log server is not yet a threat. Answer of the product owner (2026-12-17): in production, the network is isolated, and firewall rules allow connections only to certain servers; logs cannot reach a server that the firewall does not allow. This lowers the risk; the rule that the address comes only from the configuration of the user stays (CISO, 6.0170).
- `uvx` can download from PyPI while SpecVwr runs (A3); the supply chain of Python and the install scripts of npm are not yet in T09 and T11. Answer of the product owner (2026-12-17): in production, the network is isolated, so `uvx` cannot download at run time. Consequence for A3: in production, SpecVwr cannot start specmgr through `uvx` with a download; specmgr must be installed in a pinned version beforehand, or A3 is not available (A3 is optional, TXT 6eeeb7ec-f5a4-4f1a-af0e-aa1ed0a55cf1). The supply chain of Python and npm at install time stays a point for T11.
- T10 holds only for the same user of the operating system: another local account that reaches the port of the OpenCode server reads the docs with the rights of this user.
- A renderer that loads remote images or PlantUML URLs breaks REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4; many lint calls in the background (denial of service); the output of `specmgr lint` and error messages must be cleaned before they are shown.
- Controls: 8.19 fits T09 badly (better 8.28 with 8.7); T13 could add 8.11; T11 could add 8.4, 5.19 and 5.20.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-31 18:41:08.000Z - Question 3 checked against OpenCode 2.6.6

At the request of the product owner (comment on PR #46, 2026-12-28; GitHub issue #159), the answer to question 3 is checked again in the source of OpenCode 2.6.6 and with two local test servers: all statements still hold, and T10 and T19 do not change. `/global/health` is the web shell, not a route of its own.

### 2026-12-28 20:20:00.000Z - Open point Q3 removed from T10

The remaining risk of T10 still said "open point Q3", but question 3 was answered on 2026-12-18 (see "Open Questions for the Product Owner"). The header comment no longer calls this TXT a draft for the session of 2026-12-21.

### 2026-12-26 18:34:08.000Z - Phase 300 after the answers of the product owner

After the answers of the product owner of 2026-12-25 (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0010 to 6.0040) and the decisions of the project lead of 2026-12-26:

- T17 to T22 are accepted as low (6.0010); the scope has the assumption for T19 (one user per computer) and says that SpecVwr does not call the SpecMgr MCP server (6.0020).
- E5, T09 and T21 moved to the new section "Not in the First Version"; T22 keeps only the error messages; T11 covers only the npm packages (6.0020).
- The REQ changes are done (6.0030): REQ 6d2bb968 (with T20 and T22), REQ 47ab37a7, REQ 83ba66d1, and the new REQ 3d8e233b (logs) and REQ 4147c66b (frontmatter); no REQ for the specmgr call.
- Only T11 is an RSK (6.0040): RSK 5699d19b, probability 3 and impact 4, residual 2 and 4, strategy reduce, owner the project lead.

### 2026-12-20 15:00:00.000Z - Review of the product owner before the session

The product owner reviewed PR #46 and changed the TXT himself: the further points of 6.0080 are threats T17 and T19 to T22, the supply chain at install time is in T09 and T11, and T18 is new for `SPECVWR_LOG_DIR`; the controls of 6.0080 are taken over (T09: 8.28 and 8.7 instead of 8.19; T11: 8.4, 5.19, 5.20; T13: 8.11). Decided: settings that send data out or write outside the project never come from a `.env` file in the repository; a process of the same user is trusted; T09 and T11 (medium) become RSK artifacts in Phase 300. E4 names the containers on the same computer (7.0010); the scope names spike A. The risk levels of the new threats are proposals for the session of 2026-12-21.

### 2026-12-18 15:45:00.000Z - Question 3 answered

Question 3 (T10) is answered from the source of OpenCode 2.5.1 and a test with two local servers: every server of the CLI has a password (set or random), listens on 127.0.0.1 by default and checks it on every API route. The remaining risk of T10 stays as proposed (low); the note "open point Q3" stays in the table until the review in the session of 2026-12-21.

### 2026-12-17 12:02:00.000Z - Answers of the product owner and the CISO

The product owner reviewed the draft (PR #46; QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0030 to 6.0080) and recorded the answers himself: protection level "normal" and the connection to the log server, both confirmed by the CISO on 2026-12-17 (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0160 and 6.0170); a warning for an unprotected OpenCode server (T10); the publishing rights on npm (T11). Question 3 is checked by the team. The further points of the review are listed for the session of 2026-12-21.

### 2026-12-16 19:22:48.000Z - Reviewed by the project lead

The project lead reviewed the threat model and accepted the threats, the measures and the proposed remaining risks without changes; it goes to the product owner in the session of 2026-12-21 as it is.

### 2026-12-16 19:02:34.000Z - Draft created

Draft of the threat model with STRIDE and ISO/IEC 27001:2022 Annex A: 9 elements, 16 threats with measures and proposed remaining risks, proposed changes of the REQs and open questions. To be reviewed by the project lead. Later on 2026-12-16, the project lead checked all numbers of the Annex A controls against the standard.
