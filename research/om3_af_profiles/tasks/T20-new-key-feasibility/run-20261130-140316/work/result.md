# T20 result

1. **Task identifier and brief version used:** T20, brief version 2026-11-30. `brief.md` in the workspace root.

2. **Research baseline used:** `ref/PROJECT-STATE.md` §6 Q7 (lines 338–358) and `ref/analysis/button-af/FEATURE-SPEC.md` item 3 (line 20). Decisions: T2, T2b, T10, T15e, T15f, T16b, T19, T4, T4b. `ref/analysis/button-af/AFON-MENU-RESEARCH.md` lines 499–500 (bank-7 end and remainder). `ref/analysis/button-af/readiness/bank7-boot1/outcome.txt` (one line: a native area-load experiment, not the stock layout). Codec `ref/tasks/T15-afon-persistence-stage/run-20261129-133813/work/harness/codec_v3.mjs`. Main image `inputs/00_0100_50000020.decoded.bin` (the walk script reads it; SHA-256 is in the manifest). Ghidra was not opened. The resource image and the OM-Emu tree were not patched.

3. **Work performed:**
   - `node26 work/scripts/registry.mjs` (exit 0).
   - `node26 --input-type=module -e` calling `encode(PROFILE_A)` (exit 0). Record `0fa703620110210a892626ea82c4b61951280602041c04dfa700`.
   - Emulator start 01: `node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt` (exit 0). Combined runner capture. Image saved as `work/out/trial/nvram.json` and copied to `nvram-run1.json`.
   - `node26 --input-type=module -e` placing the fd1 cursor and summing the M image (exit 0). fd1 live end `0x6359c838`, slack 2632. M halfword sum 0.
   - `node26 work/scripts/log-run.mjs 02 node26 om-emu/emu/bin/session.mjs ... --nvram work/out/trial/nvram-run2.json ...` (exit 127). Spawn ENOENT. No emulator process.
   - Emulator start 03: the same logger command with id 03, after `log-run.mjs` was pointed at `tools\bin\node26.cmd` (exit 0). Four raw files. Image `work/out/trial/nvram-run2.json`.
   - `node26 --version` → `v26.12.1`.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`. Main image above. Assembly `ref/analysis/decompiled-main/all-functions.asm` at `0x6006229b`–`0x60062402`, `0x60062431`, `0x60062ac1`, `0x60063a68`. Decompiled `6006137a.c`, `60061148.c`, `6006148f.c`, `60060f21.c`, `60060f29.c`, `6006266e.c`, `60062d93.c`, `600625d4.c`, `6006291e.c`. `om-emu/emu/src/lab/menu.mjs` lines 98–120. Decisions and research files named in section 2. T15f `work/out/reset/ops.jsonl` lines 21–28.

5. **Files created:** every path under `work/` listed in `work/evidence-manifest.json`. Research writeups: `work/out/registry.md`, `work/out/options.md`, `work/out/trial.md`, `work/out/cmd/ledger.md`, this file.

6. **Findings:**
   1. STATIC. Six `FUN_60062536` calls in `FUN_6006229b` register the 452-record ROM table (A1 = 0), the live `0x20000` image (A1 = 0), the `0x38` area, store E, store M (bank 7, 1215 records, cursor `0x62920708`), and the RAM copy of the 544-record blob. Live offsets for E, M, and the `0x38` area are computed from table order and sizes. Bank 7 ends at `0x62959b65` with 27547 bytes of slack inside the `0x40000` area.
   2. STATIC. A successful load compares the area id and the halfword sum of the whole area (`FUN_6006137a`), then copies the whole area (`FUN_6006148f`). There is no schema version and no per-key relocation. Defaults (`FUN_60062d93`) copy ROM payloads onto registered keys and leave the bytes after the last key.
   3. STATIC. An in-place append at the bank-7 terminator `0x6011fe20` overwrites the fd1 header. A 13×u16 record still fits in the live slack at `0x62959b66`. Free slots exist (1538 in 1..4095). No bank-7 key of at least 20 bytes with no UI id has an elsewhere halfword-hit count of 0.
   4. OBSERVED-EMU. One write of profile A's 26 codec-v3 bytes at `0x62959b65`, then a menu close, then a second session: the bytes are at that live address and at M-image offset `0x39465`. The saved image's halfword sum is 0 and its header generation is 2. Both emulator starts produced the same M image.
   5. INFERRED. The lowest-risk persistence already measured remains option (a). Among the (b) forms, the M tail is the one this emulator already saves, and a runtime slot aimed at `0x62959b66` after `FUN_6006229b` is the form that would be a registered key without moving stock offsets. An in-place ROM append, an unused registered key of codec size, and fd1 are not available on the evidence above. No option is selected.

7. **Evidence for each claim:**
   1. `all-functions.asm` lines 64815–64838 (the six calls) and 65470–65475 (`FUN_60062ac1` copies `0x9a4` dwords from `0xa32bb910` to `0x628cc700`). `work/out/registry-data.txt` lines 48–56 (bank 7: 1215 records, terminator `0x6011fe20`, end `0x62959b65`, slack 27547). `6006266e.c` lines 7–14 (zeros each slot's data pointer).
   2. `6006137a.c` lines 16–31 (id compare, then the halfword sum must be 0). `6006148f.c` lines 10–15 (dword copy of the whole length). `60061148.c` lines 8–13 (size from the descriptor, generation, checksum, copy). `60062d93.c` lines 25–35 and 58–81 (return at the zero key after copying each key's defaults; published end stored only there).
   3. `work/out/registry-data.txt` lines 53 and 401–403 (terminator bytes `00 00 00 00 06 00 ...`; a 13×u16 record needs 32 ROM bytes at `0x6011fe20`). Line 78 (1538 free slots). Lines 84–85 and 256 (`0x5b82` is the only partial key with 26 unnamed bytes). Lines 386–399 (elsewhere hits for every no-UI key of at least 20 bytes).
   4. `work/out/cmd/03-stdout.txt` steps 3, 4, 10, 11, 13, 16. `work/out/cmd/03-exit.txt` (`LASTEXITCODE=0`). `work/out/trial/nvram-run2.json` M image, offset `0x39465`, halfword sum 0. Same image as `nvram.json` and `nvram-run1.json`. Labelled write in `work/scripts/trial-session.txt`.
   5. Claims 1–4, plus T15f decision line 27 (planted `0x5b82` survives Initialize All Settings), T16b decision line 17 (live `0x62920CA6`), T19 decision lines 19–20 (UI ids only), T4 decision lines 39–45 (43 bytes left in the section-4 tail), T4b decision lines 13–21 (`0x6017a5fc` is after the menu descriptor builder in the staged bring-up). `FUN_6006266e` at `0x600622fa` means a runtime slot has to be written after that call. T4b did not trace `FUN_60062691`.

8. **Tests and outcomes:**
   - PASS. Registry walk: bank 7 terminator `0x6011fe20`, 1215 records, live end `0x62959b65`, slack `0x6b9b`. Confirms the research-doc end.
   - PASS. Trial, both starts: the 26 bytes survive the menu-close save and the second session. Host M image halfword sum is 0.
   - BOUNDARY. Initialize All Settings was not driven. `session.mjs` does not report the menu row, and the accepted path is a screen-matched walk.
   - BOUNDARY. The read of `0xA37066E5` returned other bytes. The host image at `+0x39465` is the saved tail. That RAM address is not the copy the host wrote.
   - BOUNDARY. Logger revision r1 exited 127 (ENOENT) and did not start the emulator.

9. **New versus previously established:**
   1. Confirms `AFON-MENU-RESEARCH.md` lines 499–500 and T16b's live address of `0x5b82`. New: the six call sites, the 544-record copy at `0x628cc700`, the E slack, and the fd1 slack of 2632.
   2. Confirms the research doc's description of a checksummed raw copy. New: the cited load, save, and default functions, and the statement that no key carries a version the load compares.
   3. New measurement of the append collision, the free-slot count, and the halfword scan of no-UI keys.
   4. New observation. T16b had shown `0x5b82` at M offset `0x5a6` survives a save. This trial shows the unregistered tail at offset `0x39465` does too.
   5. New ranking against (a). Takes no decision. The owner chose (a) on 19 Nov (`PROJECT-STATE.md` line 338); this task does not change that.

10. **Remaining uncertainties.** Initialize All Settings on the tail. Whether custom-mode assign copies the whole M image. What the whole-key default does to a runtime slot that has no ROM payload. Whether `0x6017a5fc` is after `FUN_60062691` on hardware. Secondary-CPU or DMA use of the tail. Hardware contents of the tail after a checksum-invalid load. A future official append at the same end. Whether every halfword hit in the (b2) scan is a real reader; the scan is enough to refuse those keys as unused, and it is not a full xref classification.

11. **Recommended next actions.** Leave the choice where the owner put it. If option (b) is commissioned later, the static target is a runtime slot after `FUN_6006229b`, pointer `0x62959b66`, count 13, low nibble 2, codec unchanged, and a screen-matched Initialize All Settings run on that address before any firmware edit. Hardware still has to answer the questions in section 10.

12. **Deviations from the brief.**
    - Emulator start 01 has no four-file same-shell record. The runner returned one combined stream. Start 03 repeats the same script on a blank file and is the four-file record. The two M images match.
    - Initialize All Settings was not run. Reason in section 8.
    - `log-run-r1.mjs` failed to spawn `node26.cmd` and is kept. The fixed `log-run.mjs` is the revision that produced start 03.
    - Labels in section 6 are only `STATIC`, `OBSERVED-EMU`, and `INFERRED`, as section 0 of the brief requires.
