# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   The persistence implementation is substantially sound. V13 is **not ready for `launch_v13`’s seven-process run** until the five corrections below are completed.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, designs v3–v5, the audit decisions, previous review, and `templates/review.md`.

   Inspected the new implementation, accepted harness modules and version diffs; the five named research basis documents; FEATURE-SPEC’s persistence requirement; PROJECT-STATE §6; T10’s `accept_t10h.mjs`; codec v2 and its tests; OM-Emu’s NVRAM implementation; fixtures, freeze, manifest, retained tests, and launch records.

   No task script, test, emulator, or Ghidra process was run. Verification consisted of read-only inspection, hashing, and retained-data comparisons.

3. **Hash verification:** Recomputed every file entry in `work/evidence-manifest.json`:

   - `inputs`: **417/417 MATCH**.
   - `sources`: **130/130 MATCH**.
   - `outputs`: **1,214/1,214 MATCH**.
   - Recorded brief and result digests: **MATCH**.
   - All **547 freeze entries MATCH**, including recorded lengths.
   - Freeze SHA-256 **MATCHES** the external digest: `2f265a1cf6bfd05733a020a77802a4c3bbcba30061c6384cd567f8cc8d8dcf81`.
   - All **109 accepted v12 files MATCH** the archived run-4 harness.
   - All **130 `k-final` source fingerprints MATCH** the current harness.
   - Run-4 manifest **MATCHES** the `references.json` pin; its seven admitted regression files individually **MATCH** their manifest hashes and lengths.
   - Both fixture mirrors **MATCH** their named archived identity rows.

4. **Claim-by-claim:** The numbered result sections and implementation claims have these dispositions.

   - **§1 — CONFIRMED:** The listed new files exist beside unchanged accepted files.
   - **§2.1 — CONFIRMED, static:** Codec v3 preserves v2’s existing fields and domains, adds the four owner-selected fields, and correctly accounts for 156 payload bits, four padding bits, 25 used bytes, and one zero spare byte. Version, CRC, padding, spare-byte, and range failures close to `null`.
   - **§2.2 — CONFIRMED, static:** Hook differences are confined to the persistence additions. Arming requires `load`; unarmed execution performs no persistence getter/setter calls. Storage is deferred from `leave()`, excludes session-end, protects named cells, and rejects encode/readback failures. Store → reload → writer ordering and the reload/writer collision guard are present. The disclosed callback-counter boundary is accurate.
   - **§2.3 — CONFIRMED, static:** Seed copying, ordered document folding, persistence-only fixed clock, capture after teardown, document listing, and reproduction hashes are implemented. The save witness records posted status with scoped HLE substitutions. Actual emulator behavior remains untested.
   - **§2.4 — CONFIRMED with gaps:** The operations follow T10’s procedures, with the stricter reset row and stronger C1 values. Independent target anchors, full-mirror checks, corruption, art comparison, and K2’s restricted M/E comparison are present. Missing assertions are detailed below.
   - **§2.5 — CONFIRMED authentication; OVERSTATED comparison coverage:** The manifest-pin → entry-verification chain plus the freeze is an acceptable replacement for a separate launcher extension. Full operation states, selected log fields, and refresh files are compared. Session timing observations are omitted.
   - **§3 — CONFIRMED:** Fake fixture relations are deliberately unevaluated; fake launches cannot be valid emulator evidence. This exclusion is acceptable.
   - **§4 — SUPPORTED-NOT-INDEPENDENT execution claims:** Retained records report 71/71 tests passing, 5,536 codec round trips, 198,648 rejections, and the stated seven fake operation counts. All seven fake exits have `ok:true`, `valid:false`; the real proof rejects the fake identity. I did not rerun them.
   - **§4, test item 7 — OVERSTATED:** The negative tests cover selected relation kinds, not every kind. The designed seed-fold test and skipped-Recall negative case are absent.
   - **§5 — CONFIRMED scope:** Emulator navigation, witness operation, and B’s added editor keys remain untested. Hardware persistence and the wider FEATURE-SPEC requirement are not established.
   - **§6 — premature:** Proceed only after the required corrections and regenerated verification artifacts.

   Binding amendments:

   1. **DONE:** `profileAPrime` obtains both EXIF 8 position and `current` from `p-k1e-x8`. Projection, canonical mirror, encoded cells, and reopen expectations consistently follow A′.
   2. **DONE, static:** B enters the editor, opens the direct screen with up, reverses that movement with down, and exits with OK down/up. Amendment 2 requires an OK-driven direct exit; it does not forbid these intervening keys. `storedFixture` requires a completed store and fixture encoding before save. Cancellation of the movement remains an emulator acceptance condition.
   3. **DONE:** B reproduces the complete zone sequence after equivalent boot setup, retains zone-reference relations, and checks the frozen 71-byte mirror at `custom-flag-clear`. The `persist` plan includes `zk1e`, so missing reference rows fail.

