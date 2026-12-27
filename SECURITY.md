<!--
SPDX-License-Identifier: AGPL-3.0-only
SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
-->

# Security Policy

SpecVwr is an OpenCode v2 plugin that shows the SpecMgr docs of a project in
a table in the terminal. It is open source, in a public repository, under
AGPL-3.0-only. This policy says which versions get security fixes and how to
report a security problem (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, decided
by the CISO on 2026-12-08, QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0130).

## Supported Versions

The project fixes security problems in the current and in the previous
version of SpecVwr (REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5).

| Version | Security fixes |
|---|---|
| The current version | yes |
| The previous version | yes |
| Older versions | no |

Open until the product owner decides on task 20 (2026-12-29): the version
scheme. The proposal is Semantic Versioning, with 1.0.0 as the first public
version, and a "version" for the security fixes is a MINOR version, for
example 1.1 and 1.0. A version that is out of support or has a known security
problem is deprecated on npm with a message that names the version to use; no
version is unpublished. When the scheme is decided, this section lists the
version numbers.

## Reporting a Vulnerability

Do not open a public issue for a security problem.

Report it with GitHub private vulnerability reporting: on the page of the
repository, choose Security, then "Report a vulnerability". Only the
maintainers see the report. Until the maintainer switches this on for the
repository, send a private message to the maintainer, @dfch on GitHub, as for
biz.dfch.SpecMgr. Please include:

- the version of SpecVwr and of OpenCode, and the operating system;
- what you did, what you expected and what happened;
- a doc or a docs folder that shows the problem, if you can share it without
  classified content.

Open for the product owner (decided by the project lead on 2026-12-27): to
switch on private vulnerability reporting for this repository (on 2026-12-27
it is off), and how fast the project answers a report; no source sets a
reaction time yet.

## What Is in Scope

SpecVwr only reads the docs and never changes them (REQ
c2f70569-d631-49ed-8d81-060b5e4334f4). It keeps all data on the local
computer; the only data that it writes are its log files, and the only data
that it sends are its logs, over the network and only when the user switches
this on (REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4, REQ
47ab37a7-dc8b-4fb9-9955-221695c08f2b). Examples of security problems:

- A doc can change the terminal, for example with escape sequences or
  control characters in a value (Markdown injection, the main threat; REQ
  6d2bb968-598d-4418-b06c-7c617b8bbc65).
- SpecVwr reads a file outside the docs folder.
- SpecVwr writes, changes or deletes a doc, or writes data other than its
  logs.
- SpecVwr sends data outside the local computer when the logs over the
  network are off, or the logs contain the content of a doc.
- A dependency of the npm package has a known vulnerability.
- The logs go over the network without TLS 1.2 or higher, or without a check
  of the certificate (threat model TXT 1d93c08a-effd-4bda-9277-385b80143147,
  T15).

## How a Problem Is Fixed

A security fix is prepared in a private GitHub security advisory, with a test
that shows the problem, so that the problem is not public before the fix is
released; it is published together with the release, for each supported
version. A fix for the previous version is made on a branch from the tag of
that version. How exactly is decided with the release process (task 20 and
task 31 of the project plan; open for the product owner). The security checks of the project follow biz.dfch.SpecMgrDemo, and
the product owner approves each release from a security point of view (QA
f1070db2-2f12-4885-99ae-ad067904eb48, 6.0120).
