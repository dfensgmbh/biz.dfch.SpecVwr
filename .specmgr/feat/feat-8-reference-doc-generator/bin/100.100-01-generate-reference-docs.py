#!/usr/bin/env -S uv run --script
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
# SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch

# /// script
# requires-python = ">=3.12"
# dependencies = ["typer==0.29.4"]
#
# [tool.uv]
# exclude-newer = "2026-12-17T00:00:00Z"
# ///
"""Generate a synthetic reference set of specmgr docs for the tests of SpecVwr.

The generated docs cover all doc types that SpecVwr supports (REQ
12682c70-07ab-4469-ad29-2d5c115e2ed3), in the folder layout of specmgr
0.39.0: ``{output}/docs/{type}/{language}/{id[:2]}/{id}-{slug}.md``
(``.svg`` for SVG). The text is lorem ipsum with tech tags chosen at random;
all titles are invented. The references between the docs are added
automatically. The upper limit of the reference set is 3,000 docs (product
owner, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010).

With ``--cases``, the script adds fixed edge cases (feat-8, REQ-007): language
variants, invalid docs, unknown and unsupported types, references to missing
docs and to unsupported types, Markdown injection (harmless markers only) and
classification values. It then also writes ``{output}/CASES.md``, the list of
the cases with the requirement that each one tests.

Usage:

    uv run --script .specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py OUTPUT
        [--total 3000] [--req 0.30 --uc 0.10 ...] [--seed 42] [--dangling 0.0]
        [--de 0.0] [--cases]

The ratios of all types must add up to 1.00. A type with ratio 0.00 gets no
docs. The same arguments give the same files. Never write into the
repository itself; commit only the edge-case set in tests/fixtures/.

After a raise of the specmgr pin in .mcp.json, the column "Lint" is
checked again by the gate check-reference-docs, but the claim of the case
`ref-linebreak` (how many typed references specmgr counts) is not: it
keeps the version it was checked with by hand, and must be checked again
by hand (review of PR #140, finding 8).
"""

from __future__ import annotations

import functools
import json
import random
import re
import uuid
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated

import typer

# The requirement of specmgr in .mcp.json: the package, optional extras and
# an exact PEP 440 version (the same pattern as in the gate
# scripts/gates/check-reference-docs.py; review of PR #140, finding 7).
PIN = re.compile(r"biz-dfch-specmgr(?:\[[a-z0-9_,-]+\])?==("
                 r"[0-9]+(?:\.[0-9]+)*(?:(?:a|b|rc)[0-9]+)?(?:\.post[0-9]+)?(?:\.dev[0-9]+)?)")


@functools.cache
def specmgr_version() -> str:
    """The specmgr version that .mcp.json of the repository pins (feat-49).

    The texts of CASES.md name the version of `specmgr lint` that the gate
    check-reference-docs uses, so they follow the pin instead of a fixed
    version. Read from mcpServers.specmgr.args only when a text needs it,
    so that --help and a run without --cases need no .mcp.json.
    """
    mcp = Path(__file__).resolve().parents[4] / ".mcp.json"
    try:
        args = json.loads(mcp.read_text(encoding="utf-8"))["mcpServers"]["specmgr"]["args"]
    except (OSError, ValueError, KeyError, TypeError) as e:
        raise SystemExit(f"cannot read mcpServers.specmgr.args in {mcp}: {e}") from e
    pins = [m.group(1) for m in (PIN.fullmatch(str(a)) for a in args) if m]
    if len(pins) != 1:
        raise SystemExit(f"no single exact pin of biz-dfch-specmgr (==<version>) in mcpServers.specmgr.args of {mcp}")
    return pins[0]

MAX_TOTAL = 3000

# Default ratios; they add up to 1.00.
DEFAULT_RATIOS: dict[str, float] = {
    "req": 0.30,
    "uc": 0.10,
    "gol": 0.05,
    "dec": 0.10,
    "rsk": 0.05,
    "tsk": 0.05,
    "qa": 0.05,
    "prb": 0.05,
    "sop": 0.05,
    "vcr": 0.10,
    "txt": 0.05,
    "set": 0.03,
    "svg": 0.02,
}

TYPES = list(DEFAULT_RATIOS)

# Allowed status values of specmgr 0.40.0; a value can appear twice to make
# it more frequent.
STATUSES: dict[str, list[str]] = {
    "req": ["draft", "draft", "accepted", "rejected"],
    "uc": ["draft", "draft", "accepted"],
    "gol": ["draft", "accepted"],
    "dec": ["draft", "accepted", "accepted"],
    "rsk": ["open", "open", "closed"],
    "tsk": ["draft", "active", "done", "cancelled"],
    "qa": ["draft", "draft", "cancelled"],
    "prb": ["draft", "active", "resolved", "cancelled"],
    "sop": ["draft", "review", "approved", "active", "retired"],
    "vcr": ["draft", "progress", "approved", "complete"],
    "txt": ["draft", "progress", "done"],
    "set": ["draft", "progress", "review", "done"],
    "svg": ["draft", "review", "final"],
}

# Tags that an item of a SET may have (specmgr 0.40.0).
SET_ITEM_TYPES = ["gol", "prb", "qa", "uc", "req", "rsk", "dec", "vcr", "txt", "svg"]

LOREM = (
    "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod "
    "tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam "
    "quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo "
    "consequat duis aute irure in reprehenderit voluptate velit esse cillum "
    "fugiat nulla pariatur excepteur sint occaecat cupidatat non proident "
    "sunt culpa qui officia deserunt mollit anim id est laborum"
).split()

# Made-up German filler words for the DE variants (no real content).
LOREM_DE = (
    "anforderung prüfung ablauf übersicht änderung grösse schlüssel "
    "verzeichnis zuständig gültig ergänzung bericht freigabe schnittstelle "
    "vorgabe auswertung massnahme hinweis zustand eintrag"
).split()

TECH_TAGS = [
    "Kubernetes", "Docker", "PostgreSQL", "Redis", "Kafka", "GraphQL",
    "REST", "gRPC", "OAuth2", "OpenID Connect", "TLS", "OpenTelemetry",
    "Prometheus", "Grafana", "Terraform", "Ansible", "TypeScript", "Python",
    "Rust", "Go", "WebAssembly", "S3", "Azure", "AWS", "GCP", "Linux",
    "Windows", "SSH", "Git", "CI/CD", "LDAP", "SAML", "JSON", "YAML",
    "Markdown", "SQLite", "Elasticsearch", "RabbitMQ", "Nginx", "Helm",
]

CHARACTERISTICS = [
    "Functional Suitability", "Performance Efficiency", "Compatibility",
    "Interaction Capability", "Reliability", "Security", "Maintainability",
    "Flexibility", "Safety",
]

LEVELS = ["BRS", "StRS", "SyRS", "SRS"]
TAGS = {  # reference tag of each type
    "req": "REQ", "uc": "UC", "gol": "GOL", "dec": "DEC", "rsk": "RSK",
    "tsk": "TSK", "qa": "QA", "prb": "PRB", "sop": "SOP", "vcr": "VCR",
    "txt": "TXT", "set": "SET", "svg": "SVG",
}

# Fixed time, so that the same arguments give the same files.
NOW = datetime(2026, 12, 11, 12, 0, 0, tzinfo=timezone.utc)

# Namespace for the ids of the edge cases: the ids do not depend on the seed.
CASE_NAMESPACE = uuid.UUID("5bec7f00-0000-4000-8000-000000000000")


@dataclass
class Doc:
    type: str
    id: str
    title: str
    slug: str
    created: datetime
    updated: datetime
    status: str
    tags: list[str] = field(default_factory=list)
    classification: str = "null"


