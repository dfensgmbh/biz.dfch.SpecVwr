// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The RPC `specvwr` between the server part and the TUI part (WP-26.3,
// feat-155), with JSON Schema and no extra dependencies
// (opencode.ai/docs/build/plugins/rpc), taken over from the proof of
// concept. No method takes a folder: the docs folder comes only from the
// configuration (REQ e445fab2-3e58-43f6-84dd-165b3c17cf3f), and `doc`
// takes the path of a row, which the server part only looks up in its index
// (GitHub issue #48).

import { Rpc } from "@opencode/plugin"

export const SpecVwr = Rpc.define({
  id: "specvwr",
  methods: {
    rows: {
      input: {
        type: "object",
        properties: { language: { type: "string", pattern: "^[a-z]{2}$" } },
        additionalProperties: false,
      },
      output: { type: "object" },
    },
    doc: {
      input: {
        type: "object",
        properties: { path: { type: "string", minLength: 1, maxLength: 1024 } },
        required: ["path"],
        additionalProperties: false,
      },
      output: { type: "object" },
    },
  },
  events: {},
})
