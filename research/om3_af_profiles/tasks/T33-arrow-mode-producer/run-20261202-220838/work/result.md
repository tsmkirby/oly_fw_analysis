# T33 result

1. **Task identifier and brief version used:** T33, brief version 2026-12-02. Section 0 overrides the rest of the brief. No design is chosen.

2. **Research baseline used:** `brief.md` §0–§3. `TASK.md`. `templates/result.md`. Read first, as the brief names them: `ref/tasks/T30-v29-harness/dev/edge/README.md`, the T30 driver `qm_v1.mjs` and hook `afon_hooks_qm.mjs`, the T28 decision (the producer of the two argument words was unidentified; the wrapper drops when `*A1 == 1`; a free arrow is `0x9f` / `0xaf`), and the T25 and T29 decisions. Decompilations used: `6108166e.c`, `61082377.c` (callers), `610b43f9.c`, `610b4c00.c`, `610b9eb7.c`, `610b9fdb.c`, `610ba097.c`, `61085086.c`, `61091e4b.c`, `6109fec4.c`, `610c7fa9.c`. Image `inputs/00_0100_50000020.decoded.bin`, resource 0106, resource 0101. `om-emu/emu/src/core/cpu.mjs` for instruction lengths and the store encodings. `om-emu/emu/src/fw/models.mjs` E147: image base `0x60021020`, `rom_sha256` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, `res_len` 10197472, `res_sha256` `119370d5dab0d5fc9b1e58357f3fd60595603076127ab60199a4c2bc5712d724`. Recomputed this run: main matches; 0106 is `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`; the 0101 prefix of 10197472 bytes matches; the full 0101 file is `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`. OM-Emu was not patched. Hashes of the compared sources are in `work/evidence-manifest.json`.

3. **Work performed:** Four emulator starts, in order. Each is `cmd /c work\out\cmd\run-NN.cmd`, which calls `node26` by name.
   - Start 01: `set QM_EDGE=1` then `node26 work\scripts\qm_v1.mjs stock q01`. Stock edge. Mode-word watches only.
   - Start 02: `set QM_EDGE=1` then `node26 work\scripts\qm_v1.mjs cand q02`. Candidate edge. Same watches.
   - Start 03: `set QM_INEDIT=1` then `node26 work\scripts\qm_v1.mjs stock q03`. Stock sequence that presses Right again while the direct screen is open, then closes it. Scratch watches added.
   - Start 04: `set QM_EDGE=1` then `node26 work\scripts\qm_v1.mjs cand q04`. Candidate edge again, same script as start 03.
   Not starts: `node26 --check work\scripts\qm_v1.mjs`; `node26 work\scripts\scan-imm.mjs`; `node26 work\scripts\dump-sites.mjs`; one `node26 --input-type=module` walk of `FUN_61082377`. Ghidra was not launched. The fifth start was not used. The ledger is `work/out/cmd/ledger.md`.

4. **Files examined:**
   - `inputs/00_0100_50000020.decoded.bin` at `0x610ba1ad`–`0x610ba1b2` (publisher copy), `0x610b45ce`–`0x610b45d1` (`0x9f`), `0x610b4654`–`0x610b4657` (`0xaf`), `0x610ba00b` (`0x11` / `0x13` store), `0x610b9ee7` (scratch reset to 1), `0x610b4dd2`–`0x610b4dd5` (`0xa0`), `0x61091ef1`–`0x61091ef4` (`0xb0`), `0x6109fed8`–`0x6109fedb` (`0xb0`), and the key/index pair at `0x61311fd4` / `0x61311fe4`. Bytes are in `work/out/sites.txt`.
   - Decompilations listed in section 2.
   - T30 `ref/tasks/T30-v29-harness/dev/edge/qm_v1.mjs`, `afon_hooks_qm.mjs`, `codec_v4.mjs`, `README.md`.
   - `om-emu/emu/src/core/cpu.mjs` (encodings of `0x2c`, `0x60`–`0x6f`, `0xf8`) and `om-emu/emu/src/fw/models.mjs` E147 record.
   - Session logs `work/out/cmd/01-stdout.txt`, `02-stdout.txt`, `03-stdout.txt`, `04-stdout.txt`.

5. **Files created:** Everything under `work/` except this manifest's own file is listed in `work/evidence-manifest.json`. The records the brief names are this file, `work/out/producer.md`, `work/out/desync.md`, `work/out/options.md`, and `work/out/cmd/`. The driver copy and the two byte-copied T30 files are under `work/scripts/`. The copy notes are `work/out/cmd/copies.md`.

