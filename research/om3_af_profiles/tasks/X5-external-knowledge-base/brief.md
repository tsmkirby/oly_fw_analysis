# X5: consolidate the external audit into the knowledge base

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-05 · Workspace: `ref\` (research tree), `external\` (pinned external clones, read-only), `inputs\`

## 0. Context and rules

**Why this task exists.** X1–X4 audited the external Olympus/OM firmware projects for the owner
(`ref\tasks\X0-external-audit\owner-instructions.md`, §§9–11 and §14). Sol accepted each scope with corrections,
recorded in each task's `decision.md` and its `run-*-review\review.md` §8.

This task merges the four scopes into the durable knowledge base, **applying every Sol correction**. It adds no new
research beyond checking a cited source where a correction requires it.

**Inputs.** For each of X1–X4: `ref\tasks\X<n>-*\run-*\work\out\*` (not the review runs), `work\result.md`, the
`decision.md`, and the review's §8. Pinned sources are under `external\`, as in X1–X4. Our baseline is the same as in
X1–X4 (PROJECT-STATE, FEATURE-SPEC, the decisions of T22–T37, the T30 README and `v29\PLAN.md`).

**Rules.**
- Apply each Sol correction. If one cannot be applied (the source is unavailable), say so in `RESEARCH-GAPS.md`.
- Add the items Sol found that the scopes missed. These include:
  - E-P7's experimental first-half-press loader and plugin ABI (`cakelesscoder__caduceus-ep7` `docs/PLUGINS.md`);
  - EPM2Mod's settings-bank save and card-free reload (`cfu288__EPM2Mod`,
    `experiments/2026-11-17-card-looks/design.md` §9.2.2);
  - the same-build E147 installation record in fork Ax72864 `3896683756447dbd6e1700021fb94e8c99c88704`;
  - the RoyKittrell stock PTP packet record.
- Deduplicate across scopes. Keep each discovery id and add a cross-reference where scopes overlap.
- **Evidence:** E-levels are external only, scoped to the exact test, build and reporter. A relayed report is not E5,
  and nothing is E6 unless independently repeated. **Transfer classes** need a rationale tied to E147 fw 1.1.
- Do not build or run anything external. No network. Write only under `work\`.
- Labels: `STATIC`, `INFERRED` for claims about our firmware.

## 1. Records

Write `work\kb\` with exactly these files (concise; precise commit-pinned references; no copied source code):
- `PROJECT-INDEX.md` — every project and fork inspected or listed: scope, cameras and firmware, status, licence,
  pinned commit, inspection depth (source-inspected / tip-only / uninspected), relevance rank.
- `DISCOVERY-REGISTER.md` — every significant discovery with the §9 fields.
- `EVIDENCE-MATRIX.md` — the modifications against E0–E6, with the exact scope of each proof (camera, build,
  reporter, firsthand or not).
- `TRANSFER-MATRIX.md` — the applicability to OM-3 E147 fw 1.1, with class and rationale.
- `RESEARCH-GAPS.md` — questions external work does not resolve, and the uninspected branches and sources.
- `ROADMAP-IMPACT.md` — for each of our open items, the consolidated disposition, with the evidence and the Sol
  correction it rests on.
- `SOURCE-MANIFEST.md` — every external repository and commit inspected (pass 1 and pass 2), and the date. This is
  the baseline for the §13 diff gate.
- `ASSESSMENT.md` — the §14 deliverable, sections A to G (G = recommended roadmap changes and next actions).

Also write `work\result.md` (structure of `templates\result.md`) and `work\evidence-manifest.json`.

## 2. Out of scope

New external research; building or running anything; changing our files; hardware.

## 4. Correction round (Opus, after Sol's review `run-20261205-124924-review`: ACCEPT-WITH-CORRECTIONS)

Read Sol's review `ref/tasks/X5-external-knowledge-base/run-20261205-124924-review/review.md` first. Keep run 1's
records. Write the corrected knowledge base to `work/kb/` again (it replaces run 1's copy in this workspace) and record
every change in `work/out/r2-changes.md`. The §0 rules still hold.

Apply every required correction in its §8, items 1–5:
1. **GX1/GX2/GX4 and AF-ON scope.** Separate GX4 from GX1/GX2 (date, build, reporter, source for each). Narrow X1-D09
   to the AF-ON feature search. Align X5-A04's transfer class everywhere it appears.
2. **High-grade evidence rows.**
   - X4-D04: the installed build hash and the exact camera observations.
   - X4-D08: the b4 and wheel observations.
   - X4-D09: the reported t1 outcomes.
   - X3-D02 and X3-D12: bind each to its dated record and build.
   - X5-A01 and X5-A03: label as scoped E5, consistently.
3. **Roadmap record.**
   - T27b: the last-collected-watch-sample cutoff and the faulted-session limit.
   - T37: the open title options and the EVF chooser regression.
   - Cite the existing E147 reset precedent.
   - Keep E147 readiness and image-store behaviour framed as verification questions everywhere.
4. **The file-level evidence ledger** (X1 §8.4, X2 §8.4, X3 §8.4, X4 §8.5).
   - Cover: loader and E144 records; versioned E-P7 tests and failures; fork logs and diffs with line anchors; the xulfr
     comparison and the nsud gap attribution; licence and NOTICE files; our internal decisions and the v29 plan.
   - Record unavailable material in `RESEARCH-GAPS.md`, including fenykl's uninspected `feat-dsp` branch.
   - Refresh the hashes.
5. **Pins and licences.**
   - Add the historical pins and exact artifact locations the §13 gate needs, including Caduceus `e32363a`.
   - Correct the release-tag cross-reference.
   - Mark X4's inherited extraction command as abbreviated.
   - Record the CC0-1.0 dedication for RoyKittrell's contributor additions, alongside upstream Apache-2.0.

Optionally, use one build identifier for each row across the matrices, and distinguish an installed-image digest from a
later workspace hash.
