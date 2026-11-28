# T15g-save-path-after-reset result

1. **Task identifier and brief version used:** T15g, brief version 2026-11-28. The menu save path after the menu has been used. Emulator trace only.

2. **Research baseline used:** `ref/tasks/T15-afon-persistence-stage/decision-run6.md` (CLOSED-PARTIAL: run 6 stopped at `pao-sv-cp1`, expected `2.AF`, got `7.MF`). Retained run `ref/tasks/T15-afon-persistence-stage/run-20261128-163354/`: identity log, seed `work/out/t15r6-identity/nvram-p-a-save.json`, harness `plan_v11.mjs`, `real_v19.mjs`, `relations_t15_v8.mjs`, `session_v4.mjs`, `gate_v12.mjs`, `exec_v16.mjs`. Page titles from `ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs`. Menu memory from `om-emu/emu/src/lab/menu.mjs` and `om-emu/emu/src/fw/facts.mjs`. Trace shape adapted from the T15e script. Input hashes, verified when the manifest is written: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Seed sha256 of the JSON document `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` (`work/out/cmd/01-stdout.txt` and `04-stdout.txt`, `nvram-seed`). Clock `1764000000` (`plan_v11.mjs` `T15_CLOCK`, same lines).

3. **Work performed:** Read the decision, the harness save path, and the retained failure texts. Wrote `work/scripts/trace.mjs`, which imports the harness read-only (module hook rewrites the run's `ref/` marker onto this workspace's `ref/`). One session per process. `OM_EMU_NVRAM=off`. Passthrough only.
   - `node26 work/scripts/trace.mjs --dry` — import and plan check, no `runZone`. Exit 0. Not counted.
   - `node26 work/scripts/trace.mjs pk2` — `p-k2-save` through `pk2-sv-cp4`. Exit 0. Counted. 50647 ms.
   - `node26 work/scripts/trace.mjs pas` — `p-a-save` through `pas-sv-cp4`. Exit 0. Counted. 84180 ms.
   - `node26 work/scripts/trace.mjs pao` — `p-a-open` through `pao-rs-af-up`, then `saveOps` through `pao-sv-cp4`, seeded. Exit 0. Counted. 144218 ms.
   - `node26 work/scripts/trace.mjs trial` — the same open through the menu key-up, then Left until `pageTitle` is `2.AF` (max 40), then the plan nav through `pao-sv-cp4`. Exit 0. Counted. 133276 ms. Stopped at 25 Left presses.
   Four counted emulator starts. The dry import is the fifth process and starts no session. Ledger: `work/out/cmd/ledger.md`. Digests in `work/scripts/digest.py`, `print_digest.py`, `cmp_nav.py`, `ups.py`, and `write_save_path.py` start no emulator.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, `decision-run6.md`, harness `plan_v11.mjs` (saveOps 287–300, pair 255–258, sessions 371–400), `real_v19.mjs` (seek 342–351), `relations_t15_v8.mjs` (saveTitle 100–104, saveRow 106–110, saveScreen 112–117, judgeStoreCompare 208–232), `session_v4.mjs` (screen 453–468), `gate_v12.mjs` (perform 50), `exec_v16.mjs` (perform then judgePersist 190–231), `observe_c1.mjs` (pageTitle 35–44), `menu.mjs` (STORE_MIRRORS 105, MENU_MEMORY 167–170), `facts.mjs` (menuMemory 336–359, E147 ids 1909 and 1910 at `0x511ddabc`). No disassembly in this brief.

5. **Files created:** Under `work/` only. Principal records: `work/result.md`, `work/out/save-path.md`, `work/out/cmd/ledger.md`, `work/out/cmd/00`–`04` command, stdout, stderr, script-exit and shell files, `work/out/pao/`, `work/out/pk2/`, `work/out/pas/`, `work/out/trial/` (`screens.jsonl`, `ops.jsonl`, `summary.json`, `session.jsonl`), `work/scripts/trace.mjs` and the digest scripts, `work/out/screen-digest.json`. Every file under `work/` except the manifest itself is listed with its sha256 in `work/evidence-manifest.json`.

