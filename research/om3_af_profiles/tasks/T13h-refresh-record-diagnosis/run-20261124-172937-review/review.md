# T13h review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, all of `brief.md`, `templates/review.md`, `work/result.md`, the manifest, diagnosis scripts, output records and command captures. Research baseline: T13d `decision-run3.md`; retained run-3 report, refresh/session/log records and cited harness sources; T13c `decision.md`, especially Accepted findings 3–4. Checked cited HLE implementations, address mappings, firmware bytes with the overlay applied in memory, and workspace audit records. No diagnosis script, emulator or Ghidra was executed.

3. **Hash verification:** All 51 manifest file entries MATCH. Output byte lengths also match; no output file is missing from the manifest.

   Prefixes below: `R` = `ref/tasks/T13d-display-proof/run-20261124-161518/work`; `H` = `R/harness`.

   - MATCH `inputs/00_0100_50000020.decoded.bin`
   - MATCH `inputs/02_0106_458c0020.decoded.bin`
   - MATCH `ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv`
   - MATCH `R/out/t13d3-identity/refresh-disp-seed-a.jsonl`
   - MATCH `R/out/t13d3-identity/log.jsonl`
   - MATCH `R/out/t13d3-identity/session-disp-seed-a.jsonl`
   - MATCH `brief.md`, including `brief_sha256`
   - MATCH `TASK.md`
   - MATCH `templates/result.md`
   - MATCH `ref/tasks/T13d-display-proof/decision-run3.md`
   - MATCH `R/result.md`
   - MATCH `ref/tasks/T13c-display-sample-audit/decision.md`
   - MATCH `H/refresh_v4.mjs`
   - MATCH `H/afon_hooks_v7.mjs`
   - MATCH `H/real_v7.mjs`
   - MATCH `H/exec_v5.mjs`
   - MATCH `H/plan_v2.mjs`
   - MATCH `H/gate_v3.mjs`
   - MATCH `om-emu/emu/src/lab/hle.mjs`
   - MATCH `om-emu/emu/src/fw/ports.mjs`
   - MATCH `om-emu/emu/src/fw/model.mjs`
   - MATCH `om-emu/emu/src/fw/models.mjs`
   - MATCH `work/out/analysis.json`
   - MATCH `work/out/breakdown.json`
   - MATCH `work/out/cmd/analyze-refresh.txt`
   - MATCH `work/out/cmd/breakdown.txt`
   - MATCH `work/out/cmd/decode-patched.txt`
   - MATCH `work/out/cmd/decode-targets.txt`
   - MATCH `work/out/cmd/index.json`
   - MATCH `work/out/cmd/node26-version.txt`
   - MATCH `work/out/cmd/orphan-sites.txt`
   - MATCH `work/out/cmd/report-tables.txt`
   - MATCH `work/out/cmd/save-cmd.txt`
   - MATCH `work/out/cmd/summarize-calls.txt`
   - MATCH `work/out/nulls.md`
   - MATCH `work/out/options.md`
   - MATCH `work/out/orphan-by-site.csv`
   - MATCH `work/out/orphan-triples.csv`
   - MATCH `work/out/orphans.md`
   - MATCH `work/out/sites.csv`
   - MATCH `work/out/tables.json`
   - MATCH `work/result.md`
   - MATCH `work/scripts/analyze-refresh.mjs`
   - MATCH `work/scripts/breakdown.mjs`
   - MATCH `work/scripts/decode-patched.mjs`
   - MATCH `work/scripts/decode-targets.mjs`
   - MATCH `work/scripts/orphan-sites.mjs`
   - MATCH `work/scripts/report-tables.mjs`
   - MATCH `work/scripts/save-cmd.mjs`
   - MATCH `work/scripts/summarize-calls.mjs`
   - MATCH `work/scripts/write-manifest.mjs`