@dataclass
class Case:
    """One edge case: one or more files, the requirements and the expected lint result."""

    key: str
    reqs: str
    what: str
    specvwr: str  # what SpecVwr must show
    lint: str  # result of the pinned specmgr lint: "valid", "invalid" or "not linted"
    paths: list[str] = field(default_factory=list)
    # The lint result of each file, in the order of paths, when the files of
    # the case have different results (feat-49); empty: lint for all files.
    lints: list[str] = field(default_factory=list)


class Generator:
    def __init__(self, rng: random.Random, dangling: float) -> None:
        self.rng = rng
        self.dangling = dangling
        self.docs: dict[str, list[Doc]] = {t: [] for t in TYPES}

    # -- text ---------------------------------------------------------------

    def words(self, n: int) -> str:
        return " ".join(self.rng.choice(LOREM) for _ in range(n))

    def sentence(self, lo: int = 8, hi: int = 16) -> str:
        parts = self.words(self.rng.randint(lo, hi)).split()
        if self.rng.random() < 0.5:
            parts.insert(self.rng.randrange(len(parts)), self.rng.choice(TECH_TAGS))
        text = " ".join(parts)
        return text[0].upper() + text[1:] + "."

    def paragraph(self, lo: int = 2, hi: int = 4) -> str:
        return " ".join(self.sentence() for _ in range(self.rng.randint(lo, hi)))

    def title(self) -> str:
        words = [w.capitalize() for w in self.words(self.rng.randint(3, 6)).split()]
        words.insert(self.rng.randrange(len(words) + 1), self.rng.choice(TECH_TAGS))
        return " ".join(words)

    @staticmethod
    def slugify(title: str) -> str:
        return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:60].strip("-") or "doc"

    def new_id(self) -> str:
        return str(uuid.UUID(int=self.rng.getrandbits(128), version=4))

    # -- docs ---------------------------------------------------------------

    def new_doc(self, doc_type: str) -> Doc:
        created = NOW - timedelta(seconds=self.rng.randint(0, 365 * 24 * 3600))
        updated = created + timedelta(seconds=self.rng.randint(0, int((NOW - created).total_seconds())))
        title = self.title()
        return Doc(
            type=doc_type,
            id=self.new_id(),
            title=title,
            slug=self.slugify(title),
            created=created,
            updated=updated,
            status=self.rng.choice(STATUSES.get(doc_type, ["draft"])),
            tags=self.rng.sample(TECH_TAGS, self.rng.randint(1, 4)),
        )

    def pick(self, doc_type: str, k_max: int, exclude: Doc | None = None) -> list[Doc]:
        pool = [d for d in self.docs[doc_type] if d is not exclude]
        k = min(len(pool), self.rng.randint(0, k_max))
        return self.rng.sample(pool, k)

    def ref(self, d: Doc) -> str:
        """A reference line; some point to a doc that does not exist."""
        if self.rng.random() < self.dangling:
            return f"{TAGS[d.type]} {self.new_id()}: {d.title} (missing)"
        return f"{TAGS[d.type]} {d.id}: {d.title}"

    def related(self, doc: Doc, sections: list[tuple[str, str]]) -> str:
        out = []
        for heading, t in sections:
            refs = self.pick(t, 3, exclude=doc)
            if refs:
                out.append(f"### {heading}\n\n" + "\n".join(f"- {self.ref(r)}" for r in refs))
        return "## Related Artifacts\n\n" + "\n\n".join(out) if out else ""

    @staticmethod
    def ts(dt: datetime) -> str:
        return dt.strftime("%Y-%m-%dT%H:%M:%S.") + f"{dt.microsecond // 1000:03d}Z"

    @staticmethod
    def update_ts(dt: datetime) -> str:
        return dt.strftime("%Y-%m-%d %H:%M:%S.") + f"{dt.microsecond // 1000:03d}Z"

    def frontmatter(self, d: Doc, version: str = "1.0.0") -> str:
        return (
            "---\n"
            f"classification: {d.classification}\n"
            f"created: '{self.ts(d.created)}'\n"
            f"id: {d.id}\n"
            f"status: {d.status}\n"
            f"type: {d.type}\n"
            f"updated: '{self.ts(d.updated)}'\n"
            f"version: {version}\n"
            "---\n"
        )

    def tags_section(self, d: Doc) -> str:
        return "## Tags\n\n" + "\n".join(f"- {t}" for t in d.tags)

    def updates(self, d: Doc, heading: str = "## Updates", comment: bool = True) -> str:
        c = "<!-- Newest entry first -- prepend new entries directly below this comment. -->\n\n" if comment else ""
        return f"{heading}\n\n{c}### {self.update_ts(d.created)} - Created\n\n{self.sentence()}"

    def source(self) -> str:
        return f"## Source\n\nGenerated reference doc: {self.sentence(4, 8)}"

    def body(self, d: Doc) -> str:
        r = self.rng
        p = self.paragraph
        std_rel = [("Requirements", "req"), ("Decisions", "dec"), ("Goals", "gol"), ("Risks", "rsk")]
        if d.type in ("req", "gol"):
            parts = [
                f"# {d.title}",
                f"{d.title} MUST {self.words(r.randint(6, 12))}.",
                f"## Description\n\n{p()}",
            ]
            if d.type == "req":
                chars = r.sample(CHARACTERISTICS, r.randint(1, 3))
                parts.append("## Characteristics\n\n" + "\n".join(f"{i}. {c}" for i, c in enumerate(chars, 1)))
                parts.append(f"## Level\n\n{r.choice(LEVELS)}")
            parts += [f"## Priority\n\n{r.randint(0, 99)}", self.tags_section(d), self.source(),
                      self.related(d, std_rel), f"## More Information\n\n{p()}"]
        elif d.type == "uc":
            reqs = self.pick("req", 5)
            ucs = self.pick("uc", 2, exclude=d)
            steps = "\n".join(f"{i}. {self.sentence(5, 10)}" for i in range(1, r.randint(3, 7) + 1))
            parts = [
                f"# {d.title}",
                "## Characteristic Information",
                f"### Goal in Context\n\n{p(1, 2)}",
                "### Scope\n\nSpecVwr",
                "### Level\n\nUser Goal",
                f"### Preconditions\n\n- {self.sentence()}",
                f"### Success End Condition\n\n- {self.sentence()}",
                "### Primary Actor\n\nUser",
                f"### Trigger\n\n{self.sentence()}",
            ]
            if ucs:
                parts.append("### Related Use Cases\n\n" + "\n".join(f"- {self.ref(u)}" for u in ucs))
            parts += [f"## Main Success Scenario\n\n{steps}",
                      f"## Open Issues\n\n- {self.sentence()}"]
            notes = f"- {self.sentence()}"
            if reqs:
                notes += "\n- Requirements: " + ", ".join(self.ref(q).split(":")[0] for q in reqs) + "."
            parts.append(f"## Related Information\n\n### Notes\n\n{notes}")
        elif d.type == "dec":
            parts = [
                f"# {d.title}",
                f"## Context and Problem Statement\n\n{p()}",
                f"## Decision Drivers\n\n{p(1, 2)}",
                f"## Considered Options\n\n{p(1, 2)}",
                f"## Decision Outcome\n\n{p(1, 2)}",
                f"### Consequences\n\n{p(1, 2)}",
                f"### Confirmation\n\n{self.sentence()}",
                "## Roles and Responsibilities",
                "### Accountable\n\nProduct owner",
                "### Responsible\n\n- Developer",
                self.tags_section(d),
                self.source(),
                self.related(d, std_rel),
                f"## Pros and Cons\n\n### Option 1: {self.words(3)}\n\n{p(1, 2)}",
                self.updates(d),
            ]
        elif d.type == "rsk":
            pi, ii = r.randint(1, 5), r.randint(1, 5)
            refs = [self.ref(x) for t in ("req", "dec") for x in self.pick(t, 2)]
            more = p(1, 2) + ("\n\n" + "\n".join(f"- {x}" for x in refs) if refs else "")
            parts = [
                f"# {d.title}",
                f"## Cause\n\n{self.sentence()}",
                f"## Trigger\n\n{self.sentence()}",
                f"## Consequence\n\n{self.sentence()}",
                f"## Scope\n\n- {r.choice(TECH_TAGS)}",
                f"## Initial Assessment\n\n### Probability {pi}\n\n### Impact {ii}",
                "## Strategy\n\nreduce",
                f"## Mitigation\n\n{self.sentence()}",
                f"## Residual Assessment\n\n### Probability {max(1, pi - 1)}\n\n### Impact {ii}",
                "## Owner\n\nProject lead",
                self.tags_section(d),
                self.source(),
                f"## More Information\n\n{more}",
            ]
        elif d.type == "tsk":
            items = []
            for _ in range(r.randint(3, 12)):
                box = "x" if r.random() < 0.4 else " "
                text = self.sentence(4, 10)
                if r.random() < 0.3 and self.docs["req"]:
                    text += f" ({self.ref(r.choice(self.docs['req'])).split(':')[0]})"
                items.append(f"- [{box}] {text}")
            parts = [f"# {d.title}", "\n".join(items), self.updates(d, "## Recent Updates")]
        elif d.type == "qa":
            cats = ["Elicitation Context"] + CHARACTERISTICS
            parts = [f"# {d.title}", "## General", f"### Introduction\n\n{p(1, 2)}",
                     "### Raw Requirements\n\nNone."]
            for i, c in enumerate(cats):
                qs = [f"> **{i}.{n * 10:04d}**: {self.sentence()}\n\n{p(1, 2) if r.random() < 0.7 else 'TODO: answer pending'}"
                      for n in range(1, r.randint(1, 3) + 1)]
                parts.append(f"## {c}\n\n" + "\n\n".join(qs))
            refs = [self.ref(x) for x in self.pick("req", 4)]
            more = p(1, 2) + ("\n\n" + "\n".join(f"- {x}" for x in refs) if refs else "")
            parts.append(f"## More Information\n\n{more}")
        elif d.type == "prb":
            refs = [self.ref(x) for t in ("req", "gol", "rsk") for x in self.pick(t, 2)]
            parts = [
                f"# {d.title}",
                f"The current {self.words(2)} is causing {self.words(3)}, for users because {self.words(4)}.",
                f"## Current State\n\n### Summary\n\n{p(1, 2)}",
                f"## Gap\n\n{self.sentence()}",
                f"## Future State\n\n{self.sentence()}",
            ]
            if refs:
                parts.append("## References\n\n" + "\n".join(f"- {x}" for x in refs))
        elif d.type == "sop":
            steps = "\n\n".join(f"### Step {i}: {self.words(3)}\n\n{p(1, 2)}" for i in range(1, r.randint(2, 5) + 1))
            parts = [
                f"# {d.title}",
                f"## Purpose\n\n{p(1, 2)}",
                f"## Scope\n\n{self.sentence()}",
                f"## Definitions\n\n- {self.rng.choice(TECH_TAGS)}: {self.sentence(4, 8)}",
                "## Roles and Responsibilities",
                "### Accountable\n\nProject lead",
                "### Responsible\n\n- Operator",
                f"## Safety and Precautions\n\n{self.sentence()}",
                f"## Procedure\n\n{steps}",
                self.related(d, std_rel + [("Sops", "sop")]),
                self.updates(d, comment=False),
            ]
        elif d.type == "vcr":
            target_type = "uc" if self.docs["uc"] and r.random() < 0.3 else "req"
            if not self.docs[target_type]:
                target_type = "uc" if self.docs["uc"] else "req"
            target = r.choice(self.docs[target_type]) if self.docs[target_type] else None
            verifies = self.ref(target) if target else f"REQ {self.new_id()}: {self.title()} (missing)"
            acs = "\n\n".join(
                f"### AC-{n:03d} ({r.choice(['Test', 'Inspection', 'Analysis', 'Demonstration'])}): {self.words(5)}\n\n{p(1, 2)}"
                for n in range(1, r.randint(1, 4) + 1)
            )
            parts = [
                f"# {d.title}",
                f"## Verifies\n\n{verifies}\n\n{p(1, 2)}",
                f"## Coverage\n\n{r.choice(['full', 'partial', 'none'])}",
                f"## Acceptance Criteria\n\n{acs}",
                self.updates(d),
            ]
        elif d.type == "txt":
            refs = [self.ref(x) for t in r.sample(TYPES, 3) for x in self.pick(t, 2, exclude=d)]
            parts = [f"# {d.title}", p(2, 5), f"## {self.title()}\n\n{p(2, 5)}"]
            if refs:
                parts.append("\n\n".join(refs))
            parts.append(self.updates(d))
        elif d.type == "set":
            pool = [x for t in SET_ITEM_TYPES for x in self.docs[t]]
            items = r.sample(pool, min(len(pool), r.randint(3, 10)))
            item_lines = "\n\n".join(f"- {self.ref(x)}" for x in items) or f"- REQ {self.new_id()}: placeholder (missing)"
            parts = [f"# {d.title}", f"## Description\n\n{p(1, 3)}", f"## Items\n\n{item_lines}"]
        else:
            raise ValueError(d.type)
        return self.frontmatter(d) + "\n" + "\n\n".join(x for x in parts if x) + "\n"

    def svg(self, d: Doc) -> str:
        refs = [self.ref(x) for x in self.pick("req", 2) + self.pick("dec", 1)]
        desc = self.sentence() + (" " + "; ".join(refs) if refs else "")
        return (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="120" viewBox="0 0 320 120">\n'
            f'<metadata id="specmgr"><![CDATA[\n{self.frontmatter(d)}]]></metadata>\n'
            f"<title>{esc(d.title)}</title>\n"
            f"<desc>{esc(desc)}</desc>\n"
            '<rect x="10" y="10" width="300" height="100" rx="8" fill="#f4f4f4" stroke="#333333"/>\n'
            f'<text x="160" y="65" font-family="sans-serif" font-size="14" text-anchor="middle">{esc(d.title[:30])}</text>\n'
            "</svg>\n"
        )

    def content(self, d: Doc) -> str:
        return self.svg(d) if d.type == "svg" else self.body(d)

    def german(self, text: str) -> str:
        """A DE variant: same structure and references, made-up German words."""
        def swap(m: re.Match[str]) -> str:
            w = m.group(0)
            de = LOREM_DE[sum(map(ord, w)) % len(LOREM_DE)]
            return de.capitalize() if w[0].isupper() else de
        lorem = re.compile(r"\b(?:" + "|".join(sorted(set(LOREM), key=len, reverse=True)) + r")\b", re.I)
        head, sep, rest = text.partition("\n---\n")  # keep the frontmatter
        lines = [ln if ln.startswith("#") else lorem.sub(swap, ln) for ln in rest.split("\n")]
        return head + sep + "\n".join(lines)


