// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// TUI part of the SpecVwr proof of concept (task 13, feat-38).
// Step 3 (C1, question 5 of TXT 6eeeb7ec): the slash command
// `/specvwr [docsDir]` (cleaned) or `/specvwr-raw [docsDir]` (raw, test only) loads all docs through the RPC "specvwr" and shows
// them in an OpenTUI TextTable, one page fits the terminal (PageDown, PageUp). The
// injection cases of feat-8 come first. The header shows the times.
// The docsDir of the command must be the docs folder (SPECMGR_DOCS_DIR,
// REQ e445fab2) or a folder inside it; else the server part rejects it
// (GitHub issue #48) and the header shows "RPC failed".
// Spike B (feat-83): the columns Refs (incoming and outgoing references)
// and Warning (the first finding of the reader "A1 light").
// Spike A (feat-58): the slash command `/specvwr-mcp` calls the SpecMgr MCP
// server through the client of OpenCode (see mcpTest below).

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
  readonly in: number
  readonly out: number
  readonly warnings: readonly string[]
}

interface RowsResult {
  readonly docsDir: string
  readonly source: string
  readonly files: number
  readonly hidden: number
  readonly withWarnings: number
  readonly ms: number
  readonly readMs: number
  readonly indexMs: number
  readonly rows: Row[]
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
        ["Type", "Lang", "Status", "Title", "Refs", "Warning", "Id"].map(cell),
        ...slice.map((r) => {
          const title = raw() ? { text: r.title, changed: false } : clean(r.title)
          const c = (v: string) => (raw() ? v : clean(v).text)
          // Spike B: the first warning, cleaned and cut; "+n" when there are more.
          const warning = r.warnings.length === 0 ? "" : `${c(r.warnings[0]).slice(0, 48)}${r.warnings.length > 1 ? ` +${r.warnings.length - 1}` : ""}`
          return [cell(c(r.type)), cell(c(r.lang)), cell(c(r.status)), cell(`${title.changed ? "! " : ""}${title.text}`), cell(`←${r.in} →${r.out}`), cell(warning), cell(c(r.id).slice(0, 8))]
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
            .rows(docsDir ? { docsDir } : {}, { location })) as unknown as RowsResult
          const sorted = [...result.rows].sort((a, b) => Number(isCase(b)) - Number(isCase(a)) || a.title.localeCompare(b.title))
          setRows(sorted)
          setPage(0)
          setInfo(
            `${result.docsDir} (${result.source}), ${result.files} files, ${result.hidden} hidden, ${result.withWarnings} with ⚠; server ${result.ms} ms (read ${result.readMs}, index ${result.indexMs}), total ${Math.round(performance.now() - start)} ms`,
          )
          return
        } catch (error) {
          // A failed call clears the table, so that no old rows stay on the
          // screen (GitHub issue #48, test of 2026-12-21). Only the error
          // rpc.unavailable (the server part is still loading) is retried; a
          // rejected path is not.
          const text = error instanceof Error ? error.message : JSON.stringify(error)
          setRows([])
          setPage(0)
          setInfo(`RPC failed: ${text}`)
          if (!/unavailable/i.test(`${text} ${JSON.stringify(error)}`)) return
          await new Promise((r) => setTimeout(r, 1000))
        }
      }
    }

    // Spike A (feat-58, task 100.110): `/specvwr-mcp` calls the SpecMgr MCP
    // server through the client of OpenCode, without the AI model: the tool
    // list_req through experimental.mcp.app.call and the resource
    // specmgr://config through experimental.mcp.app.resource. Both need the
    // flag mcp_apps and a session, so the command works only in a session.
    // The results are shown only on this page, never in the session.
    const [mcpLines, setMcpLines] = createSignal<readonly string[]>(["Open a session, then type /specvwr-mcp."])
    context.ui.router.register({
      name: "specvwr-mcp",
      render: () => (
        <box flexDirection="column" paddingLeft={1} paddingRight={1}>
          <text>SpecVwr PoC - spike A - SpecMgr MCP server through the client - Esc goes back</text>
          {mcpLines().map((line) => (
            <text>{clean(line).text}</text>
          ))}
        </box>
      ),
    })

    const short = (value: unknown) => {
      const text = typeof value === "string" ? value : JSON.stringify(value)
      return text.length > 300 ? `${text.slice(0, 300)}... (${text.length} chars)` : text
    }
    const failure = (error: unknown) => (error instanceof Error ? error.message : JSON.stringify(error))

    const mcpTest = async () => {
      const route = context.ui.router.current()
      if (route.type !== "session") {
        context.ui.router.navigate({ type: "plugin", name: "specvwr-mcp" })
        setMcpLines([`No session: the route is "${route.type}". Open a session, then type /specvwr-mcp.`])
        return
      }
      const sessionID = route.sessionID
      const location = { directory: context.location?.directory ?? process.cwd() }
      const app = (context.client as any).experimental.mcp.app
      context.ui.router.navigate({ type: "plugin", name: "specvwr-mcp" })
      const lines: string[] = [`session ${sessionID}, location ${location.directory}`]
      setMcpLines([...lines, "calling list_req ..."])

      let start = performance.now()
      try {
        const response = await app.call({ server: "specmgr", sessionID, name: "list_req", arguments: {}, location })
        const ms = Math.round(performance.now() - start)
        const result = response?.data ?? response
        const content = Array.isArray(result?.content) ? result.content : []
        const text = content.flatMap((part: any) => (part?.type === "text" ? [String(part.text)] : [])).join("\n")
        lines.push(`list_req: ${ms} ms, isError ${result?.isError === true}, ${content.length} content blocks, ${text.length} chars of text, structuredContent ${result?.structuredContent === undefined ? "no" : "yes"}`)
        lines.push(`list_req text: ${short(text)}`)
        if (result?.structuredContent !== undefined) lines.push(`list_req structured: ${short(result.structuredContent)}`)
      } catch (error) {
        lines.push(`list_req failed after ${Math.round(performance.now() - start)} ms: ${failure(error)}`)
      }
      setMcpLines([...lines, "reading specmgr://config ..."])

      start = performance.now()
      try {
        const response = await app.resource({ server: "specmgr", sessionID, uri: "specmgr://config", location })
        const ms = Math.round(performance.now() - start)
        lines.push(`specmgr://config: ${ms} ms`)
        // The whole text of the resource, in pieces of 150 characters, to
        // find the docs folder (REQ-002 of feat-58).
        const contents = (response?.data ?? response)?.contents
        const text = Array.isArray(contents)
          ? contents.map((part: any) => (typeof part?.text === "string" ? part.text : JSON.stringify(part))).join("\n")
          : JSON.stringify(response?.data ?? response)
        for (let i = 0; i < text.length; i += 150) lines.push(`  ${text.slice(i, i + 150)}`)
      } catch (error) {
        lines.push(`specmgr://config failed after ${Math.round(performance.now() - start)} ms: ${failure(error)}`)
      }
      setMcpLines(lines)
    }

    // Spike A (feat-58, task 100.130): `/specvwr-mcp-all` reads the summaries
    // of all docs through the SpecMgr MCP server: list_<type> for each type
    // and language, page by page (specmgr allows at most 100 per page), one
    // call after the other. It shows the counts and the times only.
    const TYPES = ["req", "uc", "tsk", "qa", "prb", "gol", "rsk", "dec", "sop", "vcr", "sysrs", "txt", "set", "svg"]
    const LANGUAGES = ["en", "de"]
    const mcpAll = async () => {
      const route = context.ui.router.current()
      if (route.type !== "session") {
        context.ui.router.navigate({ type: "plugin", name: "specvwr-mcp" })
        setMcpLines([`No session: the route is "${route.type}". Open a session, then type /specvwr-mcp-all.`])
        return
      }
      const sessionID = route.sessionID
      const location = { directory: context.location?.directory ?? process.cwd() }
      const app = (context.client as any).experimental.mcp.app
      context.ui.router.navigate({ type: "plugin", name: "specvwr-mcp" })
      const lines: string[] = [`session ${sessionID}, location ${location.directory}`]
      const perType: string[] = []
      let calls = 0
      let docs = 0
      let errors = 0
      let slowest = 0
      const start = performance.now()
      for (const type of TYPES) {
        for (const language of LANGUAGES) {
          let offset = 0
          let count = 0
          for (;;) {
            setMcpLines([...lines, `reading ${type}/${language} offset ${offset} ... (${calls} calls, ${docs} docs)`])
            const t = performance.now()
            let result: any
            try {
              const response = await app.call({ server: "specmgr", sessionID, name: `list_${type}`, arguments: { max_results: 100, offset, language }, location })
              result = response?.data ?? response
            } catch (error) {
              result = { isError: true, content: [{ type: "text", text: failure(error) }] }
            }
            const ms = performance.now() - t
            slowest = Math.max(slowest, ms)
            calls++
            if (result?.isError) {
              errors++
              const text = (result.content ?? []).map((part: any) => part?.text ?? "").join(" ")
              perType.push(`${type}/${language}: error at offset ${offset}: ${short(text)}`)
              break
            }
            const page = result?.structuredContent ?? {}
            const rows = Array.isArray(page.results) ? page.results.length : 0
            count += rows
            if (typeof page.error_count === "number" && page.error_count > 0 && offset === 0) perType.push(`${type}/${language}: error_count ${page.error_count}`)
            if (!page.truncated || rows === 0) break
            offset += rows
          }
          docs += count
          if (count > 0) perType.push(`${type}/${language}: ${count}`)
        }
      }
      const total = Math.round(performance.now() - start)
      lines.push(`all types: ${docs} docs, ${calls} calls, ${errors} errors, ${total} ms in total, ${Math.round(total / Math.max(1, calls))} ms per call on average, slowest call ${Math.round(slowest)} ms`)
      // Five entries per line: the page cannot be wider than the terminal.
      for (let i = 0; i < perType.length; i += 5) lines.push(`  ${perType.slice(i, i + 5).join(", ")}`)
      setMcpLines(lines)
    }

    const onPage = () => context.ui.router.current().type === "plugin"
    // Slash commands in their own layer with the mode "global" (2026-12-20,
    // spike A): a layer has the mode "base" by default, and the open slash
    // list switches to the mode "autocomplete", so the list did not show the
    // commands of a base layer (OpenCode 2.5.1, packages/tui/src/component/
    // prompt/autocomplete.tsx:117; plugin API: "Use global to opt out").
    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        { id: "specvwr.open", title: "SpecVwr PoC: show the docs", slash: { name: "specvwr", arguments: true }, run: (input) => void load(input?.trim() || undefined, false) },
        { id: "specvwr.raw", title: "SpecVwr PoC: show the docs without cleaning (test)", slash: { name: "specvwr-raw", arguments: true }, run: (input) => void load(input?.trim() || undefined, true) },
        { id: "specvwr.mcp", title: "SpecVwr PoC: call the SpecMgr MCP server (spike A)", slash: { name: "specvwr-mcp" }, run: () => void mcpTest() },
        { id: "specvwr.mcpAll", title: "SpecVwr PoC: read all docs through the SpecMgr MCP server (spike A)", slash: { name: "specvwr-mcp-all" }, run: () => void mcpAll() },
      ],
    }))
    // The keys of the pages stay in the mode "base".
    // High priority: OpenCode binds PageDown and PageUp itself (2026-12-16).
    context.keymap.layer(() => ({
      priority: 100,
      commands: [
        { id: "specvwr.next2", title: "SpecVwr PoC: next page", bind: "right", enabled: onPage, run: () => setPage(Math.min(page() + 1, pages() - 1)) },
        { id: "specvwr.prev2", title: "SpecVwr PoC: previous page", bind: "left", enabled: onPage, run: () => setPage(Math.max(page() - 1, 0)) },
        { id: "specvwr.back", title: "SpecVwr PoC: back", bind: "escape", enabled: onPage, run: () => context.ui.router.navigate({ type: "home" }) },
        { id: "specvwr.next", title: "SpecVwr PoC: next page", bind: "pagedown", enabled: onPage, run: () => setPage(Math.min(page() + 1, pages() - 1)) },
        { id: "specvwr.prev", title: "SpecVwr PoC: previous page", bind: "pageup", enabled: onPage, run: () => setPage(Math.max(page() - 1, 0)) },
      ],
    }))
  },
})
