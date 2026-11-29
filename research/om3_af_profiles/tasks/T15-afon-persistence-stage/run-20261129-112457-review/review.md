# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). v28 is ready for the seven-process `launch_v28` run under the run-11 brief. Run 11 still needs to verify the real boundary observation, the run-4 regression, and the six reproduction processes.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely and applied round 20. Checked the workspace run-10 brief, research run-11 brief §§0–3, the v28 section of `work/result.md`, the current manifest and freeze, the previous review, the v27 code decision, the run-10 decision and archived evidence, and the owner’s art decision. Checked design v4 §5.5, design v5 §§5.5–5.6, T10’s `art-filters` predicate, T2’s mapped-setter findings, T2b’s decision, and PROJECT-STATE Q7. Compared all seven v28 files with their predecessors.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **289/289 MATCH**, and outputs **27,355/27,355 MATCH**, including byte counts where listed. The outputs comprise 1,604 current entries and 25,751 archived entries.
   - Workspace brief, result, and freeze **3/3 MATCH** the manifest. The freeze **MATCHES** the external pin `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c`. Freeze entries **715/715 MATCH** and capture exit records **7/7 MATCH**.
   - The archived v27 freeze **MATCHES** its external pin. All **708/708** shared entries retain their hashes and byte counts. The seven additions are exactly the listed v28 files. Runtime, mount, directory, and pin records are identical.
   - Archived run-10 manifest inputs **2/2 MATCH**, sources **4/4 MATCH**, and outputs **247/247 MATCH**. The 34 candidate PNGs **MATCH** their 34 corresponding control PNGs byte for byte.
   - `n-dev13` and `u-final` each have **289/289 MATCH** against the final source fingerprints and **2/2 MATCH** for their fixture inputs.

4. **Claim-by-claim:**

   - **Run-10 diagnosis — CONFIRMED.** All 1,132 operation rows and four refresh rows passed. Eleven of twelve persistence session checks passed. The sole failure was the unchanged named cells in the stock `p-art-k1` trace. `artOps` dials through the art selector, exits through OK to the shooting screen, then walks the movie Picture Mode page to OM-Log400. The screenshots corroborate that route. The failed predicate reads only the stock control, and all per-step candidate comparisons passed. The named values themselves were absent from the run-10 log.
   1. **`relations_t15_v10` — CONFIRMED.** The owner-authorized change is confined to `judgeArt`. For valid traces, `art-boundary` always passes and reports whether any later control value differs from step 0, plus the distinct values in first-seen order. Trace presence, equal length, per-step named-cell equality, and per-step frame-hash equality remain enforced. The new three-integer check rejects matching `null` reads. Both current adapters produce dense named arrays through `namedCells`, so the check covers the production path.
   2. **`exec_v22` — CONFIRMED.** The executable diff changes the relation import and adds `boundaries` to the session-check row when a boundary is present. It carries the operation, source, and detail. Both retained fake runs that exercise art show `namedChanged: true` and the recorded values on `p-art-session-checks`.
   3. **Cascade — CONFIRMED.** The child entry, parent checks, launcher, freeze maker, and tests advance to v28. The parent requires the new runner, executor, and relation module and forbids the superseded executor and relation module in real mode. The plan, gate, adapters, session runner, hook, codec, fixtures, expectations, and launcher read-grant construction are unchanged. Generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   4. **Run-11 brief — CONFIRMED.** Research brief §2 contains exactly seven `launch_v28` commands with `t15r11-*` tags and the verified freeze. All six reproductions bind `t15r11-identity`. Section 3 requires the `p-art-session-checks` boundary values verbatim. The workspace brief still describes run 10.

   **Safety statement — CONFIRMED for the stated emulator boundary.** `recordOfCells` extracts only the thirteen unnamed words, and codec v3 computes its CRC over the payload bytes in that record. Changing only a named word leaves the encoded record and its CRC unchanged. The hook reads back the record and compares all three named words against their pre-store values before crediting the store. The art boundary correctly leaves open what the native type-3 editors actually write. General ownership of the unnamed cells remains unresolved under T2b and PROJECT-STATE Q7.

   **Validation — CONFIRMED for the retained records.** Both test records show 137/137 passing. The new relation test imports the production module and checks stationary and moving controls, a changed frame hash, changed and absent named cells, a short trace, and an absent trace. The other two additions check source changes and parent module policy. All seven fake launches report `ok:true`, `valid:false`, and zero failed relations. Identity and persist each add one relation. The remaining counts agree with the result. The real proof request using a fake identity was refused before child launch.

5. **Contradictions with established findings:** None in v28. Two details in the run-10 decision’s navigation description are wrong. The opening screenshot shows Pop Art I, and `pak-art-main9` shows ART 6 III as **Pin Hole III**. T2’s verdict identifies the target cursor by UI ID 2017, `MODE_COLORTONE_TOY_PHOTO_TYPE3_CURSOR`. The screenshots still support the conclusion that the planned path never opened that cursor editor.

6. **Alternative explanations** not excluded by the evidence. The archived run establishes unchanged sampled control values. It leaves open transient writes between samples and the effects of entering the three native cursor editors. The matched art traces apply to the screens and cells sampled on this route. The run-4 regression and the six later real processes remain unverified.

7. **Scope and safety:** Read-only inspection, diffs, screenshot review, and hashing. No tests, launchers, emulator sessions, or Ghidra runs were started. The reviewed changes show no writes outside `work/`, unapproved `om-emu/` changes, or firmware image construction. The result and owner decision state that the cursor-editor gap must be closed before hardware use. They give no hardware procedure.

8. **Required corrections** and **optional improvements**.

   **Required corrections:** None.

   **Optional improvements:** Correct the two screen labels in the run-10 decision. Harden `judgeArt` for malformed direct inputs by checking the three indices explicitly and handling an omitted `named` property before serialization. The current adapters supply dense arrays or `null`, but `.every()` skips sparse entries and `JSON.parse(undefined)` can interrupt the diagnostic. Rename `screenshot sha256` to `frame SHA-256` in future relation output.