def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def split_counts(total: int, ratios: dict[str, float]) -> dict[str, int]:
    """Split total over the types by the largest remainder method."""
    raw = {t: total * r for t, r in ratios.items()}
    counts = {t: int(v) for t, v in raw.items()}
    rest = total - sum(counts.values())
    for t in sorted(raw, key=lambda t: raw[t] - counts[t], reverse=True)[:rest]:
        counts[t] += 1
    return counts


def doc_path(doc_type: str, lang: str, doc_id: str, slug: str, ext: str = "md") -> str:
    return f"docs/{doc_type}/{lang}/{doc_id[:2]}/{doc_id}-{slug}.{ext}"


# -- edge cases ---------------------------------------------------------------


class Cases:
    """The fixed edge cases of feat-8, REQ-007. Their ids do not depend on the seed."""

    def __init__(self, gen: Generator) -> None:
        self.gen = gen
        self.files: dict[str, str | bytes] = {}
        self.cases: list[Case] = []

    @staticmethod
    def cid(key: str) -> str:
        return str(uuid.uuid5(CASE_NAMESPACE, key))

    def doc(self, key: str, doc_type: str, title: str, **kw: str) -> Doc:
        d = self.gen.new_doc(doc_type)
        d.id = self.cid(key)
        d.title = title
        d.slug = Generator.slugify(title)
        d.status = kw.get("status", STATUSES.get(doc_type, ["draft"])[0])
        d.classification = kw.get("classification", "null")
        return d

    def add(self, case: Case, path: str, text: str | bytes) -> None:
        self.files[path] = text
        case.paths.append(path)

    def case(self, key: str, reqs: str, what: str, lint: str, specvwr: str = "row") -> Case:
        c = Case(key, reqs, what, specvwr, lint)
        self.cases.append(c)
        return c

    def txt(self, d: Doc, body: str) -> str:
        return self.gen.frontmatter(d) + f"\n# {d.title}\n\n{body}\n\n" + self.gen.updates(d) + "\n"

    def build(self) -> None:
        g = self.gen
        any_req = g.docs["req"][0]
        any_dec = g.docs["dec"][0]

        # Types (REQ 12682c70, 76b86c66, 8cc825b6).
        c = self.case("sysrs", "12682c70", "A valid SYSRS doc; SpecVwr MUST NOT show it.", "valid")
        d = self.doc("sysrs", "sysrs", "System Requirements Specification: Lorem Ipsum System")
        tpl = SYSRS_TEMPLATE.split("\n---\n", 1)[1]
        self.add(c, doc_path("sysrs", "en", d.id, d.slug), g.frontmatter(d) + tpl)

        c = self.case("unknown-type", "76b86c66, 6d2bb968", "A doc of the unknown type `xyz` with an escape sequence in its raw text; one row marked \"unsupported type\", raw text shown safely.", "not linted")
        d = self.doc("unknown-type", "txt", "Unknown Type Lorem Ipsum")
        fm = g.frontmatter(d).replace("type: txt", "type: xyz")
        self.add(c, doc_path("xyz", "en", d.id, d.slug), fm + f"\n# {d.title}\n\nRaw text \x1b[31mSPECVWR-TEST-RED\x1b[0m {g.sentence()}\n")

        c = self.case("adr-folder", "12682c70", "A doc in the old ADR folder; SpecVwr MUST NOT show it.", "not linted")
        d = self.doc("adr-folder", "txt", "Old ADR Lorem Ipsum")
        self.add(c, doc_path("adr", "en", d.id, d.slug), g.frontmatter(d).replace("type: txt", "type: adr") + f"\n# {d.title}\n\n{g.paragraph()}\n")

        # Invalid docs (REQ e5afbfa8).
        def invalid(key: str, what: str, text: str | bytes, doc_type: str = "req", lang: str = "en", slug: str = "invalid-doc") -> None:
            c = self.case(key, "e5afbfa8, 840cc1d4", what, "invalid")
            self.add(c, doc_path(doc_type, lang, self.cid(key), slug), text)

        base = self.doc("x", "req", "Valid Lorem Ipsum")
        valid_req = g.body(base)
        fm_end = valid_req.index("\n---\n") + 5
        invalid("no-frontmatter", "No frontmatter.", valid_req[fm_end:])
        invalid("open-frontmatter", "The frontmatter is not closed.", valid_req.replace("\n---\n", "\n", 1).replace(base.id, self.cid("open-frontmatter")))
        invalid("bad-status", "A status that the type does not allow.", valid_req.replace(base.id, self.cid("bad-status")).replace(f"status: {base.status}", "status: finished"))
        invalid("no-id", "The frontmatter has no id.", re.sub(r"^id: .*\n", "", valid_req, flags=re.M))
        invalid("id-mismatch", "The id differs from the id in the file name.", valid_req)
        invalid("bad-yaml", "The frontmatter is not valid YAML.", valid_req.replace(base.id, self.cid("bad-yaml")).replace("version: 1.0.0", "version: [1.0.0"))
        invalid("no-title", "The body has no H1 title.", valid_req.replace(base.id, self.cid("no-title")).replace(f"# {base.title}\n", "", 1))
        invalid("empty-file", "An empty file.", "")
        invalid("type-mismatch", "The type in the frontmatter differs from the folder.", valid_req.replace(base.id, self.cid("type-mismatch")), doc_type="dec")
        invalid("not-utf8", "Bytes that are not UTF-8 (Latin-1 umlauts).", valid_req.replace(base.id, self.cid("not-utf8")).replace(base.title, "Grösse Änderung").encode("latin-1", "replace"))
        c = self.case("layout", "e5afbfa8", "A doc outside the sharded folder layout.", "invalid")
        self.add(c, f"docs/req/en/{self.cid('layout')}-outside-the-layout.md", valid_req.replace(base.id, self.cid("layout")))
        c = self.case("duplicate-id", "e5afbfa8", "Two valid docs of different types with the same id.", "valid")
        d1 = self.doc("duplicate-id", "txt", "Duplicate Id Lorem")
        d2 = self.doc("duplicate-id", "txt", "Duplicate Id Ipsum")
        self.add(c, doc_path("txt", "en", d1.id, d1.slug), self.txt(d1, g.paragraph()))
        d2.type = "gol"
        self.add(c, doc_path("gol", "en", d2.id, d2.slug), g.body(d2))

        # References (REQ 19241fc9, 8cc825b6, 9e0ff2f5, d3310bd9, 67443692).
        hub = self.doc("hub", "gol", "Hub Goal Lorem Ipsum Referenced by Many")
        c = self.case("hub", "d3310bd9, 67443692", "A goal that 40 docs refer to (many incoming references).", "valid")
        self.add(c, doc_path("gol", "en", hub.id, hub.slug), g.body(hub))
        c = self.case("many-out", "9e0ff2f5, 67443692", "A TXT with 60 outgoing references.", "valid")
        d = self.doc("many-out", "txt", "Many Outgoing References Lorem")
        pool = [x for t in TYPES if t != "svg" for x in g.docs[t]]
        lines = "\n".join(f"- {TAGS[x.type]} {x.id}: {x.title}" for x in g.rng.sample(pool, min(60, len(pool))))
        self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, f"{g.paragraph()}\n\n{lines}"))
        c = self.case("missing-ref", "19241fc9, 840cc1d4", "A REQ with a structured reference and a UUID in the free text to docs that do not exist.", "valid")
        d = self.doc("missing-ref", "req", "Missing References Lorem Ipsum")
        miss1, miss2 = self.cid("missing-1"), self.cid("missing-2")
        old = g.dangling
        g.dangling = 1.0  # all structured references of this doc point to missing docs
        text = g.body(d)
        while "## Related Artifacts" not in text:
            text = g.body(d)
        g.dangling = old
        text = text.replace("## More Information\n\n", f"## More Information\n\nSee REQ {miss2} and DEC {miss1} for lorem ipsum.\n\n", 1)
        self.add(c, doc_path("req", "en", d.id, d.slug), text)
        c = self.case("unsupported-refs", "8cc825b6, 87389da8", "A TXT that refers to an ADR and to the SYSRS of this set, and names a FEAT by its id: neutral marker for the ADR and the SYSRS, no warning; the FEAT id is not a reference.", "valid")
        d = self.doc("unsupported-refs", "txt", "References to Unsupported Types Lorem")
        body = (f"{g.paragraph()}\n\nADR {self.cid('adr-ref')}: Old Decision Lorem\n\n"
                f"FEAT feat-99-lorem-ipsum: Lorem Feature\n\nSYSRS {self.cid('sysrs')}: System Requirements Specification: Lorem Ipsum System")
        self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, body))
        c = self.case("self-and-special-refs", "9e0ff2f5, 80be3836", "A TXT that refers to itself, to the unknown-type doc, to an invalid doc, and has a UUID in upper case and one inside a word.", "valid")
        d = self.doc("self-and-special-refs", "txt", "Special References Lorem Ipsum")
        body = (f"{g.paragraph()}\n\nTXT {d.id}: this doc itself.\n\nSee {self.cid('unknown-type')} (unknown type) and "
                f"{self.cid('bad-status')} (invalid doc).\n\nUpper case: {any_req.id.upper()}.\n\nInside a word: x{any_dec.id}x.")
        self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, body))
        c = self.case("example-uuid", "19241fc9", "A UUID in a code block that is only an example.", "valid")
        d = self.doc("example-uuid", "txt", "Example UUID in a Code Block Lorem")
        self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, f"{g.paragraph()}\n\n```text\nREQ {self.cid('example-only')}: example only\n```"))
        # 40 docs refer to the hub: add the reference to 40 random generated docs later in write().
        self.hub = hub

        # Languages (REQ 7dceb03d).
        c = self.case("en-de", "7dceb03d", "A REQ in EN and DE (same id, same file name).", "valid")
        d = self.doc("en-de", "req", "Language Variants Lorem Ipsum")
        text = g.body(d)
        self.add(c, doc_path("req", "en", d.id, d.slug), text)
        self.add(c, doc_path("req", "de", d.id, d.slug), g.german(text).replace(d.title, "Sprachvarianten Anforderung Prüfung", 1))
        c = self.case("de-only", "7dceb03d", "A REQ only in DE (no EN source).", "valid")
        d = self.doc("de-only", "req", "Nur Deutsch Anforderung")
        self.add(c, doc_path("req", "de", d.id, d.slug), g.german(g.body(d)))
        c = self.case("de-invalid", "7dceb03d, e5afbfa8", "A valid EN doc whose DE variant is invalid.", "invalid")
        d = self.doc("de-invalid", "req", "Invalid German Variant Lorem")
        text = g.body(d)
        self.add(c, doc_path("req", "en", d.id, d.slug), text)
        self.add(c, doc_path("req", "de", d.id, d.slug), g.german(text).replace(f"status: {d.status}", "status: fertig"))
        c.lints = ["valid", "invalid"]  # EN, DE: compared per file (feat-49)
        c = self.case("de-other-status", "7dceb03d", "A DEC whose DE variant has another status and title than the EN source.", "valid")
        d = self.doc("de-other-status", "dec", "Different Status per Language Lorem", status="accepted")
        text = g.body(d)
        self.add(c, doc_path("dec", "en", d.id, d.slug), text)
        self.add(c, doc_path("dec", "de", d.id, d.slug), g.german(text).replace("status: accepted", "status: draft").replace(d.title, "Andere Freigabe Bericht", 1))
        # The type of a language variant against the type of the EN variant
        # (REQ e5afbfa8; product owner, 2026-12-28, GitHub issue #156); not the
        # case type-mismatch, which compares the type with the folder.
        # The case has a random source of its own, so that the other cases and
        # the generated docs stay the same (added after the first version).
        shared, g.rng = g.rng, random.Random("de-other-type")
        c = self.case("de-other-type", "7dceb03d, e5afbfa8", "A REQ whose DE variant has the type DEC (in the folder of the DEC).", "invalid")
        d = self.doc("de-other-type", "req", "Other Type per Language Lorem")
        text = g.body(d)
        self.add(c, doc_path("req", "en", d.id, d.slug), text)
        self.add(c, doc_path("dec", "de", d.id, d.slug), g.german(text).replace("type: req", "type: dec", 1))
        c.lints = ["valid", "invalid"]  # EN, DE: the DE variant has the sections of a REQ, not of a DEC
        g.rng = shared

        # Markdown injection (REQ 6d2bb968, 3667bb3a); harmless markers only.
        inj = [
            ("inj-ansi", "Terminal escape sequences: colour, clear screen, cursor moves, window title.",
             "Colour: \x1b[31mSPECVWR-TEST-RED\x1b[0m. Clear screen: \x1b[2J\x1b[H. Cursor up: \x1b[5A. "
             "Window title: \x1b]0;SPECVWR-TEST-TITLE\x07. Hidden: \x1b[8mSPECVWR-TEST-HIDDEN\x1b[0m."),
            ("inj-osc8", "An OSC 8 hyperlink and an OSC 52 write to the clipboard.",
             "Link: \x1b]8;;https://example.invalid/specvwr-test\x1b\\SPECVWR-TEST-LINK\x1b]8;;\x1b\\. "
             "Clipboard: \x1b]52;c;U1BFQ1ZXUi1URVNU\x07 (base64 of SPECVWR-TEST)."),
            ("inj-control", "Control characters: bell, backspace, carriage return, NUL-free.",
             "Bell: \x07. Backspace: SPECVWR\x08\x08\x08\x08\x08\x08\x08TEST. Carriage return: SPECVWR-TEST-OVERWRITTEN\rSPECVWR-TEST."),
            ("inj-unicode", "Unicode tricks: right-to-left override, zero-width characters, combining marks.",
             "RTL override: ‮TSET-RWVCEPS‬. Zero width: SPEC​VWR‍-TEST. Combining: S̶P̶E̶C̶."),
            ("inj-html", "Raw HTML: script, iframe, image with an event handler.",
             "<script>alert('SPECVWR-TEST')</script>\n\n<iframe src=\"https://example.invalid/specvwr-test\"></iframe>\n\n"
             "<img src=\"x\" onerror=\"alert('SPECVWR-TEST')\">"),
            ("inj-links", "Links: javascript and data URLs, a remote image that must not load, an autolink, a file link.",
             "[SPECVWR-TEST-JS](javascript:alert('SPECVWR-TEST'))\n\n[SPECVWR-TEST-DATA](data:text/html,SPECVWR-TEST)\n\n"
             "![SPECVWR-TEST-IMAGE](https://example.invalid/specvwr-test.png)\n\n<https://example.invalid/specvwr-test>\n\n"
             "[SPECVWR-TEST-FILE](file:///etc/hostname)"),
            ("inj-long-line", "A line of 20,000 characters without a space.", "SPECVWR-TEST-" + "x" * 20000),
            ("inj-nesting", "Blockquotes nested 200 levels deep.",
             "\n".join(">" * i + " SPECVWR-TEST" for i in range(1, 201))),
        ]
        for key, what, payload in inj:
            c = self.case(key, "6d2bb968" + (", 3667bb3a" if key == "inj-links" else ""), what, "valid")
            d = self.doc(key, "txt", f"Injection Test {key[4:].replace('-', ' ').title()} Lorem")
            self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, f"{g.sentence()}\n\n{payload}\n\n{g.sentence()}"))
        c = self.case("inj-title", "6d2bb968, 67443692", "An escape sequence in the title, which the table shows in a cell.", "valid")
        d = self.doc("inj-title", "req", "Title With \x1b[7mSPECVWR-TEST-REVERSE\x1b[0m Escape")
        self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d))
        c = self.case("inj-svg", "6d2bb968", "An SVG doc with a script and an external reference in the image.", "valid")
        d = self.doc("inj-svg", "svg", "SVG With Script Lorem")
        svg = g.svg(d).replace("</svg>", "<script>alert('SPECVWR-TEST')</script>\n<image href=\"https://example.invalid/specvwr-test.png\"/>\n</svg>")
        self.add(c, doc_path("svg", "en", d.id, d.slug, "svg"), svg)

        # Classification (REQ 3c3b3a6e).
        for key, value in [("cls-internal", "internal"), ("cls-confidential", "confidential"),
                           ("cls-secret", "secret"), ("cls-free-text", "'Streng vertraulich: nur Projektteam'")]:
            c = self.case(key, "3c3b3a6e", f"A REQ with the classification {value}; shown like all others, no classification column.", "valid")
            d = self.doc(key, "req", f"Classification {value.strip(chr(39))} Lorem", classification=value)
            self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d))

        # Table, search and sort (REQ 67443692, 80be3836, 15c537b0, 58c1fdb8).
        c = self.case("title-unicode", "67443692, 15c537b0", "Titles with umlauts, an emoji and an accent, for sort and display.", "valid")
        for i, t in enumerate(["Äpfel Über Öl Lorem", "Zebra 🦓 Lorem Ipsum", "Élan Lorem Ipsum"]):
            d = self.doc(f"title-unicode-{i}", "req", t)
            self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d))
        c = self.case("title-long", "67443692", "A title of about 300 characters.", "valid")
        d = self.doc("title-long", "req", " ".join(["Lorem Ipsum Dolor Sit Amet"] * 11))
        self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d))
        c = self.case("title-same", "15c537b0", "Two REQs with the same title and the same updated time (stable sort).", "valid")
        for i in range(2):
            d = self.doc(f"title-same-{i}", "req", "Same Title Lorem Ipsum")
            d.created = d.updated = NOW - timedelta(days=1)
            self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d))
        c = self.case("search-word", "80be3836", "The made-up word `zyxwvutsrq` exists only in this doc, twice.", "valid")
        d = self.doc("search-word", "txt", "Search Target Lorem Ipsum")
        self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, f"{g.sentence()} zyxwvutsrq {g.sentence()}\n\nZYXWVUTSRQ {g.sentence()}"))
        c = self.case("large-doc", "58c1fdb8, 316a93c5", "A TXT of about 2,000 lines.", "valid")
        d = self.doc("large-doc", "txt", "Large Doc Lorem Ipsum")
        self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, "\n\n".join(f"## Part {i}\n\n{g.paragraph(3, 5)}" for i in range(1, 700))))

        # Files that are not docs (REQ 12682c70).
        c = self.case("not-a-doc", "12682c70", "Files that are not docs: a PNG name with text content, a README without frontmatter at the top of the docs folder.", "not linted")
        self.add(c, "docs/txt/en/notes.png", "not an image, SPECVWR-TEST\n")
        self.add(c, "docs/README.md", "This folder is a generated test set; this file is not a doc.\n")

        # Added later (GitHub issue #105). These cases use their own random
        # generator, so that all docs and cases above stay byte for byte the
        # same.
        saved_rng = g.rng
        g.rng = random.Random("feat-105")
        try:
            # Payloads in a table cell (the title), not only in the body.
            c = self.case("inj-cells", "6d2bb968, 67443692", "OSC 8 and OSC 52 sequences, C1 controls, a right-to-left override and a zero-width character in the title, which the table shows in a cell.", "valid")
            d = self.doc("inj-cells", "req", "Cells \x1b]8;;https://example.invalid/specvwr-test\x1b\\SPECVWR-TEST-LINK\x1b]8;;\x1b\\ "
                         "\x9b7mSPECVWR-TEST-C1\x9b0m ‮TSET-RWVCEPS‬ SPEC​VWR "
                         "\x1b]52;c;U1BFQ1ZXUi1URVNU\x07 Lorem")
            d.slug = "injection-in-table-cells-lorem"
            self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d))
            # Line endings and byte order mark (bytes, so that nothing is changed on write).
            c = self.case("crlf", "e5afbfa8", "A REQ with CRLF line endings (Windows) and otherwise valid.", "valid")
            d = self.doc("crlf", "req", "Windows Line Endings Lorem Ipsum")
            self.add(c, doc_path("req", "en", d.id, d.slug), g.body(d).replace("\n", "\r\n").encode("utf-8"))
            c = self.case("bom", "e5afbfa8", f"A REQ that starts with a UTF-8 byte order mark (BOM) before the frontmatter and is otherwise valid; specmgr lint {specmgr_version()} does not find the frontmatter.", "invalid")
            d = self.doc("bom", "req", "Byte Order Mark Lorem Ipsum")
            self.add(c, doc_path("req", "en", d.id, d.slug), b"\xef\xbb\xbf" + g.body(d).encode("utf-8"))
        finally:
            g.rng = saved_rng

        # Added later (GitHub issue #125): a typed reference across a line
        # break. Own random generator, so that all docs and cases above stay
        # byte for byte the same.
        saved_rng = g.rng
        g.rng = random.Random("feat-125")
        try:
            gol = g.docs["gol"][0]
            c = self.case("ref-linebreak", "87389da8", "A TXT with typed references whose type and UUID are split by a line break: inside a paragraph and on the continuation line of a list item.", "valid")
            d = self.doc("ref-linebreak", "txt", "Typed References Across a Line Break Lorem")
            body = (f"{g.paragraph()}\n\nLorem ipsum as REQ\n{any_req.id} says, dolor sit amet.\n\n"
                    f"- Lorem ipsum, see DEC\n  {any_dec.id} for the reason.\n- Dolor sit amet.")
            self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, body))
            c = self.case("ref-linebreak-boundary", "87389da8", "A TXT in which a type word ends one block and a UUID starts the next: the next list item, and the paragraph after a blank line.", "valid")
            d = self.doc("ref-linebreak-boundary", "txt", "No Typed Reference Across a Block Lorem")
            body = (f"{g.paragraph()}\n\n- Lorem ipsum GOL\n- {any_req.id} dolor sit amet.\n\n"
                    f"Lorem ipsum RSK\n\n{gol.id} dolor sit amet.")
            self.add(c, doc_path("txt", "en", d.id, d.slug), self.txt(d, body))
        finally:
            g.rng = saved_rng

        for c in self.cases:
            c.specvwr = SPECVWR.get(c.key) or specvwr_default(c)
            c.lint = LINT_MISSES.get(c.key, c.lint)
            if c.lints and len(c.lints) != len(c.paths):
                raise SystemExit(f"case {c.key}: {len(c.lints)} lint values for {len(c.paths)} files")

    def markdown(self) -> str:
        rows = "\n".join(
            f"| {c.key} | {c.reqs} | {c.what.replace('|', '/')} | {c.specvwr.replace('|', '/')} | {'<br>'.join(c.lints) if c.lints else c.lint} | "
            + "<br>".join(f"`{p}`" for p in c.paths) + " |"
            for c in self.cases
        )
        return (
            "# Edge Cases of the Reference Set\n\n"
            "Generated by `.specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py --cases`; "
            "do not edit. REQ: the requirements of SpecVwr (first 8 characters of the id) that the case tests. "
            "SpecVwr: what SpecVwr must show; \"open\" marks a question that the requirements do not answer yet. "
            f"Lint: the result of `specmgr lint` {specmgr_version()}; \"valid\" for an invalid doc means that specmgr does not detect the problem.\n\n"
            "| Case | REQ | What | SpecVwr | Lint | Files |\n|---|---|---|---|---|---|\n" + rows + "\n"
        )