6. **Findings:**
   1. OBSERVED-EMU. In q01, q02, q03, and q04 the only stores of `0x6246593c` and `0x62465954` are `0x610ba1b2` and `0x610ba1f4`. The uncached aliases were not stored.
   2. STATIC. Those two instructions are in `FUN_610ba097`. They copy source+`0x20` to dest+`0xc` and source+`0x38` to dest+`0x24`.
   3. OBSERVED-EMU. For the Right-key object the destination base is `0x62465930` and the source base is `0x62458510`, stable across q03 and q04.
   4. STATIC. `FUN_6108166e` calls `FUN_610ba097` at `0x61081af1` and `0x61081c73`. `FUN_61082377` calls it at `0x610826a8` and `0x61082795`. The wrapper `FUN_610c7fa9` is called later, at `0x61081e41` and `0x61081e59`.
   5. OBSERVED-EMU. A free Right from the shooting screen publishes `0x9f` / `0xaf`, the screen becomes direct, and live advances (q01 `b-right-down`, 526 → 529).
   6. STATIC. `0x9f` is the immediate stored by `FUN_610b43f9` at `0x610b45d1` (`in_A1[8] = 0x9f`). `0xaf` is the immediate stored at `0x610b4657` (`in_A1[0xe] = 0xaf`) when `FUN_6108437d()` is nonzero. The function logs `CheckModeDirectSubAppStateShooting` and sets `_DAT_62b7f9b8` to 0 on that path.
   7. OBSERVED-EMU. A held Right before any direct screen publishes 1 and then `0xb0`. The screen stays shooting (q01 `right-down-2`, q04 `right-down-2`). q04's scratch log for that key has no `0x9f` store.
   8. STATIC. 1 is the scratch default written by `FUN_610b9eb7` at `0x610b9ee7` and `0x610b9f03`. `0xb0` is written by `FUN_6109fec4` at `0x6109fedb` and by `FUN_61091e4b` at `0x61091ef4`.
   9. OBSERVED-EMU. A second Right while the direct screen is open publishes `0x11` and live advances (q03 `right-down-3`, 529 → 532, screen stays direct). The scratch store is `0x610ba00b`.
   10. STATIC. `0x610ba00b` is in `FUN_610b9fdb`, which stores the second dword of the 16-byte entry whose first dword is the key. The image contains key `0x01000016` / index `0x11` at `0x61311fd4` and key `0x01000017` / index `0x13` at `0x61311fe4`, and the same pair at the other addresses in `sites.txt`.
   11. OBSERVED-EMU. AF-ON down over the open direct screen publishes `0xa0` then `0xb0`, the GUI returns to `0x0108`, and the next free Right publishes `0x9f` again (q01 `afon-down-7`; q03 `afon-down-5` and `right-down-12`). OK does the same return, through `0x14` / `0x16` then `0xb0` (q03 `post-ok-up`).
   12. STATIC. The `0xa0` store at `0x610b4dd5` is inside `FUN_610b4c00`. Ghidra marked that block unreachable. The emulator executed it.
   13. OBSERVED-EMU. On the candidate, the claimed open-editor press still runs `FUN_610b43f9` (`0x9f` / `0xaf` at `0x610b45d1` / `0x610b4657`) and the screen stays shooting, point 403 → 406, live 529 (q04 `right-down-11`). The release of that press publishes `0x13` from `FUN_610b9fdb` at `0x610ba00b`. AF-ON up then publishes 1.
   14. OBSERVED-EMU. The write that puts `0x11` in `0x6246593c` is the next free Right: scratch `1 → 0x11` at `0x610ba00b`, then `0x610ba1b2` copies it (q04 `c-free-right-down`; the same copy is q02 line 100). Live stays 529. The shooting screen ignores it. The word is `0x11` for that down. The up then publishes `0x13`.
   15. OBSERVED-EMU. After the claimed press, q04's scratch log has no store at `0x610b4dd5` and no `0xa0`. The close path that stock uses to get the next Right back to `0x9f` does not run.
   16. INFERRED. `FUN_610b43f9` both writes the open-editor indexes and commits the state that makes the following key use `FUN_610b9fdb`. The claim at `FUN_610c7fa9` is after both. Three ways to stay in step, with no choice made, are in `work/out/options.md`: skip `FUN_610b43f9` on the claimed press; undo the state that function commits, which a write to the two argument words does not do because `FUN_610ba097` overwrites them on the next key; or run the stock close (`FUN_610b4c00` and `FUN_61091e4b`), which is not a single send through `FUN_610c7fa9`.

