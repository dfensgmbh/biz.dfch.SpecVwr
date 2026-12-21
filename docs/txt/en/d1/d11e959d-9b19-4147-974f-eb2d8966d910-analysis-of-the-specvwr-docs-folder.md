---
classification: null
created: '2026-12-14T19:57:44.641+01:00'
id: d11e959d-9b19-4147-974f-eb2d8966d910
status: draft
type: txt
updated: '2026-12-21T14:38:36.157+01:00'
version: 1.0.0
---

# Analysis of the SpecVwr Docs Folder

Result of task 15 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3): the analysis of a real SpecMgr docs folder, with its types, references, languages, invalid docs and missing references. The results are input for the comparison of the variants (task 12) and for the generated reference set (GitHub issue #8).

## Folder and Method

- Folder: `docs/` of this repository, branch `feat-14-weekly-report-2026-w51`, state of 2026-12-14 (after commit 92562ef). It is the real part of the reference set (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7, 2.0010: the real docs of the project repository plus generated docs, no data of a customer). No other real SpecMgr docs folder is available to the project.
- Only the files that git tracks.
- This TXT itself is in the folder: a new run also counts it, its references and the three missing UUIDs in its table (on 2026-12-14: 93 docs, 670 references, 6 missing UUIDs).
- Tool: `scripts/analyse-docs.py` (Python standard library, run with `uv run --script scripts/analyse-docs.py docs --git`). It only reads. A UUID is any text in the 8-4-4-4-12 hex form; a reference is counted once for each doc and UUID.
- Invalid docs: `just validate` (`specmgr lint` 0.40.0).

## Results

| Aspect | Result |
|---|---|
| Docs | 92 Markdown docs and 9 SVG images in `docs/img/` (rendered PlantUML, no specmgr metadata, so not SVG docs) |
| Types | REQ 54, DEC 13, TXT 8, UC 5, GOL 4, QA 4, RSK 2, TSK 2; of the types that SpecVwr supports (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3), PRB, SET, SOP, SVG and VCR have no docs; the folder `sop/` is empty |
| Status | mostly `draft`; DEC 12 `accepted` and 1 `draft`; REQ 1 `rejected`; QA 1 `cancelled`; RSK 2 `open` |
| Languages | only `en`; no translated doc |
| Frontmatter | all 92 docs have the same seven keys (classification, created, id, status, type, updated, version); `classification` is `null` in all docs |
| Consistency | the ids are unique; each id is in its file name; the type always agrees with the folder; no doc has CRLF line endings |
| Size | 414 KiB in total, 4,615 bytes on average; largest TSK 99136108-dccf-45ba-a974-ded247d4a2c9 (61,430 bytes, 1,147 lines); smallest a REQ (655 bytes) |
| References | 656 UUID references in the bodies; 119 of them in `## Related Artifacts`, 537 in the free text |
| Reference graph | every doc has at least one outgoing and one incoming reference; at most 55 outgoing and 66 incoming references for one doc; the most frequent pairs are QA to REQ (69), REQ to QA (67), REQ to REQ (65) and TXT to REQ (57) |
| Invalid docs | none: `specmgr lint` passes on all 92 docs |
| Missing references | 3 UUIDs do not resolve (see below) |

### Missing References

| UUID | In | Cause |
|---|---|---|
| 867208c3-9706-4985-a7c2-d0498b8c26de | TSK 99136108-dccf-45ba-a974-ded247d4a2c9 | a TSK in another repository (efz-validation-2027) |
| 3b1b136f-b508-4eac-814e-87f7a7f25397 | TSK 99136108-dccf-45ba-a974-ded247d4a2c9 | a local doc that git ignores, so it is missing in each clone |
| 9f3a1c22-4b7e-4d0a-9a51-0c2f5d8e7a10 | QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7 | an example UUID in the mockup of the table, not a doc |

## Conclusions for SpecVwr

1. Most references (537 of 656) are in the free text, not in `## Related Artifacts`. The search for UUIDs in the free text (QA 850d1d09-40af-480b-b716-33295a157159, 1.0010) and the incoming references (REQ d3310bd9-8c77-48d1-9073-6b05127dfb62) are therefore necessary for a useful table.
2. A UUID in the text is not always a doc in the folder: it can be in another repository, in a file that git ignores, or an example. For each of them, SpecVwr shows a warning for a missing referenced doc (REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937); in this folder, that is three warnings, one of them for an example UUID.
3. The real folder does not have invalid docs, a second language, docs of the supported types PRB, SET, SOP, SVG and VCR (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3), or docs of an unknown type (REQ 76b86c66-157a-49ef-be04-1c20d3cdb1d9). The generated reference set (GitHub issue #8) must contain these cases, or the proof of concept (task 13) cannot test them.
4. With 92 docs and 414 KiB, the real folder is far below the upper limit of 3,000 docs. Only the generated set can test the speed.
5. The docs are small (4.6 KiB on average), but a doc can have more than 1,000 lines and more than 50 references. The table shows one doc in two lines (QA a3dbc7a1-c850-44d6-b436-4a16ce7494e7); the reference counts must fit into a cell.
6. For the way SpecVwr reads the docs (DEC d2b567df-ca4d-499b-b1c5-b9420659df25), the frontmatter was simple in all docs: seven keys, one value for each line. A reader must not depend on this; the real reader uses a YAML parser or the specmgr CLI.

## Representation of the Results

Task 47 of the project plan (TSK f7468942-1f7e-4f56-ae74-a143c498b8e3, GitHub issue #86): the results above are only tables and text. The project lead compares established representations, chooses one and uses it.

### Comparison of the Representations (draft, for the decision of the project lead)

Data: `dev` on 2026-12-21 (commit f96e6be), `uv run --script scripts/analyse-docs.py docs --git`: 107 docs of 8 types; 870 UUID references, 130 in `## Related Artifacts` and 740 in the free text; 53 of the 64 possible pairs of types have references (REQ to REQ 75, REQ to QA 77, QA to REQ 86, TXT to REQ 93); at most 55 outgoing and 75 incoming references for one doc; 12 places where a UUID does not resolve. The results of 2026-12-14 above stay the result of task 15.

All four options count the references per type, not per doc. Thus the size of the representation depends on the number of types (8 now, at most the 13 types of REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3), not on the number of docs; with 3,000 docs only the counts become larger. A representation per doc (3,000 nodes or rows) is not in the comparison. The facts per doc (the most references for one doc, the UUIDs that do not resolve) are not in a picture of the types; they stay a table in each option.

All four options can be made with the pinned PlantUML 1.2026.10 (AGENTS.md: all charts and diagrams with PlantUML, SVG only; checked on 2026-12-21). A Sankey or chord diagram is not in the comparison, because PlantUML cannot draw it.

| | A: Table (now) | B: Directed graph of the types | C: Matrix of type × type (heatmap) | D: Bar chart per type |
|---|---|---|---|---|
| What it is | the results as rows of text and numbers | a node for each type, an arrow for each pair with the count on it | rows = from, columns = to, the count in the cell, the colour of the cell for the size of the count | two bars for each type: outgoing and incoming references |
| Shows well | exact values; easy to look up and to cite | the structure: which types refer to which, loops (REQ to REQ), pairs in the two directions (REQ and QA) | all pairs at the same time, also the empty pairs; the difference between the two directions (cell and mirror cell); totals at the end of the rows and columns | which types refer much (TXT 246, REQ 237 outgoing) and which are referred to much (REQ 357 incoming) |
| Hides | patterns: the reader must compare the numbers | exact comparison; with 53 arrows for 8 types the arrows cross and the labels overlap | the path over more types; the reader must know the convention (row = from) | which pairs: only the totals per type |
| Scales to 3,000 docs | yes; the pair table has at most 169 rows (13 × 13) | the size stays, but with 13 types up to 169 arrows; it must leave out the small pairs | yes; at most 13 × 13 cells | yes; at most 13 × 2 bars |
| Effort | none | medium: 53 arrows, by hand or made by the script | medium: 64 cells and a colour scale, by hand or made by the script | low: 16 values, `@startchart` |
| Product owner | (for the decision of the project lead) | | | |
| Client (business analyst) | | | | |
| Architect | | | | |

Sources for the methods:

- Tables for small sets of exact values: E. R. Tufte, The Visual Display of Quantitative Information, Graphics Press, 1983.
- Graph against matrix: M. Ghoniem, J.-D. Fekete, P. Castagliola, "A Comparison of the Readability of Graphs Using Node-Link and Matrix-Based Representations", IEEE Symposium on Information Visualization (InfoVis) 2004, pp. 17-24: for small graphs a node-link diagram is easier to read, for larger or dense graphs a matrix. T. Munzner, Visualization Analysis and Design, CRC Press, 2014, chapter 9 (networks and trees).
- Matrix with reordered rows and columns: J. Bertin, Sémiologie graphique, 1967 (English: Semiology of Graphics, 1983).
- A matrix of the links between requirements and other artifacts is the traceability matrix that business analysts know: IIBA, BABOK Guide v3, 2015, task 5.1 "Trace Requirements".
- Bars: the position on a common scale is the most accurate way to compare quantities: W. S. Cleveland, R. McGill, "Graphical Perception", Journal of the American Statistical Association 79 (387), 1984, pp. 531-554.

The rows for the three audiences are empty on purpose: the project lead evaluates the fit.

## Updates

<!-- Newest entry first -- prepend new entries directly below this comment. -->

### 2026-12-14 19:20:00.000Z - Review of the project lead

Only the supported types without docs are named (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3); conclusion 2 follows REQ 19241fc9-6d27-4295-a56f-56e9d1ca0937. Conclusion 1 stays: the UUIDs in the free text are in the first version (QA 850d1d09-40af-480b-b716-33295a157159, 1.0010; confirmed by the product owner on 2026-12-14).

### 2026-12-14 19:05:00.000Z - Created

Analysis of the 92 tracked docs in `docs/` with `scripts/analyse-docs.py` (task 15 of the project plan; feat-14, task 140.100).