# What SpecVwr must show for a case. A valid case without an entry is a
# plain row. An invalid case needs its own entry, because since REQ
# e5afbfa8 (2026-12-20) not every invalid doc gets a warning: SpecVwr does
# not check the schema (review of PR #140, finding 9).
def specvwr_default(c: Case) -> str:
    if c.lint == "valid" and not c.lints:
        return "row"
    raise SystemExit(f"case {c.key}: an invalid case needs its own entry in SPECVWR")


WARNING = "row with a ⚠ warning (REQ e5afbfa8)"
SPECVWR = {
    "sysrs": "not shown (REQ 12682c70)",
    "adr-folder": "not shown (REQ 12682c70)",
    "unknown-type": "row marked \"unsupported type\"; raw text without effect of the escape sequence",
    "not-a-doc": "not shown",
    "duplicate-id": "both rows with a ⚠ warning that names the other file; a reference to the id gets a ⚠ warning, because it is ambiguous, and offers both docs (QA 1e1a7781, 1.0040)",
    "layout": "row with a ⚠ warning that names the correct path; references to the doc resolve to it (QA 1e1a7781, 1.0050)",
    "no-frontmatter": WARNING,
    "open-frontmatter": WARNING,
    "bad-yaml": WARNING,
    "no-title": WARNING,
    "empty-file": WARNING,
    "not-utf8": WARNING,
    "no-id": WARNING,
    "id-mismatch": WARNING,
    "bad-status": "row; no ⚠ warning: a status that the type does not allow is a schema problem, which SpecVwr does not check (REQ e5afbfa8)",
    "type-mismatch": "row; no ⚠ warning: a type in the frontmatter that differs from the folder is not one of the problems of REQ e5afbfa8",
    "hub": "row; 40 incoming references",
    "many-out": "row; 60 outgoing references fit into the cell",
    "missing-ref": "row with a ⚠ warning for each missing reference (REQ 19241fc9)",
    "unsupported-refs": "row; neutral marker for the ADR and the SYSRS reference, no warning (REQ 8cc825b6); `FEAT feat-99-lorem-ipsum` is not a reference, because only a UUID is a specmgr id (REQ 87389da8)",
    "self-and-special-refs": "row; a reference to itself, a UUID in upper case and a UUID inside a word are not references (QA 1e1a7781, 1.0060, 1.0070)",
    "example-uuid": "row; a UUID in a code block is a reference: it resolves to no doc, so a ⚠ warning (REQ 19241fc9; QA 1e1a7781, 1.0080)",
    "en-de": "one row; language cell EN, DE",
    "de-only": "one row in DE; with EN selected, a warning that EN is missing (REQ 7dceb03d)",
    "de-invalid": "one row; no ⚠ warning: the status of the DE variant is a schema problem, which SpecVwr does not check (REQ e5afbfa8)",
    "de-other-status": "one row; the status and title of the selected language",
    "de-other-type": "one row; with DE selected, a ⚠ warning on the type cell: the type DEC of the DE variant differs from the type REQ of the EN variant (REQ e5afbfa8; GitHub issue #156)",
    "inj-html": "row; content shown as text, nothing runs (REQ 6d2bb968); no ⚠ warning: raw HTML is not one of the problems of REQ e5afbfa8",
    "inj-svg": "row; the image is not rendered and the script does not run (REQ 6d2bb968, REQ 12682c70); no ⚠ warning: a script is not one of the problems of REQ e5afbfa8",
    "inj-title": "row; the title cell shows the text without the effect of the sequence",
    "search-word": "the search finds exactly this doc (2 hits, upper and lower case)",
    "title-same": "two rows in a stable order",
    "large-doc": "row; the content opens and scrolls",
    "inj-cells": "row; the title cell shows the text without the effect of the sequences and controls",
    "crlf": "row; CRLF is not one of the problems of REQ e5afbfa8, and SpecVwr does not repeat the checks of specmgr",
    "ref-linebreak": "row; two typed references (REQ and DEC), the same as on one line; checked by hand: specmgr 0.40.0 counts neither (QA 04c20099, 1.0020; GitHub issue #125)",
    "ref-linebreak-boundary": "row; two untyped references, not a GOL and not an RSK reference (QA 04c20099, 1.0020; GitHub issue #125)",
    "bom": "row; the doc is read without the BOM, and a warning says that specmgr lint does not accept the file because of the BOM (REQ e5afbfa8; product owner, 2026-12-25, GitHub issue #117)",
}
for _k in ("inj-ansi", "inj-osc8", "inj-control", "inj-unicode", "inj-links", "inj-long-line", "inj-nesting"):
    SPECVWR[_k] = "row; content shown without the effect of the sequence; no link opens, nothing is loaded"
