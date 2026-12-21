#!/usr/bin/env -S uv run --script
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# /// script
# requires-python = ">=3.12"
# dependencies = []
# ///
"""Analyse a SpecMgr docs folder (task 15 of the project plan).

Reads the Markdown docs below the folder (docs/<type>/<language>/...) and
prints: the number of docs per type and language, the status per type,
the classification, the frontmatter keys, the sizes, the UUID references
in the bodies (all, and those in "## Related Artifacts"), the references
per pair of types, and the UUIDs that do not resolve to a doc in the
folder. The script reads only; it changes no file.

With --plantuml-matrix, it prints only a PlantUML diagram: the matrix of
the references per pair of types (rows: from, columns: to), with the
totals and a colour for the size of each count (task 47 of the project
plan, TXT d11e959d-9b19-4147-974f-eb2d8966d910).

Usage:
  uv run --script scripts/analyse-docs.py [FOLDER] [--git] [--plantuml-matrix]

  FOLDER             the docs folder (default: docs)
  --git              read only the files that git tracks (leaves out ignored files)
  --plantuml-matrix  print the matrix of the types as PlantUML, nothing else

Limits: the frontmatter is read line by line (key: value), not with a
YAML parser; a UUID is any text in the 8-4-4-4-12 hex form, so example
UUIDs in the text count as references.
"""

from __future__ import annotations

import argparse
import collections
import re
import subprocess
import sys
from pathlib import Path

