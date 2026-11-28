# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS (**ACCEPT-CODE-WITH-CHANGES**). v21 implements the owner’s profile-retention decision. Before the seven-process run, tighten the positive reset witness and issue the updated run-only brief.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely, then reviewed `brief.md`, the v21 section of `work/result.md`, the evidence manifest, and the previous review. Compared all eleven v21 modules with their v20 predecessors. Checked the run-5 decision, the T15e candidate reset trace, the T15f stock reset and no-reset checkpoints, the owner decision, T8c’s 1,500 ms wait, and `work/design_v5.md` §§4 and 5.1–5.3. Inspected the retained test, scratch, and launcher records.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **220/220 MATCH**, and current outputs **1,966/1,966 MATCH**, including byte counts where supplied. The 13,002 superseded output entries were outside this recheck.
   - Brief, result, and freeze hashes **MATCH** the manifest. All **646/646** freeze entries and **7/7** capture exit hashes **MATCH**. The freeze **MATCHES** the external pin `8703dc1351ca7024ae46ef2d26fa350b62cff15746eead79d1ddc8207f66bafd`.
   - Retained v20 sources **209/209 MATCH**, including `afon_hooks_v13.mjs` and `expect_v3.mjs`. `n-dev3` and `u-final` source fingerprints each **220/220 MATCH** current sources. `n-dev2` is **219/220 MATCH** against current sources. Its `test_v22.mjs` fingerprint **MATCHES** its retained scratch copy, which predates the explicit post-reset press assertion.
   - Both T11 test fixture hashes and all four T15f checkpoint-file hashes **MATCH** their recorded digests.

4. **Claim-by-claim:**

   1. **Reset plan — CONFIRMED.** `pao-rs-yes` waits 1,500 ms. `pao-rs-back` checks the cells and mirror against `pao-rs-home`. The post-reset press uses the independently judged `pas-l-af-down` target. `p-a-reopen` boots from `p-a-open`’s NVRAM, checks the full decoded mirror against `pas-presave`, and checks the same landscape target. The plan diff shows no weakening outside the reset decision.
   2. **`resetKept` — OVERSTATED.** The two references are captured states. The retained fake identity shows fresh `2`, pre-reset `5`, and post-reset `2`, with all 16 cells and the 71-byte mirror preserved. The real candidate values remain to be measured. The relation establishes a witness change since `pao-rs-home`, which precedes menu entry and navigation. If the witness reaches its fresh value during that navigation and `Yes` does nothing, all four checks can pass. The gate already captures the state immediately before dispatching the `Yes` walk.
   3. **Fake reset — CONFIRMED.** The toy keeps the cells, mirror, and half-press slots and restores `work[163]` to `2`, consistent with the settings it models from T15e and T15f. The zeroing fault fails on `cells`. The no-op fault leaves `5` and fails on `reset`. The launcher refuses fake identity as input to a real proof.
   4. **Version cascade — CONFIRMED.** `launch_v21` binds `plan_v10` and selects `run_v21`. The child and exit checker select the v21 modules for their respective modes. The real adapter’s only functional change is the gate import. The claimed generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   5. **Validation — CONFIRMED for the retained records.** The four new tests exercise the production plan and relation, the actual fake adapter through the identity executor, and the parent’s module policy. The final record shows 105/105 passes. All seven fake launches report `ok:true`, `valid:false`, and zero failed relations. Identity records 1,311 operations and 3,377 relations, persist records 1,022 and 2,043, and proof records 324 operations.

5. **Contradictions with established findings:** None against the current decisions. The T15f owner decision supersedes design v5 §4’s reset-zero requirement and §5.3’s no-profile expectations for the post-reset press and `p-a-reopen`. The corrupt-record fallback remains consistent with §5.3.

6. **Alternative explanations** not excluded by the evidence. A witness change during menu navigation could satisfy the current relation even if confirmation does nothing. The fake establishes a non-vacuous transition on its modeled path. The real run still needs to establish the candidate’s pre-confirmation and fresh witness values, its post-reset landscape target, and its seeded reload.

7. **Scope and safety:** The review was read-only. No tests, launcher, emulator, or Ghidra were run. The isolation audit lists zero violations. I found no out-of-scope writes, unapproved OM-Emu changes, image construction, or hardware recommendations in the v21 changes and records.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   1. Keep `pao-rs-home` as the profile preservation baseline. In `resetKept`, require the witness captured immediately before the `Yes` walk to differ from `pfr-load`, then require the post-walk witness to equal `pfr-load`. Add a negative case where navigation restores the witness and confirmation does nothing. Refresh the validation records and freeze.
   2. Issue a run-6 brief with the seven authorized launcher commands, fresh tags, and the verified replacement freeze pin. The current `brief.md` §2 still authorizes `launch_v20` with run-5 tags and the v20 pin.

   Optional improvement. Require both preservation snapshots to contain all 16 cells and a 71-byte mirror explicitly, so absent values cannot compare equal.