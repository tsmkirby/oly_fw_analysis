# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   All three previous required corrections are DONE. The code is ready for the six-process run-only stage. Real display acceptance remains dependent on that run.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely, then `brief.md`, `templates/review.md`, `work/result.md`, the manifest, and `audit/previous-review.md`.

   Inspected the six new versioned modules, their predecessor differences, accepted getter hook and refresh recorder, relevant reused modules, freeze, retained test records, fingerprints, fake completions, and refusal evidence.

   Consulted the contextual T13 reviews, T13b decision and promoted README, T13c decision, and T13c result/review findings concerning passive composition, diagnostics, sentinel classification, and advancing reads. Independently inspected the corresponding OM-Emu compositor, diagnostic, debugger-read, observer, hook, and native-call implementations.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[69]`: each **MATCH**.
   - `outputs[0]` through `outputs[480]`: each **MATCH**.
   - `brief_sha256`, `result_sha256`, and `freeze_sha256`: each **MATCH**.

   All **959 manifest file entries** match their hashes and declared byte lengths where supplied. All **478 frozen files** match; each of the four frozen directories contains exactly its listed files.

   External freeze digest **MATCH**:

   `8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac`

   All **58 declared reused files** match T13. All **70 test-source fingerprints** match submitted files and retained scratch copies. Both fixture fingerprints match; both final test-result copies are identical. The six retained v6 modules match the preserved v6 manifest.

4. **Claim-by-claim:**

   - **v7 correction 1 — DONE / CONFIRMED:** `real_v5.mjs:173–189` forwards trailing registration arguments through both wrappers. The regression at `test_v7.mjs:897–900` uses actual `MenuLab.prototype.observe`, checking its default pass flag and the recorder entry observer’s flag. Diagnostic totals are restored in `finally`.

   - **v7 correction 2 — DONE / CONFIRMED:** `test_v7.mjs:841–948` runs unchanged `afon_hooks_v7.installCombined` and `refresh_v4.installRefresh` in a controlled simulator. It checks sentinel passthrough and mirror answers, internal `refresh()` reads without records or sentinel return hooks, firmware return completion, and firmware recording during an assertion read. The actual recorder opens a window, receives one entry-time passive sample, records a completed getter, closes through its return hook, and reports no problems.

     This verifies controlled adapter/hook integration. It does not reproduce OM-Emu’s advancing screen implementation. The separate mutation-run claim is **SUPPORTED-NOT-INDEPENDENT**; its failure record was not retained.

   - **v7 correction 3 — DONE / CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** version references, preserved v6 sources, fingerprints, freeze, and manifest are consistent. Retained records report **51/51 PASS**. Six fake launches report `ok:true`, `valid:false`; the real proof using fake identity is refused with `identity mode fake != real`. These executions were not repeated.

   - **Item 1 — CONFIRMED:** task history, previous rejection reasons, accepted preparation changes, and emulator-only scope agree with the contextual records.

   - **Item 2.1 — CONFIRMED:** the sampler calls device `tables()` and the selected compositor, followed by debugger reads and host pixel analysis. It does not advance execution. Nonzero status or new errors other than `PAL_UNWRITTEN` invalidate the sample; invalid in-window samples fail the recorder check.

   - **Item 2.2 — CONFIRMED:** entry-time sentinel handling precedes recording and return-hook installation. Sentinel calls retain the accepted answer paths. Non-sentinel firmware entries remain eligible during advancing reads; assertion handling changes category without globally disabling recording.

   - **Items 2.3–2.4 — CONFIRMED as static behavior preservation:** the correction changes display wrappers and diagnostic restoration. Core construction, plans, payloads, waits, and hook selection retain the reviewed behavior. Display setup retains the 250/150 ms waits and post-plant/post-seed installation.

   - **Item 3 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** current records support identity **436 operations / 1862 relations**, proof **324 reproduced**, and display counts **30/30/29/23**. The retained v6 narrative contains stale version/count wording; the v7 correction section supplies the current figures.

   - **Item 4 — CONFIRMED:** real compositor output and display behavior remain unproved. Persistent diagnostic/cache mutations and the carried timing/reference qualifications remain relevant.

   - **Item 5 — CONFIRMED as workflow:** use `launch_v7.mjs` with the supplied digest for identity, proof, and the four display processes, stopping at the first failure.

5. **Contradictions with established findings:** none in the corrected implementation.

   It agrees with T13c decision’s accepted findings 1–4 and resolves `audit/previous-review.md` §8’s three required corrections. The historical narrative qualifications above do not change executable behavior.

6. **Alternative explanations** not excluded by the evidence.

   Controlled and fake success cannot establish real display timing, compositor validity, process determinism, or complete resolution of the historical trap. Passive and boundary samples may differ when advancement changes consumed state, including palettes and their written flags. Restoring totals does not undo diagnostic rings, persistent note suppression, or caches.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker, OM-Emu, Ghidra, Java, or Node process.

   Reviewed output destinations remain under `work/`. No new installable-image construction, hardware recommendation, or unapproved emulator change was identified. Inherited image construction remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none.

   Optional improvements: make the retained v6 narrative explicitly historical, particularly its freeze count and version references; retain mutation-check evidence; add explicit `pass:false` forwarding and compositor-exception restoration cases; persist `invalidSamples` and `harnessGetters` in refresh JSONL.