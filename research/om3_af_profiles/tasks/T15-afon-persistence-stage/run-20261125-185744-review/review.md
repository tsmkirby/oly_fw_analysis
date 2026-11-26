# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   V16 is **not ready** for the seven-process run through `launch_v16`. The explicit MODE-clear path bypasses the restore and lets B’s next entry replace the stock snapshot with seeded values.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the manifest and `templates/review.md`.

   Read the run-2 decision, T15c decision, previous v15 review, design v5, binding design amendments and offset-4 owner decision. Inspected all twelve v16 modules against their predecessors, the controlled lab and tests, retained validation records, freeze, fixtures, authenticated run-4 inputs, regression comparator, and OM-Emu’s NVRAM host/document implementation. Independently read T15c’s seven v14 `zcand` entry records.

   No task script, test, emulator or Ghidra process was run. No files were written. `work/superseded-*` was not accessed.

3. **Hash verification:** Recomputed these entries in `work/evidence-manifest.json`, checking lengths where supplied:

   - Inputs: **426/426 MATCH**.
   - Sources: **167/167 MATCH**.
   - Accessible outputs: **1,248/1,248 MATCH**.
   - Remaining **4,755 output entries were not recomputed** because their paths are under prohibited `work/superseded-*` directories.
   - Brief and result digests: **MATCH**.
   - Freeze entries: **593/593 MATCH**, including lengths.
   - Freeze digest: **MATCH** to external pin `68fb5654951b88d0a931ee391f99a02acdb5adff5174701dd184548987faff25`.
   - Final-test source fingerprints: **167/167 MATCH**.
   - Run-4 manifest: **MATCH** to its pin; all **16 regression inputs MATCH** their recorded hashes and lengths.

4. **Claim-by-claim:**

   1. **Hook seed and restore — CONFIRMED locally; WRONG as a complete lifecycle guarantee.** `noteEntry` snapshots before `seedWork`, and both hooked setter paths call it before passing into native code. Positions map correctly to banks 0, 2 and 4; unset positions are skipped. Carry preserves distinct values for 163 and 240. Both aliases are written. `restoreWork` records carry before restoring exactly five cells, and its sole call is in `leave`, before deferred persistence.

      However, `custom-flag-clear` uses the raw `mode` delivery. [real_v13.mjs](/C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v13.mjs:295) calls `writeMode` directly, bypassing `leave`. The seeded working-copy values therefore remain after MODE becomes 0. At B’s following `pbs-exit-enter`, `enter` discards the outstanding snapshot at [afon_hooks_v12.mjs](/C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/afon_hooks_v12.mjs:607), and `noteEntry` snapshots those seeded values as stock.

      With the accepted B state, these include position 58 instead of stock 526 and carried zones 1 instead of stock 2. The final ordinary exit restores that contaminated snapshot. This is a static failure path; its emulator outcome was not executed here.

      **Rest-of-hook check — DONE; CONFIRMED.** The diff from v11 contains only the declared seed, carry, five-cell restore and explanatory changes.

   2. **B’s store comparison — CONFIRMED structurally; incomplete validation.** `plan_v6` invokes the existing full M/E comparison against `p-k2-save`, using `pbs-presave`. Its checks remain strict: equal E, equal M length, one located image, only checksum/generation/profile differences, and a nonempty profile difference.

      K2 is the intended stock oracle. B may legitimately have different checksum bytes and bank generation from its additional dirtying/saves; those allowances already exist. B’s seeded working-copy values are temporary editor state, not legitimate additional saved differences. The lifecycle defect above must be fixed rather than widening the comparison mask.

   3. **Cascade — DONE; CONFIRMED.** Imports, launcher entry, freeze generation and required/forbidden module lists consistently select v16. Other production-module differences are version references and descriptions.

   Validation claims:

   - **Measured-entry reproduction — SUPPORTED-NOT-INDEPENDENT for actual execution; CONFIRMED as the intended mapping.** T15c’s entry records support the position-bank mapping and the distinct zone carry, including the z5 lag. The code implements that rule. They do not validate the new exit lifecycle.
   - **86/86 tests — SUPPORTED-NOT-INDEPENDENT.** Retained `p-final` reports 86 passes and zero failures, with matching source fingerprints.
   - **Real-module tests and negative cases — CONFIRMED, static.** The lab imports actual v12, exercises registered hooks, checks both aliases, distinct bank values, carry, repeated exits and unset-position skipping. Setter-fault, named-cell corruption, invalid-domain and callback-depth cases invoke actual hook code. The new tests omit raw MODE-clear followed by re-entry.
   - **Fake launches — CONFIRMED from retained records.** All seven have `ok:true`, `valid:false`, expected operation counts and zero failed relations. Identity evaluates 3,372 relations; persist evaluates 2,038. Fake mode cannot validate the working-copy lifecycle.
   - **Fake identity refusal — CONFIRMED.** Real proof records `identity mode fake != real`.
   - **Historical numbered findings and reports — SUPPORTED-NOT-INDEPENDENT in this review.** Prohibited superseded artifacts were not re-audited.

5. **Contradictions with established findings:** The raw MODE-clear path defeats T15c decision, **“The fix decided”**, which requires editor working-copy state to return to its pre-entry snapshot. It also undermines **“Validation required of the run”**: B’s changed-zone store can retain seeded stock-cell differences.

   The ordinary `leave` implementation otherwise follows the decision.

6. **Alternative explanations** not excluded by the evidence.

   Additional firmware activity could change the eventual saved values; no v16 emulator run establishes them. That uncertainty does not remove the statically demonstrated snapshot loss.

   The run-4 regression compares captured states, observations, late-return rows and refresh files. It does not compare the complete working copy, transient memory changes or the new seed/restore behavior rows. Consequently, it could miss this leak in accepted `zcand`, and it provides no saved-NVRAM regression for those nine sessions.

7. **Scope and safety:** This review made no writes. Inspected changes remain emulator-only. No new installable-image construction, hardware recommendation or unapproved OM-Emu modification was identified in the v16 delta.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Handle explicit MODE-clear as an editor lifecycle transition through the hook’s cleanup. Preserve the original stock snapshot, record carry and restore all five cells before another entry can replace that snapshot. Retain the decided store ordering and strict K2 comparison.
   2. Add a controlled test using actual v12 for B’s sequence: entry with nonstock mirror/carry, raw MODE-clear, subsequent entry, ordinary exit and store. Check both aliases return to the original stock values and that leaked stock-cell differences fail the comparator. Regenerate validation records, freeze and manifest after correction.

   Optional improvements:

   1. Use distinct pre-entry stock values in restore tests.
   2. Fail explicitly on unsuccessful alias writes instead of only recording their failure.