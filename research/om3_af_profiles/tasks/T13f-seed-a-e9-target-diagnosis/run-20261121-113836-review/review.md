# T13f review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, the trace, manifest, and both work scripts. Independently checked T13d run-2 decision and report, operation/session records, accepted harness sources, T9d decision and result (§§6–12), seed observer/library/records, display note, T12 `display_v5.mjs`, T14 field table/call graph/listings, and T9’s positioner discussion.

3. **Hash verification:** Recomputed every manifest entry: **33 MATCH, zero MISMATCH**. Below, paths are relative to these prefixes:

   - `D` = `ref/tasks/T13d-display-proof/run-20261121-104914/work`
   - `N` = `ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work`
   - `F` = `ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work`

   Each entry recomputed:

   - MATCH — `ref/tasks/T13d-display-proof/decision-run2.md`
   - MATCH — `D/out/t13d2-identity/log.jsonl`
   - MATCH — `D/out/t13d2-identity/session-disp-seed-a.jsonl`
   - MATCH — `ref/tasks/T9d-afon-display-size-inputs/decision.md`
   - MATCH — `N/out/obs-seed-a.jsonl`
   - MATCH — `N/out/display.md`
   - MATCH — `N/scripts/lib_valid_t9d.mjs`
   - MATCH — `N/scripts/obs_seed_t9d.mjs`
   - MATCH — `brief.md`
   - MATCH — `TASK.md`
   - MATCH — `templates/result.md`
   - MATCH — `D/harness/afon_hooks_v7.mjs`
   - MATCH — `D/harness/relations_v2.mjs`
   - MATCH — `D/harness/plan_v2.mjs`
   - MATCH — `D/harness/predicates_v3.mjs`
   - MATCH — `D/harness/exec_v3.mjs`
   - MATCH — `D/harness/real_v7.mjs`
   - MATCH — `D/harness/gate_v3.mjs`
   - MATCH — `D/harness/state_v1.mjs`
   - MATCH — `D/harness/refresh_v4.mjs`
   - MATCH — `D/harness/session_v2.mjs`
   - MATCH — `ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/zone-table.md`
   - MATCH — `ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/call-graph.md`
   - MATCH — `F/out/listings/record-copy.txt`
   - MATCH — `F/out/listings/priority-side.txt`
   - MATCH — `F/out/scan-t14.json`
   - MATCH — `ref/analysis/button-af/readiness/t12-afon-harness-completion/harness/display_v5.mjs`
   - MATCH — `ref/tasks/T9-afon-target-display/run-20261119-122049/work/out/display.md`
   - MATCH — `work/result.md`
   - MATCH — `work/out/e8-e9-trace.md`
   - MATCH — `work/scripts/extract-e8-e9.mjs`
   - MATCH — `work/out/extract-e8-e9.json`
   - MATCH — `work/scripts/write-manifest.mjs`

   The manifest’s separate `brief_sha256` also matches. Both decoded input binaries match the hashes recorded in the research baseline.

