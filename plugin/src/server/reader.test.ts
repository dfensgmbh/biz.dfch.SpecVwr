// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// Tests of the doc reader (WP-26.1, feat-153), taken over from spike B
// (feat-83), with the edge cases of feat-8
// (tests/fixtures/reference-docs/CASES.md) and small inline docs.
// Run with `just test-plugin`.

import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { fileUuid, firstH1, readDoc, splitFrontmatter } from "./reader.ts"
import { references } from "./references.ts"

const SET = fileURLToPath(new URL("../../../tests/fixtures/reference-docs/docs/", import.meta.url))
const read = async (rel: string) => readDoc(rel, await readFile(SET + rel))
const kinds = (d: { findings: readonly { kind: string }[] }) => d.findings.map((f) => f.kind).sort()
const enc = (s: string) => new TextEncoder().encode(s)
const ok = (body: string, fm = "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\nversion: 1.0.0\n") =>
  readDoc("req/en/12/12682c70-07ab-4469-ad29-2d5c115e2ed3-title.md", enc(`---\n${fm}---\n\n${body}`))

const CASES: ReadonlyArray<[string, string, readonly string[], "row" | "hidden" | "none"]> = [
  ["sysrs", "sysrs/en/e3/e3c165e6-8b7b-5c8b-a2d2-6356dc397720-system-requirements-specification-lorem-ipsum-system.md", [], "hidden"],
  ["adr-folder", "adr/en/b4/b46db138-39d8-5e3c-a536-e96002813d45-old-adr-lorem-ipsum.md", [], "hidden"],
  ["unknown-type", "xyz/en/3b/3b2c512d-d0ed-56b9-a7db-27fb4c0dd1d6-unknown-type-lorem-ipsum.md", ["unsupported-type"], "row"],
  ["no-frontmatter", "req/en/51/51ab9bcf-09b0-5c18-b18e-165289d70553-invalid-doc.md", ["no-frontmatter"], "row"],
  ["open-frontmatter", "req/en/c2/c2b59df8-0c71-54b4-9f6b-20b67611e863-invalid-doc.md", ["no-frontmatter"], "row"],
  ["no-id", "req/en/71/714bf312-2ff9-5cc1-ace7-863a5ddaf8aa-invalid-doc.md", ["no-id"], "row"],
  ["id-mismatch", "req/en/fc/fc27c274-1ddf-5786-b0a5-cbab1a4f637d-invalid-doc.md", ["id-not-file-name"], "row"],
  ["bad-yaml", "req/en/0b/0be2160a-1cc8-5f66-a259-adb9ca429ddb-invalid-doc.md", ["invalid-yaml"], "row"],
  ["no-title", "req/en/6c/6cb73144-b851-5271-80b6-79eb850f998b-invalid-doc.md", ["no-title"], "row"],
  ["empty-file", "req/en/a5/a55f3879-2666-5647-962c-3156af013037-invalid-doc.md", ["no-frontmatter", "no-title"], "row"],
  ["not-utf8", "req/en/7c/7cf7df9b-ced3-556b-a55e-7735f8918bd8-invalid-doc.md", ["not-utf8"], "row"],
  ["layout", "req/en/c73e6f1e-59bd-5351-8ea3-8fb9b9b9e328-outside-the-layout.md", ["outside-layout"], "row"],
  // Changed by REQ e5afbfa8 on 2026-12-20: SpecVwr does not check the schema
  // (status) and not the type against the folder; CASES.md still expects a
  // warning (generated before the change).
  ["bad-status", "req/en/f5/f583d204-48a2-5024-adee-9c51ff5634b2-invalid-doc.md", [], "row"],
  ["type-mismatch", "dec/en/7b/7b5493a3-6929-56e2-9127-9e8bdeabfe4c-invalid-doc.md", [], "row"],
  ["not-a-doc", "README.md", [], "none"],
]

for (const [name, rel, expected, show] of CASES) {
  test(`edge case ${name}`, async () => {
    const d = await read(rel)
    assert.deepEqual(kinds(d), [...expected].sort())
    assert.equal(d.show, show)
  })
}

test("edge case self-and-special-refs: no self reference, no upper case, no UUID inside a word", async () => {
  const d = await read("txt/en/fd/fd28fe51-38d1-581c-a0e3-3808c7f96bc5-special-references-lorem-ipsum.md")
  assert.deepEqual(d.references.map((r) => r.target).sort(), ["3b2c512d-d0ed-56b9-a7db-27fb4c0dd1d6", "f583d204-48a2-5024-adee-9c51ff5634b2"])
})

