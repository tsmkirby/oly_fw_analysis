# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   Required correction 1 is **DONE**. V17 with `test_v18` is ready for the seven-process run through `launch_v17`.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the manifest and `templates/review.md`. Applied round 9’s narrow scope and the owner’s test-only exception.

   Checked the previous review’s §§4 and 8, design v5 and its binding amendments, the added test, controlled persistence lab, actual `afon_hooks_v13`, comparator negatives, retained test results and launcher records.

   No tests, harness, emulator or Ghidra process was run. No files were written. Prohibited `work/superseded-*` files were not opened.

3. **Hash verification:** Recomputed hashes and checked lengths where supplied:

   - Manifest inputs: **426/426 MATCH**.
   - Manifest sources: **180/180 MATCH**.
   - Accessible manifest outputs: **1,274/1,274 MATCH**.
   - **7,281 prohibited superseded output entries not recomputed**.
   - Brief and result digests: **MATCH**.
   - Freeze entries: **606/606 MATCH**.
   - Freeze digest: **MATCH** to external pin `54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3`.
   - Development and final test fingerprints: **180/180 MATCH each**.
   - Current harness files compared with the manifest’s retained v17 development and final snapshot digests: **179/179 MATCH each**. These comparisons used recorded digests without opening superseded files.

4. **Claim-by-claim:**

   1. **Load — CONFIRMED statically.** The new test imports actual `afon_hooks_v13`, calls `hooks.load()`, asserts no stored profile, then installs B’s mirror.
   2. **Ordinary editor session — CONFIRMED statically.** It establishes carry values 1 and 1, exits through the real state-log wrapper, settles through store 1, and checks all five distinct stock values on both aliases.
   3. **Custom entry and raw MODE clear — CONFIRMED statically.** It checks mirror-derived position and carried zones, clears MODE through `writeMode`, settles, and asserts the store count remains 1.
   4. **Re-entry, exit and deferred store — CONFIRMED statically.** It re-enters, exits ordinarily, checks restoration before settling, requires store 2 and additional setter calls, then checks stock values again on both aliases.
   5. **Order and stored cells — CONFIRMED statically.** Assertions require the pending-snapshot restore, subsequent exit restore and store in that order. The unnamed cells must equal `encode(profileOf(mirror))`; named cells 5, 12 and 13 must retain `0x0c80`.

   Additional claims:

   - **Test-only delta — CONFIRMED.** Removing the new 52-line test and header/usage updates makes `test_v18` identical to `test_v17`. All 179 pre-existing harness files match the retained v17 digest records. No production module change was found.
   - **Comparator negatives retained — CONFIRMED statically.** The clean control passes; injected leaks at M offsets 205488, 205796 and 210188 must fail.
   - **91/91 tests — SUPPORTED-NOT-INDEPENDENT.** Both retained runs report 91 passes and zero failures. The new test records two stores and the expected restore/store order.
   - **Seven fake launches — CONFIRMED from retained records.** All report `ok:true`, `valid:false` and zero failed relations. Identity reports 1,310 operations/3,372 relations; persistence reports 1,021/2,038.
   - **Fake identity refusal — CONFIRMED.** The retained refusal states `identity mode fake != real`.
   - **Historical numbered claims — SUPPORTED-NOT-INDEPENDENT in this narrow re-check.** Earlier superseded evidence was not re-audited.

5. **Contradictions with established findings:** None. The added test completes the armed lifecycle-and-store sequence required by the previous review §8.1 and stays within the owner’s test-only exception.

6. **Alternative explanations** not excluded by the evidence.

   Retained results do not constitute independent re-execution. The controlled lab simulates native setters; fake launches do not establish firmware save timing or successful persistence across emulator boots. Those remain for the seven-process real run.

7. **Scope and safety:** No review writes occurred. No production change, new image-construction behavior, hardware recommendation or unapproved OM-Emu change was identified. The added test uses existing scratch and launcher mechanisms under `work/`.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none.

   Optional improvements:

   1. Retain the earlier suggestion to exercise pending-snapshot cleanup through the actual shutdown observer.