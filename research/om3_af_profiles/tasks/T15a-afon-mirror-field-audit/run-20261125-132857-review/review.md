# T15a review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

   The byte table, consumption split, gap sets, exit projections, encodings, and manifest hashes check out. Required corrections concern reconstruction and minimality claims, plus one incorrect count in `gap.md`. Execution-record limitations remain explicitly disclosed.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, all three scripts, output artifacts and command records, the evidence manifest, and `templates/review.md`.

   Research checked: the preceding T15a review; T15 `decision-design.md` and review; design v4, particularly §§1.1 and 5.1; accepted run-4 identity states, seal, and both session logs; complete v9 hook; factory slots; codec v2 and its test source; `encoding-v2.md`; mirror layout; writer, converter, gate, and display listings; and `PROJECT-STATE.md` §10.

   No task script, test, emulator, or Ghidra process was run. Independent checks used read-only inspection, hashing, and calculations over retained data.

3. **Hash verification:** Recomputed all **50** manifest file entries, checking SHA-256 and byte length. Every entry **MATCH**. Paths below use the stated prefixes.

   - `inputs/`: `00_0100_50000020.decoded.bin` — MATCH; `02_0106_458c0020.decoded.bin` — MATCH.
   - Workspace root: `brief.md` — MATCH; `TASK.md` — MATCH.
   - `ref/tasks/T15a-afon-mirror-field-audit/`: `run-20261124-211033-review/review.md` — MATCH.
   - `ref/tasks/T15-afon-persistence-stage/`: `decision-design.md` — MATCH; `run-20261124-202803-review/review.md` — MATCH; `run-20261124-202617-opus-design2/design_v4.md` — MATCH.
   - `ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/`: `identity.json` — MATCH; `identity.seal.json` — MATCH; `session-candidate.jsonl` — MATCH; `session-zcand.jsonl` — MATCH.
   - `ref/tasks/T13d-display-proof/run-20261124-192825/work/harness/afon_hooks_v9.mjs` — MATCH.
   - `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs` — MATCH.
   - `ref/analysis/button-af/readiness/t10b-afon-profile-codec/`: `scripts/codec_v2.mjs` — MATCH; `out/encoding-v2.md` — MATCH.
   - `ref/analysis/button-af/readiness/t8d-afon-target-record/out/`: `disasm-writer-t8d2.txt` — MATCH; `disasm-converter-t8d2.txt` — MATCH; `disasm-gate-t8d1.txt` — MATCH.
   - `ref/analysis/button-af/readiness/t9d-afon-display-size/out/`: `disasm-thunk-t9d.txt` — MATCH; `disasm-getfn-t9d.txt` — MATCH.
   - `ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/out/profile-layout.md` — MATCH.
   - `ref/PROJECT-STATE.md` — MATCH.
   - `work/`: `result.md` — MATCH; `scripts/audit-mirror.mjs` — MATCH; `scripts/capture.mjs` — MATCH; `scripts/write-manifest.mjs` — MATCH.
   - `work/out/`: `mirror-bytes.csv` — MATCH; `gap.md` — MATCH; `edit-projections.json` — MATCH; `audit-summary.json` — MATCH.
   - `work/out/cmd/`: `reconstructed.txt` — MATCH; `01.cmd.txt` — MATCH; `01.out` — MATCH; `01.err` — MATCH; `01.exit` — MATCH; `02.cmd.txt` — MATCH; `02.out` — MATCH; `02.err` — MATCH; `02.exit` — MATCH; `03.cmd.txt` — MATCH; `03.out` — MATCH; `03.err` — MATCH; `03.exit` — MATCH; `03.wrapper.txt` — MATCH; `04.cmd.txt` — MATCH; `04.out` — MATCH; `04.err` — MATCH; `04.exit` — MATCH; `04.wrapper.txt` — MATCH.

   The identity hash also matches its seal. The manifest correctly excludes itself and command 05’s capture files. OM-Emu’s diff and the accepted container freeze were not independently recomputed. The cited root `manifest-in.json` is absent from this review workspace, so its historical contents remain unverified.

