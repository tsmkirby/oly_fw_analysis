# T15n result

1. **Task identifier and brief version used:** T15n, where the AF-ON editor's `0x5871` comes from. Brief version 2026-11-29.

2. **Research baseline used:** `brief.md` and `TASK.md`. T15m `decision.md`, `run-20261129-050440-review/review.md`, and `run-20261129-040437/work/out/move.md`. T15j candidate cells `run-20261129-002735/work/out/cand/cells.json`, which the replay reads for `valueFrom`. Run-7 harness `plan_v13.mjs` (`zoneK1eSession`, `zoneCandSession`, `pairOps`, `PAIRS`, `p-b-save`), `afon_hooks_v13.mjs` (`LAYOUT`, getter and setter, `seedWork` indexes), `codec_v3.mjs`, `real_v21.mjs`, `session_v4.mjs`. Name labels in `ref/analysis/review/setting-name-candidates.json`. Instruction lengths in `om-emu/emu/src/core/cpu.mjs`. Input hashes are in `work/evidence-manifest.json`: main image `inputs/00_0100_50000020.decoded.bin` and resource `inputs/02_0106_458c0020.decoded.bin`, checked by the manifest script against the hashes recorded for those files.

3. **Work performed:** Static bank-7 walk, UI-id map, and descriptor read, with no emulator start (`node26 work/scripts/static.mjs`). Byte windows and call scans, with no emulator start (`node26 work/scripts/decode-window.mjs`, `node26 work/scripts/align-pose.mjs`, `node26 work/scripts/callers.mjs`). Then the ledger commands, each via `cmd /c work\out\cmd\run-NN.cmd`:
   - `node26 work/scripts/trace.mjs --dry 00` (not counted; `runZone` not called)
   - `node26 work/scripts/trace.mjs watch-pbs 01`
   - `node26 work/scripts/trace.mjs watch-cand 02`
   - `node26 work/scripts/trace.mjs trial-g 03`
   - `node26 work/scripts/trace.mjs trial-g0 04`
   The manifest was written by `node26 work/scripts/manifest.mjs`, which starts no session.

4. **Files examined:** `inputs/00_0100_50000020.decoded.bin` at image base `0x60021020`. Bank-7 record `0x600e571c` (key `0x5871`, count 2, width 1, live `0x62920be4`, defaults `00 00`). UI map rows `0x60627468` and `0x6062746c`. Descriptors `0x606204b8` and `0x606204cc`, value tables `0x60618180` (bytes 1, 2, 3, 4, 5) and `0x60618185` (bytes 1 through 8). Getter wrapper `0x6041a1f9`–`0x6041a202` (`call 0x60063380`, then `ret`). Pose-copier setter call `0x604193c0` (`call 0x60063431`), return `0x604193c7`. Callers of that routine: `0x60419377`, `0x60419cae`, `0x60419cf5`, `0x60419d3e`. Harness `plan_v13.mjs` lines 53–71, 159–185, 187–215, 412–419. `afon_hooks_v13.mjs` lines 28, 49–59, 78–89, 217, 499–524, 560–568. Answers and the per-edge tables are in `work/out/source.md`.

5. **Files created:** Everything written for this task is under `work/`. The scripts are `work/scripts/static.mjs`, `trace.mjs`, `decode-window.mjs`, `align-pose.mjs`, `callers.mjs`, and `manifest.mjs`. The answers are `work/out/source.md` and this file. The ledger and the five captures are under `work/out/cmd/`. Run records are `work/out/watch-pbs/`, `work/out/watch-cand/`, `work/out/trial-g/`, and `work/out/trial-g0/`, plus `work/out/static-key.json`, `work/out/decode-windows.txt`, `work/out/pose-align.txt`, and `work/out/pose-callers.txt`. `work/evidence-manifest.json` lists every file under `work/` except itself.

6. **Findings:**
   1. `OBSERVED-EMU` In the hooked `p-b-save` watch, no setter of `0x5871` runs from hook installation through `pbs-exit-enter`, and all 130 samples are `3,3`.
   2. `OBSERVED-EMU` In the candidate control, the only setters are on `seek-3-dial`: index 1 = 1 then index 0 = 1, both passthrough, return `0x604193c7`, MODE byte `0xa031eef7` = 255, caller firmware. The cell is `3,3` until that op and `1,1` after it, including `edit-open-down`.
   3. `STATIC` `0x604193c0` calls setter `0x60063431` and `0x604193c7` is the following `ret`. The routine at `0x6041937f` is called from `0x60419377`, `0x60419cae`, `0x60419cf5`, and `0x60419d3e`.
   4. `STATIC` `0x5871` is the two-byte AF-area step: index 0 is UI 1987 `MODE_AF_AREA_STEP_VERTICAL` (values 1–5), index 1 is UI 1988 `MODE_AF_AREA_STEP_HORIZONTAL` (values 1–8). 1 and 3 are entries in both lists. The ROM default is `0,0`. No other UI-id row binds this key, and the image has no immediate move of it.
   5. `STATIC` `0x6041a202` is the `ret` of the shared getter wrapper at `0x6041a1f9`, which has 52 callers. `LAYOUT` does not contain `0x5871`, so the hook's getter and setter passthrough it. `PAIRS` does not set it.
   6. `OBSERVED-EMU` No zone-candidate op and no profile-B pair op changes `0x5871`. After z5 both the `p-b-save` watch and stock `zk1e` still read `3,3` with live zone 1. Stock `zk1e` writes `1,1` later, on `seek-3-dial`, when the live zone becomes 6.
   7. `INFERRED` The `3` in `p-b-save` is the value already in the cell before op 1. z5 does not store it. The stock step written for the custom zone is 1.
   8. `OBSERVED-EMU` Trial G and Trial G0 each store `encode(fixture B)` at `pbs-presave`, CRC `0x7134`, and the mirror position and current go 58 → 19 on Up and 19 → 58 on Down. Live position and current stay 58. Trial G0 left `0x5871[1]` at 3.
   9. `OBSERVED-EMU` Up writes `0x8b54[1338]` = 19 at `0x6041987e` and mirror `0x5962[0]` = 19 and `0x88b2[0]` = 19 at `0x604193c7`. Down writes the same three sites with 58. The trial does not write `0x8b54[163]` or `[240]`; the existing leave restore sets them from 1 to 2 on OK-up.

