# External research knowledge base (OM-3 AF-ON project)

This is the durable record of the owner-requested external prior-art audit of 2026-12-05
(`tasks/X0-external-audit/owner-instructions.md`, §11). It was built by X1–X4 (Grok) and consolidated by X5 (Grok,
two review rounds by Sol). It was published by Opus from `tasks/X5-external-knowledge-base/run-20261205-130346/work/kb/`.

| File | Contents |
|---|---|
| `ASSESSMENT.md` | The §14 deliverable, A–G |
| `PROJECT-INDEX.md` | Every project and fork: scope, licence, pin, inspection depth |
| `DISCOVERY-REGISTER.md` | Significant discoveries, with the §9 fields |
| `EVIDENCE-MATRIX.md` | External E0–E6 grades, scoped |
| `TRANSFER-MATRIX.md` | Applicability to OM-3 E147 fw 1.1 |
| `RESEARCH-GAPS.md` | What external work does not resolve; uninspected branches |
| `ROADMAP-IMPACT.md` | The disposition of each of our open items |
| `SOURCE-MANIFEST.md` | The inspected repositories and commits — the baseline for the pre-research gate |
| `SOURCE-MANIFEST-pass1.tsv`, `-pass2.tsv` | The fetch manifests |
| `caduceus-om3-tags.txt` | Caduceus-OM3 tag names and commits |
| `ERRATA.md` | Sol's last record corrections, and their status |

The external clones are kept at `C:\Dev\OM3-external\` (data only; never built or run). Precomputed git data is in
`C:\Dev\OM3-external\gitinfo\`.

## Standing pre-research gate (owner §13)

Before any substantial new firmware investigation:
1. Read `ROADMAP-IMPACT.md`, `TRANSFER-MATRIX.md` and `RESEARCH-GAPS.md` for the topic.
2. For each relevant repository in `SOURCE-MANIFEST.md`, fetch and diff from the recorded commit only.
3. Record any new finding here, as an addendum, with a pinned reference. Do not rewrite earlier entries.
