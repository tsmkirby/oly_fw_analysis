# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). The v23 correction is **DONE**. v24 is ready for the seven-process run 7 using `launch_v24`.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely. Reviewed the v24 section of `work/result.md`, the manifest, the freeze, the retained test and launch records, and the v23 review and code decision. Compared all ten v24 files with their v23 predecessors. Checked the workspace run-6 brief, the research run-7 brief §§0–3, design v5 §4, the run-6 decision, and the T15g decision.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **252/252 MATCH**, and current outputs and scratch files **1,522/1,522 MATCH**, including byte counts where listed. The 18,072 superseded output entries were outside this recheck.
   - The workspace brief, result, and freeze **3/3 MATCH** the manifest. Freeze files **678/678 MATCH** and capture exit records **7/7 MATCH**. The freeze **MATCHES** the external pin `4171fbc5ddf7971bceeca582da3e75764765d07555dff8a84dd1c5d32ce7545c`.
   - Retained v23 manifest inputs **426/426 MATCH** and sources **242/242 MATCH**. The retained v23 freeze **MATCHES** its external pin. The v24 freeze adds exactly the ten listed files, and all 668 shared entries retain their digests and byte counts.
   - `n-dev8` and `u-final` each have **252/252 MATCH** against the current source fingerprints and **2/2 MATCH** for the T11 fixture inputs.

4. **Claim-by-claim:**

   1. **Plan validation — CONFIRMED.** `plan_v13.mjs:585` requires `left`, a nonempty string title, an integer bound from 0 through 40, and finite nonnegative waits. `validatePlans` calls the shared rule. The five planned seeks and their save checkpoints match v23.
   2. **Gate refusal — CONFIRMED.** `gate_v14.mjs:64` applies the same rule before frame capture, state capture, or dispatch. It increments the refusal count and throws. The new gate test exercises all 11 malformed variants, including OK, NaN, and Infinity. It asserts zero capture or delivery calls and confirms that a valid seek delivers Left once.
   3. **Version updates — CONFIRMED.** The v24 diffs are limited to the validation fix, version updates, and four added tests. The launcher pins `plan_v13` and starts `run_v24`. The exit checks require the current module set and apply the updated mode exclusions. The retained v23 hashes confirm that `navtitle_v1`, the hook, the relations, and `expect_v3` are byte-identical. The stated generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   4. **Run-7 brief — CONFIRMED.** Research brief §2 authorizes exactly seven `launch_v24` commands with `t15r7-*` tags and the verified freeze pin. All six reproductions bind `t15r7-identity`. The workspace brief still contains the run-6 commands and is due to be refreshed for run 7.
   5. **Validation — CONFIRMED for the retained records.** Both test runs record 119/119 passes. All seven fake launches report `ok:true`, `valid:false`, and zero failed relations. Identity records 1,116 operations and 3,182 relations. Persist records 827 operations and 1,848 relations. The retained `seekMiss` case fails at `pk2-sv-seek` after 40 pairs. The real proof launcher refused the fake identity before starting a child.

5. **Contradictions with established findings** (cite document §), or “none”. None. T15g’s “Decision” supersedes the fixed Left count in design v5 §4 and retains the save checkpoints and strict store comparison.

6. **Alternative explanations** not excluded by the evidence. Screen reads can advance emulator time to a frame boundary. Run 7 still needs to confirm where the fresh-menu seek stops and how the used-menu path behaves with all key edges inside one gate operation. A later M comparison difference could reflect stock menu memory, as the T15g decision notes.

7. **Scope and safety:** This review used read-only inspection and hashing. No tests, launcher, emulator, or Ghidra were run. The v24 changes show no writes outside `work/`, unapproved `om-emu/` changes, image construction, or hardware recommendations.

8. **Required corrections** (numbered, minimal) and **optional improvements**. No required corrections or optional improvements.