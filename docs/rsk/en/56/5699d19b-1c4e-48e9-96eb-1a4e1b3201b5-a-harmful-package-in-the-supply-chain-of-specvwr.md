---
classification: null
created: '2026-12-26T19:33:13.328+01:00'
id: 5699d19b-1c4e-48e9-96eb-1a4e1b3201b5
status: open
type: rsk
updated: '2026-12-31T15:17:24.000+01:00'
version: 1.0.0
---

# A Harmful Package in the Supply Chain of SpecVwr

<!-- Threat T11 of TXT 1d93c08a-effd-4bda-9277-385b80143147. Only T11 becomes an RSK (product owner, 2026-12-25, QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0040). Probability, impact and owner proposed by the project lead on 2026-12-26, for the review of the product owner in PR #46. -->

## Cause

SpecVwr is installed from the public npm registry (QA f1070db2-2f12-4885-99ae-ad067904eb48, 6.0100) and depends on npm packages, for example `yaml` (TXT 7b899d46-8d99-465b-bbd2-f060d635b532). Without A3 (Vnext), no specmgr is installed in production for SpecVwr, so the risk covers only the npm packages, not the Python packages of specmgr (QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0020).

## Trigger

A changed or harmful version of the SpecVwr package or of one of its dependencies is published, or an install script of an npm package runs at install time.

## Consequence

The harmful code runs with the rights of the user: it can read the docs and other files of the user and send them out of the computer, against REQ 3667bb3a-a933-4212-8e65-c47856ee4fd4.

## Scope

- The SpecVwr package on npm and its npm dependencies
- The install of SpecVwr in OpenCode
- The development tools, for example the native library `koffi` of the end-to-end tool `@microsoft/tui-test`, which runs compiled code in the tests (decided by the product owner on 2026-12-28, comment on PR #147)
- The release process (task 31 and task 43 of the project plan TSK f7468942-1f7e-4f56-ae74-a143c498b8e3)

## Initial Assessment

### Probability 3

### Impact 4

## Strategy

reduce

## Mitigation

The measures of T11 (TXT 1d93c08a-effd-4bda-9277-385b80143147): pinned versions of all dependencies; the CI gates (REQ 0eeae506-a7e9-4f41-8bf7-141aaa21c024); a dependency scan; an npm scope of the organisation with at least two owners, two-factor authentication, and publishing only from CI with trusted publishing and provenance (product owner, 2026-12-17; task 43); a security policy and fixes for the current and the previous version (REQ 73056625-a01a-4e1d-ba9e-a2287bfd9480, REQ a5b71ec1-7e00-44fb-9eda-b43ddbd2c2c5); install without the install scripts of npm, or only with a reviewed and pinned script; the dependencies and the OpenCode releases are watched regularly (task 36).

## Residual Assessment

### Probability 2

### Impact 4

## Owner

The project lead

## Tags

- security
- supply-chain

## Source

TXT 1d93c08a-effd-4bda-9277-385b80143147 (T11); QA 04c20099-b200-46ad-a919-2e82f8b10f70, 6.0020 and 6.0040 (product owner, 2026-12-25); QA 1e1a7781-19c0-4334-88a5-c42907c4fd3d, 6.0060 (product owner, 2026-12-17)
