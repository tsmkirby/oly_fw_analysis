# T15a review (Codex Sol, read-only)

1. **Verdict:** REJECT

   The transitions, exit projections, encodings, and manifest hashes check out. The consumption audit omits the writer window’s generic coverage, making the gap list incomplete under the requested source-level audit. The command records are reconstructed rather than captured execution evidence.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, both audit scripts, all output artifacts, the evidence manifest, and the review template.

   Research checked: T15 `decision-design.md`; Sol’s preceding review; design v4, including §1.1; accepted run-4 identity states, seal, candidate and zone-candidate session records; the complete v9 hook; factory slots; codec v2 and its test source; `encoding-v2.md`; T3m’s complete layout document; writer, converter, gate, and adjustment listings; `PROJECT-STATE.md` §10; and the workspace input pin manifest.

   No task script, test, emulator, or Ghidra process was run. Independent checks used read-only inspection, hashing, and calculations over retained data.

3. **Hash verification:** All 35 manifest file entries were recomputed and **MATCH**. Paths below use the indicated prefixes.

   - `inputs/`: `00_0100_50000020.decoded.bin` — MATCH; `02_0106_458c0020.decoded.bin` — MATCH.
   - Workspace root: `brief.md` — MATCH; `TASK.md` — MATCH.
   - `ref/tasks/T15-afon-persistence-stage/`: `decision-design.md` — MATCH; `run-20261124-202803-review/review.md` — MATCH; `run-20261124-202617-opus-design2/design_v4.md` — MATCH.
   - `ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/`: `identity.json` — MATCH; `identity.seal.json` — MATCH; `session-candidate.jsonl` — MATCH; `session-zcand.jsonl` — MATCH.
   - `ref/tasks/T13d-display-proof/run-20261124-192825/work/harness/afon_hooks_v9.mjs` — MATCH.
   - `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs` — MATCH.
   - `ref/analysis/button-af/readiness/t10b-afon-profile-codec/`: `scripts/codec_v2.mjs` — MATCH; `out/encoding-v2.md` — MATCH.
   - `ref/analysis/button-af/readiness/t8d-afon-target-record/out/`: `disasm-writer-t8d2.txt` — MATCH; `disasm-converter-t8d2.txt` — MATCH; `disasm-gate-t8d1.txt` — MATCH.
   - `ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/out/profile-layout.md` — MATCH.
   - `ref/PROJECT-STATE.md` — MATCH.
   - `work/`: `result.md` — MATCH; `scripts/audit-mirror.mjs` — MATCH; `scripts/write-manifest.mjs` — MATCH.
   - `work/out/`: `mirror-bytes.csv` — MATCH; `gap.md` — MATCH; `edit-projections.json` — MATCH; `audit-summary.json` — MATCH.
   - `work/out/cmd/`: `01.cmd.txt` — MATCH; `01.out` — MATCH; `01.err` — MATCH; `01.exit` — MATCH; `02.cmd.txt` — MATCH; `02.out` — MATCH; `02.err` — MATCH; `02.exit` — MATCH.

   The identity hash also matches its seal. The actual brief hash differs from the input pin’s brief hash, as disclosed. The OM-Emu diff and accepted container freeze were not independently recomputed during this review.

