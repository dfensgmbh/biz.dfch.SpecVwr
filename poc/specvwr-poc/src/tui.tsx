// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// TUI part of the SpecVwr proof of concept (task 13, feat-38).
// Clickable prototype (task 18, feat-131-task-18-clickable-prototype), after
// the UI mockups TXT 9d185645-99f7-482f-b0c7-66e1b116da60:
// - `/specvwr [search]` opens the table (mockup 1); each time the view is
//   opened, the server part reads the docs again, and the header shows the
//   time of the read (UC 72ed8ae2-4177-4c99-b3b6-0f1479ef1934, step 1).
// - Keys: the arrows, Enter and Esc, PgUp PgDn for the pages (decided by
//   the project lead on 2026-12-26), and Home and Backspace (below). ↑ ↓ select a doc, ← → a
//   cell of it: Enter on the title opens the doc (mockup 4), on the
//   references their list (mockup 3), on the UUID copies it. ↑ on the first
//   row selects the search; Enter there starts to type, Enter or Esc ends.
// - Esc goes back one step, up to the table, and then closes the view;
//   Home goes straight back to the table, and Backspace on the search line
//   or on the table rows clears the search (session with the client,
//   2026-12-27, QA eee0d81d, 0.0010); while typing, it deletes one character.
// The logic is in view.ts and rows.ts (tested with node --test); this file
// only draws. Every value is cleaned (REQ 6d2bb968-598d-4418-b06c-7c617b8bbc65).
// Spike A (feat-58): the slash commands `/specvwr-mcp` and
// `/specvwr-mcp-all` call the SpecMgr MCP server through the client of
// OpenCode (see mcpTest below); they are kept as they were.

import { RGBA, TextAttributes, TextTableRenderable } from "@opentui/core"
import { extend } from "@opentui/solid"
import { createMemo, createSignal } from "solid-js"
import { Plugin } from "@opencode/plugin/tui"
import type { Row } from "./rows.ts"
import { SpecVwr } from "./rpc.ts"
import { back, barWindow, bodyLines, clampIndex, clean, columnWidths, hereTail, nextCell, screenWidth, setupHelp, warningCell, pageCount, pageOf, pageSize as pageSizeFor, push, refItems, refsText, scrollTo, search, shown, trailEntries, warningText, type SetupKind, type BodyLine, type CellName, type RefItem, type Step } from "./view.ts"

// TextTable is not a Solid element of OpenTUI; register it (TXT 6eeeb7ec, C1).
extend({ text_table: TextTableRenderable })

interface RowsResult {
  readonly setupError?: string
  readonly setupKind?: SetupKind
  readonly docsDir?: string
  readonly source?: string
  readonly readAt: string
  readonly files?: number
  readonly withWarnings?: number
  readonly ms?: number
  readonly rows: Row[]
}

interface DocResult {
  readonly path: string
  readonly fields: Readonly<Record<string, string>>
  readonly title: string
  readonly language: string
  readonly findings: readonly string[]
  readonly body: string
}

// Colours (type and status are colour coded, and their text stays visible,
// so the table is clear without colour). Session with the client,
// 2026-12-27 (QA eee0d81d, 0.0020 and 4.0020): the same things stay
// coloured, but in calm pastel colours instead of the hard red and yellow;
// the text on a pastel background is dark.
const hex = (h: string) => RGBA.fromHex(h)
const DARK = hex("#1F2933")
const BLACK = DARK
const TYPE_BG: Record<string, string> = { uc: "#A7C7E7", req: "#A7C7E7", rsk: "#F2B8B5", dec: "#D7BDE2", txt: "#A8D8C8", qa: "#C9B8E8", tsk: "#D9C7B8", gol: "#B8C2E8", svg: "#A8D5D8" }
const STATUS_BG: Record<string, string> = { draft: "#F6E3A8", accepted: "#BFE3C4", open: "#F6E3A8", done: "#BFE3C4" }
const WARN = hex("#E39A9A")
const OK = hex("#9CCFA4")
// The selected row is dark, so its text is light also on a light terminal
// theme (review of PR #132, finding N1). WARN stays the soft red of the
// session with the client; on a light theme its contrast is lower.
const SELECTED_ROW = hex("#2E3A40")
const SELECTED_ROW_TEXT = hex("#F5F7FA")
const SELECTED_CELL = hex("#F3E6B3")