5. **Contradictions with established findings**:

   - Persistence AF-ON edge assertions omit status/enabled checks required by design v5 §5.2 and T10’s `afon()` procedure.
   - The run-4 comparison omits `settle-late-return` rows explicitly required by design v5 §5.6.
   - The final shooting-screen save checkpoint required by design v5 §4 is absent.
   - C1 preservation is checked only after returning home, despite the “unchanged throughout” requirement in inherited design v4 §4.
   - No contradiction was found with the owner’s codec decision or the accepted storage, bank-mapping, and reset findings.

6. **Alternative explanations** not excluded by the evidence.

   Correct target bytes and owner values could coexist with failed or disabled AF-ON edges and still pass identity relations. Reproduction would then repeat that faulty baseline.

   A changed predicted timing value or missing late-return diagnostic could pass the run-4 comparison. A posted M could satisfy the save witness without navigation ending on the shooting screen. C1 could temporarily alter persistence cells or the mirror and restore them before the sole preservation checkpoint.

   Fake success does not resolve emulator navigation or B’s movement-cancellation uncertainty. The restart model does not establish physical flash durability, C2–C4, settings save/load, external backups, or exhaustive storage-reader safety.

7. **Scope and safety:** This review made no writes. Inspected code constructs emulator overlays in memory and writes evidence under `work/`; no installable image or hardware recommendation was found. No unapproved OM-Emu modification was identified. Historical write activity outside the supplied evidence was not independently established.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Assert AF-ON edge health throughout persistence sessions.** In [relations_t15_v1.mjs](C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/relations_t15_v1.mjs:48), press/release relations check targets and owners but never `edge.status === 0` and `edge.enabled === 1`. Apply these assertions to every persistence AF-ON edge, including B’s zone sequence. Add wrong-status, disabled, and missing-edge negative cases.
   2. **Complete the run-4 observation comparison.** [compareRun4](C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v7.mjs:40) never reads session JSONL files. The accepted identity contains 78 late-return rows across its four display sessions. Authenticate, freeze, and compare those observations, including missing/extra rows and predicted/actual timing fields. Add corresponding negative tests.
   3. **Require the final save screen.** At [saveOps’ final checkpoint](C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/plan_v3.mjs:283), assert `screen === 'shooting'` alongside the fresh posted-M witness. A posted M with the wrong final screen must fail.
   4. **Check C1 preservation after both operations.** Compare cells and the full mirror with the pre-Assign baseline immediately after Assign and immediately after Recall, rather than only at `c1-home`. Add a negative case where Assign changes persistence state and Recall restores it.
   5. **Complete the designed tests and refresh the evidence.** Exercise the actual session fold across M, E, SCPU words, SCPU memory, clock fields, chained inheritance, and teardown saves. Add the skipped-Recall negative case and the adopted omitted-B-prerequisite case. Correct the “each kind” coverage claim or supply its missing cases. Regenerate tests, freeze, manifest, and external freeze pin after changes.

   Optional improvements: Assert B’s store-counter increase specifically across its final editor exit, and test the callback-depth registration wrappers directly in addition to manually setting `cbDepth`.