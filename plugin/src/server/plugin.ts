// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The plugin entry of the server part of SpecVwr (WP-26.3, feat-155): it
// registers the RPC `specvwr` with the docs service for the location that
// OpenCode opened, and removes it when OpenCode unloads the plugin.

import { Plugin } from "@opencode/plugin"
import { SpecVwr } from "./rpc.ts"
import { DocsService } from "./service.ts"

export default Plugin.define({
  id: "specvwr",
  async setup(ctx) {
    const service = new DocsService(ctx.location.directory)
    const registration = await ctx.rpc.register(SpecVwr, {
      rows: async (input) => service.rows((input as { language?: string }).language),
      doc: async (input) => service.doc((input as { path: string }).path),
    })
    return () => registration.dispose()
  },
})