4. **Claim-by-claim:** Findings numbered 1–14 in `result.md` §6:

   - **1 — CONFIRMED.** Independently counted 33 windows, 779 window calls, 1,754 outside calls, 63,967 orphans and 220 samples. Null counts are 534/552/19,851; the resulting 84,904 problems match the retained failing log histogram. No `refusedReturn` rows.
   - **2 — CONFIRMED.** Every window is closed, stamped and has equal entry/end timestamps. `r0` has 55 calls and 46 nulls; subsequent windows use phase `edges`.
   - **3 — CONFIRMED.** Independently decoded all orphan sites against the patched bytes: no discrepancies with the per-site file. The direct-getter population is 40,305 across 60 sites, with no nulls; 34,266 use `0x6041a202`.
   - **4 — CONFIRMED, with a classification qualification.** The numerical call-target partition matches. However, its 3,532 “other” records include 34 explicit substitutions; a preceding non-getter target does not establish shared-`finish` provenance for those records.
   - **5 — CONFIRMED.** The E147 mappings and runtime conversion support the five named stub addresses.
   - **6 — WRONG in its population total.** Shared-`finish` contamination explains **23,628** orphan records. The remaining **34** are explicit display-hook callbacks using `skip_call`, not shared-`finish` records (`afon_hooks_v7.mjs:547–568`). The general contamination mechanism and named library-null explanation are supported.
   - **7 — OVERSTATED.** Times, phase ordering and advancing-step attribution are supported, but those causal placements require `STATIC`/`INFERRED` labels. The interval table uses last sample time as its boundary, although `settleWindow` can execute another idle afterward (`real_v7.mjs:305–310`). Consequently, `orphans.md:69` cannot identify every gap row as the next key delivery.
   - **8 — CONFIRMED.** Window-relative counts sum correctly: 49,259 coincident + 14,600 between + 108 afterward = 63,967.
   - **9 — CONFIRMED.** Display-key counts are 38/31/45, totaling 114, all with returns. The cited sites agree with the records and bytes.
   - **10 — OVERSTATED label; numerical conclusion supported.** All 20,937 nulls belong to the non-getter population, and the shared wrapper explains cause (d). Counts and `r0` groups match. Cause assignment is `INFERRED` from static source and observations, not wholly `OBSERVED-EMU`.
   - **11 — CONFIRMED.** Forty explicit substitutions have returns: six in `r7`, `r13`, `r21`, and 34 orphan substitutions with the stated keys, sites and values.
   - **12 — CONFIRMED.** The six window substitutions originate at the size-call hook. The preceding instruction at recorded `back` `0x60419360` calls `0x6041a1f9`; that `back` is the enclosing function’s MDR.
   - **13 — WRONG for the excluded population.** A category is appropriate for the 40,305 getter orphans **and the 34 explicit orphan substitutions**. Only the 23,628 unrelated stub records should be excluded as contamination.
   - **14 — CONFIRMED in principle, subject to corrections below.** Option A plus local getter-return recording addresses the demonstrated failure without changing hook answers. Option B’s stated null predicate is narrower than the brief’s intent.

   Additional checks on §§8–12: zero observation processes is supported by the scripts and captures. The statement that one-shot hooks filled all 41,475 direct-getter returns is **WRONG**: **41,406** were initially pending; **69** were recorded with known returns through `finish`. All 41,475 nevertheless have returns. The proposed local recording fix correctly needs to preserve both paths.

5. **Contradictions with established findings:** T13c `decision.md`, Accepted finding 3, requires keeping non-sentinel firmware getters; the proposed local mechanism fix respects that constraint. T13h correctly refines T13d `decision-run3.md`, “Where it stopped,” which described every orphan as a firmware getter. Its replacement classification must also preserve the explicit substitutions required by `brief.md` §1, question 4. No other contradiction found.

6. **Alternative explanations** not excluded by the evidence:

   - Last-sample-to-next-settle gaps can include the preceding settle’s trailing idle, as well as the next key delivery. The records do not provide exact operation-boundary markers for a complete split.
   - Complete returns in this run do not establish that return-hook collisions cannot occur in another run.
   - The unnamed residual stub functions remain unidentified. Their null-return attribution is a source-based inference; no new observer independently watched those `finish` calls.

7. **Scope and safety:** No prohibited write or changed hook answer was found in the diagnosis scripts. Writes target `work/`; overlay changes occur only in memory for static decoding. No new firmware image, hardware recommendation or acceptance decision was produced. The supplied isolation audit reports zero violations and zero allowed changes; the audit also records pre-existing OM-Emu modifications. Zero emulator observation processes is within the limit of four. This review made no file changes.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Correct the orphan partition throughout: **40,305 direct-getter records + 34 explicit substitutions + 23,628 unrelated shared-`finish` records = 63,967**. Preserve and categorize the 34 substitutions. Likewise, distinguish the six explicit window substitutions from stub finishes.
   2. Replace “one-shot filled every direct getter return” with the observed split: **41,406 pending-return records and 69 known-return `finish` records**. Keep the proposed fix’s local recording on every getter `finish` path.
   3. Label causal null attribution and advancing-step attribution `INFERRED`, supported by the cited static source. Retain `OBSERVED-EMU` for counts and record fields.
   4. Complete Option B’s limitations: as written, it also stops detecting out-of-window null returns and excludes substitution records whose enclosing MDR does not immediately follow a getter call. Either retain null checking for every genuine window getter/substitution record or explicitly identify this option as failing that intent. Preserve existing instrumentation-error and invalid-sample checks.
   5. Correct the operation-time explanation. For example, the lone e6–e7 gap row at `9010722800` falls within e6’s possible trailing idle; the final orphan at `12046996040` is after e11’s last sample at `12030313220`. Describe the table as sample-bounded intervals and avoid assigning every gap row exclusively to key delivery.
   6. Correct `analysis.json`’s substitution summary: `substAll.inWindow` is incorrectly 0 and `substAll.window` is null because `analyze-refresh.mjs:544` increments an uninitialized property. The window count is six. Clearly mark the stock-image classifications and preliminary cause heuristics as superseded wherever retained.

   Optional improvements: add explicit event provenance to future recorder rows so call-target decoding is unnecessary for separating getter entries, known getter returns, substitutions and unrelated stub finishes.