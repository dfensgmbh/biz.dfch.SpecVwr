# Setup Cases

Small test projects for the configuration and the errors of the setup
(feat-8). Each folder is the root of one test project; SpecVwr starts there.
The doc in the folders is a copy of a valid REQ of `../reference-docs/`.

| Folder | Content | SpecVwr must | REQ |
|---|---|---|---|
| `env-docs-dir` | `.env` with `SPECMGR_DOCS_DIR=specs`; the doc in `specs/` | read the docs from `specs/` | e445fab2 |
| `env-without-docs-dir` | `.env` without `SPECMGR_DOCS_DIR`; the doc in `docs/` | read the docs from `docs/`; no error | e445fab2, 31d2ae86 |
| `no-env` | no `.env`; the doc in `docs/` | read the docs from `docs/`; no error | e445fab2, 31d2ae86 |
| `env-missing-docs-dir` | `.env` with `SPECMGR_DOCS_DIR=does-not-exist` | show an error marked with ✖ that names the missing folder | 31d2ae86 |
| `no-docs-dir` | no `.env` and no `docs/` | show an error marked with ✖ that names the missing folder | 31d2ae86 |
| `unsupported-version` | a doc with the format version `2.0.0` | show the doc with a warning marked with ⚠ that names the format version; no error (QA 04c20099, 1.0030) | e5afbfa8, 31d2ae86 |
| `empty-docs-dir` | an empty `docs/` (only `.gitkeep`, because git does not keep empty folders) | show an empty table with a note, not an error | f01dad12 |

Not here, because git cannot keep it: a `.env` that cannot be read. The
test makes it at run time (for example with `chmod 000` on Linux).

The `.env` files contain no secrets; `.gitignore` excludes all other `.env`
files.
