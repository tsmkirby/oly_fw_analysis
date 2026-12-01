# T22 result

1. **Task identifier and brief version used:** T22-native-layout-pass, brief version 2026-11-30. Section 0 was followed: static only, no emulator start, nothing under `ref\`, `om-emu\` or the harness was modified, and labels in the findings are `STATIC` or `INFERRED`.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/PROJECT-STATE.md` (continuation point); `ref/tasks/T4-afon-packaging/decision.md` and `ref/analysis/button-af/readiness/t4-afon-packaging/` (`README.md`, `out/packaging-c1.md`, `out/listings/head.txt`); `ref/tasks/T4b-afon-boot-order/decision.md` and `ref/analysis/button-af/readiness/t4b-afon-boot-order/README.md`; `ref/HARDWARE-STAGE0-RECORD.md` Finding 2 and the consolidated-installer placement (lines 212–232 and 372–440); `ref/HARDWARE-STAGE1-2-LOG.md` (an empty owner-log template; no placement figures); `ref/analysis/button-af/readiness/consolidated-installer5/live-profile-relocation-map.txt`; the archived CSV `ref/analysis/button-af/readiness/om-emu-af-acceptance1/proposed-changed-bytes.csv`; `ref/tasks/T15-afon-persistence-stage/decision-close.md` and run-11 harness `afon_hooks_v14.mjs`, `codec_v3.mjs`, `session_v5.mjs`, `plan_v15.mjs`, `predicates_v3.mjs`; readiness READMEs `t3-afon-zone-row`, `t5-afon-button-handoff`, `t6-afon-target-size-position`, `t7-orientation-producer`, `t8d-afon-target-record`, `t9d-afon-display-size`, `t10b-afon-profile-codec`, `t3m-afon-editor-state-leak`; decisions `T17-custom-zones-and-step`, `T18-afon-outside-window-reads`, `T19-settings-export-import`, `T20-new-key-feasibility`; T21 result `ref/tasks/T21-reenable-and-tail-reset/run-20261130-161124/work/result.md`; overlay `ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv` and the T6 copy of the same rows; `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs` (factory cell widths). Input hashes are in `work/evidence-manifest.json`. Both decoded inputs match the hashes recorded by T4.

3. **Work performed:**
   - Read the brief, the decisions and the harness named above.
   - `python -I work\scripts\measure_layout.py`. The first run stopped on a quoted CSV field (`ValueError` on the T6 section column). The parser was changed to the csv module. The second run wrote `work/out/measure.txt`. A third run added the per-source collision split.
   - `python -I -c` dumps of the 15 profile-read rows against the archived CSV, and of the stock bytes at the pointer and face sites. Those dumps are copied into `work/out/sites.txt`.
   - Wrote `work/out/inventory.md` and `work/out/layout.md`.
   - Ghidra was not started. The new evidence is file bytes, CSV row counts, and the existing `head.txt` listing. No new disassembly was required for the counts.

4. **Files examined:** the paths in section 2. Addresses whose bytes were read from `inputs/00_0100_50000020.decoded.bin`: the section table `0x60029b28`, the end immediates at `0x60045e6c`, the sites in `measure.txt` lines 57–80, the pointer fields in `sites.txt`, and the `ff` runs reported in `measure.txt`.