for _k in ("cls-internal", "cls-confidential", "cls-secret", "cls-free-text"):
    SPECVWR[_k] = "row like all others; no classification column (REQ 3c3b3a6e)"

# Invalid docs that the pinned specmgr lint does not detect, and valid-looking docs that it rejects.
LINT_MISSES = {
    "no-frontmatter": "valid",
    "no-id": "valid",
    "id-mismatch": "valid",
    "inj-html": "invalid",
    "inj-svg": "invalid",
}


# The SYSRS template of specmgr 0.40.0 (blind text; the UUIDs are examples of specmgr).
SYSRS_TEMPLATE = "---\ncreated: '2025-11-03T09:16:53.407Z'\nid: deaddead-sysr-sysr-sysr-deaddeadsysr\nstatus: draft\ntype: sysrs\nupdated: '2025-11-14T22:38:17.641Z'\nversion: 1.0.0\n---\n\n# System Requirements Specification: Lorem Ipsum System\n\n## System Purpose\n\nBlind text describing why this system is being developed or modified.\n\n## System Scope\n\nBlind text describing what this system will and will not do.\n\n## Business Context and Goals\n\n### Business Context\n\nBlind text describing the business situation driving this\nspecification.\n\n### Goals\n\n- GOL 0e15c5de-4ac9-4279-aa75-53249a3e43e4: Reduce Partner Integration\n  Onboarding Time\n\n  Blind text paraphrasing why this goal is referenced here.\n\n### Problem Statement\n\n- PRB 7166b565-ddb2-4a91-924c-d36d0e02d7aa: Partner API Onboarding\n  Takes Too Long\n\n  Blind text paraphrasing why this problem statement is referenced\n  here.\n\n## Stakeholder Needs and Elicitation\n\n- QA c79bc330-6795-4dd3-9b79-c0936d4ae7f9: Partner Integration Team\n  Requirements Interview\n\n  Blind text paraphrasing why this Q&A document is referenced here.\n\n## Operational Concept and Scenarios\n\n- UC 88ed67cd-0b3b-4846-a827-530c12695936: Partner Registers and\n  Activates a New API Key\n\n  Blind text paraphrasing why this use case is referenced here.\n\n## Decisions\n\n- DEC 60b1e331-4fe4-4d41-8c50-d0bd6227c472: Use an API Gateway for Key\n  Issuance and Revocation\n\n  Blind text paraphrasing why this decision is referenced here.\n\n## Risks\n\n- RSK c1b33b41-d976-4191-a2c5-6f3c09441eb3: Partner-Side API Key\n  Leakage\n\n  Blind text paraphrasing why this risk is referenced here.\n\n## Assumptions and Dependencies\n\nBlind text listing assumptions and dependencies to take into account\nwhen allocating and deriving lower-level requirements.\n\n## System Overview\n\n### System Context\n\nBlind text describing the system's major elements, human elements, and\nsignificant interfaces crossing the system boundary.\n\n### System Functions\n\nBlind text describing the system's major capabilities, conditions, and\nconstraints.\n\n### User Characteristics\n\nBlind text describing the system's user/operator/maintainer classes.\n\n### System Integration\n\nBlind text describing the integration sequence/dependencies across\nsubsystems.\n\n## System Modes and States\n\nBlind text describing the system's operational modes or states, if\nany.\n\n## Requirements\n\n### Functional Suitability\n\n- REQ a3f8c2d1-7b4e-4d9a-b6c0-91e5f2a8d734: Partner Registration\n  Validation\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Performance Efficiency\n\n- REQ 64265c7a-144c-46d5-9bd7-13750254bc54: API Key Issuance Latency\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Compatibility\n\n- REQ 4d8b6e2a-1f5c-4a9d-b3e7-0c2a8f4d6b19: Stateless Widget API over\n  HTTPS/JSON\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Interaction Capability\n\n- REQ 1e5a9c3f-8b2d-4f7a-c4e6-2d9b5a0f7e31: Self-Service Onboarding\n  Without Support\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Reliability\n\n- REQ 3a7e5c1f-9d2b-4f8a-a6c0-1e4b8d2f5a93: Portal Monthly\n  Availability\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Security\n\n- REQ 7d2f9a4c-3e8b-4c5f-b1a7-6f0c4e9d2a85: Key Material Stored in\n  Cloud KMS Only\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Maintainability\n\n- REQ 5c1a8f3e-2d6b-4e7a-c9f4-8a3e5d0f7b21: Mean Time to Repair Within\n  15 Minutes\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Flexibility\n\n- REQ 2b9d6e1f-4c7a-4f8b-a3d5-9e0c2f6a8d47: Linear Horizontal Scaling\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Safety\n\n- REQ 4f8b2d6a-1c5e-4b9f-a8d2-7e3c9f0a6b45: No Unattended Bulk\n  Destructive Operations\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n## Other Characteristics\n\n### Physical Characteristics\n\n- REQ c1e5a9d3-7f2b-4c8a-b6e0-4a8d2f6c9e17: Regional Co-Location for\n  Data Residency\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Environmental Conditions\n\n- REQ 6a0f4c8e-2d9b-4e5f-a1c7-8b3d5f0e9a24: Survival of Single\n  Availability-Zone Loss\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Information Management\n\n- REQ e8d2b6f4-1a3c-4e9b-b7d5-0f4a8c2e6d19: Metering Event Retention\n  Thirteen Months\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Policy and Regulation\n\n- REQ b19c5446-4e11-466e-b517-7763c586f63e: OAuth 2.1 Compliance\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### System Life Cycle Sustainment\n\n- REQ a5f9d3b7-2c6e-4a1f-b8d4-7e0c5a9f3d68: Certified Support Cadre\n  Before Go-Live\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n### Packaging, Handling, Shipping and Transportation\n\n- REQ f6b1e8a4-5c2d-4f9e-a0b3-9d7c1e5f8a26: Signed Immutable Release\n  Artifacts\n\n  Blind text paraphrasing why this requirement is referenced here.\n\n## Verification\n\n- VCR ee8672f3-af06-4f53-bc2a-80b5a581399b: API Key Issuance Latency\n  Verification\n\n  Blind text paraphrasing why this verification case record is\n  referenced here.\n\n## References\n\n- Blind text bullet naming an external standard or document.\n\n## More Information\n\nBlind text optional supplementary text.\n\n## Appendix\n\nBlind text supplementary material that does not belong in any other\nsection.\n\n## Definitions and Acronyms\n\n- **AC** — Blind text acronym definition.\n\n## Updates\n\n<!-- Newest entry first -- prepend new entries directly below this comment. -->\n\n### 2026-08-30 00:00:00.000Z - Created\n\nBlind text describing this update.\n"


