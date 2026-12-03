# T32 result

1. **Task identifier and brief version used:** T32-free-chooser-editor-id, brief version 2026-12-02. Brief sha256 `10ade5061305f49997c5f68a33bcaeda35cade2b956bbeed81aacc0623aedbb5`.

2. **Research baseline used:** `brief.md` §0–§3; `TASK.md`; `templates/result.md`. Read first, as the brief names them: `ref/tasks/T31-link-menu-row/decision.md`; `ref/tasks/T31-link-menu-row/run-20261202-172509/work/out/link-row.md`; `ref/analysis/button-af/readiness/t3-afon-zone-row/README.md`, `design/T3i-design.md`, `t3j/result.md`; `ref/analysis/button-af/AFON-MENU-RESEARCH.md` §8; `ref/tasks/T30-v29-harness/dev/row/session_v6dev.mjs` and `qm_row_v1.mjs`. Also T3f `design/T3f-binding.md`, T3h `design/T3h-faces.md`, and the T3f listings `disasm-f4e5-f1.txt` and `disasm-f11a-f1.txt`. Input hashes, recomputed in `work/evidence-manifest.json` and matching the session log: main `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`; resource 0106 `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`; string block `om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin` `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`.

3. **Work performed:**
   - `python -I work/scripts/scan_bind_t32.py`. Wrote `work/out/bind-keys.txt` (screen table, +12 distribution, absent ids, action-record counts).
   - `tools\bin\run-ghidra.cmd -postScript OM3DisasmRanges.java <abs out> 6124f1b0 55 61283b1c 100 6128bc81 30 6127e750 12 611c8918 20 -log <abs log>`. Wrote `work/out/disasm-ranges.txt`. Exit 0.
   - `node26 work/scripts/qm_row_v1.mjs 20b --import-check`. Exit 0. Not an emulator start.
   - `node26 work/scripts/qm_row_v1.mjs 20b`. Emulator start 01, `QM_LINKEDITOR` `20b`. Exit 0.
   - `node26 work/scripts/qm_row_v1.mjs 20f`. Emulator start 02, `QM_LINKEDITOR` `20f`. Exit 0.
   - `python -I work/scripts/pack_raw.py`. Raw files and `work/out/screens/`.

4. **Files examined:** the baseline documents above; image `inputs/00_0100_50000020.decoded.bin`; decompiled `611c7718.c`, `611f7ee1.c`, `61205433.c`, `6124f11a.c`, `6124f4e5.c`; listings `disasm-f4e5-f1.txt`, `disasm-f11a-f1.txt`, `disasm-tpl-r4.txt`, `work/out/disasm-ranges.txt`. Addresses: `0x6124f4e5`, `0x6124f522`, `0x6124f54c`, `0x6124f556`, `0x6124f181`, `0x6124f215`, `0x6124f221`, `0x611c7718`, `0x6153ad38`, `0x6153b018`, `0x6153af70`, `0x611f7ee1`, `0x61205433`, `0x615c540c`, `0x615c6624`, `0x615cc934`.

5. **Files created:** `work/result.md`, `work/out/dispatch.md`, `work/out/candidates.md`, `work/out/test.md`, `work/out/alternative.md`, `work/out/screens/`, `work/out/cmd/`, the scripts under `work/scripts/`, and the scan and disassembly logs. `work/evidence-manifest.json` lists every other file under `work/`.

