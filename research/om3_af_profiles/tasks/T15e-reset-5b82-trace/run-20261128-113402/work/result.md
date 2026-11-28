# T15e-reset-5b82-trace result

1. **Task identifier and brief version used:** T15e-reset-5b82-trace, brief version 2026-11-28. Section 0 of `brief.md` was followed. The trace is emulator-only. OM-Emu, the harness files, and `ref\` were not modified.

2. **Research baseline used:** `brief.md`, `TASK.md`, `templates/result.md`, `ref/tasks/T15-afon-persistence-stage/decision-run5.md`, the retained run `run-20261128-103646` (`log.jsonl` `pao-rs-*` rows, `session-p-a-open.jsonl`, `nvram-p-a-save.json`, harness `plan_v9.mjs`, `real_v17.mjs`, `relations_t15_v6.mjs`, `afon_hooks_v13.mjs`, `state_v1.mjs`, `session_v4.mjs`), T10 `run-20261119-163743/work/result.md` lines 8 and 62, T8c `observe_q2b.mjs` lines 190–235, and `all-functions.asm` at `FUN_6006398b`, `FUN_60063431`, and `FUN_600634ee`. This workspace has two firmware inputs. `inputs/00_0100_50000020.decoded.bin` SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`. `inputs/02_0106_458c0020.decoded.bin` SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Both were hashed for the manifest, and the session helper-hash lines record the same main-block hash. OM-Emu `HEAD` read from `om-emu/.git/refs/heads/main` is `4e4ec4ef084542a7e30eecce56970c7e09c123c9`. The retained run's `pins.txt` records the local OM-Emu diff `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702`. That diff was not recomputed here. The retained seed document SHA-256 is `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea`.

3. **Work performed:**
   - Dry import `00a`: `node26 work/scripts/trace.mjs --dry`. Host exit 1. The stock-op builder read `.ops` twice. No emulator session.
   - Dry import `00`: the same command after that builder was corrected. Host exit 0, printed by the launching shell as `$LASTEXITCODE`. No emulator session. Seed hash matches the retained `p-a-open` line. Hooked ops are the 54 `p-a-open` operations through `pao-rs-yes`. Stock ops are the stock boot, the plant, and the seven reset operations through `stk-rs-yes`.
   - Counted session `01`: `node26 work/scripts/trace.mjs hooked`. The launching shell printed `HOST_EXIT:0`. Wall time 112608 ms. Hooked `p-a-open` through `pao-rs-yes`, then waits to 5,000 ms of emulator time, then `pao-rs-back`.
   - Counted session `02`: `node26 work/scripts/trace.mjs stock`. The launching shell printed `HOST_EXIT:0`. Wall time 51340 ms. Stock fresh boot, setter write of unnamed cell 0, the same reset path and waits, then `stk-rs-back`.
   - Ledger: `work/out/cmd/ledger.md`. Two counted starts. The dry imports are not counted.

4. **Files examined:** The baseline files in section 2. Runtime addresses: setter `0x60063431`, halfword store `0x60063534` and alias store `0x60063536`, reset function `0x6006398b`, pose-copier return `0x604193c7`, live key image `0x62920ca6` (32 bytes) and alias `0xa2920ca6`, mirror `0xa031eeb0` (71 bytes).

5. **Files created:** `work/scripts/trace.mjs`, `work/scripts/manifest.mjs`, `work/out/reset-trace.md`, `work/out/hooked/`, `work/out/stock/`, `work/out/cmd/`, this file, and `work/evidence-manifest.json`. The manifest lists every file under `work/` except itself.