5. **Files created:** `work/result.md`, `work/evidence-manifest.json`, `work/out/inventory.md`, `work/out/layout.md`, `work/out/measure.txt`, `work/out/sites.txt`, `work/out/cmd/profile-read.cmd.txt`, `work/out/cmd/sites.cmd.txt`, `work/scripts/measure_layout.py`, `work/scripts/write_manifest.py`. Each is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. `STATIC` — The decoded main is 33,554,368 bytes and resource 0106 is 143,523,776 bytes. Neither contains the byte sequence `olycompress`.
   2. `STATIC` — Section word2 is `1` for sections 6 and 7 and `0` for the other eight. Section 7 is `0x6103f000`–`0x6164b000`. The longest in-section `ff` runs are 1,776 bytes at `0x6031e910` (section 1) and 1,912 bytes at `0x60a8f088` (section 4).
   3. `STATIC` — `overlay-combined-t8.csv` has 3,262 rows, the same addresses and the same proposed bytes as the T6 overlay. Stock bytes match the decoded main at all 3,262 offsets. Sources: Z 368, central-edge 2,161, new 718, profile-read 15. Sections: 1,308 / 95 / 1,856 / 3.
   4. `STATIC` — Against `proposed-changed-bytes.csv` (3,617 rows): 3,214 addresses are in both, 48 are overlay-only, 403 are archived-only. Of the shared addresses, 2,289 propose the same byte and 925 propose a different byte.
   5. `STATIC` — Of the 368 Z rows, 349 addresses are in the archived CSV (167 same proposed byte, 182 different) and 19 are not. The span `0x6031e920`–`0x6031eae4` holds 447 overlay rows and 428 archived rows.
   6. `STATIC` — Both CSVs end the section-4 tail at `0x60a8f7d4`. The following 43 bytes, through `0x60a8f7ff`, are in neither CSV. In `0x6031e900`–`0x6031f000`, 70 bytes are `ff` and in neither CSV; the longest holes are 32 bytes at `0x6031efe0` and 16 bytes at `0x6031e910`.
   7. `STATIC` — No `ff` window of 48 bytes or more is free of both CSVs in the section-1 tail, the section-4 tail, or the last `0x800` bytes of section 2. `0x6031e9c0` and `0x6031e9b8` are in both CSVs.
   8. `STATIC` — Two binding records have first word `0x216`: index 62 at `0x615c59dc` and index 151 at `0x615c6234`. Their 24 bytes match. No image word equals `0x615c6234`. The directory base occurs at `0x6124f4f8`, `0x6124f579` and `0x6124f650`.
   9. `STATIC` — `0x60320000` for 10,008 bytes is `ff` and lies in the unloaded gap `0x6031f000`–`0x603ba800`.
   10. `STATIC` — Of the 15 profile-read rows, 13 propose the same byte as the archived CSV, `0x60a8f70b` proposes `a1` against the archived `9f`, and `0x60a8f719` is `ff` in stock and in the overlay and is not an archived row.
   11. `STATIC` — Stock at `0x611f7f3e` is `c9 06 f0 18 ca 08`. Stock at `0x610bf5e3` is `98 2c fd`; the overlay proposes `9e f5 25` and the archived CSV has no row there. Stock at `0x6017a5fc` is `cf 20 f8 fe f8`, and those 5 bytes are archived-only.
   12. `STATIC` — Page, source and action fields: `0x6158f0fc` = pointer `0x6158dc44` count 2; `0x61529cec` = pointer `0x61529812` count 2; `0x6150f5f0` = pointer `0x6150c514` count 2. Directory `+4` is `0x615c540c` and `+8` is `0x01a0`.
   13. `STATIC` — The head-copy listing stores end `0x60387094` at `0x60021105` and calls `0x6002332f` at `0x60021187` with destination `-0x5fca9000` and source `0x50336000`. The reset-head range contains no overlay row and no archived row. The face-table immediate `0x6037bedc` is at `0x611f7f37`.
   14. `INFERRED` — The overlay and the archived CSV are two proposed contents for the same tails. A native image has one byte per address. R1–R6 and R20 collide with the archived placement on the counts in findings 4 and 5. The detail is `work/out/layout.md` sections 1–2.
   15. `INFERRED` — Code that is not among the 3,262 overlay rows (menu stubs, getter, setter, pose predicate, editor restore, writer arm, display stubs, codec, store glue, AF-ON publication, the 48-byte face helper, I-cache) is estimated at 870–1,712 bytes, midpoint 1,266. The basis is the instruction groups in `work/out/inventory.md`. The 48-byte helper is the sum of the bytes in the T4 listing, not an estimate.
   16. `INFERRED` — That estimate does not fit in the 113 bytes free of both CSVs in these tails (finding 6 plus the smaller holes). The shortfall at the low end is about 750 bytes of code, and at the midpoint about 1,150, before the estimated 151 bytes of factory, codec and publication tables.
   17. `INFERRED` — Q7 (a) keeps the record in the existing `0x5b82` unnamed words. T20 correction 4 (registry rebuild of a new slot) does not apply to that record. It still applies to a bank-7-tail key, which this layout does not place.
   18. `INFERRED` — The section-7 compression contradiction is unchanged. This pass remeasured word2 and the absence of `olycompress`. It did not walk the flash callees again.
   19. `INFERRED` — S1–S6 in the inventory are emulator mechanism (logs, page 28, host wrappers, the unloaded binding copy, the second cache alias, the full working-copy snapshot, pose injection). A native image does not carry them. B1–B4 add no bytes: pass `0x5a11` and `0x5871` through, keep the captured size, do not consult the availability bit, and do not add an export record.

