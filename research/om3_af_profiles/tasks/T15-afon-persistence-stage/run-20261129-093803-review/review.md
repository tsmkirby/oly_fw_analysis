# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT (**ACCEPT-CODE**). v27 is ready for run 10 under the seven-process `launch_v27` brief. The real art comparison and run-4 regression remain to be verified on the emulator.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely and applied round 19. Checked the workspace run-9 brief, research run-10 brief §§0–3, the v27 section of `work/result.md`, the previous v26 review and decision, the run-9 decision and archived records, and design v4 §5.5 and v5 §§5.5–5.6. Compared all eight v27 files with their predecessors and reviewed the regenerated freeze, manifest, launch outputs, and test scratch.

3. **Hash verification:**

   - Current manifest inputs **426/426 MATCH**, sources **282/282 MATCH**, and outputs **25,500/25,500 MATCH**, including byte counts where listed. The outputs comprise 2,266 current entries and 23,234 archived entries.
   - Workspace brief, result, and freeze **3/3 MATCH** the manifest. Freeze files **708/708 MATCH**, and capture exit records **7/7 MATCH**. The freeze **MATCHES** the external pin `2ff87e87fba8e5cb43309a2d64f339e1f634682da85942ba73c24e61d0a61b3c`.
   - The archived v26 freeze **MATCHES** its external pin. All **700/700** shared entries retain their hashes and byte counts. The eight additions are exactly the listed v27 files. The runtime, mount, directory, and pin records are identical.
   - Archived run-9 output and launch records **178/178 MATCH** the run-9 manifest.
   - `n-dev12` and `u-final` each have **282/282 MATCH** against final source fingerprints. `n-dev11` has **281/282 MATCH** against final sources and one **MISMATCH** for `test_v28.mjs`. That fingerprint **MATCHES** the earlier copy retained in its scratch directory. All three records have **2/2 MATCH** for fixture inputs.

4. **Claim-by-claim:**

   - **Run-9 diagnosis — CONFIRMED.** The log contains 1,047 passing judged rows and ends at `pak-art-creative`. Both failure records point to the screenshot `existsSync` call in `exec_v20`, after the passing row was written. The launcher granted write access to that output directory. It granted no read access there, so the old comparator’s reads of its own session and refresh files would also have failed. I found no other output-content read in the v27 child paths reviewed. The seal reads a prior identity through the launcher’s input extension. Inventory appends from memory and can attempt a caught `realpath` lookup when tracking a write descriptor.
   1. **`session_v5` — CONFIRMED.** The hash uses the dimensions followed by the exact RGB buffer passed to the PNG writer. The writer copies the pixels without mutating the buffer. `lines()` returns a copy of the strings used for JSONL serialization, including teardown emissions, and the final file write completes before the result reaches the caller. The remaining runner code is unchanged.
   2. **`real_v24` — CONFIRMED.** The adapter passes the finalized rows to `onSessionLines` before throwing for an unsuccessful session result. The existing NVRAM callback keeps its position. The remaining changes are the session import and comments.
   3. **`exec_v21` — CONFIRMED.** The comparator retains its identity and log checks, reads the frozen historical records, projects the same five late-return fields in order, and compares the buffer used for the refresh file byte for byte. Missing session rows or refresh buffers record a failure. The real art guard requires a shot file and the frame digest returned by the session. The fake path stays invalid as real evidence.
   4. **Cascade — CONFIRMED.** `run_v27`, the launcher, the freeze maker, and the parent module checks advance to the new versions. Real mode requires `real_v24` and `session_v5` and forbids the superseded executor, adapter, and session. Fake and capture modes forbid the new real adapter and session. The plan, gate, fake adapter, hook, relations, and launcher read-grant construction are unchanged. Generator provenance is **SUPPORTED-NOT-INDEPENDENT**.
   5. **Art comparison — CONFIRMED.** Both traces hash dimensions and pixels with the same algorithm. This preserves the screen equality required by design v4 §5.5 and carried forward by v5 §5.5. Named-cell checks and the control’s required change are unchanged. The relation’s existing `screenshot sha256` label now refers to the rendered frame.
   6. **Run-10 brief — CONFIRMED.** Research brief §2 lists exactly seven `launch_v27` commands, all with `t15r10-*` tags and the verified pin. All six reproductions bind `t15r10-identity`. The workspace copy still lists run 9.

   **Validation — CONFIRMED for the retained records.** The two existing comparator tests preserve their assertions with current records supplied from memory. The new in-memory test covers missing rows, missing refresh bytes, changed refresh bytes, and a missing late return. The permission test imports the production comparator and records zero failures across three checks, plus `ERR_ACCESS_DENIED` on a direct read of the existing output file. The other three additions check source changes and parent module policy. The retained `n-dev11` copy differs from the final test in just the two marker-list assertions. Its 132/134 result and both later 134/134 results match the report. All seven fake launches report `ok:true`, `valid:false`, zero relation failures, and counts matching v26. The real proof request with a fake identity was refused before child launch.

5. **Contradictions with established findings:** None in the implementation. The result’s statement about unsandboxed unit tests is **OVERSTATED**. Two v26 unit tests called `compareRun4` without the permission restriction, so those tests could exercise the comparator without exposing the denied read.

6. **Alternative explanations** not excluded by the evidence. The permission test uses a synthetic historical session. Run 10 still has to establish that the real art traces match and that all nine accepted sessions reproduce the historical observations and refresh bytes.

7. **Scope and safety:** Read-only inspection, diffs, and hashing. No tests, launchers, emulator, or Ghidra were run. The reviewed changes show no writes outside `work/`, unapproved `om-emu/` changes, firmware image construction, or hardware recommendations.

8. **Required corrections** and **optional improvements**.

   **Required corrections:** None.

   **Optional improvements:** Clarify in the result that v26’s comparator tests ran without filesystem permissions enforced. Label the art relation digest as a frame SHA-256 in future evidence so readers can distinguish it from the PNG file’s manifest hash.