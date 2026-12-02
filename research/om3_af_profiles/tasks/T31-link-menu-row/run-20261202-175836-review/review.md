# T31 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, the evidence manifest, all evidence outputs and scripts, and the `audit/` records. Research checked includes the T3 row README, T3a design and decision, `T3i-design.md`, `T3i-help.md`, T3j results, `AFON-MENU-RESEARCH.md` §8 (“How a page-27 row opens its editor”), the T8 CSV, the run-11 routing and persistence code, codec v3 and v4, the T19 and T21 decisions, and the cited menu and descriptor decompilations. I checked the decoded image and 0101 string table directly and inspected the saved screenshot.

3. **Hash verification:** All 63 file entries, the separate `brief_sha256` field, and all declared output sizes match. The 24 files in the audit harvest also match their recorded hashes and sizes. Paths grouped below use the directory named on each line.

   - **MATCH** — `brief_sha256`, `brief.md`, `TASK.md`.
   - **MATCH** — `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin`, `om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin`.
   - **MATCH** — T8 run `20261119-132229`, `work/out/overlay-combined-t8.csv`.
   - **MATCH** — T15 run `20261129-113702`, `work/harness/` files `session_v5.mjs`, `afon_hooks_v14.mjs`, `plan_v15.mjs`, `real_v24.mjs`, `codec_v3.mjs`, `state_v1.mjs`, `predicates_v3.mjs`, `table_v2.mjs`, `check_table_v3.mjs`.
   - **MATCH** — T8b run `20261119-153249`, `work/scripts/lib_map_c1.mjs`. T9d run `20261119-202459`, `work/scripts/lib_valid_t9d.mjs`. T30, `dev/codec_v4.mjs`.
   - **MATCH** — T3 row `design/T3i-design.md`, `AFON-MENU-RESEARCH.md`, T19 `decision.md`, T21 `decision.md`.
   - **MATCH** — `ref/analysis/decompiled-main/functions/` files `60405865.c`, `604058bc.c`, `60419696.c`, `61203696.c`, `6124f4e5.c`.
   - **MATCH** — `om-emu/emu/` files `checks/lib/env.mjs`, `src/fw/model.mjs`, `src/lab/player.mjs`, `src/lab/play.mjs`, `scenarios/session_replay.mjs`, `src/lab/menuwalk.mjs`, `checks/lib/png.mjs`, `src/lab/display.mjs`, `host/nvram.mjs`, `src/core/cpu.mjs`, `src/core/interp.mjs`, `src/lab/menu.mjs`, `src/lab/nvramdoc.mjs`.
   - **MATCH** — `work/result.md` and `work/out/` files `row-recipe.md`, `page27.md`, `two-choice.md`, `link-row.md`, `donor.txt`, `strings-verified.txt`, `static-scan.txt`, `page27-obs.json`.
   - **MATCH** — `work/out/screens/` files `page27-01-page27.png`, `session-01.jsonl`.
   - **MATCH** — `work/out/cmd/` files `01-command.txt`, `01-stdout.txt`, `01-stderr.txt`, `01-exit.txt`, `01-shell.txt`, `starts.log`, `ledger.md`.
   - **MATCH** — `work/scripts/` files `static_t31.py`, `strtable_t31.py`, `donor_t31.py`, `t31.mjs`, `manifest_t31.py`.