7. **Evidence for each claim:**
   1. `work/out/measure.txt` lines 2–3.
   2. `work/out/measure.txt` lines 5–28 and 42–52.
   3. `work/out/measure.txt` lines 93–99 and 133–136.
   4. `work/out/measure.txt` lines 135–136 and 321.
   5. `work/out/measure.txt` lines 137–141 and 323–328.
   6. `work/out/measure.txt` lines 244–254.
   7. `work/out/measure.txt` lines 351–354 and 394–395.
   8. `work/out/measure.txt` lines 82–90.
   9. `work/out/measure.txt` lines 30 and 54–55.
   10. `work/out/sites.txt` and `work/out/measure.txt` line 327.
   11. `work/out/sites.txt`, `work/out/measure.txt` lines 63–65 and 265–269 and 301.
   12. `work/out/sites.txt`. Session constants: `session_v5.mjs` lines 30–44.
   13. `ref/analysis/button-af/readiness/t4-afon-packaging/out/listings/head.txt` lines 18 and 36–40; `work/out/measure.txt` lines 345–348 and 390–392; `work/out/sites.txt`.
   14. Findings 4–7 and `work/out/layout.md` sections 1–2.
   15. `work/out/inventory.md`, the group table and the totals table. Helper bytes: `packaging-c1.md` lines 48–66, which add to 48.
   16. Finding 6 and finding 15. `work/out/layout.md` section 3.
   17. `ref/tasks/T20-new-key-feasibility/decision.md` lines 38–40 and 47–54; `codec_v3.mjs` lines 14–18; `afon_hooks_v14.mjs` lines 98–101 and 379–388.
   18. Finding 2; `ref/tasks/T4-afon-packaging/decision.md` lines 15–21; `ref/HARDWARE-STAGE0-RECORD.md` lines 212–220.
   19. `work/out/inventory.md` rows B1–B4 and S1–S6, with the file lines cited in those rows.

8. **Tests and outcomes:**
   - Overlay stock bytes against the decoded main: PASS. 0 mismatches (`measure.txt` line 133).
   - T4's 349-of-368 collision and the 43-byte section-4 remainder: PASS. Both counts match (`measure.txt` lines 248 and 328).
   - A 48-byte `ff` window free of both CSVs in the three tails: the search returned 0 (`measure.txt` lines 351–354). That is the measurement, and it is why the helper has no home in those tails.
   - No emulator run was started. Behaviour claims from T15–T21 are cited from those decisions, not re-run.

9. **New versus previously established:**
   - Findings 2, 5, 6, 8 (index 151), 9, 11 (face bytes and prologue), 13 and 18 confirm T4, T4b and `HARDWARE-STAGE0-RECORD.md` Finding 2's section bounds and the open compression contradiction.
   - Finding 3's equality of the T8 and T6 overlays is new for this pass.
   - Finding 4's 925 differing proposed bytes, finding 8's index-62 twin, and finding 10's one-byte profile-read difference against the archived CSV are new.
   - Findings 14–17 and 19 are the layout pass T4 asked for. The body sizes were unsized; the figures here are estimates with the basis in the inventory, except the 48-byte helper.

10. **Remaining uncertainties.** Whether either `0x216` record is unread. Physical reset order of the descriptor build, the key-port prologue and the first bucket read. Whether section 7's word2 means a re-encode. Q6 for the tails, including the candidate `ff` runs in sections 3, 5, 8, 9 and 10, whose references were not checked. No stock I-cache helper was identified, so the 8–16 byte figure is only a placeholder. The 870–1,712 range is an instruction estimate, not assembled code. The cursor-editor boundary in the T15 close (type-3 editors 2017, 2031, 2034) is outside this layout and is still open for hardware.

11. **Recommended next actions.** A static reader search that ties or excludes the remaining multiply-by-24 sites for the binding array, and a reference check of the section-10 tail `0x61aa42f0`–`0x61aa4800` and the section-5 tail `0x60adb5a0`–`0x60adb800` before either is treated as free. Finish or bound the flash-callee walk for mode `0x10200`. Keep the physical-reset watch and any section-7 edit on the hardware side of the plan. Do not assemble an image from these estimates.

12. **Deviations from the brief:** none.
