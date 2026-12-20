// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// TUI part of the SpecVwr proof of concept (task 13, feat-38).
// Step 3 (C1, question 5 of TXT 6eeeb7ec): the slash command
// `/specvwr [docsDir]` (cleaned) or `/specvwr-raw [docsDir]` (raw, test only) loads all docs through the RPC "specvwr" and shows
// them in an OpenTUI TextTable, one page fits the terminal (PageDown, PageUp). The
// injection cases of feat-8 come first. The header shows the times.

import { TextTableRenderable } from "@opentui/core"
import { extend } from "@opentui/solid"
import { createSignal } from "solid-js"
import { Plugin } from "@opencode/plugin/tui"
import { SpecVwr } from "./rpc.ts"

// TextTable is not a Solid element of OpenTUI; register it (TXT 6eeeb7ec, C1).
extend({ text_table: TextTableRenderable })

interface Row {
  readonly id: string
  readonly type: string
  readonly lang: string
  readonly status: string
  readonly title: string
  readonly file: string
}

const MAX_TITLE = 120

// Question 5 of TXT 6eeeb7ec: TextTable does not filter control characters
// or escape sequences (2026-12-16: the injection cases broke the display on
// Windows). clean() removes CSI and OSC sequences, C0 and C1 control
// characters, bidi controls and zero-width characters, and cuts long text.
const CSI = /\u001b\[[0-?]*[ -\/]*[@-~]/g
const OSC = /\u001b\][^\u0007\u001b]*(\u0007|\u001b\\)?/g
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g
function clean(text: string): { text: string; changed: boolean } {
  let out = text.replace(OSC, "").replace(CSI, "").replace(CONTROL, "")
  if (out.length > MAX_TITLE) out = `${out.slice(0, MAX_TITLE)}...`
  return { text: out, changed: out !== text }
}
const cell = (text: string) => [{ __isChunk: true as const, text }]
const isCase = (r: Row) => /injection-test|escape|unknown-type/.test(r.file)

export default Plugin.define({
  id: "specvwr-poc.tui",
  setup(context) {
    const [rows, setRows] = createSignal<readonly Row[]>([])
    const [page, setPage] = createSignal(0)
    const [info, setInfo] = createSignal("Type /specvwr [docsDir] to load the docs.")
    const [raw, setRaw] = createSignal(false)
    // Rows per page from the height of the terminal (2026-12-16: 25 rows with
    // borders did not fit; the page overflowed and hid the top line). With the
    // full grid (option A, decided by Irene), the table needs 2 lines per row
    // (header included) plus 1; 4 lines are left for the two text lines.
    const pageSize = () => Math.max(3, Math.floor(((context.renderer.terminalHeight || 30) - 4 - 1) / 2) - 1)
    const pages = () => Math.max(1, Math.ceil(rows().length / pageSize()))

    const content = () => {
      const start = performance.now()
      const slice = rows().slice(page() * pageSize(), page() * pageSize() + pageSize())
      const table = [
        ["Type", "Lang", "Status", "Title", "Id"].map(cell),
        ...slice.map((r) => {
          const title = raw() ? { text: r.title, changed: false } : clean(r.title)
          const c = (v: string) => (raw() ? v : clean(v).text)
          return [cell(c(r.type)), cell(c(r.lang)), cell(c(r.status)), cell(`${title.changed ? "! " : ""}${title.text}`), cell(c(r.id).slice(0, 8))]
        }),
      ]
      buildMs = Math.round((performance.now() - start) * 10) / 10
      return table
    }
    let buildMs = 0

    context.ui.router.register({
      name: "specvwr",
      render: () => (
        <box flexDirection="column" paddingLeft={1} paddingRight={1}>
          <text>{`SpecVwr PoC - page ${page() + 1} of ${pages()} - ${rows().length} docs - ${raw() ? "RAW" : "cleaned (! = changed)"} - ${info()}`}</text>
          <text_table content={content()} columnWidthMode="full" wrapMode="none" showBorders={true} outerBorder={true} border={true} cellPaddingX={1} cellPaddingY={0} />
          <text>{`page built in ${(page(), rows().length, buildMs)} ms - PageDown/PageUp or Right/Left - Esc goes back`}</text>
        </box>
      ),
    })

    const load = async (docsDir: string | undefined, showRaw: boolean) => {
      setRaw(showRaw)
      context.ui.router.navigate({ type: "plugin", name: "specvwr" })
      setInfo("loading ...")
      const start = performance.now()
      // The RPC is registered per location (folder); pass the location.
      const location = { directory: context.location?.directory ?? process.cwd() }
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          const result = (await context.client
            .rpc(SpecVwr)
            .rows(docsDir ? { docsDir } : {}, { location })) as unknown as { ms: number; rows: Row[] }
          const sorted = [...result.rows].sort((a, b) => Number(isCase(b)) - Number(isCase(a)) || a.title.localeCompare(b.title))
          setRows(sorted)
          setPage(0)
          setInfo(`server ${result.ms} ms, total ${Math.round(performance.now() - start)} ms`)
          return
        } catch (error) {
          setInfo(`RPC failed: ${error instanceof Error ? error.message : JSON.stringify(error)}`)
          await new Promise((r) => setTimeout(r, 1000))
        }
      }
    }

    const onPage = () => context.ui.router.current().type === "plugin"
    // High priority: OpenCode binds PageDown and PageUp itself (2026-12-16).
    context.keymap.layer(() => ({
      priority: 100,
      commands: [
        { id: "specvwr.open", title: "SpecVwr PoC: show the docs", slash: { name: "specvwr", arguments: true }, run: (input) => void load(input?.trim() || undefined, false) },
        { id: "specvwr.raw", title: "SpecVwr PoC: show the docs without cleaning (test)", slash: { name: "specvwr-raw", arguments: true }, run: (input) => void load(input?.trim() || undefined, true) },
        { id: "specvwr.next2", title: "SpecVwr PoC: next page", bind: "right", enabled: onPage, run: () => setPage(Math.min(page() + 1, pages() - 1)) },
        { id: "specvwr.prev2", title: "SpecVwr PoC: previous page", bind: "left", enabled: onPage, run: () => setPage(Math.max(page() - 1, 0)) },
        { id: "specvwr.back", title: "SpecVwr PoC: back", bind: "escape", enabled: onPage, run: () => context.ui.router.navigate({ type: "home" }) },
        { id: "specvwr.next", title: "SpecVwr PoC: next page", bind: "pagedown", enabled: onPage, run: () => setPage(Math.min(page() + 1, pages() - 1)) },
        { id: "specvwr.prev", title: "SpecVwr PoC: previous page", bind: "pageup", enabled: onPage, run: () => setPage(Math.max(page() - 1, 0)) },
      ],
    }))
  },
})
