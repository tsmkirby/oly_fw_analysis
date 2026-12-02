# T25 result

1. **Task identifier and brief version used:** T25, stock mechanisms for AF-ON quick move and the position link. Brief version 2026-12-01. Agent Grok 4.7 High. Section 0 of the brief governs the labels: OBSERVED-EMU, STATIC, INFERRED.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/tasks/OWNER-2026-12-01/decision-owner.md` items 6 and 7; `ref/analysis/button-af/FEATURE-SPEC.md` (quick move and the link); T6, T3m and T7 readiness notes (`profile-layout.md`, `orientation-producer.md`, `AFON-MENU-RESEARCH.md` banks); T17 `decision.md` (step and custom zones); harness `afon_hooks_v14.mjs`, `codec_v3.mjs`, `session_v5.mjs`, `plan_v15.mjs`, `real_v24.mjs` imported read-only. Input image `inputs/00_0100_50000020.decoded.bin` (base `0x60021020`) and resource `inputs/02_0106_458c0020.decoded.bin`. OM-Emu is the pinned checkout, touch off, `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Hashes are in `work/evidence-manifest.json`.

3. **Work performed:**
   - Byte scan of the stock image (`work/scripts/scan.mjs`) into `work/out/scan.md`.
   - Ghidra read-only: `tools\bin\run-ghidra.cmd -postScript T25Disasm.java <abs disasm path> -log work\out\ghidra-disasm.log`. Output `work/out/disasm.txt` (376 lines).
   - Dry import `node26 work/scripts/t25.mjs --dry 00`. Not a counted start. Exit 0. `runZone` not called.
   - Counted starts, four of five, ledger in `work/out/cmd/ledger.md`:
     - `01` stock image. Exit 1. Stopped after the four bare arrows (`readGetter` imported from the wrong module).
     - `02` stock image. Exit 0. Arrows, Single, custom C1, edge walks, AF-ON held.
     - `03` stock image. Exit 0. Twenty-four dial detents on the direct screen.
     - `04` candidate image, `afon_hooks_v14` unchanged, save witness off. Exit 0. AF-ON held arrow, then one free arrow.

4. **Files examined:** the baseline above; `om-emu/emu/src/lab/play.mjs` (`key`, `screen`, `switch_input`); `playui.mjs` control rows; `models.mjs` E147 still/movie labels; `all-functions.c` at `FUN_603f3fee`, `FUN_603f4223`, `FUN_603f42e5`, `FUN_6041937f`, `FUN_6041985d`, the writer at `0x609b3c79`. Disasm addresses: `0x603f3fee`, `0x603f4223`, `0x603f42e5`, `0x603f46cb`, `0x6041937f`, `0x6041985d`, `0x609b3c79`, `0x6119af02`.

5. **Files created:** everything under `work/` listed in `work/evidence-manifest.json`. Nothing was written under `ref`, `om-emu`, or the harness.