type Chunk = { __isChunk: true; text: string; fg?: RGBA; bg?: RGBA; attributes?: number }
const chunk = (text: string, opts: Partial<Omit<Chunk, "__isChunk" | "text">> = {}): Chunk => ({ __isChunk: true, text, ...opts })
const cell = (text: string, opts: Partial<Omit<Chunk, "__isChunk" | "text">> = {}) => [chunk(text, opts)]
const short = (id: string) => (id.length > 9 ? `${id.slice(0, 9)}…` : id)

export default Plugin.define({
  id: "specvwr-poc.tui",
  setup(context) {
    const [result, setResult] = createSignal<RowsResult | undefined>(undefined)
    const [loading, setLoading] = createSignal("")
    const [query, setQuery] = createSignal("")
    const [focus, setFocus] = createSignal<"rows" | "search" | "typing">("rows")
    const [selected, setSelected] = createSignal(0)
    const [cellName, setCellName] = createSignal<CellName>("title")
    const [trail, setTrail] = createSignal<Step[]>([{ kind: "table" }])
    const [refIndex, setRefIndex] = createSignal(0)
    const [docItem, setDocItem] = createSignal(0)
    const [scroll, setScroll] = createSignal(0)
    const [message, setMessage] = createSignal("")
    const docs = new Map<string, DocResult>()
    const [docVersion, setDocVersion] = createSignal(0)

    const all = () => result()?.rows ?? []
    // Memos, so that the index and the result of the search are built once
    // per change, not on each call (review of PR #132, finding S2).
    const byId = createMemo(() => new Map(all().map((r) => [r.id, r])))
    const rows = createMemo(() => search(all(), query()))
    const step = () => trail()[trail().length - 1]
    const width = () => context.renderer.terminalWidth || 113
    const height = () => context.renderer.terminalHeight || 19
    // One screen line for each table row (no frame, no inner lines;
    // 2026-12-26: with border={true} the table kept an empty line between
    // the rows, and the page did not fit). The docs per page and the widths
    // of the title and the warning are in view.ts (pageSize, columnWidths;
    // review of PR #132, findings G1 and G2).
    const pageSize = () => pageSizeFor(height())
    const page = () => pageOf(selected(), pageSize())
    const pages = () => pageCount(rows().length, pageSize())
    // The warning column is as wide as the longest warning of the page.
    const pageRows = () => rows().slice(page() * pageSize(), page() * pageSize() + pageSize())
    const neededWarning = () => Math.max(0, ...pageRows().map((r) => screenWidth(warningText(r))))
    const titleWidth = () => columnWidths(width(), neededWarning()).title
    const warningWidth = () => columnWidths(width(), neededWarning()).warning

    // ----- table (mockup 1) -----
    const tableContent = () => {
      const start = page() * pageSize()
      const slice = rows().slice(start, start + pageSize())
      const head = (t: string) => cell(t, { attributes: TextAttributes.BOLD })
      const out = [
        [head("Type"), head("Title"), head(""), head(""), head(""), head("")],
        [head("Status"), head("Updated ▼"), head("Language"), head("References"), head("Warning"), head("UUID")],
      ]
      slice.forEach((r, i) => {
        const isSel = focus() === "rows" && start + i === selected()
        const bg = isSel ? SELECTED_ROW : undefined
        const fg = isSel ? SELECTED_ROW_TEXT : undefined
        const pick = (name: CellName) => isSel && cellName() === name
        const sel = (name: CellName, opts: Partial<Omit<Chunk, "__isChunk" | "text">>) => (pick(name) ? { ...opts, fg: BLACK, bg: SELECTED_CELL } : opts)
        const typeBg = TYPE_BG[r.type.toLowerCase()]
        const statusBg = STATUS_BG[r.status.toLowerCase()]
        const langs = r.languages.map((l) => l.toUpperCase()).join(" ")
        const warn = warningCell(r, warningWidth())
        out.push([
          cell(` ${shown(r.type.toUpperCase(), 8)} `, typeBg ? { fg: DARK, bg: hex(typeBg) } : { fg, bg }),
          cell(shown(r.title, titleWidth()), sel("title", { fg, bg, attributes: TextAttributes.BOLD })),
          cell("", { fg, bg }),
          cell("", { fg, bg }),
          cell("", { fg, bg }),
          cell("", { fg, bg }),
        ])
        out.push([
          cell(` ${shown(r.status, 12)} `, statusBg ? { fg: BLACK, bg: hex(statusBg) } : { fg, bg }),
          cell(shown(r.updated, 10), { fg, bg }),
          cell(shown(langs, 12), { fg, bg }),
          cell(refsText(r), sel("refs", r.out.some((o) => o.state === "missing") ? { fg: WARN, bg } : { fg, bg })),
          cell(warn, warn ? { fg: WARN, bg, attributes: TextAttributes.BOLD } : { fg, bg }),
          cell(short(shown(r.id, 40)), sel("uuid", { fg, bg })),
        ])
        if (i < slice.length - 1) out.push([cell(""), cell(""), cell(""), cell(""), cell(""), cell("")])
      })
      return out
    }

    const headerText = () => {
      const r = result()
      if (r === undefined) return `SpecVwr - ${loading() || "type /specvwr to open the table"}`
      const time = r.readAt.slice(11, 19)
      const warnings = rows().filter((x) => x.warnings.length > 0).length
      const docsDir = r.docsDir ? shown(r.docsDir, 40) : ""
      // Cut to the width, so that the header is always one line (review of
      // PR #132, finding G1).
      const text = `SpecVwr | ${rows().length} of ${all().length} docs | ${warnings > 0 ? `⚠ ${warnings} warnings` : "no warnings"} | read at ${time} UTC | Language: EN | Docs folder: ${docsDir}${loading() ? ` | ${loading()}` : ""}`
      return text.length > width() - 2 ? `${text.slice(0, width() - 3)}…` : text
    }

    const searchText = () => {
      const q = shown(query(), 40)
      if (focus() === "typing") return `Search: ${q}█   (type, then Enter or Esc)`
      if (focus() === "search") return `▶ Search: ${q || "(empty)"}   (Enter to type, Backspace to clear, ↓ back to the table)`
      return q ? `Search: ${q}   (Backspace to clear, ↑ on the first row to change it)` : `Search: (empty)   (↑ on the first row to search)`
    }

    const tableFooter = () =>
      `page ${page() + 1} of ${pages()} | ↑ ↓ move | ← → cell (${cellName()}) | Enter ${cellName() === "title" ? "open the doc" : cellName() === "refs" ? "open the references" : "copy the UUID"} | PgUp PgDn page | Esc close`

    // ----- references (mockup 3) -----
    const refList = createMemo((): RefItem[] => {
      const s = step()
      if (s.kind !== "refs") return []
      const r = byId().get(s.id)
      if (r === undefined) return []
      const items = refItems(r, byId())
      return [...items.out, ...items.in]
    })
    // The lines of the list: the two section headings and the entries
    // (item = the index in refList()). The headings are in the title
    // column, so that the first column stays narrow and the note is not
    // cut (first try, 2026-12-26).
    type ListLine = { readonly head?: string; readonly item?: number; readonly empty?: string }
    const refLines = createMemo((): ListLine[] => {
      const s = step()
      const r = s.kind === "refs" ? byId().get(s.id) : undefined
      if (r === undefined) return []
      const items = refItems(r, byId())
      return [
        { head: `→ References in this doc (${items.out.length})` },
        ...items.out.map((_, k) => ({ item: k })),
        { head: `← Docs that refer to this doc (${items.in.length})` },
        ...(items.in.length === 0 ? [{ empty: "No doc refers to this doc." }] : items.in.map((_, k) => ({ item: items.out.length + k }))),
      ]
    })
    // Lines around the list: header, "You are here", 2 separators, title
    // bar, data line, table header, footer, message, 2 for OpenCode.
    const listHeight = () => Math.max(3, height() - 11)
    // The first line of the window: a memo that starts from its previous
    // value and from 0 each time the list is opened, without a side effect
    // in render (review of PR #132, finding S2).
    const [refsVisit, setRefsVisit] = createSignal(0)
    const refWindow = createMemo<{ visit: number; offset: number }>(
      (prev) => {
        const visit = refsVisit()
        const selectedLine = refLines().findIndex((l) => l.item === refIndex())
        return { visit, offset: scrollTo(selectedLine, prev.visit === visit ? prev.offset : 0, listHeight()) }
      },
      { visit: -1, offset: 0 },
    )
    const refOffset = () => refWindow().offset
    const refsContent = () => {
      const list = refList()
      const lines = refLines()
      const offset = refOffset()
      const head = (t: string) => cell(t, { attributes: TextAttributes.BOLD })
      const out = [[head(""), head("Type"), head("Title"), head("Status"), head("UUID"), head("Note")]]
      for (const l of lines.slice(offset, offset + listHeight())) {
        if (l.head !== undefined) out.push([head(""), head(""), head(l.head), head(""), head(""), head("")])
        else if (l.empty !== undefined) out.push([cell(""), cell(""), cell(l.empty), cell(""), cell(""), cell("")])
        else {
          const i = list[l.item!]
          const isSel = l.item === refIndex()
          const opts = isSel ? { fg: BLACK, bg: SELECTED_CELL } : {}
          const warn = i.note.startsWith("⚠") ? { fg: WARN } : {}
          out.push([cell(i.direction === "out" ? "→" : "←", opts), cell(shown(i.type, 8), opts), cell(shown(i.title, titleWidth()), opts), cell(shown(i.status, 12), opts), cell(short(shown(i.id, 40)), opts), cell(shown(i.note, 30), { ...opts, ...warn })])
        }
      }
      return out
    }
    const refsFooter = () => {
      const lines = refLines()
      const offset = refOffset()
      const last = Math.min(lines.length, offset + listHeight())
      return `↑ ↓ move (lines ${offset + 1} to ${last} of ${lines.length}) | Enter open the doc | Esc back | Home table`
    }

    // ----- doc view (mockup 4) -----
    const currentDoc = () => {
      docVersion()
      const s = step()
      return s.kind === "doc" ? docs.get(s.id) : undefined
    }
    const currentRow = () => {
      const s = step()
      return s.kind === "doc" || s.kind === "refs" ? byId().get(s.id) : undefined
    }
    // The items of the doc view that ← → select: "Copy UUID", then each
    // reference that can be opened.
    const docItems = (): { label: string; target?: string; copy?: string }[] => {
      const r = currentRow()
      if (r === undefined) return []
      const refs = refItems(r, byId()).out.filter((i) => i.target !== undefined)
      return [{ label: "Copy UUID", copy: r.id }, ...refs.map((i) => ({ label: `${i.type} ${shown(i.title, 40)}`, target: i.target }))]
    }
    // Lines around the text: header, "You are here", 2 separators, title
    // bar, data line, bar of the references, footer, message, 2 for OpenCode.
    const bodyHeight = () => Math.max(3, height() - 11)
    const docLines = (): BodyLine[] => {
      const d = currentDoc()
      return d === undefined ? [{ text: "loading ...", heading: false }] : bodyLines(d.body, width() - 4)
    }

    const copyUuid = (id: string) => {
      // OSC 52 through the renderer when it can, else straight to the
      // terminal; when the terminal does not allow it, the UUID stays on
      // the screen, so that the user can select it (REQ
      // 0e5b76b5-a109-4b53-8339-e25586372c77, REQ 7a9e0259-9eb4-4ede-87fe-64396fa6a393).
      const text = clean(id, 40).text
      try {
        const renderer = context.renderer as unknown as { copyToClipboardOSC52?: (t: string) => boolean }
        if (typeof renderer.copyToClipboardOSC52 === "function") renderer.copyToClipboardOSC52(text)
        else process.stdout.write(`\u001b]52;c;${Buffer.from(text, "utf8").toString("base64")}\u0007`)
        setMessage(`✔ UUID ${text} copied (if the terminal allows it; else select it here)`)
      } catch {
        setMessage(`UUID ${text} - the copy is not possible; select it here`)
      }
    }

    const openDoc = async (id: string) => {
      const r = byId().get(id)
      if (r === undefined) return
      setTrail(push(trail(), { kind: "doc", id }))
      setScroll(0)
      setDocItem(0)
      setMessage("")
      if (docs.has(id)) return
      const location = { directory: context.location?.directory ?? process.cwd() }
      try {
        const d = (await context.client.rpc(SpecVwr).doc({ path: r.file }, { location })) as unknown as DocResult
        docs.set(id, d)
      } catch (error) {
        docs.set(id, { path: r.file, fields: {}, title: r.title, language: r.lang, findings: [], body: `✖ the doc cannot be read: ${error instanceof Error ? error.message : String(error)}` })
      }
      setDocVersion(docVersion() + 1)
    }

    const enterOnTable = () => {
      const r = rows()[selected()]
      if (r === undefined) return
      if (cellName() === "title") void openDoc(r.id)
      else if (cellName() === "refs") {
        setTrail(push(trail(), { kind: "refs", id: r.id }))
        setRefIndex(0)
        setRefsVisit(refsVisit() + 1)
      } else copyUuid(r.id)
    }

    const goBack = () => {
      setMessage("")
      if (trail().length <= 1) {
        context.ui.router.navigate({ type: "home" })
        return
      }
      setTrail(back(trail()))
      setScroll(0)
      setDocItem(0)
    }

    // ----- orientation (first try by the project lead, 2026-12-26) -----
    // "You are here": the trail with short entries; the current step in
    // brackets and in colour; the oldest entries give way to "…" when the
    // line is too long.
    const hereParts = () => {
      const entries = trailEntries(trail(), byId())
      const tail = hereTail(entries.length)
      const current = `[${entries[entries.length - 1]}]`
      let before = entries.slice(0, -1)
      const all = before.length
      const room = width() - 4 - "You are here:  ".length - current.length - tail.length
      while (before.length > 0 && `${before.join(" › ")} › `.length > room) before = before.slice(1)
      const cut = before.length < all ? "… › " : ""
      const prefix = before.length === 0 ? cut : `${cut}${before.join(" › ")} › `
      return { prefix, current, tail }
    }
    const rule = (c: string) => c.repeat(Math.max(10, width() - 4))
    const Top = () => {
      const r = () => currentRow()
      const d = () => currentDoc()
      const f = () => d()?.fields ?? {}
      const type = () => (f().type ?? r()?.type ?? "").toLowerCase()
      const typeBg = () => TYPE_BG[type()]
      return (
        <box flexDirection="column">
          <box flexDirection="row">
            <text>You are here:  </text>
            <text>{hereParts().prefix}</text>
            <text fg={BLACK} bg={SELECTED_CELL} attributes={TextAttributes.BOLD}>{hereParts().current}</text>
            <text>{hereParts().tail}</text>
          </box>
          <text>{rule("═")}</text>
          <box flexDirection="row">
            <text fg={typeBg() ? DARK : undefined} bg={typeBg() ? hex(typeBg()!) : undefined}>{` ${shown(type().toUpperCase(), 8)} `}</text>
            <text attributes={TextAttributes.BOLD}>{`  ${shown(r()?.title ?? d()?.title ?? "", width() - 20)}`}</text>
          </box>
          <text>{`${shown(f().status ?? r()?.status ?? "", 12)} | updated ${shown((f().updated ?? r()?.updated ?? "").slice(0, 10), 10)} | version ${shown(f().version ?? r()?.version ?? "", 10)} | ${shown((d()?.language ?? r()?.lang ?? "").toUpperCase(), 4)} | UUID ${shown(r()?.id ?? "", 40)}`}</text>
        </box>
      )
    }

    // ----- the view -----
    const special = () => {
      const r = result()
      if (r === undefined) return undefined
      // Session with the client, 2026-12-27 (QA eee0d81d, 5.0010): the
      // message says what to do.
      // Review of PR #132, finding G3: the steps fit the kind of the error.
      if (r.setupError) return [shown(r.setupError, width() - 4), ...setupHelp(r.setupKind).map((line) => shown(line, width() - 4))]
      if (r.rows.length === 0) return ["The docs folder has no docs.", `Docs folder: ${shown(r.docsDir ?? "", width() - 20)}`]
      return undefined
    }

    context.ui.router.register({
      name: "specvwr",
      render: () => (
        <box flexDirection="column" paddingLeft={1} paddingRight={1}>
          <text fg={special()?.[0].startsWith("✖") ? WARN : undefined}>{headerText()}</text>
          {special() !== undefined ? (
            <box flexDirection="column">
              {special()!.map((line) => (
                <text fg={line.startsWith("✖") ? WARN : undefined}>{line}</text>
              ))}
              <text>Esc close</text>
            </box>
          ) : step().kind === "table" ? (
            <box flexDirection="column">
              <text fg={focus() !== "rows" ? SELECTED_CELL : undefined}>{searchText()}</text>
              <text_table content={tableContent()} columnWidthMode="content" wrapMode="none" showBorders={false} outerBorder={false} border={false} cellPaddingX={1} cellPaddingY={0} />
              <text>{tableFooter()}</text>
            </box>
          ) : step().kind === "refs" ? (
            <box flexDirection="column">
              <Top />
              <text>{rule("─")}</text>
              <text_table content={refsContent()} columnWidthMode="content" wrapMode="none" showBorders={false} outerBorder={false} border={false} cellPaddingX={1} cellPaddingY={0} />
              <text>{refsFooter()}</text>
            </box>
          ) : (
            <box flexDirection="column">
              <Top />
              <text>{`Keys ← → choose:  ${barWindow(docItems().map((i) => i.label), docItem(), width() - 4 - 18).text}`}</text>
              <text>{rule("─")}</text>
              {docLines()
                .slice(scroll(), scroll() + bodyHeight())
                .map((line) => (
                  <text attributes={line.heading ? TextAttributes.BOLD : undefined}>{line.heading ? `▌ ${line.text}` : line.text}</text>
                ))}
              <text>{`↑ ↓ PgUp PgDn scroll (line ${scroll() + 1} of ${docLines().length}) | ← → choose | Enter ${docItems()[docItem()]?.copy ? "copy the UUID" : "open the reference"} | Esc back | Home table`}</text>
            </box>
          )}
          <text fg={message().startsWith("✔") ? OK : undefined}>{message()}</text>
        </box>
      ),
    })

    // Each time the view is opened, the docs are read again (task 18).
    const load = async (searchText: string | undefined) => {
      context.ui.router.navigate({ type: "plugin", name: "specvwr" })
      setTrail([{ kind: "table" }])
      setFocus("rows")
      setMessage("")
      docs.clear()
      if (searchText !== undefined) setQuery(searchText)
      setLoading("reading the docs ...")
      const location = { directory: context.location?.directory ?? process.cwd() }
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          const r = (await context.client.rpc(SpecVwr).rows({}, { location })) as unknown as RowsResult
          setResult(r)
          setSelected(Math.min(selected(), Math.max(0, search(r.rows, query()).length - 1)))
          setLoading("")
          return
        } catch (error) {
          // Only rpc.unavailable (the server part is still loading) is
          // retried (GitHub issue #48).
          const text = error instanceof Error ? error.message : JSON.stringify(error)
          setResult({ setupError: `✖ the RPC failed: ${text}`, setupKind: "rpc", readAt: new Date().toISOString(), rows: [] })
          if (!/unavailable/i.test(`${text} ${JSON.stringify(error)}`)) {
            setLoading("")
            return
          }
          await new Promise((r) => setTimeout(r, 1000))
        }
      }
      setLoading("")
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
            <text>{clean(line, 300).text}</text>
          ))}
        </box>
      ),
    })

    const shortText = (value: unknown) => {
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
        lines.push(`list_req text: ${shortText(text)}`)
        if (result?.structuredContent !== undefined) lines.push(`list_req structured: ${shortText(result.structuredContent)}`)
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
      let docsCount = 0
      let errors = 0
      let slowest = 0
      const start = performance.now()
      for (const type of TYPES) {
        for (const language of LANGUAGES) {
          let offset = 0
          let count = 0
          for (;;) {
            setMcpLines([...lines, `reading ${type}/${language} offset ${offset} ... (${calls} calls, ${docsCount} docs)`])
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
              perType.push(`${type}/${language}: error at offset ${offset}: ${shortText(text)}`)
              break
            }
            const pageResult = result?.structuredContent ?? {}
            const n = Array.isArray(pageResult.results) ? pageResult.results.length : 0
            count += n
            if (typeof pageResult.error_count === "number" && pageResult.error_count > 0 && offset === 0) perType.push(`${type}/${language}: error_count ${pageResult.error_count}`)
            if (!pageResult.truncated || n === 0) break
            offset += n
          }
          docsCount += count
          if (count > 0) perType.push(`${type}/${language}: ${count}`)
        }
      }
      const total = Math.round(performance.now() - start)
      lines.push(`all types: ${docsCount} docs, ${calls} calls, ${errors} errors, ${total} ms in total, ${Math.round(total / Math.max(1, calls))} ms per call on average, slowest call ${Math.round(slowest)} ms`)
      // Five entries per line: the page cannot be wider than the terminal.
      for (let i = 0; i < perType.length; i += 5) lines.push(`  ${perType.slice(i, i + 5).join(", ")}`)
      setMcpLines(lines)
    }

    // ----- keys -----
    const onPage = () => {
      const route = context.ui.router.current()
      return route.type === "plugin" && (route as { name?: string }).name === "specvwr"
    }
    const onMcp = () => {
      const route = context.ui.router.current()
      return route.type === "plugin" && (route as { name?: string }).name === "specvwr-mcp"
    }
    const typing = () => onPage() && focus() === "typing"
    const keysActive = () => onPage() && focus() !== "typing"

    const up = () => {
      const s = step().kind
      if (s === "table") {
        if (focus() === "search") return
        if (selected() <= 0) setFocus("search")
        else setSelected(clampIndex(selected() - 1, rows().length))
      } else if (s === "refs") setRefIndex(Math.max(0, refIndex() - 1))
      else setScroll(Math.max(0, scroll() - 1))
    }
    const down = () => {
      const s = step().kind
      if (s === "table") {
        if (focus() === "search") setFocus("rows")
        else setSelected(clampIndex(selected() + 1, rows().length))
      } else if (s === "refs") setRefIndex(clampIndex(refIndex() + 1, refList().length))
      else setScroll(Math.min(Math.max(0, docLines().length - bodyHeight()), scroll() + 1))
    }
    const pageMove = (dir: 1 | -1) => {
      const s = step().kind
      if (s === "table") setSelected(clampIndex(selected() + dir * pageSize(), rows().length))
      else if (s === "doc") setScroll(Math.min(Math.max(0, docLines().length - bodyHeight()), Math.max(0, scroll() + dir * bodyHeight())))
    }
    const side = (dir: 1 | -1) => {
      const s = step().kind
      if (s === "table" && focus() === "rows") setCellName(nextCell(cellName(), dir))
      else if (s === "doc") setDocItem(Math.min(docItems().length - 1, Math.max(0, docItem() + dir)))
    }
    const enter = () => {
      const s = step().kind
      if (s === "table") {
        if (focus() === "search") setFocus("typing")
        else enterOnTable()
      } else if (s === "refs") {
        const item = refList()[refIndex()]
        if (item?.target !== undefined) void openDoc(item.target)
      } else {
        const item = docItems()[docItem()]
        if (item?.copy !== undefined) copyUuid(item.copy)
        else if (item?.target !== undefined) void openDoc(item.target)
      }
    }
    // Home goes straight back to the table (session with the client,
    // 2026-12-27, QA eee0d81d, 0.0010 and 4.0040).
    const toTable = () => {
      setMessage("")
      setTrail([{ kind: "table" }])
      setScroll(0)
      setDocItem(0)
    }
    const escape = () => {
      if (step().kind === "table" && focus() === "search") {
        setFocus("rows")
        return
      }
      goBack()
    }

    // The keys while the user types the search: letters, digits, space and
    // Backspace change the search; Enter and Esc end it.
    const typeKey = (key: string) => {
      setQuery(query() + key)
      setSelected(0)
    }
    const typingKeys = [
      ..."abcdefghijklmnopqrstuvwxyz0123456789-_.".split("").map((k) => ({ id: `specvwr.type.${k}`, title: `SpecVwr: type ${k}`, bind: k, enabled: typing, run: () => typeKey(k) })),
      { id: "specvwr.type.space", title: "SpecVwr: type a space", bind: "space", enabled: typing, run: () => typeKey(" ") },
      { id: "specvwr.type.backspace", title: "SpecVwr: delete a character", bind: "backspace", enabled: typing, run: () => { setQuery(query().slice(0, -1)); setSelected(0) } },
      { id: "specvwr.type.enter", title: "SpecVwr: end the search", bind: "return", enabled: typing, run: () => setFocus("rows") },
      { id: "specvwr.type.escape", title: "SpecVwr: end the search", bind: "escape", enabled: typing, run: () => setFocus("rows") },
    ]

    // Slash commands in their own layer with the mode "global" (2026-12-20,
    // spike A): a layer has the mode "base" by default, and the open slash
    // list switches to the mode "autocomplete", so the list did not show the
    // commands of a base layer (OpenCode 2.5.1, packages/tui/src/component/
    // prompt/autocomplete.tsx:117; plugin API: "Use global to opt out").
    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        { id: "specvwr.open", title: "SpecVwr prototype: show the docs", slash: { name: "specvwr", arguments: true }, run: (input) => void load(input?.trim() || undefined) },
        { id: "specvwr.mcp", title: "SpecVwr PoC: call the SpecMgr MCP server (spike A)", slash: { name: "specvwr-mcp" }, run: () => void mcpTest() },
        { id: "specvwr.mcpAll", title: "SpecVwr PoC: read all docs through the SpecMgr MCP server (spike A)", slash: { name: "specvwr-mcp-all" }, run: () => void mcpAll() },
      ],
    }))
    // The keys of the views stay in the mode "base". High priority: OpenCode
    // binds PageDown and PageUp itself (2026-12-16).
    context.keymap.layer(() => ({
      priority: 100,
      commands: [
        { id: "specvwr.up", title: "SpecVwr: up", bind: "up", enabled: keysActive, run: up },
        { id: "specvwr.down", title: "SpecVwr: down", bind: "down", enabled: keysActive, run: down },
        { id: "specvwr.left", title: "SpecVwr: left", bind: "left", enabled: keysActive, run: () => side(-1) },
        { id: "specvwr.right", title: "SpecVwr: right", bind: "right", enabled: keysActive, run: () => side(1) },
        { id: "specvwr.next", title: "SpecVwr: next page", bind: "pagedown", enabled: keysActive, run: () => pageMove(1) },
        { id: "specvwr.prev", title: "SpecVwr: previous page", bind: "pageup", enabled: keysActive, run: () => pageMove(-1) },
        { id: "specvwr.enter", title: "SpecVwr: open", bind: "return", enabled: keysActive, run: enter },
        { id: "specvwr.back", title: "SpecVwr: back", bind: "escape", enabled: keysActive, run: escape },
        { id: "specvwr.table", title: "SpecVwr: back to the table", bind: "home", enabled: () => keysActive() && step().kind !== "table", run: toTable },
        // Backspace on the search line, or on the table rows when there is a
        // search, clears the search (session with the client, 2026-12-27,
        // QA eee0d81d, 0.0010; review of PR #132, finding G4).
        { id: "specvwr.clear", title: "SpecVwr: clear the search", bind: "backspace", enabled: () => onPage() && step().kind === "table" && (focus() === "search" || (focus() === "rows" && query() !== "")), run: () => { setQuery(""); setSelected(0) } },
        { id: "specvwr.mcpBack", title: "SpecVwr PoC: back", bind: "escape", enabled: onMcp, run: () => context.ui.router.navigate({ type: "home" }) },
        ...typingKeys,
      ],
    }))
  },
})
