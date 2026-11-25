# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   V15 is ready for the seven-process emulator run through `launch_v15`, stopping at the first failure. This accepts the implementation for that run; its emulator behavior remains untested.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the manifest and `templates/review.md`.

   Read the run-1 decision, T15b decision and owner decision, previous v14 review, design v5 and its binding amendments. Inspected all twelve v15 modules against their predecessors, the controlled lab, retained tests, freeze, launch records, state capture, regression comparator, codec and OM-Emu NVRAM host/document implementation. Research included FEATURE-SPEC’s persistence requirement and authenticated run-4 inputs.

   No task script, test, emulator or Ghidra process was run. No files were written. `work/superseded-*` was not accessed.

3. **Hash verification:** Recomputed every file entry in `work/evidence-manifest.json`:

   - Inputs: **426/426 MATCH**.
   - Sources: **155/155 MATCH**.
   - Outputs: **4,676/4,676 MATCH**.
   - Recorded lengths, where supplied: **MATCH**.
   - Brief and result digests: **MATCH**.
   - Freeze entries and lengths: **581/581 MATCH**.
   - Freeze SHA-256: **MATCH** to the external pin, `f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725`.
   - Final-test source fingerprints: **155/155 MATCH**.
   - Preserved v14 sources, checked against `work/evidence-manifest-impl.json`: **143/143 MATCH**.
   - Run-4 manifest: **MATCH** to its pin; all **16 regression inputs MATCH** their manifest hashes and lengths.

4. **Claim-by-claim:**

   1. **Working-copy restore — DONE; CONFIRMED, static.** `noteEntry` snapshots the working copy before either hooked setter can pass into its native body. `enter` also forces a hooked getter immediately after setting MODE. `restoreWork` writes exactly indexes 1338, 1646 and 1648, using their entry dwords on both aliases. Its sole call is in `leave`, after `restoreLeaks` and before the deferred store. Editor-copy returns do not call it. Snapshot disposal prevents reuse.
   2. **Offset 4 — DONE; CONFIRMED, static.** The comparison adds only byte offset 4 to the existing checksum/profile allowances. Offsets 2–4 cannot satisfy the nonempty profile-difference requirement. E remains subject to equality. This implements the owner decision exactly.
   3. **Cascade — DONE; CONFIRMED.** Imports, launcher entry, required/forbidden modules and freeze generation consistently select v15. Outside the snapshot/restore additions, v11 matches v10. The remaining production-module differences are version references, descriptions and the decided comparison change.

   Validation claims:

   - **Tests 1–4 — CONFIRMED, static; execution SUPPORTED-NOT-INDEPENDENT.** The controlled lab imports the actual v11 module and exercises its registered hooks. It simulates the native working-copy writes, checks both aliases, preserves index 1500 and verifies that another exit cannot reuse the snapshot. The offset-1, offset-5 and generation-only negative cases invoke the actual comparison.
   - **82/82 final tests and development history — SUPPORTED-NOT-INDEPENDENT.** Retained records report 81/82 for `n-dev1`, then 82/82 for `n-dev2` and `n-final`. The disclosed first failure is the incorrect call-count assertion.
   - **Freeze and fake launches — CONFIRMED from retained records.** All seven fake exits have the stated operation counts, zero failed relations, `ok:true` and `valid:false`. Real proof rejects the fake identity.
   - **Regression guarantee — OVERSTATED if read as covering every effect.** It detects changes propagated into compared states, observations, late-return rows or refresh files. It does not compare the entire working copy.
   - **Restore reporting — OVERSTATED literally.** `other` reports net differences remaining after `restoreLeaks`, not every change that occurred while the editor was open.
   - **Historical report §§1–12, including findings 1–11 — SUPPORTED-NOT-INDEPENDENT for this review.** The adopted run-1 failure agrees with the audit decisions. Historical run artifacts were not re-audited through the prohibited superseded directories.

5. **Contradictions with established findings:** none in the implementation. It follows T15b decision’s “Next” restore requirements and the owner decision’s exact offset-4 allowance. The two reporting qualifications above limit wording, rather than contradict those decisions.

6. **Alternative explanations** not excluded by the evidence.

   Controlled tests and fake launches cannot establish that the real save leak is fixed or that accepted sessions remain unchanged.

   Run-4 comparison would miss working-copy changes that never affect captured observations, transient differences between checkpoints, unrelated memory changes and differences confined to excluded behavior rows such as `work-restore`. The nine accepted sessions also do not provide a saved-NVRAM regression.

   Hardware durability, C2–C4, settings save/load, external backups and exhaustive storage-reader safety remain outside this acceptance.

7. **Scope and safety:** This review made no writes. Inspected changes retain emulator-only behavior and outputs under `work/`. No installable image construction, hardware recommendation or new unapproved OM-Emu change was identified. Current input hashes agree with the preserved v14 manifest.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none.

   Optional improvements:

   1. Qualify the regression guarantee and describe `other` as differences remaining after `restoreLeaks`.
   2. Add a setter-first snapshot test and distinguish entry values across the three restored indexes.
   3. Consider failing explicitly if either alias write reports failure; currently the failure is recorded in the behavior row.