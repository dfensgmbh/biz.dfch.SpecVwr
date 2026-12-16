// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// RPC between the server part and the TUI part of the SpecVwr proof of
// concept (task 13, feat-38). JSON Schema, no extra dependencies
// (opencode.ai/docs/build/plugins/rpc). The method measure is for the
// measurements of step 3 only.

import { Rpc } from "@opencode/plugin"

export interface DocInfo {
  readonly file: string
  readonly id: string
  readonly type: string
  readonly title: string
}

export interface DocsResult {
  readonly docsDir: string
  readonly total: number
  readonly docs: readonly DocInfo[]
}

export const SpecVwr = Rpc.define({
  id: "specvwr",
  methods: {
    docs: {
      input: {
        type: "object",
        properties: { limit: { type: "integer", minimum: 1 } },
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          docsDir: { type: "string" },
          total: { type: "integer" },
          docs: {
            type: "array",
            items: {
              type: "object",
              properties: {
                file: { type: "string" },
                id: { type: "string" },
                type: { type: "string" },
                title: { type: "string" },
              },
              required: ["file", "id", "type", "title"],
              additionalProperties: false,
            },
          },
        },
        required: ["docsDir", "total", "docs"],
        additionalProperties: false,
      },
    },
    rows: {
      input: {
        type: "object",
        properties: { docsDir: { type: "string" } },
        additionalProperties: false,
      },
      output: { type: "object" },
    },
    measure: {
      input: {
        type: "object",
        properties: { docsDir: { type: "string" }, lint: { type: "boolean" } },
        required: ["docsDir"],
        additionalProperties: false,
      },
      output: { type: "object" },
    },
  },
  events: {},
})