4. **Claim-by-claim:** Findings below use `result.md` numbering.

   - **§1 — SUPPORTED-NOT-INDEPENDENT:** Task identification is correct; inspected scripts launch no emulator. Historical absence of execution is not independently established.
   - **§2 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** File hashes, input pins, identity seal, and disclosed brief discrepancy are confirmed. Historical OM-Emu preservation and its reported diff hash remain supported by supplied records.
   - **§3 — OVERSTATED:** The scripts implement the described calculations, but `write-manifest.mjs:11–24` reconstructs `01.out`, supplies empty stderr, and writes exit code zero. Lines 33–42 similarly manufacture the second command’s records before completion. These are not captured process outcomes.
   - **§4 — CONFIRMED:** Listed addresses and examined source locations agree with the retained files.
   - **§5 — OVERSTATED:** Listed artifacts exist. The manifest cannot list itself as its own hashed output; it is absent from `outputs`, contrary to “Every one is listed.”

   - **§6.1 — CONFIRMED:** Identity seal, 50/127 operation counts, first-entry IDs, factory baselines, and unchanged unmapped offset `0x21`.
   - **§6.2 — CONFIRMED:** Independently compared every byte transition in both sessions with the CSV. All transitions and the twelve-offset union match.
   - **§6.3 — WRONG as an exhaustive source-level consumption claim:** Reader and display mappings are correct. However, hook lines 261–265 read any valid `slotAddr(key,index)` while `inWriterForAfon`, after the special cases. The audit script instead restricts `writer-slot` to five offsets. For example, `0x90d1[0]` resolves to offset `0x24` and reaches this generic read. The disassembled writer’s direct call set supports a narrower execution-path statement, not the assertion that no named hook path reads other offsets.
   - **§6.4 — CONFIRMED:** The writer substitutes the bank position for `0x88b2[0]`. The general editor getter at lines 303–328 does read offsets `0x22–0x23`; initialization also tests that word. Its exclusion must remain explicitly limited to the four named paths.
   - **§6.5 — CONFIRMED:** Retained states show `0x88b2` following the edited bank’s position. The later landscape writer record uses 292 while the word holds 409.
   - **§6.6 — WRONG as a complete source-level gap list:** `0x20` and `0x3f` are valid gap members. The generic writer branch additionally covers changed, unencoded offset `0x24`. Distinguish source-level answer coverage from the observed/direct native call set.
   - **§6.7 — CONFIRMED:** All seven kind values and writer records match. The listing independently confirms kind 2 forces position 526.
   - **§6.8 — CONFIRMED:** The priority transition, custom record, and conditional priority clear agree with the retained records and writer instructions.
   - **§6.9 — CONFIRMED:** Independently checked all nine projections against identity states and recomputed every 26-byte encoding, including bit ordering and CRC. All match; all values are in domain. The supplied script reports successful round-trips; its execution was not repeated.
   - **§6.10 — CONFIRMED in its stated limited domain / OVERSTATED as a complete consequence:** The reconstruction fits all nine exits. The arithmetic is correct: raw two-byte storage uses 16 bits, leaving 24; the restricted domains use 4 bits, leaving 36. It does not address the omitted generic-writer gap or establish reconstruction for other edit histories.
   - **§6.11 — WRONG in part:** The four `0x24` transitions and final values are confirmed. “No named path reads it” conflicts with the generic writer branch.

   - **§7 — OVERSTATED:** Most citations support their local claims. The writer citation supports its direct requests, not exhaustive generic-hook coverage.
   - **§8 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** Hash and baseline checks are confirmed; encodings were independently verified. Historical execution and reported round-trip execution remain subject to the reconstructed-log limitation.
   - **§9 — CONFIRMED except items 3, 6, and 11:** Those items inherit the incomplete consumption classification. Other comparisons with established edit outcomes agree.
   - **§10 — CONFIRMED as limitations:** The records do not establish general reconstruction across untested zones, pose-edit histories, or editor reload.
   - **§11 — OVERSTATED:** Keeping `0x90d1[0]` at factory is not justified for generic writer answers. The fitted reconstruction also cannot establish general codec completeness.
   - **§12 — OVERSTATED:** Inspected scripts show no prohibited mutations, but the incomplete consumption audit and reconstructed command records prevent an unqualified “None” for deviations.

5. **Contradictions with established findings**:

   The factory-reload recommendation remains unresolved against design v4 §1.1 and §5.1’s full-mirror equality, and the preceding T15 review §4, correction 4. The result acknowledges full-mirror differences, so it does not overturn that earlier finding.

   The measured candidate profiles agree with `decision-design.md` items 1–2. No contradiction was found in those measurements.

6. **Alternative explanations** not excluded by the evidence.

   The two-byte gap can describe the inspected native writer’s actual requests while a larger set describes the generic hook’s answer capability. The current table conflates those meanings.

   The kind and priority mappings may depend on edit history or the last edited pose. Their fit to landscape-only zone edits does not establish a general reconstruction rule.

   Matching hashes authenticate the supplied artifacts’ contents, not the claimed execution history. Reconstructed logs can match expected output without proving successful process completion.

7. **Scope and safety:** This review made no writes. Both inspected scripts direct filesystem writes under `work/`; neither changes hook answers, constructs an image, launches the emulator, or recommends hardware actions.

   Zero observation processes are reported, consistent with the script sources. The manifest script additionally launches two read-only Git subprocesses; the brief’s three-process limit applies to observation processes. Historical absence of other processes or modifications is **SUPPORTED-NOT-INDEPENDENT**, not independently proven by these logs.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Complete the consumption table with the writer’s generic `slotAddr` coverage. Separate conditional source coverage from observed/native call-site usage. Preserve the `0x88b2[0]` substitution exception and explicitly identify editor-only reads.
   2. Update the gap and reload conclusions accordingly. Under generic writer coverage, include `0x24`; three raw gap bytes require 24 of 40 spare bits, leaving 16. Treat editor getter preservation separately if claiming preservation across editor reopening.
   3. Limit reconstruction claims to the nine demonstrated exits. Do not recommend general codec completeness from the landscape-only fit.
   4. Label the command records as reconstructed. Remove unsupported claims that they capture stdout, stderr, and actual exit status; retain historical execution as unverified unless authentic records exist.
   5. Correct the manifest self-listing statement and refresh affected artifact hashes after corrections.

   Optional improvements: Add separate columns for “hook can answer,” “native call site established,” and “observed in retained trace” to prevent future scope ambiguity.