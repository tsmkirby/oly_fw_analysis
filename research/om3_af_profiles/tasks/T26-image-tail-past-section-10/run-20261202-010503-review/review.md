# T26 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–4, `templates/review.md`, the previous review, corrected `work/result.md` and its manifest, the run 1 and round 2 records and scripts, the decoded inputs, and the isolation and run audits. Research checked included the T22 and T23 decisions, T23’s section-7 loader walk, Caduceus §§2.1–2.2, 5–6, `hle-gaps.md` §4.6.4, the settings flash-save record, the firmware-container format, and the archived startup, region, flash and updater decompilations. I independently checked the tail counts, selected firmware bytes and operands, the word sums, and all 1,466 recorded transfer-pattern rows. Instruction boundaries and Ghidra reference counts were checked against the archived listing and script.

3. **Hash verification:** All 72 manifest entries and all 33 recorded output lengths matched. The corrected manifest itself matched the harvest audit. The 22 retained run 1 output and script files matched both their original manifest hashes and their archived copies. The prior review copy matched the cited archive.

   - `brief.md` (`brief_sha256`) — MATCH
   - `inputs/00_0100_50000020.decoded.bin` — MATCH
   - `inputs/02_0106_458c0020.decoded.bin` — MATCH
   - `brief.md` (source entry) — MATCH
   - `TASK.md` — MATCH
   - `templates/result.md` — MATCH
   - `tools/bin/run-ghidra.cmd` — MATCH
   - `ref/tasks/T22-native-layout-pass/decision.md` — MATCH
   - `ref/tasks/T23-native-space-and-binding/decision.md` — MATCH
   - `ref/tasks/T23-native-space-and-binding/run-20261201-025509/work/out/loader.md` — MATCH
   - `ref/tasks/T26-image-tail-past-section-10/run-20261202-000529-review/review.md` — MATCH
   - `ref/tooling/om-emu/docs/firmware-container.md` — MATCH
   - `ref/tooling/om-emu/docs/hle-gaps.md` — MATCH
   - `ref/tooling/om-emu/docs/om1-settings-spec.md` — MATCH
   - `ref/tooling/om-emu/analysis/caduceus-om3/README.md` — MATCH
   - `ref/analysis/decompiled-main/functions/600210c5.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60021364.c` — MATCH
   - `ref/analysis/decompiled-main/functions/600219ed.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60022087.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60022224.c` — MATCH
   - `ref/analysis/decompiled-main/functions/600231ed.c` — MATCH
   - `ref/analysis/decompiled-main/functions/600237f1.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60024018.c` — MATCH
   - `ref/analysis/decompiled-main/functions/600241a6.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60024470.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60030088.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60043fc7.c` — MATCH
   - `ref/analysis/decompiled-main/functions/600455c5.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60045f44.c` — MATCH
   - `ref/analysis/decompiled-main/functions/6004f3bd.c` — MATCH
   - `ref/analysis/decompiled-main/functions/6005a249.c` — MATCH
   - `ref/analysis/decompiled-main/functions/6005a3aa.c` — MATCH
   - `ref/analysis/decompiled-main/functions/6005a7d6.c` — MATCH
   - `ref/analysis/decompiled-main/functions/600608a9.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60416fac.c` — MATCH
   - `ref/analysis/decompiled-main/functions/604174c5.c` — MATCH
   - `ref/analysis/decompiled-main/functions/6041803a.c` — MATCH
   - `ref/analysis/decompiled-main/functions/607f0ab7.c` — MATCH
   - `ref/analysis/decompiled-main/functions/60d41e05.c` — MATCH
   - `work/out/callers.md` — MATCH
   - `work/out/check.txt` — MATCH
   - `work/out/ghidra-check.log` — MATCH
   - `work/out/ghidra-list.log` — MATCH
   - `work/out/ghidra-list3.log` — MATCH
   - `work/out/listing.txt` — MATCH
   - `work/out/listing2.txt` — MATCH
   - `work/out/listing3.txt` — MATCH
   - `work/out/power-targets.txt` — MATCH
   - `work/out/r2/bytes.txt` — MATCH
   - `work/out/r2/ghidra.log` — MATCH
   - `work/out/r2/ghidra.txt` — MATCH
   - `work/out/r2/rel-sites.txt` — MATCH
   - `work/out/r2/routes.md` — MATCH
   - `work/out/r2/runtime-range.md` — MATCH
   - `work/out/r2/tail-block.md` — MATCH
   - `work/out/refs.txt` — MATCH
   - `work/out/routes.md` — MATCH
   - `work/out/runtime-range.md` — MATCH
   - `work/out/scan.txt` — MATCH
   - `work/out/tail-block.md` — MATCH
   - `work/out/tail-dump.txt` — MATCH
   - `work/out/updater-strings.txt` — MATCH
   - `work/result.md` — MATCH
   - `work/scripts/t26_filter.py` — MATCH
   - `work/scripts/t26_manifest.py` — MATCH
   - `work/scripts/t26_power.py` — MATCH
   - `work/scripts/t26_r2.py` — MATCH
   - `work/scripts/t26_r2_manifest.py` — MATCH
   - `work/scripts/t26_scan.py` — MATCH
   - `work/scripts/T26Check.java` — MATCH
   - `work/scripts/T26List.java` — MATCH
   - `work/scripts/T26R2.java` — MATCH