6. **Findings:**
   1. `OBSERVED-EMU` `p-a-open` opens the save menu on pageTitle `6.`, highlight `Reset/Initialize Settings`, page-row cursor index 0 at x=34. Twenty Left presses walk one page backward per press. `cp1` is pageTitle `7.MF`, highlight `MF Assist`, the same texts run 6 recorded. The following nav stays on `7.MF` and ends at highlight `MF Clutch`. `nav4` leaves the menu.
   2. `OBSERVED-EMU` `p-k2-save` (hooks false, image `candidate`) and `p-a-save` (hooked, image `candidate`) match on all 37 settled save screens. Both open on `1.Card/Folder/File` / `Card Formatting`. Twenty Left presses reach `2.AF` / `Subject Detection`. `cp2` and `cp4` highlight `@A040@AF Target Mode`.
   3. `OBSERVED-EMU` The used-menu path is five pages before the fresh open. `pao-sv-left4-up` matches the fresh menu-up in title and highlight; the text strings match and the order differs. `pao-sv-left(5+i)-up` equals `pk2-sv-left(i)-up` for i = 0..14, including texts. So `pao` `cp1` is the fresh path's `left14`.
   4. `OBSERVED-EMU` The open page is the page stored at the previous close. Getter `A(0x503c49ab)` ids 1909/1910: `pao-load` tab 7 page 1; `pao-rs-yes` tab 1 page 1 with one posted M save status 0; `pao-rs-back` tab 7 page 6 with a second posted M save status 0. The next open shows page number 6, first row. The getter stays 7/6 through the Left presses. Fresh sessions read tab 7 page 1 from before the menu opens through `cp4`.
   5. `OBSERVED-EMU` E's mirror sha256 prefix `0f47f7d2e52c925a` is unchanged across those writes and across all four sessions. M's prefix changes at each posted M save.
   6. `INFERRED` The open position is held in M. The `pao-rs-back` home is the narrow write: the getter and the M hash change together, and E does not. The offset of setting 1910 inside M was not read.
   7. `STATIC` `saveOps` presses Left 20 times without reading the title (`plan_v11.mjs` 289). The minimal change is a loop of at most 40 Left pairs that stops when `pageTitle(texts)` is `2.AF`, then the existing nav from `nav0` through `cp4`. A fixed added count cannot serve both starts, because they are five pages apart. A harness `seek` on `^2\.$` or `^AF$` returns on an earlier page (`real_v19.mjs` 342–349).
   8. `OBSERVED-EMU` The trial on the used-menu path stopped at 25 Left presses. That screen equals `pk2-sv-cp1` and `pk2-sv-left19-up` in title, highlight and texts (`2.AF`, `Subject Detection`). Every later nav key-up and `cp2`–`cp4` match K2, including `@A040@AF Target Mode` at `cp2` and `cp4`.
   9. `INFERRED` The same stop ends the two fresh sessions at their recorded Left 20, whose screen is already that `cp1` screen, so their recorded nav is the rest. They were not run again.

7. **Evidence for each claim:** Claims 1–3 and 8: `work/out/save-path.md` and the `screens.jsonl` files it quotes (`work/out/pao`, `pk2`, `pas`, `trial`). Claim 4–5: `memory` on `work/out/pao/ops.jsonl`, `pk2/ops.jsonl`, `pas/ops.jsonl`, and `trial/screens.jsonl`. Claim 6: those hashes plus `relations_t15_v8.mjs` 208–232. Claim 7: `plan_v11.mjs` 287–300, `real_v19.mjs` 342–349, `observe_c1.mjs` 35–44. The cursor is the page row at x=34 when that list has a cursor; the tab glyph at x=10 has none (`save-path.md`, "How a press is reported").

8. **Tests and outcomes:**
   - PASS. Dry import, exit 0, plans end at `cp4`, 20 Left key-ups in `p-a-open`.
   - PASS. `pk2`, `pas`, `pao`, `trial`: summary `ok: true`, shell `LASTEXITCODE:0`.
   - PASS. `pk2` and `pas` settled screens: 37/37 equal in title, highlight and texts.
   - PASS. Trial arrival equals K2 `cp1`; nav key-ups and `cp2`–`cp4` equal K2.
   - BOUNDARY. `p-a-open` `cp1` title is `7.MF`. That is the path this trace was asked to follow. The session was not judged and ran on to `cp4`.

9. **New versus previously established:**
   - Claims 1 and 7 confirm `decision-run6.md`: the save presses Left 20 times without looking, and `p-a-open` was last on the reset page, so `cp1` is `7.MF`.
   - Claims 2–6 and 8 are new. The retained log had no per-press screens. The five-page shift, the getter values, the M-versus-E split, and the 25-Left trial are from this trace.
   - The decision's "tab 6" is the on-screen page number 6. The stored tab index at that open is 7.

10. **Remaining uncertainties.** The byte offset of page memory 1910 inside the M image was not located. The cursor-memory aux ids were not read; the row-0 opens and the later index-2 reopen are the evidence a row can be restored. After the failing path closes the menu from the distance chooser, the getter reads tab 3 page 7 while the next open still draws `7.MF` at row 2. That encoding was not decoded. The two fresh sessions were not repeated with the bounded loop.

11. **Recommended next actions.** Put the bounded `pageTitle === 2.AF` Left loop, max 40, in place of the fixed 20 Left pairs, and leave the nav from `nav0` through `cp4` unchanged. This trace makes no acceptance decision.

12. **Deviations from the brief.** The launching shell could not use PowerShell redirection here; each `NN-shell.txt` was written by a following `node26 -e` that records the command line and `$LASTEXITCODE` and starts no emulator. The trace's `place` field labels an x=34 page row as the tab column; the report uses list x and cursor index. `ctx.screen()` (`session_v4.mjs` 453–455) takes one more frame after each save sample. Persist checks are not judged, because the trace calls `gate.perform` (`gate_v12.mjs` 50) and does not call `judgePersist` (`exec_v16.mjs` 231). `p-k2-save` is hooks false and image `candidate`; the plan sets image `stock` only when `stock: true`, and this session does not.
