// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// RPC between the server part and the TUI part of the SpecVwr proof of
// concept (task 13, feat-38). JSON Schema, no extra dependencies
// (opencode.ai/docs/build/plugins/rpc). Spike B (feat-83) removed the
// method docs, which the TUI part did not use. The method measure of step 3 is
// removed, because it started uvx (GitHub issue #48); the measurements are
// in TXT 57546c95-4db4-4221-abaf-336607ce7b5e and in git.
// Clickable prototype (task 18, feat-131): the method doc gives the content
// of one doc for the doc view, by its path below the docs folder.

import { Rpc } from "@opencode/plugin"

export const SpecVwr = Rpc.define({
  id: "specvwr",
  methods: {
    rows: {
      input: {
        type: "object",
        properties: { docsDir: { type: "string" } },
        additionalProperties: false,
      },
      output: { type: "object" },
    },
    doc: {
      input: {
        type: "object",
        properties: { path: { type: "string" } },
        required: ["path"],
        additionalProperties: false,
      },
      output: { type: "object" },
    },
  },
  events: {},
})
