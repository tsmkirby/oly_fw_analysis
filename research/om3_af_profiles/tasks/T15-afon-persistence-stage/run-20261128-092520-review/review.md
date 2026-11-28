# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). Both required corrections are DONE. I found no new defect in v19. It is ready for the seven-process run through `launch_v19.mjs` with the verified v19 freeze. `brief.md` §2 still lists the previous `launch_v17` run and its freeze pin. The v19 run needs its own command list.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, the v19 section of `work/result.md`, the evidence manifest, and `audit/previous-review.md`. Reviewed all eight v19 modules against their v18 predecessors. Checked design v5 §§4–7, the binding design amendments, the run-3 failure, and T15d findings 1–6 against the retained stock and loaded-profile traces and the getter disassembly.

3. **Hash verification:**

   - Manifest inputs **426/426 MATCH**, sources **199/199 MATCH**, and in-scope outputs **1,312/1,312 MATCH**, including byte counts where supplied. Excluded **10,022** superseded output entries under `brief.md`.
   - Brief, result, and freeze digests **MATCH** the manifest. All **625/625** freeze entries and **7/7** capture exit digests **MATCH**. The freeze digest **MATCHES** the external pin `9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6`.
   - Development and final test fingerprints **199/199 MATCH** each. `afon_hooks_v13.mjs` also **MATCHES** the accepted v17 digest.

4. **Claim-by-claim:**

   1. **Full-width witness — CONFIRMED, DONE.** `real_v16.mjs:150` and `afon_hooks_v13.mjs:145–151` save the same simulator registers, call the same mapped `GETTER` with `{ d0: key, d1: index, a0: 0 }`, pass the same two `null` arguments and 200,000 budget, and restore registers in `finally`. The return conversion is the only difference. `>>> 0` retains all 32 bits as an unsigned value, while `& 0xffff` retains the low 16. Only the persistence capture uses the full-width path for `0x8b54[163]`. The new test passes `0x00010005` through the real capture helper with a stubbed firmware call, and the actual slot relation rejects 65,541 and accepts 5.
   2. **Sealed reproduction — CONFIRMED, DONE.** `expect_v3.mjs` compares `work` in both the before and after states whenever either row carries it. `exec_v13.mjs` applies the comparison at every reproduced operation. The new test rejects both a changed value and a missing field without relying on a literal C1 check. The `persist` plan exercises this field. The `proof` plan contains only core sessions, whose states omit it.
   3. **Version cascade — CONFIRMED.** The launcher selects `run_v19`, which selects `exec_v13` and `real_v16` on the real path. The inventory requires `expect_v3` and rejects the superseded modules in real mode. The run-4 comparator is unchanged.
   4. **Validation — CONFIRMED for the retained records.** Both test records report 98/98. All seven fake launches report `ok:true`, `valid:false`, and zero failed relations. Identity records 1,310 operations and 3,372 relations. Persist records 1,021 operations and 2,038 relations. The real proof attempt was refused with `identity mode fake != real`. The tests and launches were reviewed from their saved records.

5. **Contradictions with established findings:** None. The full-width read agrees with the four-byte access in the T15d traces and the load into `D0` at `0x60063a58`. T15d findings 4–5 supersede the original witness in design v5 §4.

6. **Alternative explanations** not excluded by the evidence. T15d measured the 5 → 10 → 5 sequence on stock and with a loaded profile. It did not exercise the full `p-a-open` prefix. The retained unit tests and fake runs leave real-run reproducibility and transient changes between checkpoints unverified.

7. **Scope and safety:** The review was read-only. No tests, launcher, emulator, or Ghidra were run. The reviewed v19 changes keep their generated files under `work/`. I found no new image construction, unapproved OM-Emu changes, or hardware recommendations.

8. **Required corrections** (numbered, minimal) and **optional improvements**. None.