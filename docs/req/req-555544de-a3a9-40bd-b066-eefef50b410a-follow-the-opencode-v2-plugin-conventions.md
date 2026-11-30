---
classification: null
created: '2026-11-30T20:09:57.231+01:00'
id: 555544de-a3a9-40bd-b066-eefef50b410a
status: draft
type: req
updated: '2026-11-30T20:09:57.231+01:00'
version: 1.0.0
---

# Follow the OpenCode v2 Plugin Conventions

SpecVwr MUST follow the OpenCode v2 plugin conventions.

## Description

TypeScript with ES modules; the entry file exports Plugin.define({ id,
setup }) from @opencode/plugin; the configuration comes from ctx.options;
effect (^4.0.0) is a peerDependency and a devDependency, never bundled;
schemas use Schema from effect; the user interface uses
@opencode/plugin/tui.

## Characteristics

1. Maintainability
2. Compatibility

## Level

MUST

## Priority

15

## Tags

- maintainability
- conventions

## Source

QA 850d1d09-40af-480b-b716-33295a157159, 7.0010 (maintainer)

## Related Artifacts

### Decisions

- DEC 1c383064-b767-4329-b02b-6ce2159da815: Build SpecVwr as an OpenCode v2 Plugin

### Goals

- GOL fcb3a8e1-db52-455e-94c1-33b4c359c0a9: Keep SpecVwr Easy to Maintain for d-fens
