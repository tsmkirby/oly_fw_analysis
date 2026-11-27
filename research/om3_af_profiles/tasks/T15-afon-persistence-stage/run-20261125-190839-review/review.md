# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   V17’s hook correction is sound on static inspection. V17 is **not yet ready** for the seven-process `launch_v17` run because required correction 2’s combined lifecycle-and-store test remains incomplete.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, `templates/review.md` and the manifest.

   Checked the previous v16 review, design v5, binding design amendments, run-2 decision, T15b constraints and owner decision, and T15c findings and validation requirements. Inspected all twelve v17 module diffs, the actual hook, controlled lab, new tests, store comparator, relevant plan and adapter paths, regression comparator, NVRAM host/document implementation, and retained validation records.

   No harness, test, emulator or Ghidra process was run. No files were written. Prohibited `work/superseded-*` artifacts were not accessed.

3. **Hash verification:** Recomputed manifest entries, checking lengths where supplied:

   - Inputs: **426/426 MATCH**.
   - Sources: **179/179 MATCH**.
   - Accessible outputs: **1,272/1,272 MATCH**.
   - **6,006 output entries not recomputed:** prohibited `work/superseded-*` paths.
   - Brief and result digests: **MATCH**.
   - Freeze entries: **605/605 MATCH**.
   - Freeze digest: **MATCH** to external pin `91e252b2fdfefe557d4b7291e81ccda8777d777bf8587efb13bbda92883a616e`.
   - Final-test source fingerprints: **179/179 MATCH**.
   - Run-4 manifest: **MATCH** to its pin; all **16 regression inputs MATCH** their recorded hashes and lengths.

4. **Claim-by-claim:**

   1. **Raw MODE-clear correction — DONE; CONFIRMED statically.** `flushWork` preserves the pending snapshot throughout the MODE-clear window. Before re-entry, it records carry, restores exactly the five cells on both aliases, and clears the pending snapshot before `enter` resets entry state. Shutdown also flushes a pending snapshot.

      The custom-live setters and AF-ON press retain the previous window behavior. Ordinary `leave` still restores before deferred persistence. No other snapshot-replacement path was found in the reviewed plans. B’s final ordinary exit precedes its save, and the strict K2 comparison remains unchanged.

      The v13 hook differs from v12 only by the declared cleanup blocks and comments. No additional production defect was identified.

   2. **Required lifecycle-and-store test — NOT DONE in full.** The new test exercises actual `afon_hooks_v13`, distinct stock values, carry, raw MODE-clear, re-entry and ordinary exit. It checks restoration on both aliases.

      However, [test_v17.mjs](/C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/test_v17.mjs:1771) never calls `hooks.load()` or `settle()`. Persistence remains unarmed, so this sequence performs no deferred profile store. The separate comparator test uses constructed M images; it correctly rejects the three injected leaks, but does not complete the requested sequence through store.

      The existing store test exercises actual v13 separately. It does not combine a pending raw-clear snapshot, re-entry, restoration and store.

   Additional validation claims:

   - **Cascade — CONFIRMED.** Imports, launcher entry, freeze generation and parent checks consistently select v17. Other production changes are version references and descriptions.
   - **90/90 tests — SUPPORTED-NOT-INDEPENDENT.** Both retained runs report 90 passes and zero failures; final fingerprints match.
   - **Negative comparator cases — CONFIRMED statically.** Clean synthetic images pass; leaks at offsets 205488, 205796 and 210188 are rejected.
   - **Seven fake launches — CONFIRMED from retained records.** All report `ok:true`, `valid:false`, zero failed relations and the stated operation counts.
   - **Fake identity refusal — CONFIRMED.** The retained refusal reports `identity mode fake != real`.
   - **Historical numbered findings — SUPPORTED-NOT-INDEPENDENT in this review.** Their prohibited superseded evidence was not re-audited.

5. **Contradictions with established findings:** None identified in the production correction. The deferred cleanup preserves the accepted MODE-clear window while addressing the snapshot loss described in the previous review §4. The incomplete test falls short of that review’s required correction 2.

6. **Alternative explanations** not excluded by the evidence.

   Retained test results establish reported execution, not independent re-execution. Fake runs cannot validate native firmware writes or save timing.

   Run-4 regression checks captured states, observations, late-return rows and refresh files. It does not compare the complete working copy, transient changes, new seed/restore behavior rows, or saved NVRAM for the nine accepted sessions.

7. **Scope and safety:** This review made no writes. The inspected delta remains emulator-only. Existing session code constructs emulator overlays; no new installable-image construction, hardware recommendation or unapproved OM-Emu change was identified in the v17 delta.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Complete the actual-v13 B-sequence test through an armed deferred store. Assert restoration precedes the store, both aliases retain original stock values afterwards, the store completes with the expected profile cells, and named cells remain unchanged. Retain the comparator negatives, then regenerate validation records, freeze and manifest.

   Optional improvements:

   1. Exercise pending-snapshot cleanup through the actual shutdown observer.
   2. Make unsuccessful alias writes fail explicitly rather than only recording their failure.