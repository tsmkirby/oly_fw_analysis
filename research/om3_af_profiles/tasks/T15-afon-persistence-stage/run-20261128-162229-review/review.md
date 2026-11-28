# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). v22 is ready for the seven-process run 6 under the reissued brief.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely. Reviewed the workspace run-5 brief, the research copy of the run-6 brief, the v22 section of `work/result.md`, the evidence manifests, the previous review, and the v21 code decision. Checked the run-5 decision, the T15e and T15f findings, the T15f owner decision, and design v5 §§4 and 5.1–5.3. Compared all eleven v22 modules with their v21 predecessors and inspected the retained test, scratch, and launcher records.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **231/231 MATCH**, and current outputs **1,430/1,430 MATCH**, including byte counts where supplied. The 14,970 superseded output entries were outside this recheck.
   - The workspace brief, result, and freeze **MATCH** the implementation manifest. All **657/657** freeze entries and **7/7** capture exit hashes **MATCH**. The freeze **MATCHES** the external pin `3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659`.
   - Retained v21 sources **220/220 MATCH**, including `afon_hooks_v13.mjs` and `expect_v3.mjs`. Both test runs’ source fingerprints **231/231 MATCH** current sources. Both T11 fixture digests **MATCH**.

4. **Claim-by-claim:**

   1. **Correction 1 — DONE, CONFIRMED.** `pao-rs-row` immediately precedes the `Yes` walk. The executor records its after-state, and `resetKept` requires that witness to differ from `pfr-load` and the post-`Yes` witness to equal it. The preservation baseline remains `pao-rs-home`. Both preservation snapshots must contain 16 cells and a 71-byte mirror. The retained fake identity records fresh `2`, pre-confirmation `5`, and post-confirmation `2`, with the cells and mirror preserved through `pao-rs-back`.
   2. **`resetEarly` — CONFIRMED.** The fake restores the witness during navigation and skips the witness write on `Yes`. The identity executor rejects this at `pao-rs-yes` because the row witness already equals the fresh value. The no-op and zeroing faults also fail at that operation, on the witness and cells respectively.
   3. **Version cascade — CONFIRMED.** The eleven diffs contain the reset correction, its tests, and the corresponding module and policy updates. The existing manifest inputs and sources match v21. The claimed generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   4. **Correction 2 — DONE, CONFIRMED.** The reissued research brief §2 lists exactly seven `launch_v22` commands with `t15r6-*` tags and the verified freeze pin. All six reproduction commands bind `t15r6-identity`. Section 3 calls for reporting `pao-rs-yes`, `pao-rs-back`, `pao-rs-af-down`, and `par-load`. The workspace copy still carries run-5 commands and is due to be refreshed at launch.
   5. **Validation — CONFIRMED for the retained records.** Both test records show 109/109 passes. All seven fake launches report `ok:true`, `valid:false`, and zero failed relations. Identity records 1,311 operations and 3,377 relations. Persist records 1,022 operations and 2,043 relations. The real proof launcher rejects the fake identity.

5. **Contradictions with established findings:** None against the current decisions. The T15f owner decision supersedes the reset-zero and no-profile expectations in design v5 §§4 and 5.3.

6. **Alternative explanations** not excluded by the evidence. A witness change during the `Yes` operation or its 1,500 ms wait establishes the observed transition within that interval. The relation does not identify which firmware handler caused it. Run 6 still needs to establish the real candidate’s witness transition, retained profile, post-reset target, and seeded reload.

7. **Scope and safety:** The review was read-only. No tests, launcher, emulator, or Ghidra were run. The isolation audit records zero violations. I found no out-of-scope writes, unapproved OM-Emu changes, image construction, or hardware recommendations in the v22 changes and records.

8. **Required corrections** (numbered, minimal) and **optional improvements**. None.