6. **Findings:**

   1. `OBSERVED-EMU` On the hooked candidate, `Initialize All Settings` → Up onto `Yes` → OK shows `@A002@ Caution Resetting All Settings` and then, after the OK press's settle, tab 6 with highlight `Reset/Initialize Settings`. That tab is still the screen at 801 ms, 1,502 ms and 5,005 ms after the Yes walk returned, and after one menu press home.
   2. `OBSERVED-EMU` `FUN_6006398b` is not entered in the hooked session or the stock session. The observer was installed and `resetAgg` is empty in both summaries.
   3. `OBSERVED-EMU` During the hooked Yes walk the setter `0x60063431` is entered for `0x5b82` indices 5, 12 and 13 with value 3200 and return `0x604193c7`. The same three entries happen on stock during Yes. None of them is a harness call. The write watch records no store for them.
   4. `STATIC` `0x604193c7` is the pose-copier return (`afon_hooks_v13.mjs` lines 28 and 217). `FUN_600634ee` skips the halfword store when the live halfword already equals the new value (`all-functions.asm` `0x6006352e`–`0x60063534`).
   5. `OBSERVED-EMU` The hooked 16 cells stay `[42767, 8707, 16386, 52370, 18488, 3200, 17476, 17476, 18724, 8738, 518, 7172, 3200, 3200, 14084, 162]` from the load through Yes+5,005 ms and after back. Named cells 5, 12 and 13 stay 3200. The raw halfwords at `0x62920ca6` match the getter. The 71-byte mirror stays the post-load bytes, SHA-256 `2dde69bb8258e215ed533561844efac46d671c94377e18ad3e68581147f74a43`. The 63 live slots do not change across those checkpoints.
   6. `OBSERVED-EMU` The hooked session's only profile event is `afon-load` at `pao-load` (`decoded: true`). There is no `afon-store` and no later `afon-load`. No `0x5b82` setter entry uses the harness return `0xa2100007`. The hook does not write `0x5b82` after Yes.
   7. `OBSERVED-EMU` On stock, after boot, the cells are `[0, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]`. The setter writes unnamed index 0 to 5605 (`0x15e5`). The CPU stores that halfword at `0x62920ca6` from `0x60063534` and at `0xa2920ca6` from `0x60063536`.
   8. `OBSERVED-EMU` The stock Yes path reaches the same dialog and the same caution text, then returns to tab 6. At Yes+0, +801 ms, +1,502 ms, +5,005 ms, and after back, the 16 cells are `[5605, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]`. Named cells 5, 12 and 13 stay 3200. The planted cell stays 5605. The 71-byte mirror stays 71 bytes of `0xff`. The 63 live slots do not change. `FUN_6006398b` does not run.
   9. `INFERRED` The relation that applies is the stock one. Initialize All Settings → Yes does not zero `0x5b82` on the stock image, including named cells 5, 12 and 13. Extending the wait to 5,000 ms and leaving the page does not zero it on the hooked image either, and the hook does not rewrite the cells after Yes. The stock values after the reset are the list in finding 8.

7. **Evidence for each claim:**
   1. `work/out/hooked/keys.jsonl` rows for `pao-rs-yes` and `wait-*`; `work/out/hooked/ops.jsonl` `pao-rs-yes` result `Yes` and `pao-rs-back` result `{presses:1}`; `work/out/hooked/checkpoints.jsonl` labels `yes+0` through `after-pao-rs-back`.
   2. `work/out/cmd/01-stdout.txt` line 3 and `work/out/cmd/02-stdout.txt` line 3; both `summary.json` files, `resetAgg: []`.
   3. `work/out/hooked/calls.jsonl` lines 4–6; `work/out/stock/calls.jsonl` lines 2–4; both `summary.json` hit counts (hooked 0; stock 2, both on the plant).
   4. `afon_hooks_v13.mjs` lines 28, 217 and 536; `all-functions.asm` lines 66576–66580.
   5. `work/out/hooked/checkpoints.jsonl`; `work/out/hooked/hook-events.jsonl` line 1. Mirror hash computed from those checkpoint bytes.
   6. `work/out/hooked/hook-events.jsonl` (one line); `work/out/hooked/calls.jsonl` (`harness: false` on every row).
   7. `work/out/stock/checkpoints.jsonl` `after-pak-pose-landscape` and `after-stk-plant`; `work/out/stock/calls.jsonl` line 1; `work/out/stock/hits.jsonl` lines 1–2.
   8. `work/out/stock/keys.jsonl` `stk-rs-yes` and `wait-*`; `work/out/stock/checkpoints.jsonl` `yes+0` through `after-stk-rs-back`; `work/out/stock/summary.json`.
   9. Findings 1–8. The narrative is `work/out/reset-trace.md`.

