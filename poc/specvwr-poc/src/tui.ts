// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// TUI part of the SpecVwr proof of concept (task 13, feat-38).
// Step 2: asks the server part for the first 10 docs through the RPC
// "specvwr" and shows their titles in a dialog list. The table (variant
// C1) follows in step 3.

import { Plugin } from "@opencode/plugin/tui"
import { SpecVwr } from "./rpc.ts"

async function showDocs(context: Plugin.Context): Promise<void> {
  const specvwr = context.client.rpc(SpecVwr)
  let lastError: unknown
  // The server part can register its RPC after the TUI part starts.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      // The RPC is registered per location (folder); without a location,
      // OpenCode routes the call to the home folder (log of 2026-12-16).
      // context.location can be unset at start; the TUI runs in the folder.
      const location = { directory: context.location?.directory ?? process.cwd() }
      const result = await specvwr.docs({ limit: 10 }, { location })
      await context.ui.dialog.select({
        title: `SpecVwr PoC: ${result.docs.length} of ${result.total} docs`,
        options: result.docs.map((doc) => ({
          title: doc.title || doc.file,
          value: doc.file,
          description: `${doc.type} ${doc.id}`,
        })),
      })
      return
    } catch (error) {
      lastError = error
      await new Promise((r) => setTimeout(r, 1000))
    }
  }
  context.ui.toast.show({
    title: "SpecVwr PoC",
    message: `RPC failed (${context.location?.directory ?? "no location"}): ${JSON.stringify(lastError) ?? String(lastError)}`,
    variant: "error",
    duration: 15000,
  })
}

export default Plugin.define({
  id: "specvwr-poc.tui",
  setup(context) {
    // Do not wait in setup: OpenCode warns "plugin operation stalled".
    void showDocs(context)
  },
})
