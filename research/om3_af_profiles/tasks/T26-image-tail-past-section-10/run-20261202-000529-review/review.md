# T26 review (Codex Sol, read-only)

1. **Verdict:** REJECT

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, the manifest, the work scripts and outputs, and the isolation and run audit. Research checked included the T22 and T23 decisions, T23’s section-7 loader walk and review corrections, Caduceus §§2.1–2.2 and §6, `hle-gaps.md` §§4.6.4 and 4.7, the settings flash-save record, the firmware-container format, and the archived boot, flash, and updater decompilations cited below. I independently read the decoded bytes for the tail counts, selected instructions and operands, literal anchors, and call-pattern counts. The Ghidra project and firmware were not executed during review.

3. **Hash verification:** All 34 manifest entries, counting the separate top-level brief hash, matched. All 23 recorded output lengths matched. The harvested manifest itself also matched `audit/run-log.json`.

   - `brief.md` (top-level `brief_sha256`) — MATCH
   - `inputs/00_0100_50000020.decoded.bin` — MATCH
   - `inputs/02_0106_458c0020.decoded.bin` — MATCH
   - `brief.md` (source entry) — MATCH
   - `TASK.md` — MATCH
   - `templates/result.md` — MATCH
   - `ref/tasks/T22-native-layout-pass/decision.md` — MATCH
   - `ref/tasks/T23-native-space-and-binding/decision.md` — MATCH
   - `ref/tasks/T23-native-space-and-binding/run-20261201-025509/work/out/loader.md` — MATCH
   - `ref/tooling/om-emu/docs/firmware-container.md` — MATCH
   - `ref/tooling/om-emu/analysis/caduceus-om3/README.md` — MATCH
   - `work/out/callers.md` — MATCH
   - `work/out/check.txt` — MATCH
   - `work/out/ghidra-check.log` — MATCH
   - `work/out/ghidra-list.log` — MATCH
   - `work/out/ghidra-list3.log` — MATCH
   - `work/out/listing.txt` — MATCH
   - `work/out/listing2.txt` — MATCH
   - `work/out/listing3.txt` — MATCH
   - `work/out/power-targets.txt` — MATCH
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
   - `work/scripts/t26_scan.py` — MATCH
   - `work/scripts/T26Check.java` — MATCH
   - `work/scripts/T26List.java` — MATCH

4. **Claim-by-claim:**

   1. **CONFIRMED** — The main body is 33,554,368 bytes. Adding its length to `0x60021020` gives the exclusive end `0x62020fe0` of the decoded image’s address mapping.
   2. **CONFIRMED** — Section 10’s descriptor at `0x60029b94` contains the stated destination, flash source, and flag. The selector’s immediate gives the stated end and 686,080-byte length. The decoded-body mapping yields the same destination.
   3. **CONFIRMED** — An independent byte count reproduced 5,752,800 tail bytes, 5,749,308 `ff` bytes, and 3,492 other bytes in 15 runs ending at exclusive `0x61aaddc0`.
   4. **CONFIRMED** — The three strings, the immediate at `0x61aad0fb`, and the boot copy support a single MN103 block linked at `0x50002000`. The companion report’s exclusion of every possible table, header, or checksum field exceeds the inspected coverage.
   5. **CONFIRMED** — The reset-head operands and copy loop agree with the decoded bytes and archived decompilation. The other three stub listings show the same source and copy loop. The exact cached-base byte pattern has zero hits.
   6. **CONFIRMED** — An independent `0xdd` scan reproduced 7,551 and 2,677 byte-pattern hits. Both cited instruction displacements resolve to `0x50002909`, and the second call has the stated A1 and D0 inputs.
   7. **CONFIRMED** — The bytes and listing show the 32-byte copy through the alias helper and the three later word stores. The source address is the first byte of the NAND container trailer according to the archived layout.
   8. **CONFIRMED** — Both immediate values and both MMIO stores match the decoded bytes. The role of the value `0x61c00000` remains open.
   9. **CONFIRMED** — An independent exact little-endian search found one `0x61aa4800` occurrence and zero occurrences of the three high-end constants.
   10. **WRONG** — The numeric bounds match, but `0x60024018` passes classes 0, 1, or 2 to `0x60024470` at `0x60024053`. These are dispatcher arguments. `0x600237f1` does test D1’s uncached range, and its archived decompilation shows MMIO range setup. The cited evidence leaves the startup BSS-clear and heap-initialization bounds unresolved.
   11. **OVERSTATED** — The four `0x62xxxxxx` values are confirmed call arguments. Their scalar interpretation remains inferred until the downstream use is traced beyond `0x6070db6d`. The neighboring operand pairs support the double-constant interpretation for `0x51eb851f`.
   12. **OVERSTATED** — Zero confirmed interior hits is a result for the specified operand filter. The report leaves 1,466 relative-transfer patterns in `scan.txt` untriaged and discards `0x607f0b33`, an existing instruction start whose direct flash load also appears in archived `607f0ab7.c`. Reachability of that load remains open. `listing3.txt` stops at `0x607f0b25`.
   13. **CONFIRMED** — The reset stack setup and DRAM jump match the decoded bytes. The four controller stores match the program-path listing. This establishes register writes.
   14. **CONFIRMED** — The archived format describes the per-block additive sum and trailer fixing word. The upper loader computes the length and checks the helper’s return status. Its listed body contains no payload checksum loop. Both decoded inputs lack the exact `olycompress` string. The section-7 helper and controller conclusions remain bounded by T23’s walk.
   15. **WRONG** — The route assessment omits two direct dependencies. Boot function `0x600455c5` fills the 32-byte record before the section-10 copy, whose `mov 10,D0` and call are at `0x600458bc` and `0x600458be`. The per-section step at `0x60045f44` also selects section 10’s end at `0x60045f88` and uses it in region setup for earlier sections. The reported heap exclusions and physical flash mapping exceed the available evidence. The result takes no route decision.