4. **Claim-by-claim:**

   1. **OVERSTATED** — I verified all six structural spans, totaling 364 bytes, against the CSV. All 3,262 CSV rows agree with the decoded image’s stock bytes and address-to-offset mapping. The complete T3i recipe also includes the four-byte profile head at `0x6031E920`. Its first byte supplies the row’s initial value through the getter.
   2. **CONFIRMED** — Direct reads from 0101 give `@A040@AF Target Mode` for `0x0DD2` and `Choose the AF target area.` for `0x01A8`.
   3. **CONFIRMED** — `session_v5.mjs:349–378` installs the redirects, binding copy, hash node, private-face substitution and four `0x3D6F` value branches. The page and source writes each use an eight-byte buffer, including two zero bytes after the count.
   4. **CONFIRMED** — `afon_hooks_v14.mjs` uses codec v3 for the unnamed `0x5B82` cells and mirrors stock `0x99A1` index 0 or 1 writes to the zone byte. The UI-ID dispatch is in `session_v5.mjs`.
   5. **CONFIRMED** — The capture and readback show three rows in the reported order. The PNG shows the top Priority row highlighted, the AF-ON Priority row, and AF Target Mode with the All glyph.
   6. **SUPPORTED-NOT-INDEPENDENT** — The recorded highlight sequence is consistent with wrapping. The extractor reports identical text for the two Priority rows, so the post-wrap index remains inferred.
   7. **CONFIRMED** — Image reads show 66 page entries, stock page 27 count 2, and page 41 count 24 with the same viewer pointer. `FUN_61203696` bounds the page lookup at `0x42`. The relocated row array has four spare bytes before the descriptor. The scrolling mechanism and visible-row limit remain open.
   8. **CONFIRMED** — Stock UI `0x50` is a kind-4, two-choice row with descriptor `0x6061ABD0`, value bytes `00 01`, and face key 0. Its face records are On and Off and its help is eye-sensor text. The collateral face-key inventory omits the hole at 97.
   9. **CONFIRMED** — `0x3D70` is outside the mapped and index getter ranges and absent from the stock descriptor, binding, page-row, backup and My Menu fields checked. Editor `0x20A` is absent from the relevant 416-record binding array. This is bounded evidence of availability. The image halfword hits are still unclassified beyond the reported field checks.
   10. **SUPPORTED-NOT-INDEPENDENT** — Both saved records report exactly the stated getter returns. The out-of-range mapped and index paths independently agree with zero for `0x3D70` and `0x3D71`.
   11. **OVERSTATED** — The proposed layout totals 328 bytes. I verified that the proposed data and node fit outside the T8 overlay in the measured `FF` run after the 418-record binding copy. A fourth 36-byte row requires relocating the row array in this layout. The source list already has eight bytes available for four halfwords, and `FUN_611afaa1` copies the count supplied by the directory. Moving the source list is a layout choice. Placement is supported as an emulator candidate.
   12. **OVERSTATED** — The CRC-covered bit is correctly identified as bit 180, byte 22 bit 4. The proposed getter and setter need a validated codec v4 profile and a shared load/store path that retains `link`. Changing the encoder alone leaves `profileOf` without the boolean v4 requires. The idle probe also does not establish whether a mapped return of zero works when the chooser opens and commits.
   13. **OVERSTATED** — Index 3 is the proposed position. Bucket `0x70` has 14 stock nodes and the lookup traverses the chain to null. T19 supports the backup inference within the inspected writers. T21 supports reset retention as an inference for the tested E147 route. T31 did not exercise a v4 record or the proposed row through reset.

5. **Contradictions with established findings**

   - `T3i-design.md`, opening layout and “Value routing,” accounts for 368 overlay bytes, including the profile head that initializes the live value the getter reads. Q1’s 364-byte structural subtotal is correct. Its exclusion of the profile head from the complete recipe needs correction.
   - T3a’s `design.md`, “Native insertion points still required,” records that mapped key zero made the editor treat the row as unset in early probes. T3i’s working recipe returns `0xA70F` for `0x3D6F`. This leaves Q4’s proposed zero return unresolved for a working second chooser.

6. **Alternative explanations** The shared Priority label could hide which row the cursor returned to. A 24-entry table with the same viewer pointer could be paged, scrolled, filtered, or handled differently by the page’s state. Zero getter returns can be stock fallback responses. Stock `FF` and absence from the T8 CSV establish a candidate span, while other runtime ownership and hash reinitialization remain untested.

7. **Scope and safety:** The ledger records one `node26` emulator start with all four raw files, empty stderr, exit `0`, and a successful final JSONL record. The import check exits before `runZone`. The driver labels its setup actions and adds no trial setting write. The inherited harness applies the existing T8 CSV in memory and uses in-memory NVRAM. Ghidra was not started. The isolation audit reports zero violations and zero changes, and the checkout HEAD matches the recorded pin. The audit shows four pre-existing OM-Emu modifications. The copied diff’s raw SHA-256 differs from the input audit’s `local_diff_sha256`, whose serialization is unspecified, so I relied on the isolation audit for the before-and-after comparison. I found no new firmware artifact, hardware recommendation, or evidence of writes outside `work/`. This review did not rerun the emulator, Ghidra, or evidence scripts.

8. **Required corrections**

   1. Complete Q1 with the four-byte profile head and explain its default-value role. Report 364 structural bytes and 368 bytes for the full recipe. Record the actual eight-byte page and source writes.
   2. Keep wrap, fourth-row navigation, and long-page behavior at their demonstrated evidence levels. Describe moving the source list as a choice, retain 328 bytes for the listed layout, and correct the face-key holes to 48, 49, and 97.
   3. Scope `0x3D70` availability to the inspected maps and fields. Mark mapped key zero as a chooser hypothesis. Specify v4 decoding and validation, the Off default for valid v3 records, and how the new boolean survives subsequent load and store operations. State the proposed setter’s `D1` input and success return.
   4. Scope backup and reset predictions to T19’s inspected writers and T21’s tested route. Cover the 0100 image used by `patchedFirmware` explicitly in the evidence manifest, alongside other sources relied on in the revised report.

   **Optional improvements:** Record the selected row ID or cursor index on each Down in a later validation. Document the serialization used for the input audit’s diff hash so the archived diff can be compared directly.