6. **Findings:**

   1. OBSERVED-EMU. On the stock image, with stills and mode dial P, each of right, left, down and up from the shooting screen enters the direct target screen and moves the point in that same press. There is no earlier selection step. No button-function cell was written. Step 3,3 moves by 3 and by 117. The boot zone index 0 is Small (2), not All.

   2. OBSERVED-EMU. That move writes working-copy key `0x8b54` index 1338 (`0x53a`) and returns at `0x6041987e`, then writes `0x5962` index 0 and `0x88b2` index 0 and returns at `0x604193c7`. Other `0x5962` indices stay 526. The raw halfword at `0x629526c0` matches `0x88b2[0]`.

   3. OBSERVED-EMU. Single uses the same step and the same returns. Custom zone 6 writes `0x5871` indices 0 and 1 to 1 and then moves by 1 and by 39. Returning to Single writes the step back to 3,3.

   4. OBSERVED-EMU. The consumer at `0xa33ca384` stays `14,2,2,0,27,0,39,0,0,0` across every stock arrow and every stock S1. Its first halfword is 526. These S1 downs did not publish the new point.

   5. OBSERVED-EMU. On the stock image, AF-ON down then right leaves the screen on shooting, leaves the live cell unchanged, and produces no setter record. The owner byte `0xa031ed04` stays 0xFF, and a watchpoint on it during the right press records no access.

   6. STATIC. The stock image has no immediate of `0xa031ed04`. The candidate overlay relocates immediate `a031e924` to `a031ed04` at `0x60a8f18e`, `0x60a8f215` and `0x60a8f65b`.

   7. OBSERVED-EMU. On the candidate image, AF-ON down sets `0xa031ed04` to 2 and sets the consumer's first halfword to 400, the seeded mirror position (`144,1,0,0,255,0,255,0,0,0`). The right arrow while the byte is 2 changes neither the live cell nor the consumer. Release sets the byte to 0 and the consumer's first halfword back to 526. A later free right moves the live cell 526 → 529 and opens the direct screen, as on the stock image.

   8. OBSERVED-EMU. One main-dial detent cycle on the direct screen is Small 2, Cross 3, Mid 5, Large 10, All 0, Single 1. The live index stays 409 through All and back to Single. Kind is 2 only while the zone is All. The position is one index, not rescaled, and the Single point is kept while the zone is All.

   9. OBSERVED-EMU. With step 3,3, Single and Large both stop at index 310 (column 37). The next step of 3 would leave the 39-column row. Large did not stop further in.

   10. STATIC. `FUN_603f4223` adjusts only zone types 6–9, and only when the position is at most `0x41c` (1052). `FUN_603f42e5` is the wider adjuster; a zero size byte jumps to `0x603f46bf`. The half-press writer loads `0x88b2` at `0x609b3cc0`.

   11. STATIC and OBSERVED-EMU. In this landscape session, with both Orientation Linked cells equal to 1, the standard position the editor writes is `0x88b2[0]` together with `0x5962` index 0. The writer, when it runs, reads `0x88b2` and not `0x5962`. The shadow word `0x62953c10` stayed 526 and is not that cell. The 16 bytes at `0x60379d64` are editor-session state.

   12. STATIC and INFERRED. `codec_v3.mjs`: 26-byte record, version field accepts only 3, 8 spare bits in byte 25 outside the CRC, and `decode` returns null if that byte is non-zero. A one-bit flag fits in the spare byte without growing the record or disturbing the CRC, and a stored 1 is the current "no profile" fallback. The pad bits are not free. See `work/out/codec-room.md`.

   13. INFERRED. Item 7, quick move. Stock already moves the standard point, by the direct-editor path in finding 2, when AF-ON is not held. While AF-ON is held, that path does not run. On the stock image the hold is not visible at `0xa031ed04`. On the candidate image the hold is the byte value 2, and the consumer already carries the AF-ON point, but the arrow writes neither the live cell nor the consumer. The AF-ON side would have to intercept the arrow while that byte is 2. Stock does not move a separate AF-ON point. No design is chosen here.

   14. INFERRED. Item 6, position link. The standard position a link would read on the shooting screen is `0x88b2[0]`, which in this landscape linked session is the same index as `0x5962[0]`. It is one grid index for every preset zone. Switching through All leaves the index in place and sets kind to 2; switching back to Single restores kind 0 and the same index. The half-press consumer is a separate record and was not refreshed by the S1 presses in this task. The AF-ON point the candidate publication used is the mirror position, not the live cell. Open questions are in section 10. No design is chosen here.

7. **Evidence for each claim:**

   1. `work/out/02-stock/samples.json` rows `pre-right` through `bare-up`. Screens `work/out/screens/t25-02-shoot-0.png` and `t25-02-bare-right.png`, `t25-02-bare-left.png`, `t25-02-bare-down.png`, `t25-02-bare-up.png`. `playui.mjs` arrow rows have no button-setting sid.

   2. `work/out/02-stock/setters.json`: key 35668 (`0x8b54`) index 1338 back 1614911614 (`0x6041987e`); keys 22882 (`0x5962`) and 34994 (`0x88b2`) index 0 back 1614910407 (`0x604193c7`). Session 01 has the same four moves. `work/out/disasm.txt` at `0x6041985d` and `0x6041937f`.

   3. Samples `single-*` and `custom-*`. Setter key 22641 (`0x5871`) on `custom-dial-4` (value 1) and `walk-single-dial-0` (value 3), back `0x604193c7`.

   4. `consumer` field of every row in `work/out/02-stock/samples.json`.

   5. Samples `afon-before`, `afon-held`, `afon-held-right`, `afon-up`. `work/out/02-stock/owner-watch.json`. Screens `t25-02-afon-held.png` and `t25-02-afon-held-right.png`.

   6. `work/out/scan.md` (0 hits for the owner address). `overlay-combined-t8.csv` lines that say `relocate owned immediate a031e924 to a031ed04`.

   7. `work/out/04-cand/samples.json`. Mirror seed in `work/out/04-cand/trial-writes.json`. Screens `t25-04-cand-afon-held.png`, `t25-04-cand-held-right.png`, `t25-04-cand-free-right.png`.

   8. `work/out/03-ring/ring.json` and `work/out/cmd/03-stdout.txt` (`ring-open-before` live 526, then live 409). Screenshot `t25-03-ring-end.png`.

   9. `work/out/02-stock/edge-single.json` and `edge-large.json`.

   10. `work/out/disasm.txt` lines for `0x603f4223` (the `cmp 0x41c` at `0x603f429f`) and `0x603f42e5` (the `jmp 0x603f46bf`). Writer `mov 0x88b2,D0` at `0x609b3cc0`. Image bytes: `0x27` at offset `0xb9` of `0x603f4223`; inside `0x603f42e5`, `0x1c04` at `0x36b` and `0x27` at `0x382` and `0x3d1`.

   11. Samples: `pos[0]` tracks `live`; `shadow` stays 526; `global` at `shoot-0` differs from `single-right`. Disasm `0x609b3cc0`. UI map checked in the image table at `0x6062555c`.

   12. `codec_v3.mjs` lines 14–47, 71–75, 160–161, 173–184. `work/out/codec-room.md`.

   13. Findings 1, 2, 5, 6 and 7. `work/out/arrow-path.md`.

   14. Findings 8, 10 and 11. `work/out/position.md`.

