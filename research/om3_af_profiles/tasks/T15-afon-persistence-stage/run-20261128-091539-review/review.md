# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**. V18 is ready for the seven-process run through `launch_v18` once the two corrections in §8 are made and the freeze is regenerated.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the evidence manifest, and the review template. Applied Round 10 and checked the v18 changes against the accepted v17 baseline, design v5 and its amendments, the run-3 decision, and the T15d decision. Cross-checked T15d stock and loaded sessions 06–07 against their retained traces and checked the firmware getter disassembly and OM-Emu call path.

3. **Hash verification:**

   - Manifest inputs **426/426 MATCH**, sources **191/191 MATCH**, and accessible outputs **1,296/1,296 MATCH**, including lengths where recorded. The **8,723** superseded output entries were excluded under `brief.md`.
   - Brief and result digests **MATCH**. Freeze entries **617/617 MATCH**. Freeze digest **MATCH** to the external pin `9422171b76d36e2324775211bf0bba1e383724b19228d5cce47118ec8acff0af`.
   - Development and final source fingerprints **191/191 MATCH each**. `afon_hooks_v13.mjs` **MATCH** to the retained v17 digest.

4. **Claim-by-claim:**

   1. **Plan — CONFIRMED.** Both writes use setter key `0x8b54`, index 163. The checks expect 5, 10, then 5. T15d sessions 06 and 07 independently record those values. The profile-cell and mirror checks after Assign, after Recall, and at home are preserved.
   2. **Real capture — OVERSTATED.** The new field is confined to persistence captures. The accepted sessions’ state shape, their `slots`, and the run-4 comparator are unchanged. The getter executes firmware and restores CPU registers. It also traverses the AF-ON getter hook, whose entry logic has already run during the earlier getters in the same capture. I found no additional profile mutation or clock advance on this path by inspection. The capture does truncate the returned dword to 16 bits.
   3. **Slot relation — CONFIRMED for field selection, WRONG for exact readback.** `relations_t15_v6` reads `state.work[163]` and rejects a missing field even if `slots` has a matching entry. But `afon_hooks_v13.mjs:150` masks the getter result with `0xffff`, so a returned `0x00010005` reaches the relation as `5` and passes. Also, `expect_v2.mjs:13` omits `work` from sealed reproduction. The three literal checks still run, but a difference at another captured endpoint can pass reproduction.
   4. **Fake — CONFIRMED.** Toy Assign saves the working-copy value and toy Recall restores it. All seven retained fake launches report `ok:true`, `valid:false`, and zero failed relations. The retained real proof attempt rejects the fake identity.
   5. **Version cascade — CONFIRMED.** The launcher, child and inventory checks select the v18 modules and retain the v13 hook. **Tests — SUPPORTED-NOT-INDEPENDENT.** Both retained runs report 95/95. The plan, relation and parent tests import the actual modules. Wrong and missing witness values are genuine relation negatives. The new capture test checks source text, leaving the getter-to-state path and sealed reproduction unexercised. Historical claims were outside this re-review.

5. **Contradictions with established findings:** T15d’s adopted findings §§2–5 identify a 32-bit working-copy cell. The firmware loads the dword at `0x60063a58` and returns it in `D0`. V18’s mask drops half of that observation. T15d supersedes design v5 §4’s original live-key witness.

6. **Alternative explanations** not excluded by the evidence. T15d established the 5 → 10 → 5 sequence on stock and with a loaded profile. Its trace did not include the full `p-a-open` prefix. The retained tests and fake launches do not establish the effect of repeated getter calls across the full real plan or exclude transient profile changes between checkpoints.

7. **Scope and safety:** The review was read-only. No tests, emulator, or Ghidra were run. The v18 changes use the existing emulator-only overlay path and write evidence under `work/`. No new image-construction behavior, unapproved OM-Emu change, or hardware recommendation was found.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   1. Capture the full unsigned firmware getter result for `0x8b54[163]`. Preserve the existing 16-bit reads for the other cells. Exercise the capture-to-relation path with a wrong value that shares the expected low 16 bits.
   2. Include `work` in sealed persistence reproduction. Add negatives for a changed or missing `work` field outside the three literal check endpoints. Regenerate the validation records, freeze, and manifest.

   Optional improvements: none.