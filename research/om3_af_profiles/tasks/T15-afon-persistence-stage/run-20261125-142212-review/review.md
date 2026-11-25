# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   All five required v13 corrections are **DONE**. No new blocking defect was found. V14 is ready for the seven-process emulator run through `launch_v14`, with the existing stop-at-first-failure rule.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, `templates/review.md`, designs v3–v5, the audit decisions and `audit/previous-review.md`.

   Inspected the v14 changes against v13, their accepted harness dependencies, fixtures, freeze, manifest, retained tests, scratch evidence and launch records. Research basis included T10’s accepted/deferred findings and ported procedures, T10b’s codec, T13’s harness design, T13d’s run-4 decision, FEATURE-SPEC’s persistence requirement, PROJECT-STATE §6, and OM-Emu’s NVRAM host/document implementation.

   No task script, test, emulator or Ghidra process was run. Verification used read-only inspection, hashing and retained-data comparisons.

3. **Hash verification:** Recomputed every file entry in `work/evidence-manifest.json`:

   - `inputs`: **426/426 MATCH**.
   - `sources`: **143/143 MATCH**.
   - `outputs`: **2,692/2,692 MATCH**.
   - Recorded lengths, where supplied: **MATCH**.
   - Brief and result digests: **MATCH**.
   - All **569 freeze entries MATCH**, including lengths.
   - Freeze SHA-256 **MATCHES** the external pin: `785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0`.
   - All **143 `m-final` source fingerprints MATCH** the current harness.
   - All **130 v13 source fingerprints MATCH**; the previous files remain unchanged.
   - All **109 accepted v12 files MATCH** the archived run-4 harness.
   - Run-4 manifest **MATCHES** its pin; all **16 admitted regression files MATCH** their manifest hashes and lengths.
   - Both fixture provenance hashes and archived mirror comparisons: **MATCH**.

4. **Claim-by-claim:** Current v14 numbered corrections:

   1. **DONE — CONFIRMED, static.** `relations_t15_v2.judgeAfonEdge` requires a present edge with status 0 and enabled 1. `exec_v8` applies it to every persistence AF-ON key operation, including B’s 14 edges. Wrong-status, disabled and missing-edge negative cases are present.
   2. **DONE — CONFIRMED, static.** `compareRun4` compares ordered late-return rows for all nine accepted sessions, including operation, predicted/actual time, excess and cap. Missing, extra or changed rows fail. `run_v14` authenticates `references_v2.json`’s inputs, and the freeze includes all nine session files. The negative tests cover the requested cases.
   3. **DONE — CONFIRMED, static.** The `saved` relation requires both a fresh successful posted M and the shooting screen. A posted M on the menu screen fails.
   4. **DONE — CONFIRMED, static.** `plan_v4.c1Ops` checks cells and the full mirror immediately after Assign and Recall against `c1-v1`. The Assign-change/restored-state case fails at the Assign checkpoint; the skipped-Recall case fails its readback.
   5. **DONE — CONFIRMED implementation; SUPPORTED-NOT-INDEPENDENT execution.** `runZone` uses the extracted `createNvramHost`. Tests exercise OM-Emu’s actual document-fold functions across M, E, SCPU and clock data, chained seeds, seed isolation and later saves. The omitted-B-prerequisite case is present, and the relation-coverage title is corrected. Regenerated evidence is consistent with the reviewed source.

   Other current claims:

   - **Cascade and unchanged modules — CONFIRMED.** Version imports, required/forbidden loads, launcher entry and freeze generation consistently select v14.
   - **Fake menu depth — CONFIRMED, static.** OK descends/commits, menu backs out, and closing the top level posts the dirty save. `home` resets depth. This change remains confined to persistence behavior.
   - **Validation — SUPPORTED-NOT-INDEPENDENT.** Retained records report **78/78 PASS**. Independently inspected seven fake completions have the stated operation counts, `ok:true`, `valid:false`; the real proof rejects the fake identity.
   - **Historical §1 — CONFIRMED:** implementation files remain present and unchanged.
   - **Historical §2 — CONFIRMED, static:** the corrections preserve the accepted codec, hook ordering/guards, seed binding, independent anchors and authentication architecture.
   - **Historical §3 — CONFIRMED:** fake fixture non-evaluation remains acceptable because fake evidence cannot be valid.
   - **Historical §4 — SUPPORTED-NOT-INDEPENDENT:** historical execution claims remain retained records; v14 supersedes their identified coverage gaps.
   - **Historical §5 — CONFIRMED:** emulator and wider requirement limitations remain accurately disclosed.
   - **Historical §6/current Next — CONFIRMED readiness:** proceed with `launch_v14`.

5. **Contradictions with established findings:** none. The corrections address the previous review’s contradictions with design v5 §§4, 5.2 and 5.6, including inherited C1 preservation requirements.

6. **Alternative explanations** not excluded by the evidence.

   Static review and fake runs do not establish real emulator navigation, save-witness behavior or cancellation of B’s up/down movement. These remain conditions for the seven-process run.

   Emulator success would not establish hardware durability, C2–C4, settings save/load, external backups or exhaustive storage-reader safety. FEATURE-SPEC requirement 3 remains broader than this stage.

7. **Scope and safety:** This review made no writes. Inspected changes retain emulator-only overlays and evidence outputs under `work/`. No installable image construction, hardware recommendation or unapproved OM-Emu change was identified. Historical activity outside the supplied evidence was not independently established.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none.

   Optional improvements:

   1. Strengthen the host-fold test with exact SCPU word, backup-register and clock-status assertions.
   2. Retain the earlier optional checks for B’s final-exit store-counter increase and direct callback-wrapper depth testing.