4. **Claim-by-claim:**

   1. **CONFIRMED** — The decoded bytes contain 3,492 non-`ff` bytes in 15 runs across the 3,520-byte span. The half-open file interval is `[0x01a8bfe0, 0x01a8cda0)` and the corresponding flash interval ends at `0x51a8cdc0`.
   2. **CONFIRMED** — The first eight words and final word match the decoded file. The sums before and including the last word are `0x14ddec97` and `0x14de0d02` modulo \(2^{32}\). The corrected record bounds the header and checksum findings to the fields and formulas tested.
   3. **CONFIRMED** — The encoding at `0x607f0b33` names `0x51eb6106`. The corresponding decoded byte is `ff`, outside the blob. The listing and archived decompilation support treating the load as an unresolved candidate.
   4. **OVERSTATED** — All 1,466 recorded opcode and displacement pairs resolve to their reported targets. The Ghidra split is supported by the archived triage, and the four aligned words fall inside call encodings. The companion record’s “None is a control transfer” exceeds that evidence for the 314 sites with no listed instruction. The relative scan covers the listed opcode forms and cached and uncached runtime targets. Its count supplies no flash-target census.
   5. **OVERSTATED** — The allocator class comparison and pool bases are supported. The startup stop list omits untraced calls before and among the listed stops. In particular, `0x60021242` calls `0x60073d02`, whose archived body dispatches through the table at `0x60123f58`. The startup record also misidentifies one copy end. BSS and general heap bounds remain open.
   6. **CONFIRMED** — The fill call and later `mov 0xa,D0` and section-10 call occur in that order within the body. The destination’s first 32 decoded file bytes are `ff`. With an exclusive copy end, partial overlap starts above `0x61aae600` and full coverage starts at `0x61aae620`, conditional on the copy completing.
   7. **CONFIRMED** for the end dependency — The guarded `n < 10` path selects the section-10 end and passes it into the register writes. The section-10 arm skips that selection. **WRONG** for the companion record’s lower-end identification as written. It describes `table + 12*n` and calls the loaded word section `n`’s destination. With the archived one-based numbering, that expression selects the following descriptor if the saved argument is `n`. The listing sets byte selector 8 on this path. Cases 1, 2 and 4 exist in the callee as alternatives.
   8. **SUPPORTED-NOT-INDEPENDENT** — The corrected record carries forward T23’s bounds on the named copy loops, controller behavior, indirect calls and CRC evidence. I checked those limits against the T23 walk and decision without repeating the walk.
   9. **OVERSTATED** where the route record infers that the target accepts stores. The code establishes store instructions, call encodings, controller writes and the three cited callers. Successful stores, the backing device, CPU read blocking, remapping and post-startup execution from `0x51xxxxxx` remain open. The inspected controller paths establish no CPU read gate.
   10. **OVERSTATED** as a boundary for the updater. The site inside `FUN_60d41e05`, the two execution arms and the additive checksum arithmetic are supported. `FUN_6004f3bd` bounds the execution path traced in the result. The separate pre-execution check through `FUN_60d41f08` and `FUN_60417460` falls outside that trace. The exact string at `0x60ef7726` is `Execute_FirmwareUpdate start`.
   11. **OVERSTATED** — The record takes no route decision, and the three routes retain their principal unknowns. The section-10 summary needs the corrected overlap bounds and region lower-end account. The flash route needs a static description of the stores and a bounded inference about execution from the copied window.

