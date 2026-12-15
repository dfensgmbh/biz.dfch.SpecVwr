#!/usr/bin/env -S uv run --script
# SPDX-License-Identifier: AGPL-3.0-only
# SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

# /// script
# requires-python = ">=3.12"
# dependencies = ["typer>=0.12"]
# ///
"""Generate a synthetic reference set of specmgr docs for the speed tests.

The generated docs cover all doc types that SpecVwr supports (REQ
12682c70-07ab-4469-ad29-2d5c115e2ed3), in the folder layout of specmgr
0.39.0: ``{output}/{type}/en/{id[:2]}/{id}-{slug}.md`` (``.svg`` for SVG).
The text is lorem ipsum with tech tags chosen at random. The references
between the docs are added automatically. The upper limit of the reference
set is 3,000 docs (product owner, QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7,
2.0010).

Usage:

    uv run .specmgr/feat/feat-8-reference-doc-generator/bin/100.100-01-generate-reference-docs.py OUTPUT [--total 3000]
        [--req 0.30 --uc 0.10 ...] [--seed 42] [--dangling 0.0]

The ratios of all types must add up to 1.00. A type with ratio 0.00 gets no
docs. The same seed gives the same docs. Never write the generated docs into
the docs/ folder of the repository and never commit them.
"""

from __future__ import annotations

import random
import re
import uuid
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated

import typer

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

STATUSES: dict[str, list[str]] = {
    "req": ["draft", "draft", "accepted", "rejected"],
    "uc": ["draft", "draft", "accepted"],
    "gol": ["draft", "accepted"],
    "dec": ["draft", "accepted", "accepted"],
    "rsk": ["open", "open", "closed"],
    "tsk": ["draft", "accepted"],
    "qa": ["draft", "draft", "cancelled"],
    "prb": ["draft", "accepted"],
    "sop": ["draft", "accepted"],
    "vcr": ["draft", "accepted"],
    "txt": ["draft", "accepted"],
    "set": ["draft", "accepted"],
    "svg": ["draft", "accepted"],
}

LOREM = (
    "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod "
    "tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam "
    "quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo "
    "consequat duis aute irure in reprehenderit voluptate velit esse cillum "
    "fugiat nulla pariatur excepteur sint occaecat cupidatat non proident "
    "sunt culpa qui officia deserunt mollit anim id est laborum"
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
        return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:60].strip("-")

    # -- docs ---------------------------------------------------------------

    def new_doc(self, doc_type: str, now: datetime) -> Doc:
        created = now - timedelta(seconds=self.rng.randint(0, 365 * 24 * 3600))
        updated = created + timedelta(seconds=self.rng.randint(0, int((now - created).total_seconds())))
        title = self.title()
        return Doc(
            type=doc_type,
            id=str(uuid.UUID(int=self.rng.getrandbits(128), version=4)),
            title=title,
            slug=self.slugify(title),
            created=created,
            updated=updated,
            status=self.rng.choice(STATUSES[doc_type]),
            tags=self.rng.sample(TECH_TAGS, self.rng.randint(1, 4)),
        )

    def pick(self, doc_type: str, k_max: int, exclude: Doc | None = None) -> list[Doc]:
        pool = [d for d in self.docs[doc_type] if d is not exclude]
        k = min(len(pool), self.rng.randint(0, k_max))
        return self.rng.sample(pool, k)

    def ref(self, d: Doc) -> str:
        """A reference line; some point to a doc that does not exist."""
        if self.rng.random() < self.dangling:
            missing = uuid.UUID(int=self.rng.getrandbits(128), version=4)
            return f"{TAGS[d.type]} {missing}: {d.title} (missing)"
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

    def frontmatter(self, d: Doc) -> str:
        return (
            "---\n"
            "classification: null\n"
            f"created: '{self.ts(d.created)}'\n"
            f"id: {d.id}\n"
            f"status: {d.status}\n"
            f"type: {d.type}\n"
            f"updated: '{self.ts(d.updated)}'\n"
            "version: 1.0.0\n"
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
            verifies = self.ref(target) if target else f"REQ {uuid.UUID(int=self.rng.getrandbits(128), version=4)}: {self.title()} (missing)"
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
            pool = [x for t in TYPES for x in self.docs[t] if x is not d and t != "set"]
            items = r.sample(pool, min(len(pool), r.randint(3, 10)))
            item_lines = "\n\n".join(f"- {self.ref(x)}" for x in items) or "- REQ 00000000-0000-4000-8000-000000000001: placeholder (missing)"
            parts = [f"# {d.title}", f"## Description\n\n{p(1, 3)}", f"## Items\n\n{item_lines}"]
        else:
            raise ValueError(d.type)
        return self.frontmatter(d) + "\n" + "\n\n".join(x for x in parts if x) + "\n"

    def svg(self, d: Doc) -> str:
        refs = [self.ref(x) for x in self.pick("req", 2) + self.pick("dec", 1)]
        desc = self.sentence() + (" " + "; ".join(refs) if refs else "")
        esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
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


def split_counts(total: int, ratios: dict[str, float]) -> dict[str, int]:
    """Split total over the types by the largest remainder method."""
    raw = {t: total * r for t, r in ratios.items()}
    counts = {t: int(v) for t, v in raw.items()}
    rest = total - sum(counts.values())
    for t in sorted(raw, key=lambda t: raw[t] - counts[t], reverse=True)[:rest]:
        counts[t] += 1
    return counts


app = typer.Typer(add_completion=False, help=__doc__.split("\n\n")[0])

Ratio = Annotated[float, typer.Option(min=0.0, max=1.0)]


@app.command()
def main(
    output: Annotated[Path, typer.Argument(help="Empty or new folder for the generated docs (not docs/ of the repository).")],
    total: Annotated[int, typer.Option(min=1, max=MAX_TOTAL, help="Total number of docs.")] = MAX_TOTAL,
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
) -> None:
    ratios = dict(zip(TYPES, [req, uc, gol, dec, rsk, tsk, qa, prb, sop, vcr, txt, set_, svg]))
    if abs(sum(ratios.values()) - 1.0) > 1e-6:
        raise typer.BadParameter(f"the ratios add up to {sum(ratios.values()):.4f}, not 1.00")

    output = output.resolve()
    repo_docs = (Path(__file__).resolve().parents[4] / "docs").resolve()
    if output == repo_docs or repo_docs in output.parents:
        raise typer.BadParameter(f"do not write into {repo_docs}", param_hint="OUTPUT")
    if output.exists() and any(output.iterdir()):
        raise typer.BadParameter(f"{output} is not empty", param_hint="OUTPUT")

    rng = random.Random(seed)
    gen = Generator(rng, dangling)
    now = datetime(2026, 12, 11, 12, 0, 0, tzinfo=timezone.utc)
    counts = split_counts(total, ratios)

    # First all ids and titles, so that every doc can refer to every other doc.
    for t in TYPES:
        gen.docs[t] = [gen.new_doc(t, now) for _ in range(counts[t])]

    for t in TYPES:
        for d in gen.docs[t]:
            ext = "svg" if t == "svg" else "md"
            path = output / t / "en" / d.id[:2] / f"{d.id}-{d.slug}.{ext}"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(gen.svg(d) if t == "svg" else gen.body(d), encoding="utf-8", newline="\n")

    typer.echo(f"{total} docs in {output}")
    for t in TYPES:
        if counts[t]:
            typer.echo(f"  {t:<4} {counts[t]:>5}")


if __name__ == "__main__":
    app()