4. **Claim-by-claim:** Numbering follows `result.md`.

   - **§1 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** Task and brief identification are correct. Historical absence of emulator execution is supported by the supplied records and script sources.
   - **§2 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** Current hashes, input pins, and identity seal are confirmed. Historical brief-pin provenance and OM-Emu preservation remain supported by supplied records.
   - **§3 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** The capture wrapper implements the described stream capture; records 03–05 are consistent with it. Records 01–02 are correctly labeled reconstructed. Actual execution history is not independently established. The admitted uncaptured executions mean correction-round command capture was incomplete.
   - **§4 — CONFIRMED:** Addresses and source locations agree with the retained files.
   - **§5 — CONFIRMED:** Listed files exist; manifest inclusion and exclusion statements now agree with `outputs`.

   - **§6.1 — CONFIRMED:** Identity seal, 50/127 operation counts, entry IDs, factory baselines, and unchanged unmapped byte `0x21`.
   - **§6.2 — CONFIRMED:** Independently compared every retained byte transition with the CSV. All 71 rows, transition IDs, values, and twelve changed offsets agree.
   - **§6.3 — CONFIRMED:** Generic writer coverage, substitution exception, reader cases, converter and display mappings agree with source. Counts are 68 generic-answer bytes, 22 native-call bytes, and 70 editor-readable bytes. `bank()` reads no mirror byte.
   - **§6.4 — CONFIRMED with the stated evidence boundary:** Writer records support the nine marked offsets through the established writer mapping. They are not getter-read traces. The kind-2 position force and priority clearing prevent treating every stored field as an unchanged raw getter result.
   - **§6.5 — CONFIRMED:** Writer, reader, and display position paths substitute the saved-bank position; editor paths read `0x22`–`0x23`.
   - **§6.6 — CONFIRMED:** The word follows the edited bank; the accepted EXIF 6 exit retains 409 while landscape remains 292.
   - **§6.7 — CONFIRMED:** Gap sets are `{0x20,0x3f}`, `{0x20,0x24,0x3f}`, and `{0x20,0x22,0x23,0x24,0x3f}`. Raw budgets are respectively 16, 24, and 40 bits, leaving 24, 16, and 0.
   - **§6.8 — CONFIRMED:** Seven zone/kind pairs and writer records agree; kind 2 forces record position 526.
   - **§6.9 — CONFIRMED:** Priority transition, custom record, and native clearing conditions agree.
   - **§6.10 — CONFIRMED:** Independently checked all nine projections against identity states and recomputed every 26-byte encoding, including field ordering and CRC. All match and are in domain. Reported round-trip execution was not repeated.
   - **§6.11 — CONFIRMED within its stated domain:** Kind and priority rules fit all nine exits; raw budgets are correct. Minimality and non-derivability statements in the linked `gap.md` are overstated, as detailed below.
   - **§6.12 — CONFIRMED:** Offset `0x24` has generic writer and editor coverage, no established native call in the cited listings, no retained getter trace, and no codec-v2 field.

   - **§7 — CONFIRMED:** Citations support the principal mappings and measurements.
   - **§8 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** Independent data and encoding checks pass. Historical process completion and OM-Emu comparisons remain supported by captured artifacts.
   - **§9 — CONFIRMED:** The revised consumption split resolves the preceding review’s central omission. Full-mirror differences remain acknowledged.
   - **§10 — CONFIRMED:** The stated coverage limitations are appropriate.
   - **§11 — OVERSTATED as a minimal consequence:** Raw storage options preserve the identified gap bytes, but the evidence does not establish that they are the smallest options.
   - **§12 — CONFIRMED as disclosure / SUPPORTED-NOT-INDEPENDENT historically:** Missing captures and replaced executions are disclosed. Complete historical safety and execution auditing cannot be inferred from the surviving files.

5. **Contradictions with established findings**:

   None in the corrected measurements or consumption sets. The result preserves the incompatibility between factory reconstruction and design v4 §§1.1/5.1 full-mirror equality, established in T15 review §4, correction 4.

   Internal error: `gap.md:24` says the other nine changed offsets are codec-v2 fields. Only **seven** changed offsets are encoded; five are unencoded.

6. **Alternative explanations** not excluded by the evidence.

   Failure of particular equalities does not establish non-derivability. Two additional rules independently fit all nine exits:

   - `0x24 = 10` for landscape zone 0, `1` for zone 6, otherwise the landscape zone.
   - `0x88b2 = position.exif6` when that position differs from 526, otherwise `position.landscape`.

   Combined with the existing kind/priority fit, these reproduce all five gap bytes on the nine exits using zero additional bits. These are sample fits, not established general reconstruction rules. Consequently, `gap.md:162,172,178` cannot infer non-derivability or minimal raw storage from these exits.

   Matching hashes establish artifact contents, not complete execution history or absence of historical modifications.

7. **Scope and safety:** This review made no writes. Inspected scripts write under `work/`, leave hook answers unchanged, and contain no emulator launch, image construction, or hardware recommendation.

   Zero observation processes are reported, consistent with the scripts. The brief’s three-process limit applies to observation processes; analysis wrappers and Git subprocesses are separate. Historical absence of prohibited modifications or additional observation processes remains **SUPPORTED-NOT-INDEPENDENT**.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Correct `gap.md:24`: seven changed bytes are encoded; five are unencoded, including the two substitution-exception bytes.
   2. Replace categorical non-derivability and “smallest” claims in `gap.md` with the supported conclusion: the tested simple equalities fail, general reconstruction is unestablished, and 16/24/40 bits are raw-storage budgets rather than proven minima. Keep reconstruction fits explicitly limited to the nine exits.
   3. Refresh hashes for every corrected artifact. Preserve the explicit disclosure that correction-round capture was incomplete; do not reconstruct missing execution evidence.

   Optional improvements: Change “Both candidate writer records” at `gap.md:90` to “All three candidate writer records.” Distinguish `OBSERVED-EMU` measurements from `STATIC` bit arithmetic where they share a finding.