5. **Contradictions with established findings:** Caduceus §§2.1–2.2 distinguishes the unused `0x603a3804` value stored at `0x629607a0` from the fourth boot-copy end, `0x603b76d4`, loaded through `0x629607a4`. The corrected startup record groups the unused value with the actual copy ends. `hle-gaps.md` §4.6.4 identifies the body as CPU 2’s `USTART_L2` at `0x500245a5`, which maps to `0x600455c5` in its address convention. The zero direct-reference result leaves the code that launches that entry open. The same section describes the configured lower bound as section `n`’s start, which needs reconciliation with the corrected record’s `12*n` indexing. Caduceus’s introduction identifies E147 as OM-3 firmware 1.1. Its §5 reports historical SD-updater acceptance of modified E147 main blocks, while §6 leaves E143 acceptance open. That is evidence about an OM-3 updater, with acceptance of these particular changes still unresolved. The revised checksum and transform limits agree with T23’s decision, correction 3.

6. **Alternative explanations:** Some unlisted sites may contain code, and indirect transfers, packed pointers or computed ranges may escape the searches. Startup calls, DMA or the secondary CPU could use the range. The `0x50002000` stores and calls are consistent with RAM, writable shadowing or another mapping. Controller command sequencing can coexist with continued CPU reads. The separate updater check may enforce a declared length, integrity rules or other conditions outside the examined execution wrappers.

7. **Scope and safety:** The correction round stayed static on the available evidence. The launcher supplies `-noanalysis -readOnly`, and the Ghidra logs show read-only processing. The isolation audit reports zero violations and the run audit reports unchanged inputs and workspace. The archived OM-Emu diff matches the pre-run digest after line-ending normalization. The reviewed scripts direct their outputs under `work/`. The record contains no emulator start, image construction or hardware action. It lists future hardware checks as evidence needs. This review made no file changes and launched neither Ghidra nor the emulator.

8. **Required corrections** and **optional improvements:**

   1. **Q1–Q2:** Limit the transfer finding to zero confirmed instruction starts in the recorded patterns. Explicitly bound unlisted code, other operand forms, pointer coverage and flash targets, and label unverified Ghidra references as candidates. Correct the fourth boot-copy end and the unused `0x603a3804` store. Include the omitted startup edges in the stop accounting, especially the dispatch through `0x60073d02`.
   2. **Q3:** Identify `0x600455c5` as the archived `USTART_L2` entry and distinguish that identification from the unresolved launch edge. Reconcile the region’s lower endpoint with the table indexing, record the highest-section guard and the active selector, and give the exact partial and full trailer-overlap bounds.
   3. **Q4:** Describe the stores and calls as static instruction evidence. State that the inspected paths demonstrate no CPU read gate and leave the broader mapping and execution questions open.
   4. **Q5:** Include the archived pre-execution check and its own stop point, alongside the execution trace. Cite Caduceus §5 as historical evidence for OM-3 E147 and keep acceptance of the proposed tail and end changes open.
   5. **Records and conclusion:** Carry the corrected bounds into each route and result §12, and hash any additional sources used. Both full inline command blocks match the manifest text. The original run 1 result contains summaries of those commands, so exact equivalence to the original invocations remains unverified.

   **Optional improvements:** Rename the reference bucket that includes `0xa1aae620`–`0xa1aae62c` so readers can distinguish those adjacent stores from the 32-byte trailer fill.