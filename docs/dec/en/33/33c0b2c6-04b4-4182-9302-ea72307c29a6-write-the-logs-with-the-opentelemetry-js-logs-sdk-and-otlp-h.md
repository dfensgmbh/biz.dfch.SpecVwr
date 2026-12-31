---
classification: null
created: '2026-12-27T17:35:34.515+01:00'
id: 33c0b2c6-04b4-4182-9302-ea72307c29a6
status: accepted
type: dec
updated: '2026-12-31T14:57:41.000+01:00'
version: 1.0.0
---

# Write the Logs With the OpenTelemetry JS Logs SDK and OTLP/HTTP

## Context and Problem Statement

SpecVwr MUST write its logs with OpenTelemetry, to a local file and over the network, each switched on and off on its own (REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0, REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b). SpecVwr runs as an OpenCode v2 plugin in the Bun that OpenCode has built in (Bun 1.4.4 in OpenCode 2.6.6). Which library writes the logs? This is the time box WP-26.0 of the work breakdown (TXT 5b758a4f-6470-4e12-af12-00922f9f73de), so that WP-26.6 rests on a known library (GitHub issue #145).

## Decision Drivers

- Full fit to "with OpenTelemetry" (REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0): the OpenTelemetry library and the OpenTelemetry data format (decided by the project lead on 2026-12-27).
- File and network output, each switched on its own, the file on by default (REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b); the log folder from an environment variable (REQ 83ba66d1-a64a-4537-96b7-93f862930d1b); no doc content in the logs, and every value cleaned (REQ 3d8e233b-3b28-4210-be16-974a0ca703e8, which cleans like REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
- TLS 1.2 or higher with a certificate check for the network (threat T15) and a small supply chain (threat T11, RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5) (threat model TXT 1d93c08a-effd-4bda-9277-385b80143147).
- Licences compatible with AGPL-3.0-only (REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f).
- It must run in the Bun of OpenCode on Windows and Linux.

## Considered Options

Option 1: the official OpenTelemetry JS logs SDK with the OTLP/HTTP exporter and a small own file exporter. Option 2: the logger pino with an OpenTelemetry transport. Option 3: an own writer of the OTLP JSON format for the file and the network, without a library.

## Decision Outcome

Option 1: the official OpenTelemetry JS logs SDK, line 3.x, pinned exactly: `@opentelemetry/api` 1.10.0, `@opentelemetry/sdk-logs` 3.2.0, `@opentelemetry/exporter-logs-otlp-http` 0.303.0 and `@opentelemetry/resources` 3.2.0 (10 packages in total, all `@opentelemetry/*`, Apache-2.0; `@opentelemetry/api-logs` is not needed in 3.x). The file output is a small own log record exporter that writes JSON lines; the network output is OTLP/HTTP with JSON over HTTPS only, no gRPC. Each output has its own processor and is switched on its own. A smoke test on 2026-12-27 in OpenCode 2.6.6 (Bun 1.4.4) wrote the file and sent valid OTLP JSON to a local receiver; with the receiver down, the plugin did not crash and the file was still written.

### Consequences

- The processors of 3.x take an options object (`new BatchLogRecordProcessor({ exporter })`); the style of 2.x fails without a message. A unit test checks that a record arrives in the file and at a local receiver.
- The plugin never waits for a flush when it loads; it flushes in the background and on shutdown, with a short exporter timeout, and every flush and shutdown is wrapped in try/catch, so that a log server that is down never breaks SpecVwr (the smoke test took about 2.7 s with the receiver down).
- The packages are installed with a lockfile and `--ignore-scripts`, and a raise of a version is its own work unit.
- A log server that accepts only gRPC or protobuf needs an OpenTelemetry Collector in between.
- The line 2.x stays a documented fallback; the smoke test did not need it.
- DEC 8237ddad-d24e-4bb6-a785-ed5d7bce736f chose the docs index without a dependency (criterion K4); this decision adds 10 packages for the logs, because REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0 asks for OpenTelemetry; the supply chain stays small (one maintainer group, one licence, `--ignore-scripts`). Checked against all decisions on 2026-12-27: it agrees with DEC 265b9a03-c075-4e66-8eef-1e55c44aaf17 (the logs are the only data written and the only data sent, over the network only when the user switches it on), DEC 1c383064-b767-4329-b02b-6ce2159da815 and DEC 55a9631b-a606-4bcb-9c98-964b47fb3053.

### Confirmation

The smoke test of 2026-12-27 in OpenCode 2.6.6 (feat-145). The product owner accepted OTLP/HTTP only, no gRPC, on 2026-12-28 (D3, comment on PR #149; question in the weekly report 2026-W53, TXT 03ae633e-ebfa-4d7e-aced-25f9216ff9a3, Requests). A log back end that accepts only gRPC or protobuf gets an OpenTelemetry Collector in between.

## Roles and Responsibilities

### Accountable

The product owner (the specmgr maintainer).

### Responsible

- Irene Hofstetter (project lead, developer)

### Consulted

- The product owner (OTLP/HTTP only)

### Informed

- The users of SpecVwr who send the logs to a log server

## Tags

- logging
- opentelemetry
- supply-chain

## Source

Work package WP-26.0 of the work breakdown (TXT 5b758a4f-6470-4e12-af12-00922f9f73de); GitHub issue #145; decisions of the project lead of 2026-12-27.

## Related Artifacts

### Requirements

- REQ aac19c4e-4b6b-4d52-adfd-07a739ccd5e0: Write the Logs With OpenTelemetry
- REQ 47ab37a7-dc8b-4fb9-9955-221695c08f2b: Log to a Local File and Over the Network Independently
- REQ 83ba66d1-a64a-4537-96b7-93f862930d1b: Set the Log Folder With an Environment Variable
- REQ 343d6750-6cfe-4491-bab9-51ffb6fa033d: Keep the Log Files Out of the Repository
- REQ 3d8e233b-3b28-4210-be16-974a0ca703e8: Keep Doc Content Out of the Logs
- REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4: Keep All Data on the Local Computer
- REQ 3c42b28e-8e91-4235-bf4b-e5597e95108f: Publish Under AGPL-3.0-only

### Risks

- RSK 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5: the supply chain of the npm package (T11)

## Pros and Cons

### Option 1: OpenTelemetry JS logs SDK, OTLP/HTTP, own file exporter

Pro: the only option that fully meets REQ aac19c4e; the smallest set of other packages (10, one maintainer group, one licence); the Logs API is stable; TLS and headers are standard options. Con: Bun is not officially supported by OpenTelemetry JS (the smoke test passed in Bun 1.4.4); the 3.x line is new; the file exporter is own code.

### Option 2: pino with an OpenTelemetry transport

Pro: pino writes the file itself. Con: about 45 packages with several licences and maintainers, including the gRPC exporter; worker threads in Bun; the OpenTelemetry format only through a conversion.

### Option 3: own OTLP JSON writer, no library

Pro: no other packages. Con: does not use the OpenTelemetry library; the OTLP format, the retries and TLS are own code, with 99 % line coverage, far more than the 5 h of WP-26.6.

## More Information

The research (2026-12-27) read the versions from the npm registry; the smoke test installed them with `npm install --ignore-scripts` in a temporary folder outside the repository and ran a minimal plugin in `opencode --standalone`, with the global configuration of OpenCode moved to temporary folders through `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, `XDG_STATE_HOME` and `XDG_CACHE_HOME`, and `OPENCODE_DISABLE_AUTOUPDATE=1`.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-31 13:57:41.000Z - D3 of the product owner

The product owner accepted OTLP/HTTP only, no gRPC, on 2026-12-28 (D3, comment on PR #149). A log back end that accepts only gRPC or protobuf gets an OpenTelemetry Collector in between. The status is `accepted`.

### 2026-12-28 14:00:00.000Z - Reference for the logs without doc content

The driver "no doc content in the logs, and every value cleaned" cites REQ 3d8e233b-3b28-4210-be16-974a0ca703e8, the REQ with this statement (on the branch of PR #46), and no longer only REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65; the REQ is added to the related requirements. Found in the review for the product owner.

### 2026-12-27 16:34:37.000Z - Created

Draft after the research and the smoke test of 2026-12-27. Decided by the project lead: the OpenTelemetry library and format, option 1, OTLP/HTTP only (question to the product owner), and the line 3.x.