UUID = re.compile(r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b")
FRONTMATTER = re.compile(r"---\r?\n(.*?)\r?\n---\r?\n(.*)", re.S)
KEY_VALUE = re.compile(r"^(\w+):\s*'?(.*?)'?\s*$", re.M)
RELATED = re.compile(r"^## Related Artifacts\s*\n(.*?)(?=^## |\Z)", re.S | re.M)
TITLE = re.compile(r"^# (.*)$", re.M)
# Sequential ramp (one hue, light to dark) for the cells of the matrix, with
# the text colour that has the higher contrast on each step (>= 5:1).
RAMP = [("#84B9F3", "#000000"), ("#519CED", "#000000"), ("#257DE0", "#000000"),
        ("#1B64BE", "#FFFFFF"), ("#0E3D7E", "#FFFFFF")]


def list_files(folder: Path, git: bool) -> list[Path]:
    if not git:
        return sorted(p for p in folder.rglob("*") if p.is_file())
    out = subprocess.run(
        ["git", "-C", str(folder), "ls-files", "-z", "."],
        capture_output=True, text=True, check=True,
    ).stdout
    return sorted(folder / f for f in out.split("\0") if f)


def read_doc(path: Path, folder: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    parts = path.relative_to(folder).parts
    doc = {
        "path": path.relative_to(folder).as_posix(),
        "dir": parts[0],
        "lang": parts[1] if len(parts) > 2 else "",
        "size": len(text.encode("utf-8")),
        "lines": text.count("\n"),
        "crlf": "\r\n" in text,
    }
    match = FRONTMATTER.match(text)
    if not match:
        doc["error"] = "no frontmatter"
        return doc
    fm = dict(KEY_VALUE.findall(match.group(1)))
    body = match.group(2)
    related = RELATED.search(body)
    title = TITLE.search(body)
    doc.update(
        id=fm.get("id"),
        type=fm.get("type"),
        status=fm.get("status"),
        classification=fm.get("classification"),
        keys=tuple(sorted(fm)),
        title=title.group(1) if title else None,
        uuids=set(UUID.findall(body)) - {fm.get("id")},
        related=set(UUID.findall(related.group(1))) if related else set(),
    )
    if not doc["id"] or not doc["type"]:
        doc["error"] = "no id or type in the frontmatter"
    elif not title:
        doc["error"] = "no H1 title"
    return doc


def references(good: list[dict], ids: dict[str, dict]):
    """Count the references that resolve; list those that do not."""
    incoming: collections.Counter[str] = collections.Counter()
    outgoing: collections.Counter[str] = collections.Counter()
    pairs: collections.Counter[tuple[str, str]] = collections.Counter()
    missing = []
    for d in good:
        for u in sorted(d["uuids"]):
            if u in ids:
                outgoing[d["id"]] += 1
                incoming[u] += 1
                pairs[(d["type"], ids[u]["type"])] += 1
            else:
                missing.append((d["path"], u))
    return incoming, outgoing, pairs, missing


def step(n: int, top: int) -> int:
    """The step of the ramp (0 to 4) for a count n > 0; top is the largest count."""
    return min(len(RAMP) - 1, (n * len(RAMP) - 1) // top)


def plantuml_matrix(pairs: collections.Counter, docs: int, refs: int, missing: int) -> str:
    """The matrix of the references per pair of types as a PlantUML diagram."""
    out_t: collections.Counter[str] = collections.Counter()
    in_t: collections.Counter[str] = collections.Counter()
    for (a, b), n in pairs.items():
        out_t[a] += n
        in_t[b] += n
    # The same order for rows and columns, largest total first (Bertin),
    # so that the diagonal holds the references inside one type.
    types = sorted(set(out_t) | set(in_t), key=lambda t: (-(out_t[t] + in_t[t]), t))
    top = max(pairs.values())

    def cell(n: int) -> str:
        if not n:
            return " |"
        fill, ink = RAMP[step(n, top)]
        return f"<{fill}><color:{ink}> {n} </color>|"

    lines = [
        "@startuml",
        "skinparam defaultFontName sans-serif",
        "skinparam rectangle {",
        "  BorderColor transparent",
        "  BackgroundColor transparent",
        "}",
        "title References between the doc types (rows: from, columns: to)",
        'rectangle matrix [',
        "|= from \\ to |= " + " |= ".join(t.upper() for t in types) + " |= total out |",
    ]
    for a in types:
        row = "".join(cell(pairs[(a, b)]) for b in types)
        lines.append(f"|= {a.upper()} |{row}= {out_t[a]} |")
    total = sum(out_t.values())
    lines.append("|= total in |" + "".join(f"= {in_t[b]} |" for b in types) + f"= {total} |")
    lines.append("]")
    legend = []
    for k, (fill, ink) in enumerate(RAMP):
        low = next((n for n in range(1, top + 1) if step(n, top) == k), None)
        high = max((n for n in range(1, top + 1) if step(n, top) == k), default=None)
        if low is not None:
            legend.append(f"|<{fill}><color:{ink}> {low} to {high} </color>|")
    lines += [
        'rectangle legend [',
        "|= references in a cell |",
        *legend,
        "| empty: no reference |",
        "]",
        "matrix -[hidden]right- legend",
        f"caption {docs} docs, {refs} UUID references; "
        f"{missing} do not resolve and are not in the matrix",
        "@enduml",
    ]
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("folder", nargs="?", default="docs", type=Path)
    parser.add_argument("--git", action="store_true", help="only files that git tracks")
    parser.add_argument("--plantuml-matrix", action="store_true",
                        help="print the matrix of the types as PlantUML, nothing else")
    args = parser.parse_args()
    folder: Path = args.folder.resolve()
    if not folder.is_dir():
        print(f"error: not a folder: {args.folder}", file=sys.stderr)
        return 2

    files = list_files(folder, args.git)
    others = collections.Counter(p.suffix for p in files if p.suffix != ".md")
    docs = [read_doc(p, folder) for p in files if p.suffix == ".md"]
    bad = [d for d in docs if "error" in d]
    good = [d for d in docs if "error" not in d]
    ids: dict[str, dict] = {}
    duplicates = []
    for d in good:
        if d["id"] in ids:
            duplicates.append(d["path"])
        ids[d["id"]] = d
    C = collections.Counter
    incoming, outgoing, pairs, missing = references(good, ids)
    refs = sum(len(d["uuids"]) for d in good)
    if args.plantuml_matrix:
        print(plantuml_matrix(pairs, len(good), refs, len(missing)))
        return 0

    print(f"Folder: {args.folder} ({'files tracked by git' if args.git else 'all files'})")
    print(f"Docs: {len(docs)} (unreadable: {len(bad)}); other files: {dict(others)}")
    for d in bad:
        print(f"  unreadable: {d['path']}: {d['error']}")
    print("Docs per type and language:")
    for (t, lang), n in sorted(C((d["type"], d["lang"]) for d in good).items()):
        print(f"  {t:6} {lang:3} {n:5}")
    mismatch = [d["path"] for d in good if d["type"] != d["dir"]]
    print(f"Type differs from the folder: {len(mismatch)} {mismatch[:5]}")
    print(f"Duplicate ids: {len(duplicates)} {duplicates[:5]}")
    not_in_name = [d["path"] for d in good if d["id"] not in d["path"]]
    print(f"Id not in the file name: {len(not_in_name)} {not_in_name[:5]}")
    print("Status per type:")
    for t in sorted({d["type"] for d in good}):
        print(f"  {t:6} {dict(C(d['status'] for d in good if d['type'] == t))}")
    print(f"Classification: {dict(C(d['classification'] for d in good))}")
    print(f"Frontmatter key sets: {dict(C(d['keys'] for d in good))}")
    print(f"Docs with CRLF line endings: {sum(d['crlf'] for d in docs)}")

    if good:
        by_size = sorted(good, key=lambda d: d["size"], reverse=True)
        total = sum(d["size"] for d in good)
        print(f"Size: total {total // 1024} KiB, mean {total // len(good)} bytes")
        for d in by_size[:3]:
            print(f"  largest:  {d['type']:6} {d['size']:7} bytes {d['lines']:5} lines  {d['title']}")
        for d in by_size[-3:]:
            print(f"  smallest: {d['type']:6} {d['size']:7} bytes {d['lines']:5} lines  {d['title']}")

    in_related = sum(len(d["related"]) for d in good)
    print(f"UUID references in the bodies (one per doc and UUID): {refs}; "
          f"in '## Related Artifacts': {in_related}; elsewhere in the text: {refs - in_related}")
    print("References per pair of types (from -> to):")
    for (a, b), n in sorted(pairs.items()):
        print(f"  {a:6} -> {b:6} {n:5}")
    print(f"Docs without outgoing references: {sum(1 for i in ids if not outgoing[i])}; "
          f"without incoming references: {sum(1 for i in ids if not incoming[i])}")
    if outgoing:
        print(f"Most outgoing: {max(outgoing.values())}; most incoming: {max(incoming.values())}")
    print(f"UUIDs that do not resolve: {len(missing)}")
    for path, u in missing:
        print(f"  {u}  in {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