test("edge case unsupported-refs: ADR and SYSRS are typed references, a FEAT id is not a reference", async () => {
  const d = await read("txt/en/33/333f3d9d-d5e2-55d6-be81-0d49cbecb57f-references-to-unsupported-types-lorem.md")
  assert.deepEqual(d.references.map((r) => r.type).sort(), ["adr", "sysrs"])
})

test("edge case many-out: 60 outgoing references", async () => {
  const d = await read("txt/en/2a/2a488a49-d46d-54e8-babf-811f3099ea87-many-outgoing-references-lorem.md")
  assert.equal(new Set(d.references.map((r) => r.target)).size, 60)
})

test("an SVG doc: frontmatter in the metadata, title from <title>, no references", () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">\n<metadata id="specmgr"><![CDATA[\n---\nid: fb7905c6-9204-41bc-beaa-17cf869b8ff1\ntype: svg\nversion: 1.0.0\n---\n]]></metadata>\n<title>Context &amp; View</title></svg>`
  const d = readDoc("svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-x.svg", enc(svg))
  assert.deepEqual(kinds(d), [])
  assert.equal(d.title, "Context & View")
  assert.equal(d.fields.type, "svg")
})

test("an SVG without the metadata block of specmgr is an invalid doc with a warning (spike B, finding 4)", () => {
  const d = readDoc("img/20ef9e72-3a6c-4779-83c7-86a83c0f15c3-as-is-process-1.svg", enc('<svg xmlns="http://www.w3.org/2000/svg"><title>As-is</title><g/></svg>'))
  assert.equal(d.show, "row")
  assert.deepEqual(kinds(d), ["no-svg-metadata", "outside-layout"])
  assert.equal(d.title, "As-is")
  const bare = readDoc("svg/en/20/20ef9e72-3a6c-4779-83c7-86a83c0f15c3-x.svg", enc("<svg/>"))
  assert.deepEqual(kinds(bare), ["no-svg-metadata"])
  assert.equal(bare.title, "")
})

test("an SVG with a metadata block without frontmatter", () => {
  const svg = '<svg><metadata id="specmgr"><![CDATA[no frontmatter]]></metadata><title>T</title></svg>'
  assert.deepEqual(kinds(readDoc("svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-x.svg", enc(svg))), ["no-frontmatter"])
  const open = '<svg><metadata id="specmgr"><![CDATA[\n---\nid: x\n]]></metadata><title>T</title></svg>'
  assert.deepEqual(kinds(readDoc("svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-x.svg", enc(open))), ["no-frontmatter"])
  assert.deepEqual(kinds(readDoc("svg/en/fb/fb7905c6-9204-41bc-beaa-17cf869b8ff1-x.svg", enc('<svg><metadata id="specmgr">x</metadata></svg>'))), ["no-frontmatter", "no-title"])
})

test("YAML 1.1 as specmgr: unquoted date, version stays a string, a custom tag runs nothing", () => {
  const d = ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\nversion: 1.0.0\ncreated: 2026-12-07\nstatus: !!js/function 'function () { return 1 }'\n")
  assert.equal(d.fields.version, "1.0.0")
  assert.equal(d.fields.created, "2026-12-07")
  const t = ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\nupdated: 2026-12-07T10:30:00Z\ncreated: '2026-12-07T10:30:00.000+01:00'\n")
  assert.equal(t.fields.updated, "2026-12-07T10:30:00.000Z")
  assert.equal(t.fields.created, "2026-12-07T10:30:00.000+01:00")
  assert.equal(typeof d.fields.status, "string")
})

test("YAML: an alias bomb fails as invalid YAML", () => {
  const bomb = ["a: &a [x,x,x,x,x,x,x,x,x,x]", "b: &b [*a,*a,*a,*a,*a,*a,*a,*a,*a,*a]", "c: &c [*b,*b,*b,*b,*b,*b,*b,*b,*b,*b]", "d: [*c,*c,*c,*c,*c,*c,*c,*c,*c,*c]", ""].join("\n")
  const d = ok("# T\n", `id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\n${bomb}`)
  assert.deepEqual(kinds(d), ["invalid-yaml"])
})