8. **Tests and outcomes:**

   - PASS. Dry import prints spare 8, used 200, record 26, version 3, and does not call `runZone`.
   - PASS. Session 02: one move per direction from the shooting screen, with screenshots, live cells, and setter return addresses. Single and custom C1 included.
   - BOUNDARY. Stock S1 consumer bytes were captured and did not change. The half-press writer was not observed storing the new point.
   - PASS. Session 02: AF-ON held, one right, no live-cell change, owner byte unchanged.
   - PASS. Session 04: the same arrow while owner is 2; consumer stays at the AF-ON point; the free arrow afterwards moves the standard point.
   - PASS. Session 03: Single → Large → All → Single keeps index 409.
   - BOUNDARY. Session 02's post-edge dial walk did not reach zone 0. Session 03 is the zone-switch result.
   - FAIL. Session 01 exited 1. It is a counted start. Session 02 repeats the part it finished.
   - PASS. Exit files `00`, `02`, `03`, `04` are `0`. Exit file `01` is `1`. Each matches its shell file.

9. **New versus previously established:**

   - Finding 1 is new. T7 opened the direct screen with Up and then moved. Here the first arrow from the shooting screen does both.
   - Finding 2 confirms the T8c / `AFON-MENU-RESEARCH.md` saved-index account for landscape (index 0) and contradicts the T7 note that this direct editor writes the change index (index 1), for a session whose link cells are both 1.
   - Finding 3 confirms T17: step 3,3 moves 3 and 117; selecting a custom zone writes step 1,1.
   - Finding 8 confirms one 39-column index, centre 526, and is new for the All round-trip: the index survives kind 2.
   - Finding 11 contradicts treating `0x62953c10` as the live position. The live storage that matched the getter is `0x629526c0`.
   - Findings 5–7 are new for this question: the stock image does not update `0xa031ed04`; the candidate image does, because the overlay relocated the immediate; the arrow still does not move a separate point.
   - Finding 12 is new from `codec_v3.mjs` and confirms that file's own spare and version checks.

10. **Remaining uncertainties.**

    - The stock S1 presses did not enter the half-press writer, so the kind-2 rule that forces position 526 was not re-observed. The stored index during All is 409; what a later successful S1 would publish was not captured.
    - Pose stayed landscape. Indices 4 and 2 (EXIF 6 and EXIF 8 in the saved-index table) were not written. The link cells stayed 1, so the `0x53a` / `0x53b` selector was not seen both ways.
    - No button-function setting was changed. The run does not show a setting that would make the arrows do something else.
    - `FUN_603f42e5`'s per-zone limit tables were not executed as the stop in the edge walk. The walk stopped where a step of 3 no longer fits.
    - Session 04 did not record setter return addresses, because the hook occupies `0x60063431`.
    - Why session 02's dials after the edge walk ignored the ring in finding 8 is not known. The fresh ring is the evidence used.

11. **Recommended next actions.** None chosen. The brief stops at the mechanisms. A later task that designs quick move or the link would start from findings 13 and 14, and would have to decide the codec change finding 12 says is required before a stored 1 can survive `decode`.

12. **Deviations from the brief.**

    - The stock sessions used the stock image plus `zoneK1eSession` setup and boot, hooks off, save witness off. The brief allows the stock image or the K1e session without the candidate hook. The K1e overlay image was not loaded on those runs. The candidate run loaded `T8_OVERLAY` and `afon_hooks_v14`.
    - `still_movie` and `mode_dial` were set on the open session before `driveSession`, because `switch_input` is rejected inside the body.
    - Session 01 is a failed counted start. The getter used afterwards is the one `afon_hooks_v14` exports.
    - Session 02 did not reach All by dialling after the edge walk. Session 03 did, on a fresh direct screen.
    - The candidate setter log is empty. Cell samples are the record for that run.
