# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). v20 is ready for the seven-process emulator run through `launch_v20.mjs` with the verified freeze. The run needs a v20 command list because `brief.md` §2 still lists the v19 launcher, freeze pin, and run-4 tags.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely. Reviewed `brief.md`, the v20 section of `work/result.md`, the evidence manifest, and the previous review. Compared all ten v20 modules with their predecessors. Checked the run-4 decision against the retained identity failure records, and checked T8c’s accepted Initialization finding against `observe_q2b.mjs` lines 190–231 and the `q2b.jsonl` menu trace. Traced the new operation through the gate, real adapter, and `MenuWalk`.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **209/209 MATCH**, and current outputs **1,332/1,332 MATCH**, including byte counts where supplied. The three archived run-4 records used in this review also **MATCH**. The remaining 11,499 superseded output entries were outside this recheck.
   - Brief, result, and freeze digests **MATCH** the manifest. All **635/635** freeze entries and **7/7** capture exit digests **MATCH**. The freeze digest **MATCHES** the external pin `e969f4f190293c1555efc3ba263ba1621f1bbf66e4e88b099e2bbd6b5c1e226a`.
   - Development and final test fingerprints **209/209 MATCH** each. Retained v19 sources **199/199 MATCH**, including the hook, persistence relations, and `expect_v3`.
   - T8c’s `observe_q2b.mjs` and `q2b.jsonl` both **MATCH** their research manifest hashes and byte counts.

4. **Claim-by-claim:**

   1. **Reset entry — CONFIRMED.** Run 4 passed `pao-rs-seek` and failed at `pao-rs-row` after 763 completed operations. T8c’s trace shows `Initialize All Settings` on the page opened by committing `Reset/Initialize Settings`. `plan_v9` adds that commit between the seek and the child-row walk. The real adapter resolves the prefix to the displayed row text, and `MenuWalk.to` moves the cursor to that row and presses OK. The gate then idles for 500 ms, matching T8c’s explicit wait after entry. Only `p-a-open` uses this sequence. `resetCells` and `unset` are unchanged.
   2. **Nested fake menu — CONFIRMED for the missing-entry defect.** `fake_v12` hides `Initialize All Settings` until the parent walk sets `rsOpen`. `home` clears the page state. The regression test drives the actual fake adapter and gate through the same `p-a-open` prefix twice. The complete prefix reaches `pao-rs-yes`. Removing only `pao-rs-enter` produces the run-4 no-match error at the child walk.
   3. **Version cascade — CONFIRMED.** `launch_v20` selects `run_v20` and binds `plan_v9`. The child selects `exec_v14` and the correct adapter for its mode. The inventory requires the v20 modules and rejects the superseded real-path dependencies. The accepted-session operation lists and the T13d run-4 comparator are unchanged.
   4. **Validation — CONFIRMED for the retained records.** Both test records show 101/101 passes, including the new order, missing-entry, and inventory checks. All seven fake launches show `ok:true`, `valid:false`, and zero failed relations. Identity records 1,311 operations and 3,373 relations, and persist records 1,022 operations and 2,039 relations. The other five plans retain their counts. The attempted real proof was refused with `identity mode fake != real`.

5. **Contradictions with established findings:** None. The new sequence agrees with T8c’s **Accepted — Initialization** finding and preserves the reset checks in design v5 §4.

6. **Alternative explanations** not excluded by the evidence. Run 4’s seek record does not identify which text matched its broad pattern. The fake verifies the parent-page prerequisite. Real cursor recognition, page timing, and post-reset state in `p-a-open` remain open until the emulator run.

7. **Scope and safety:** The review was read-only. No tests, launcher, emulator, or Ghidra were run. I found no writes outside `work/`, unapproved OM-Emu changes, image construction, or hardware recommendations in the v20 changes and records.

8. **Required corrections** (numbered, minimal) and **optional improvements**. No code corrections are required. For the run-only handoff, issue the seven `launch_v20.mjs` commands with fresh run-5 tags and freeze pin `e969f4f190293c1555efc3ba263ba1621f1bbf66e4e88b099e2bbd6b5c1e226a`. An optional improvement is to use the same parent-row pattern for the seek and entry, so a seek success identifies the row the next operation will commit.