7. **Evidence for each claim:**
   - 1. `01-stdout.txt` line 52, `03-stdout.txt` line 118, `04-stdout.txt` line 134. No `w0u` / `w1u` line in those logs.
   - 2. `610ba097.c` lines 102 and 115. `sites.txt` lines 53–60.
   - 3. `03-stdout.txt` line 11, `04-stdout.txt` line 14, and `work/out/qm/q03-stock/source-pubs.json`, `q04-cand/source-pubs.json`.
   - 4. `sites.txt` lines 814, 825, 843, 845, and the two calls appended at the end of that file.
   - 5. `01-stdout.txt` lines 27–28.
   - 6. `610b43f9.c` lines 214–247 and 269. `sites.txt` lines 22–23 and 32–33. `04-stdout.txt` lines 105–106.
   - 7. `01-stdout.txt` lines 18–19 and 62–63. `04-stdout.txt` lines 93–94 and 144–145.
   - 8. `610b9eb7.c` lines 22 and 30. `6109fec4.c` lines 7–9. `sites.txt` lines 49–50 and 80–81 and 76–77.
   - 9. `03-stdout.txt` lines 22, 79, and 130.
   - 10. `610b9fdb.c` lines 19–31. `sites.txt` lines 41–42 and 117–118.
   - 11. `01-stdout.txt` lines 29–30, 72–76, and 92–93. `03-stdout.txt` lines 26, 83–86, 103–108, and 111–112.
   - 12. `610b4c00.c` lines 3–4. `sites.txt` lines 67–68. `03-stdout.txt` line 83.
   - 13. `04-stdout.txt` lines 54, 123–127, 166–170.
   - 14. `04-stdout.txt` lines 61, 129, 171–172. `02-stdout.txt` line 100.
   - 15. `04-stdout.txt` lines 119–132, which contain no `0x610b4dd5` and no `0xa0`.
   - 16. `work/out/options.md`, from claims 4, 6, 13, 14, and 15.

8. **Tests and outcomes:**
   - q01 stock edge: PASS. Exit 0, summary `ok: true`, 15357 ms. Held Right publishes 1; free Right opens direct at `0x9f` / `0xaf`; AF-ON down closes it back to `0xb0`.
   - q02 candidate edge: PASS. Exit 0, summary `ok: true`, 19310 ms. The claimed press stays on shooting and the next free Right copies `0x11`.
   - q03 stock in-editor: PASS. Exit 0, summary `ok: true`, 13970 ms. Right while direct is open publishes `0x11` and moves the point; AF-ON down and OK each return the next Right to `0x9f`.
   - q04 candidate edge with scratch watches: PASS. Exit 0, summary `ok: true`, 19253 ms. Same desync as q02, with the scratch PCs named.
   - BOUNDARY. Which copy of the `(0x01000016, 0x11)` table was the live pointer was not logged. `_DAT_62b7f9b8` was not watchpointed, so the exact flag `FUN_610b43f9` flips is not an observed store. The constructor observe printed nothing. The fifth start was not used.

9. **New versus previously established:**
   - 1, 2, 3, 6, 8, 10, 12: new. T28 left the producer unidentified.
   - 4: new as a located call list. Confirms T28's wrapper sites `0x61081e41` and `0x61081e59`.
   - 5, 7: confirms T28 (free is `0x9f` / `0xaf`, held drops on 1) and the T30 edge README phase (a) and (b).
   - 9, 11: new for this sequence. Confirms the T30 description that `0x11` is the in-editor move and that the close returns the following Right to a free press.
   - 13, 14, 15: confirms the T30 edge README phase (c), and names the write (new).
   - 16: new. No design is taken.

10. **Remaining uncertainties:** The live table pointer passed to `FUN_610b9fdb` was not captured, so the citation is the entry shape and the matching bytes, not one chosen copy. The store inside `FUN_610b43f9` that switches the next key from that function onto the table was not watchpointed; `_DAT_62b7f9b8` is set in the same function and is read by `FUN_610b4c00`, and that is as far as the static text goes. Ghidra's "unreachable" mark on the `0xa0` block is wrong relative to the emulator, and the block was not re-decompiled. A restore of `_DAT_62b7f9b8` alone was not run.

11. **Recommended next actions:** A later task can choose among the three options in `work/out/options.md`. If it claims earlier, the gate has to see owner 2 and the arrow press, and it has to leave a real free press on `FUN_610b43f9`. If it restores state, the thing to undo is the state that function commits, not the two argument words, because `FUN_610ba097` overwrites those on the next key. If it replays the close, the stock functions are `FUN_610b4c00` and `FUN_61091e4b`, and that path runs on stock because the direct screen is open.

12. **Deviations from the brief:** Ghidra was not launched. Static claims use the decompilations already in `ref/analysis` and the image bytes, decoded with `om-emu`'s `insnLength` and the store encodings in `cpu.mjs`. The driver copy adds passthrough observers and, under `QM_INEDIT=1` only, an extra stock body; the edge body and the hook are unchanged. `copies.md` records both revisions. The four shell files record the exit code of `cmd /c`, which was 0, matching each exit file. The fifth start was not used.