5. **Contradictions with established findings:** Caduceus §6 and `hle-gaps.md` §4.6.4 already document the staged section-10 copy and the region setup that consumes its end. The archived `600455c5.c` and the decoded call bytes resolve the fill-before-copy order on that boot path, contrary to the reported uncertainty. T23’s decision, correction 3, identifies omitted controller routines and an indirect jump. Its established findings support byte-preserving named copy loops, with controller effects and untraced edges left open.

6. **Alternative explanations:** A computed pointer, table entry, startup clear, DMA range, or secondary CPU may cover the file’s `ff` span. `0x607f0b33` may be reachable code or a false function recovery. The low `0x50000000` aperture has archived loads and stores, so RAM, shadowing, or another mapping can explain those accesses. Controller activity alone leaves CPU read blocking unresolved. The updater may enforce declared block length, additional integrity checks, or neither on a given path. Multiple edits can also preserve the additive sum if their word deltas cancel.

7. **Scope and safety:** The audit reports zero isolation violations and unchanged inputs and workspace. The archived OM-Emu diff matches the pre-run digest after line-ending normalization. All three Ghidra logs report read-only processing, and the launcher supplies `-noanalysis -readOnly`. The reviewed scripts and recorded invocations show writes under `work/` only. No emulator start, image construction, or hardware action appears in the record. The result proposes future camera probes as evidence to resolve open questions. This review made no file changes.

8. **Required corrections** and **optional improvements:**

   1. **Q1–Q2:** Correct the flash-end watch anchor to `0x51a8cdc0` and document the block’s decoded-file offsets. Bound the header, checksum, and reader claims to the inspected bytes and paths. Resolve or retain `0x607f0b33` as an unresolved load candidate. Account for the relative-transfer results, other operand forms, pointer tables, and computed ranges. Trace the startup BSS-clear and allocator setup far enough to give supported bounds or a precise stop point. Keep secondary-CPU and DMA coverage open.
   2. **Q3:** Record the verified fill-before-copy order and the `0x60045f44` region dependency. Update the overwrite analysis for extensions that include the trailer destination. Bound the checksum, status, and transform findings to the upper loader and T23’s traced edges, including its recorded stops.
   3. **Q4:** Separate observed loads, stores, and instruction fetches from the backing device and mapping they imply. Use the archived flash callers and controller paths, including the direct callers visible in `600219ed.c`, `600231ed.c`, and `600608a9.c`. Identify which paths demonstrably gate reads and leave unresolved read blocking, remapping, or execution marked unknown.
   4. **Q5:** Identify `0x60d41ea8` as a site inside `FUN_60d41e05`. Use the archived start, check, and execution paths to bound what is known about size, block checksum, per-section validation, and reads of the changed bytes. State checksum invalidation in terms of a change to the summed word total and keep OM-3 updater acceptance open where evidence stops.
   5. **Records and conclusion:** Hash the actual launcher and every compared source, including the cited settings note and any archived decompilation used in the corrected result. Preserve the exact two inline scan commands. Revise each route’s established, likely, unknown, and hardware-evidence statements after correcting the findings, and record the deviations in result §12.

   **Optional improvements:** Correct the reversed operand order in `runtime-range.md`, label the two extra section-table samples as adjacent bytes, and emit fixed-width hexadecimal addresses in `refs.txt`.