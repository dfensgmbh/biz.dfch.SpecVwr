// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// TUI part of the SpecVwr proof of concept (task 13, feat-38).
// Step 1 (hello): shows one toast when OpenCode loads the plugin.

import { Plugin } from "@opencode/plugin/tui"

export default Plugin.define({
  id: "specvwr-poc.tui",
  setup(context) {
    context.ui.toast.show({
      title: "SpecVwr PoC",
      message: "Hello from the SpecVwr proof of concept",
      variant: "success",
      duration: 10000,
    })
  },
})
