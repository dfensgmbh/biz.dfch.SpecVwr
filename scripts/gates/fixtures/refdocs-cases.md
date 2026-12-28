# Example CASES.md for test-gates.sh (check-reference-docs, feat-49)

| Case | REQ | What | SpecVwr | Lint | Files |
|---|---|---|---|---|---|
| one-file | e5afbfa8 | An invalid doc. | row | invalid | `docs/req/en/aa/a-invalid.md` |
| two-valid | 7dceb03d | EN and DE, both valid; one value for the case. | row | valid | `docs/req/en/bb/b.md`<br>`docs/req/de/bb/b.md` |
| per-file | 7dceb03d | A valid EN doc and an invalid DE variant; one value per file. | row | valid<br>invalid | `docs/req/en/cc/c.md`<br>`docs/req/de/cc/c.md` |
| skipped | 12682c70 | Not linted. | not shown | not linted | `docs/adr/en/dd/d.md` |