6. **Findings:**
   1. STATIC. `FUN_6124f4e5` maps the editor id to a binding record. `FUN_611c7718` then maps binding word +12, not the editor id, through the table at `0x6153ad38`, stride 8, count 125.
   2. STATIC. `0x1E6` has no stock record. The zone harness record keeps +12 = `0x42`. That key's only handler is `FUN_611f7ee1` at `0x611f7ee1`, which calls `FUN_611f7f01`, the generic chooser that reads the face key and the UI.
   3. STATIC. The link driver copies `0x615c6624` and rewrites the editor id and the UI only. +12 stays `0x54`, handler `FUN_61205433`. That is a different entry.
   4. STATIC. No editor id both selects `FUN_611f7ee1` and lacks a record in the 416. The 97 records with +12 = `0x42` (96 ids; `0x216` twice) are all inside the 416.
   5. OBSERVED-EMU. Editor `0x20b` on the Position Link row opens "Assign Folder to Copy to", with no Off/On faces, no setter call, and no store.
   6. OBSERVED-EMU. Editor `0x20f` opens the same screen, with the same `linkLog` (five gets), `link` false, and `decoded` null.
   7. INFERRED. A hook at `0x6124f523` can pass the appended `0x3D70` record, but the screen stays the +12 = `0x54` widget unless that record's +12 is `0x42` and its face key is the Off/On key.
   8. INFERRED. No free editor id is usable with the driver's template. The route left open is an appended record with +12 = `0x42` on an id the zone record does not own. The choice of hook versus rewriting those two fields is not made here.

7. **Evidence for each claim:** (1) `work/out/dispatch.md`; `disasm-f4e5-f1.txt` lines 36–37 and 55–68; `disasm-f11a-f1.txt` lines 56–58; `work/out/disasm-ranges.txt` lines 45–51; `disasm-tpl-r4.txt` lines 17–33. (2) `work/out/bind-keys.txt` lines 94, 193 and 200; `611f7ee1.c` lines 8–12; T3h on `FUN_611f7f01`. (3) `bind-keys.txt` line 192 (template raw) and line 73; `session_v6dev.mjs` line 411. (4) `work/out/candidates.md`; `bind-keys.txt` lines 136 and 200–211. (5) `work/out/test.md`; `work/out/row/20b/session-20b.jsonl` step `row-ok-open` and `row-result`; `work/out/screens/page27-20b-chooser.png`. (6) `work/out/row/20f/session-20f.jsonl` the same steps; `work/out/screens/page27-20f-chooser.png`. (7) `work/out/alternative.md`. (8) claims 4–7.

8. **Tests and outcomes:**
   - FAIL. `0x20b` as a free chooser id. The screen is "Assign Folder to Copy to". No Off/On pair, no setter, no codec-v4 store. Exit 0.
   - FAIL. `0x20f`, same outcome. Exit 0.
   - BOUNDARY. The import check. Exit 0, no `runZone`, not counted as a start.

9. **New versus previously established:**
   1. New. The brief's hypothesis that the screen comes from a dispatch separate from the 416 is not what the bytes do. The class is a field of the binding the editor id selects.
   2. Confirms T3f: `0x1E6` is absent from the 416, and the harness record is the `0x1e3` record with id and UI changed.
   3. New, as the reason the prior `0x20A` screen differed from `0x1E6`.
   4. New.
   5. New observation. Same title the brief records for `0x20A`.
   6. New observation.
   7. New. The lookup key itself is the one T3f described.
   8. New.

10. **Remaining uncertainties.** The title string inside `FUN_61205453` was not traced; the title is tied to that handler by the two runs sharing +12 = `0x54`, not by a string-id xref. A record with +12 = `0x42` and an Off/On face key was not executed. Integers `0x20a`–`0x20f` also appear as arguments of other functions; those calls were not each classified past the ones named in `work/out/candidates.md`.

11. **Recommended next actions.** Repeat the row driver with an appended record whose +12 is `0x42`, whose UI is `0x3D70`, and whose face key selects the Off/On list, on an editor id other than `0x1e6`. That is the route claim 8 leaves open. Whether the change is the copied record or a hook at `0x6124f523` is still open.

12. **Deviations from the brief.** The shell rejected an assignment of `QM_LINKEDITOR` and rejected redirection of the emulator. The copied driver sets `QM_LINKEDITOR` from the run id when it is unset; `session_v6dev.mjs` still reads that variable. Stdout files are the session JSONL with the captured `ROW` line inserted before `done`. Two starts of the four allowed were used. `ref/`, OM-Emu, the harness, and the T30 dev files were not modified.