7. **Evidence for each claim:** Claim 1: `work/out/watch-pbs/setters.json`, `summary.json`, `samples.jsonl` (130 rows, all `3,3`), `work/out/cmd/01-stdout.txt` lines 13 and 173. Claim 2: `work/out/watch-cand/setters.json`, `02-stdout.txt` lines 11, 66, 90, and 95. Claim 3: `work/out/pose-align.txt` lines 185–186, `work/out/pose-callers.txt` lines 3–6. Claim 4: `work/out/static-key.json`; name file lines 7956 and 7960; `work/out/decode-windows.txt` lines 2 and 8–11. Claim 5: `afon_hooks_v13.mjs` lines 78–89, 499–520, and 560–561; `plan_v13.mjs` lines 62–71; `00-stdout.txt` lines 4 and 13. Claim 6: `01-stdout.txt` lines 148, 150, 160, and 173; `02-stdout.txt` lines 66 and 90. Claim 7: claims 1 and 6, plus ROM defaults `00 00` in `static-key.json`. Claim 8: `work/out/trial-g/edges.json` and `work/out/trial-g0/edges.json`; `03-stdout.txt` lines 173 and 182–183; `04-stdout.txt` lines 173 and 182–183; `00-stdout.txt` line 2. Claim 9: `work/out/trial-g/focus-setters.json` and the Trial G0 copy; `work/out/trial-g/session.jsonl` line 44 and `work/out/trial-g0/session.jsonl` line 44. The same claims are written out in `work/out/source.md`.

8. **Tests and outcomes:**
   - PASS. Dry import 00, exit 0, `runZone-called false`.
   - PASS. Watch 01, exit 0, 129 ops, zero `0x5871` setters, getter matches memory.
   - PASS. Watch 02, exit 0, 82 ops, the two setters above, getter matches memory.
   - PASS. Trial G, exit 0. Live `0x5a11[5]` and both aliases read back 1. `0x5871` read back `1,1`. `[163]` and `[240]` stayed 1 across the trial write. Stored record equals `encode(fixture B)`.
   - PASS. Trial G0, exit 0, the same availability readback, `0x5871` read back `1,3`, the same stored record.
   - PASS. The bank-7 walk matches the five known live addresses in `static-key.json`.
   - BOUNDARY. The writer of the initial `3,3` runs before `drive()` installs the watch. ROM defaults are `0,0`. Naming that boot setter would take another start, and the four-start cap was already used by the two watches and the two trials.

9. **New versus previously established:**
   - Claim 4 confirms the key shape used by the getter and setter (width from the type nibble) and names this key's UI rows. The UI binding and the value lists are new for this key.
   - Claim 5 confirms `afon_hooks_v13.mjs` `LAYOUT` and the passthrough branches, and confirms T15m's finding that `0x5871` is answered from the live cell.
   - Claims 1, 2, 3, 6, and 7 are new. T15m saw `0x5871` already 1 or 3 at the editor edge. These watches name the stock writer of the 1 and show that the zone-candidate sequence does not write the 3.
   - Claim 3 confirms the pose-copier return `0x604193c7` named in `afon_hooks_v13.mjs` line 28.
   - Claims 8 and 9 are new. T15m Trial F stored `encode(fixture B)` with the pair forced to 6/6 and both step bytes forced to 1. Here the pair stays at the `seedWork` values 1/1, and both Trial G (`1,1`) and Trial G0 (`1,3`) still store that record and still move the mirror 58 → 19 → 58.

10. **Remaining uncertainties.** The setter that writes `3,3` during session open or the pre-drive idle was not hooked. The four direct callers of the pose routine are known, and the trace does not say which of them ran on `seek-3-dial`. Trial G0 shows that leaving index 1 at 3 still stored `encode(fixture B)` in this setup. A replay that leaves both indexes at `3,3`, with the same availability write and the same pair, was not run.

11. **Recommended next actions.** One boot-time passthrough watch, installed around `open_session` rather than at `drive()`, would name the writer of the initial `3,3`. A single `p-b-save` replay that writes availability and leaves `0x5871` at `3,3` would separate that boot value from the step write used in Trial G0.

12. **Deviations from the brief.** The Ghidra launcher named in `TASK.md` is not present, so the static work is a read of the image bytes with the emulator's instruction lengths, not a Ghidra listing. No firmware, hook, plan, harness, or `ref\` file was modified. Four counted starts were used, which is the cap, so the boot writer was left as a boundary rather than a fifth start. Trial G0 was the remaining start the brief asks for.
