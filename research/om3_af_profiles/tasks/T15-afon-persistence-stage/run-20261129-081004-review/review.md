# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). v26 is ready for run 9 under the seven-process `launch_v26` brief. The real emulator run remains the verification of the live restore, the saved bytes, and the B reopen.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely. Reviewed the workspace run-8 brief, research run-9 brief §§0–3, the v26 section of `work/result.md`, the manifest, both freezes, the launch records, and test scratch. Compared all ten v26 files with their v25 predecessors. Checked the previous review, the v25 amendment, `decision-run8.md`, the archived run-8 report, log, and three save documents, `design_v5.md` §§5.1–5.4, and the T8b live-cell map.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **274/274 MATCH**, and current output, scratch, and freeze entries **1,566/1,566 MATCH**, including byte counts where listed.
   - Workspace brief, result, and freeze **3/3 MATCH** the manifest. Freeze entries **700/700 MATCH** and capture exit records **7/7 MATCH**. The freeze **MATCHES** the external pin `662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757`.
   - The archived v25 freeze **MATCHES** its external pin. All **690/690** shared freeze entries retain their hashes and byte counts. The v26 freeze adds exactly the ten listed files.
   - The run-8 log and three save documents **4/4 MATCH** the archived run-8 manifest. The other superseded output entries were outside this recheck.
   - `n-dev10` and `u-final` each have **274/274 MATCH** against current source fingerprints and **2/2 MATCH** for the T11 fixture inputs.

4. **Claim-by-claim:**

   1. **Run-8 diagnosis — CONFIRMED.** I decoded `M` from the K2, B, and A save documents. The seven extra bytes are exactly `660, 1264, 1265, 2213, 204736, 204737, 232812`. They map to five live cells. K2 and A both hold `0x1df1[0]=1`, `0x5962[0]=526`, `0x84d1[0]=3`, `0x88b2[0]=526`, and `0x99a1[0]=2`. B holds `0, 58, 7, 58, 6` in those cells. `E` is identical and all three `M` lengths match. The log places the eight `pbs-custom-live-*` setters in MODE 0 and shows `pbs-presave` passing. The plan’s live writes explain the observed differences directly. The records support no more likely cause.
   2. **`plan_v15` — CONFIRMED.** Only `p-b-save` gains operations. Eight restores follow `pbs-custom-step-h-back` in the original pair order, then `pbs-live` and `pbs-restored`, immediately before `pbs-sv-menu-down`. Each restore reads its own key and index from `p-k2-save:pk2-presave`. In particular, the `0x5962[0]` restore reads `k5962[0]`, independently of `k88b2[0]`. K2 is the correct source because its unedited shooting settings define the save control. A B-local snapshot would establish B’s starting state and would require a separate equality check against K2. `pbs-live` compares all captured slots and the full size record. In real mode, `pbs-restored` checks the unnamed cells against `encode(fixture B)` and checks the recorded store. The MODE-0 calls take the existing native setter path after the editor exit and do not themselves schedule a profile store. The unchanged save comparison and B reopen check the persisted result.
   3. **`exec_v20` and validation — CONFIRMED.** The new branch reads only the recorded after-state in `persistRec`. Identity and persist both run K2 first. The validator requires a persistence consumer, a persistence source, a named source operation, and source precedence in every plan containing the consumer. Missing state, missing cell data, or a nonnumeric result throws before setter delivery. Existing references without a session still use `zone.states`.
   4. **Version updates — CONFIRMED.** The remaining production changes are version wiring and the corresponding module checks. The launcher pins `plan_v15` and starts `run_v26`. `afon_hooks_v14`, `relations_t15_v9`, the store comparison, and `storedFixture` B are byte-identical to v25. The stated generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   5. **Run-9 brief — CONFIRMED.** Research brief §2 lists exactly seven `launch_v26` commands in order, with `t15r9-*` tags and the verified freeze pin. All six reproductions bind `t15r9-identity`. The workspace copy still lists run 8. The v25 decision explicitly approved the traced AF-area step literals and resolved the previous correction.
   6. **Validation — CONFIRMED for the retained records.** Both test records report 129/129 passes. The five added tests cover the plan diff, four malformed reference cases, executor source equality, adapter and gate import changes, and parent module policy. All seven fake launches report `ok:true`, `valid:false`, and zero relation failures. Identity rises from 1,122 operations and 3,190 relations to 1,132 and 3,203. Persist rises from 833 and 1,856 to 843 and 1,869. Proof and all four display counts match v25. All ten new fake identity rows pass. The fake evaluates `pbs-live` and skips the fixture assertion in `pbs-restored`. The real proof request rejected the fake identity before starting a child.

5. **Contradictions with established findings:** None.

6. **Alternative explanations** not excluded by the evidence. The run-8 log omits full live-cell snapshots, so it cannot attribute each retained byte to a particular native write. In run 9, a native setter could change another working-copy cell or affect later save behavior even if `pbs-live` passes. The final NVRAM comparison checks saved `E` and `M`, and `p-b-open` checks the decoded mirror and the AF-ON target. `pbs-restored` verifies the record’s contents and an existing completed store. A redundant store of identical bytes would pass that check.

7. **Scope and safety:** Read-only inspection and hashing. No tests, launchers, emulator, or Ghidra processes were run. The reviewed v26 changes show no writes outside `work/`, unapproved `om-emu/` changes, image construction, or hardware recommendations.

8. **Required corrections** and **optional improvements**.

   **Required corrections:** None.

   **Optional improvements:** Add an executor test with deliberately different values for `k5962[0]` and `k88b2[0]` in the recorded K2 state. Assert the two delivered values and verify that a missing cell fails before delivery.