8. **Tests and outcomes:**
   - PASS. Question 1 is answered from session 01. The screens, the absent `FUN_6006398b` entry, the three pose-copier setter entries, the unchanged cells, mirror and slots, and the absence of a hook store or reload after Yes are recorded.
   - PASS. Question 2 is answered from session 02. The stock Yes path leaves the planted unnamed cell at 5605 and named cells 5, 12 and 13 at 3200.
   - PASS. Question 3 selects the stock outcome. The values after the reset are finding 8. Nothing was implemented.
   - BOUNDARY. The screen samples after Yes are the screen after the walk's 450 ms settle, then about every 200 ms. A frame that appeared and disappeared inside that first 450 ms settle is not a separate sample. The screen at 0.436 ms after the walk returned is already tab 6, and the cells are already the final values.
   - BOUNDARY. `runZone` `ok: true` means the session finished. The zero relation was not judged.

9. **New versus previously established:**
   - Finding 2 agrees with T10 `result.md` line 62: the earlier emulator attempt did not show the cells becoming zero. It also bounds the static row on line 8: `FUN_6006398b` does not run on this Yes path within 5,000 ms.
   - Finding 5 confirms `decision-run5.md` lines 4–6: at `pao-rs-yes` the cells are still profile A's stored record, with named cells 5, 12 and 13 at `0x0c80`. The same record is still there at 5,000 ms and after back.
   - Finding 8 is new. It is the stock control `decision-run5.md` asked for. The stock key is not zero, including the named cells.
   - Finding 6 closes the "something rewrote the cells" possibility in `decision-run5.md` lines 22–26 for this path. The hook's only `0x5b82` event is the load before the reset.
   - Finding 9 is the relation choice in `decision-run5.md` lines 31–32: the stock reset does not zero `0x5b82`.

10. **Remaining uncertainties.** The 450 ms settle inside the OK press was not sampled frame by frame, so a progress screen that lived only inside that settle was not captured. The screen and the cells at the end of that settle are the tab and the unzeroed key, and they stay that way for 5,000 ms. The two posted M saves in the hooked session are not tied to a single operation; the stock save count does not increase between the plant and Yes+5,000 ms. Whether some other menu row, or a longer wait than 5,000 ms, would call `FUN_6006398b` was not run.

11. **Recommended next actions.** The owner can decide whether a factory reset is required to clear the AF-ON profile. On this stock Yes path it does not. The plan's 800 ms check is not the cause: the key is still the pre-reset value at 5,000 ms. No harness change is included here.

12. **Deviations from the brief.**
    - Dry import `00a` failed before any session because the stock-op builder read `.ops` twice. It is not a counted start. `work/out/cmd/00a-stderr.txt` is the launcher transcript of that error, saved afterwards. The process itself was not redirected.
    - An intermediate dry, also with no emulator session, listed four post-reset AF presses on the stock plan. The corrected dry `00` replaced that list before session 02. The retained `00` stdout is the corrected plan.
    - Shell `>` redirection was rejected by the environment. `NN-stdout.txt` and `NN-stderr.txt` are the script's copies of what it wrote to the two standard streams. `NN-exit.txt` is the launching shell's `$LASTEXITCODE` (`HOST_EXIT:0` for sessions 01 and 02; `0` for dry `00`), separate from `NN-script-exit.txt`. For 01 and 02 the two codes are both 0.
    - The Yes operation's `idleMs` was set to 0 and the 800 ms, 1,500 ms and 5,000 ms points were waited explicitly, so those samples exist. The key sequence is the plan's `resetOps`. The hook files and the harness files were not edited.
    - About every 200 ms of the wait calls the existing screen read. That frame time is included in the measured `lab_time`. The checkpoints are at 0, 801.2115, 1501.88994 and 5005.28214 ms after the Yes walk returned.