test("YAML: duplicate keys are invalid", () => {
  assert.deepEqual(kinds(ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\ntype: dec\n")), ["invalid-yaml"])
})

test("an unsupported format version is a finding", () => {
  assert.deepEqual(kinds(ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\nversion: 2.0.0\n")), ["unsupported-version"])
})

test("the title is the first H1 outside a fenced code block", () => {
  assert.equal(firstH1("```\n# not this\n```\n~~~~\n# nor this\n~~~~\n## Sub\n# The Title #\n# Second\n"), "The Title")
  assert.equal(firstH1("```\n# open fence\n"), "")
})

test("references: typed, untyped, related, in a fenced block, a link, `REQ <uuid>:`", () => {
  const body = [
    "See REQ 87389da8-30de-42ef-929c-1fac77c9dea4: text and 9e0ff2f5-ea1d-4217-8649-b111ee3ca994.",
    "```",
    "dec 31b07d53-07e5-4054-bfcb-d7aaa1fb39c9",
    "```",
    "Link: ../req/en/12/12682c70-07ab-4469-ad29-2d5c115e2ed3-support.md",
    "## Related Artifacts",
    "- DEC f2633a37-873f-4ed7-b7d6-eb3d68986061: symbols",
  ].join("\n")
  const refs = references(body, "00000000-0000-0000-0000-000000000000")
  assert.deepEqual(
    refs.map((r) => [r.type, r.target.slice(0, 8), r.place, `${r.line}:${r.column}`]),
    [
      ["req", "87389da8", "text", "1:9"],
      [null, "9e0ff2f5", "text", "1:56"],
      [null, "31b07d53", "text", "3:5"],
      [null, "12682c70", "text", "5:20"],
      ["dec", "f2633a37", "related", "7:7"],
    ],
  )
})

test("splitFrontmatter: none, open and closed", () => {
  assert.equal(splitFrontmatter("# no\n"), "none")
  assert.equal(splitFrontmatter("---\nid: x\n"), "open")
  const fm = splitFrontmatter("---\nid: x\n---\n# T\n")
  assert.ok(typeof fm === "object" && fm.yaml === "id: x" && fm.bodyLine === 4)
})

test("fileUuid: the UUID at the start of the file name", () => {
  assert.equal(fileUuid("12682c70-07ab-4469-ad29-2d5c115e2ed3-title.md"), "12682c70-07ab-4469-ad29-2d5c115e2ed3")
  assert.equal(fileUuid("12682c70-07ab-4469-ad29-2d5c115e2ed3.svg"), "12682c70-07ab-4469-ad29-2d5c115e2ed3")
  assert.equal(fileUuid("README.md"), undefined)
})

test("YAML: a frontmatter that is a list or empty, and values that are objects", () => {
  assert.deepEqual(kinds(ok("# T\n", "- a\n- b\n")), ["invalid-yaml"])
  assert.deepEqual(kinds(ok("# T\n", "")), ["no-id", "no-type"])
  const d = ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\nstatus: {a: 1}\n")
  assert.equal(d.fields.status, '{"a":1}')
})

test("a frontmatter without type, a hidden type, and a BOM before the frontmatter", () => {
  assert.deepEqual(kinds(ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\n")), ["no-type"])
  assert.equal(ok("# T\n", "id: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: FEAT\n").show, "hidden")
  const bom = readDoc("req/en/12/12682c70-07ab-4469-ad29-2d5c115e2ed3-t.md", enc("\uFEFF---\nid: 12682c70-07ab-4469-ad29-2d5c115e2ed3\ntype: req\n---\n# T\n"))
  // The doc is read as if the BOM were not there, with a warning (REQ
  // e5afbfa8, GitHub issue #117).
  assert.deepEqual(kinds(bom), ["bom"])
  assert.equal(bom.fields.id, "12682c70-07ab-4469-ad29-2d5c115e2ed3")
  assert.equal(bom.title, "T")
  // A BOM later in the file is not a BOM at the start.
  assert.deepEqual(kinds(ok("# T\n\nA \uFEFF in the text.\n")), [])
})

test("edge case bom: read without the BOM, with a warning that specmgr lint does not accept the file", async () => {
  const d = await read("req/en/71/710d8169-ab4e-550b-9046-600be100f558-byte-order-mark-lorem-ipsum.md")
  assert.deepEqual(kinds(d), ["bom"])
  assert.equal(d.fields.id, "710d8169-ab4e-550b-9046-600be100f558")
  assert.match(d.findings[0].message, /^⚠ .*specmgr lint/)
})