4. **Claim-by-claim:** Numbering below refers to `result.md` §6.

   - **1 — CONFIRMED.** `D/out/t13d2-identity/log.jsonl:354–355` records exactly the stated owner, target, half-buffer and frame values. Only target indices 4 and 6 differ.
   - **2 — CONFIRMED.** Session rows 30, 32 and 34 are the three writer emissions; row 35 is e9’s late return. The sole failing relation is the target comparison.
   - **3 — CONFIRMED.** Hook lines 430–469 and 493–499 implement the described writer operation; predicate lines 6–7 require entry into owner 2. Minor ordering detail: the half buffer is restored before the produced bytes are copied to the consumer.
   - **4 — CONFIRMED as INFERRED.** The source and archived emissions support assigning the three writer products to e2, e5 and e8, and excluding `applyWriter` on e9. Endpoint ownership alone would not establish every intermediate owner transition.
   - **5 — CONFIRMED.** The T14 field table and `record-copy.txt:9–25` support the field names and copy widths. These are archived static findings, not a newly executed e9 path.
   - **6 — CONFIRMED.** The byte comparison is correct. A single unchanged whole-buffer copy cannot explain the final consumer record by itself.
   - **7 — CONFIRMED.** The setup and three substitution windows are present at the cited source locations and would answer 3 for this seed’s two dimension cells. Their execution on individual e9 calls remains unobserved.
   - **8 — OVERSTATED.** The final 1s equal the planted live values and half-buffer values; their provenance is unknown. No archived getter/store trace proves that a live getter supplied them.
   - **9 — CONFIRMED, with label correction.** `after.readBank == 0` is `OBSERVED-EMU`; the note-selection implementation is `STATIC`; concluding that zone/position notes were produced is `INFERRED`. Those notes do not establish dimension-getter coverage.
   - **10 — CONFIRMED.** The refresh file is absent. Executor line 170 throws before the dump at lines 181–194. Neither operation row contains a getter list.
   - **11 — CONFIRMED.** T9d rows 11–12 directly record e8/e9 targets as `SMALL`. Observer line 88 reads the target from memory; it is not merely an expected literal or a frame-derived target.
   - **12 — CONFIRMED, with label correction.** No T9d seed-a target is `WRITER_A`. T12 `display_v5.mjs:53,79` contains the later combined-hook literal. Its presence there is `STATIC`; calling it the first introduction would require broader provenance evidence.
   - **13 — CONFIRMED.** Relations lines 19–20, 295 and 309 require `WRITER_A` and attribute it to T9d.
   - **14 — CONFIRMED.** The two recorded frame signatures, boxes and counts match; they also match T9d’s Small mark geometry.
   - **15 — SUPPORTED-NOT-INDEPENDENT.** The archived display note supports the mode constants and field distinction; the T9 positioner note supports its independence from the consumer record. No new firmware execution or listing-to-image validation was performed.
   - **16 — CONFIRMED as a bounded INFERRED claim.** The captured e9 frame is unchanged. This does not prove that the changed fields have no effect on other consumers or later frames.
   - **17 — CONFIRMED in its narrow scope.** Classification **(a)** is supported for the harness relation’s false T9d attribution. It does not identify the instruction that changed the bytes or settle the intended combined-hook persistence requirement.

5. **Contradictions with established findings:** None in the central T9d comparison. T9d’s decision, “Accepted” and “Coordinator ruling (scope),” supports the frame result while retaining seeded getter coverage as unresolved. The missing getter records must therefore remain explicit.

   The proposed blanket `SMALL` expectation conflicts with this run’s e2/e5/e8 writer after-states (`D/out/t13d2-identity/log.jsonl:348,351,354`), all of which contain `WRITER_A`. It would introduce earlier failures unless the contract or implementation also changes.

6. **Alternative explanations:** The records do not exclude a partial store, a whole-record copy followed by restoration of other fields, multiple intermediate writes, or a path using cached values without a fresh dimension getter. Thus the trace accounts for the retained rows, but cannot certify that no target writes were missed. Absence of an `applyWriter` emission excludes that routine on e9; it does not exclude all firmware or injected-code stores.

7. **Scope and safety:** This review performed reads and hash computations only. The diagnosis scripts read archived data and write their outputs under `work/`; no emulator, harness, Ghidra or Java execution appears in them. No image construction or hardware recommendation is proposed. `audit/om-emu.diff` records existing checkout modifications; the reviewed diagnosis scripts contain no checkout edits.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Change finding 8 to “the final values equal the live and half-buffer values; their source is untraced.” Explicitly describe the trace as the complete retained event inventory, with unknown intervening target writes and getter calls.
   2. Revise §11 to address the incompatible expectations before recommending a global literal replacement. Correct the false T9d attribution now; have the owner resolve whether combined-hook owner-2 states must reproduce T9d’s `SMALL` record or preserve mirror-fed writer dimensions. Replacing every owner-2 expectation with `SMALL` alone contradicts e2/e5/e8.
   3. Separate the mixed evidence labels in findings 9 and 12. Describe T12 as the located source of `WRITER_A`, without asserting first introduction.

   Optional improvements: correct finding 3’s restoration/copy order and distinguish the established relation defect from the unresolved byte-writing mechanism.