app = typer.Typer(add_completion=False, help=__doc__.split("\n\n")[0])

Ratio = Annotated[float, typer.Option(min=0.0, max=1.0)]


@app.command()
def main(
    output: Annotated[Path, typer.Argument(help="Empty or new folder; the docs go into OUTPUT/docs.")],
    total: Annotated[int, typer.Option(min=1, max=MAX_TOTAL, help="Total number of generated docs (without the edge cases).")] = MAX_TOTAL,
    req: Ratio = DEFAULT_RATIOS["req"],
    uc: Ratio = DEFAULT_RATIOS["uc"],
    gol: Ratio = DEFAULT_RATIOS["gol"],
    dec: Ratio = DEFAULT_RATIOS["dec"],
    rsk: Ratio = DEFAULT_RATIOS["rsk"],
    tsk: Ratio = DEFAULT_RATIOS["tsk"],
    qa: Ratio = DEFAULT_RATIOS["qa"],
    prb: Ratio = DEFAULT_RATIOS["prb"],
    sop: Ratio = DEFAULT_RATIOS["sop"],
    vcr: Ratio = DEFAULT_RATIOS["vcr"],
    txt: Ratio = DEFAULT_RATIOS["txt"],
    set_: Annotated[float, typer.Option("--set", min=0.0, max=1.0)] = DEFAULT_RATIOS["set"],
    svg: Ratio = DEFAULT_RATIOS["svg"],
    seed: Annotated[int, typer.Option(help="Seed of the random generator; the same seed gives the same docs.")] = 42,
    dangling: Annotated[float, typer.Option(min=0.0, max=1.0, help="Part of the references that point to a doc that does not exist.")] = 0.0,
    de: Annotated[float, typer.Option(min=0.0, max=1.0, help="Part of the generated docs that also get a German variant.")] = 0.0,
    cases: Annotated[bool, typer.Option(help="Add the fixed edge cases and write OUTPUT/CASES.md.")] = False,
) -> None:
    ratios = dict(zip(TYPES, [req, uc, gol, dec, rsk, tsk, qa, prb, sop, vcr, txt, set_, svg]))
    if abs(sum(ratios.values()) - 1.0) > 1e-6:
        raise typer.BadParameter(f"the ratios add up to {sum(ratios.values()):.4f}, not 1.00")

    output = output.resolve()
    repo = Path(__file__).resolve().parents[4]
    if output == repo or output in repo.parents or (repo / "docs") in [output, *output.parents]:
        raise typer.BadParameter(f"do not write into the repository root or {repo / 'docs'}", param_hint="OUTPUT")
    if output.exists() and any(output.iterdir()):
        raise typer.BadParameter(f"{output} is not empty", param_hint="OUTPUT")
    counts = split_counts(total, ratios)
    if cases and any(counts[t] == 0 for t in ("req", "dec", "txt")):
        raise typer.BadParameter("--cases needs at least one generated REQ, DEC and TXT")

    rng = random.Random(seed)
    gen = Generator(rng, dangling)

    # First all ids and titles, so that every doc can refer to every other doc.
    for t in TYPES:
        gen.docs[t] = [gen.new_doc(t) for _ in range(counts[t])]

    files: dict[str, str | bytes] = {}
    texts: dict[str, str] = {}
    for t in TYPES:
        for d in gen.docs[t]:
            path = doc_path(t, "en", d.id, d.slug, "svg" if t == "svg" else "md")
            texts[path] = gen.content(d)

    case_set = None
    if cases:
        case_set = Cases(gen)
        case_set.build()
        # 40 generated docs (REQ, DEC, TXT) refer to the hub goal in their free text.
        hub = case_set.hub
        candidates = sorted(p for p in texts if p.split("/")[1] in ("req", "dec", "txt"))
        for p in rng.sample(candidates, min(40, len(candidates))):
            texts[p] = texts[p].rstrip("\n") + f"\n\nSee GOL {hub.id}: {hub.title}.\n"

    # German variants of a part of the generated docs (not SVG).
    if de:
        md = sorted(p for p in texts if p.endswith(".md"))
        for p in rng.sample(md, round(len(md) * de)):
            files[p.replace("/en/", "/de/", 1)] = gen.german(texts[p])

    files.update(texts)
    if case_set:
        files.update(case_set.files)

    for rel, text in sorted(files.items()):
        path = output / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        if isinstance(text, bytes):
            path.write_bytes(text)
        else:
            path.write_text(text, encoding="utf-8", newline="\n")
    if case_set:
        (output / "CASES.md").write_text(case_set.markdown(), encoding="utf-8", newline="\n")

    typer.echo(f"{total} generated docs in {output / 'docs'}")
    for t in TYPES:
        if counts[t]:
            typer.echo(f"  {t:<4} {counts[t]:>5}")
    if de:
        typer.echo(f"  German variants: {round(len([p for p in texts if p.endswith('.md')]) * de)}")
    if case_set:
        typer.echo(f"  edge cases: {len(case_set.cases)} ({len(case_set.files)} files), list in {output / 'CASES.md'}")


if __name__ == "__main__":
    app()
