# T15j-editor-area-type-read result

1. **Task identifier and brief version used:** T15j-editor-area-type-read, brief version 2026-11-29. Emulator trace of what the AF-ON direct editor reads on Up. Agent Grok 4.7 High.

2. **Research baseline used:** `ref/tasks/T15i-editor-zone-seed/decision.md` (CLOSED-PARTIAL; the candidate-image control keeps zone 6 and kind 7 with position 58 → 19 → 58; the stale-carry trial still settles to the run-7 record; the inferred lead is that the editor reads mirror `0x90d1` = 1 on Up). T15i review `run-20261129-001827-review/review.md` (start 02 was not a strict no-hooks control). T15i run `run-20261128-230930`, including `work/scripts/trace.mjs` (adapted). `ref/tasks/T15h-profile-b-editor-exit/decision.md` (Up's down edge writes zone 1, kind 0, and 1×1; Down writes position 175). Run-7 harness `afon_hooks_v13.mjs`, `plan_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `fixtures/profile_b.json`, and `ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs`. Input hashes from start 01 `work/out/cand/session.jsonl` line 1, checked by `work/scripts/manifest.mjs`: main `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); resource `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Node `v26.12.1`.

3. **Work performed:** Read the T15i decision, review, and trace, the T15h decision, and the run-7 hook, plan, session, and pose files. Wrote `work/scripts/trace.mjs`. Dry import, then three counted sessions. Commands:
   - `node26 work/scripts/trace.mjs --dry` (twice; exit 0; no `runZone`). The recorded shell file is the second, redirected by PowerShell.
   - `node26 work/scripts/trace.mjs cand 01 > work\out\cmd\01-shell.txt` (exit 0, 40471 ms)
   - `node26 work/scripts/trace.mjs hooked 02 > work\out\cmd\02-shell.txt 2>&1` (exit 0, 37571 ms)
   - `node26 work/scripts/trace.mjs trial 03 > work\out\cmd\03-shell.txt 2>&1` (exit 0, 40236 ms)
   Later, `node26 work/scripts/peek.mjs` and small `node26 -e` readers, then `node26 work/scripts/manifest.mjs`. Those start no session.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`. T15i `decision.md`, `run-20261129-001827-review/review.md`, and `run-20261128-230930/work/scripts/trace.mjs`. T15h `decision.md`. Harness `afon_hooks_v13.mjs` (`GETTER`/`SETTER` lines 40–41; `LAYOUT` 78–88; pose-copier return 28 and 217; setter 526–568; `seedWork` 296–311), `plan_v13.mjs` (`PAIRS` 62–71; `bootOps` 91–96; `zoneK1eSession` 159–185; `p-b-save` 412–419), `real_v21.mjs` (141–143, 278, 281, 316), `session_v4.mjs` (271–278), `codec_v3.mjs`, `fixtures/profile_b.json`, `pose.mjs` (4–8, 83–108). Addresses: getter `0x60063380`, setter `0x60063431`, pose-copier return `0x604193c7`, working-copy setter return `0x6041987e`, getter caller `0x6041a202`, mirror `0xa031eeb0` / cached `0x6031eeb0`, live `0x90d1` `0x62959355`.

5. **Files created:** Everything under `work/` listed in `work/evidence-manifest.json`. The report is `work/out/area-type.md`. The ledger is `work/out/cmd/ledger.md`.

6. **Findings:**
   1. `OBSERVED-EMU` The candidate-image control without the combined hook, at `custom-s1-down`, has live `0x90d1[0..7]` = `[6,2,2,2,2,2,5,5]`. Fixture B's mirror has `[1,2,2,2,2,2,5,5]`. Bank 0 of every other `LAYOUT` key matches. The only differing slot is `0x90d1[0]`, 6 against 1.
   2. `OBSERVED-EMU` On that control's Up down edge every logged getter and setter is passthrough. There is no `0x90d1` call. The pose-copier return writes position 19 and current 19. Live zone stays 6, kind stays 7, and position is 19 at the end of the edge. The mirror stays unset.
   3. `OBSERVED-EMU` In the hooked replay, the zone-1 setter is call 1504: `0x99a1[0]` = 1, answered by the mirror hook, caller `0x604193c7`. The kind-0 setter is call 1527 (`0x84d1[0]` = 0). The 1×1 setters are calls 1533 and 1538 (`0x1dd1[1]` = 1, `0x1dd1[0]` = 1), same caller.
   4. `OBSERVED-EMU` The LAYOUT reads before those setters still return zone 6, kind 7, and dimensions 3. No `0x90d1` getter occurs before the zone setter. The only `0x90d1` call is setter `[0]` = 1 at call 1825, after setter `0x8b54[240]` = 1.
   5. `OBSERVED-EMU` The call immediately before the zone setter is setter `0x8b54[163]` = 1, passthrough, caller `0x6041987e` (call 1503). The getter just before that still returns `0x99a1[0]` = 6 from the mirror.
   6. `INFERRED` The pose copier writes the working-copy value into the layout key, and the MODE 1 setter hook stores it in the mirror. The layout getter is not the source of the new value.
   7. `OBSERVED-EMU` The trial wrote the one differing slot, `0x90d1[0]` = 6, into both mirror aliases before `pbs-exit-enter`. Readback was 6. After enter the mirror is still zone 6, kind 7, aux 6.
   8. `OBSERVED-EMU` Up does not keep zone 6 and kind 7. The mirror becomes zone 1, kind 0, 1×1, aux 1, position 58. Down sets position and current to 175. The position does not go 58 → 19 → 58. The settled record is the run-7 record, not `encode(fixture B)`. Live cells stay zone 6, kind 7, position 58.
   9. `STATIC` A session cannot be opened through `real_v21.mjs` and `pose.mjs` / `runZone` without `attachPose` and without the `0x120b` override. No strict no-hooks session was started.

7. **Evidence for each claim:**
   1. `work/out/cand/bank0-diff.json`; `work/out/cand/samples.jsonl` line 80; `work/out/cmd/01-shell.txt` line 80. `STATIC` `plan_v13.mjs` 62–71 and `profile_b.json` `aux90d1` 1.
   2. `work/out/cand/traffic.jsonl` calls 1843 and 1853; `work/out/cmd/01-shell.txt` line 82; `work/out/cand/summary.json`.
   3. `work/out/hooked/traffic.jsonl` calls 1504, 1527, 1533, and 1538. `work/out/hooked/samples.jsonl` line 130.
   4. Same traffic file: last LAYOUT getter before call 1504 is call 1502 (`0x99a1[0]` = 6). The only `0x90d1` row is call 1825. Call 1824 is `0x8b54[240]` = 1.
   5. `work/out/hooked/traffic.jsonl` calls 1502–1504.
   6. Those calls, plus `STATIC` `afon_hooks_v13.mjs` 28, 217, and 560–568. The copier's load from the working copy is not itself an instruction trace.
   7. `work/out/trial/trial-write.json` lines 3 and 300–310. `work/out/trial/samples.jsonl` line 129.
   8. `work/out/trial/samples.jsonl` lines 130–136. Dry `encode(fixture B)` is `work/out/cmd/00-stdout.txt` line 2. The same zone sequence with aux already 6 is `work/out/trial/traffic.jsonl` calls 1502–1504 and 1825.
   9. `STATIC` `real_v21.mjs` 141–143, 281, and 316; `pose.mjs` 4–8, 83–100, and 107–108; `session_v4.mjs` 271–278; `plan_v13.mjs` 91–96 and 263–266.

8. **Tests and outcomes:**
   - Dry import: PASS. Exit 0. No session.
   - Start 01, candidate-image control without the combined hook: PASS. Exit 0.
   - Start 02, hooked replay through Up's down edge: PASS as a measurement. Exit 0.
   - Start 03, labelled trial: PASS as a measurement. Exit 0.
   - The proposition that Up keeps zone 6 and kind 7 and that the position goes 58 → 19 → 58: FAIL. The mirror takes zone 1 and kind 0 on Up, and position 175 on Down.
   - Strict no-hooks session: BOUNDARY. The static opening path cannot omit `attachPose` and `0x120b`. It was not started.

9. **New versus previously established:**
   1. Confirms the T15i decision's next lead that profile B's mirror leaves `0x90d1[0]` at 1 while the custom-zone control has 6, and measures that this is the only bank-0 `LAYOUT` difference.
   2. Confirms the T15h and T15i candidate-image Up edge for zone, kind, and the move to position 19. New that this edge's log has no `0x90d1` call.
   3. Confirms the T15h decision, "Up", on this run's own setter log, with caller `0x604193c7`.
   4. New. It does not support the T15i decision's inferred lead that the editor reads saved area type 1 on Up and falls back to that target. No such getter is in the window.
   5. New.
   6. New, inferred from the call order and the hook's MODE 1 setter rule.
   7. New. The write is the labelled exception.
   8. Confirms the run-7 record and the T15h Down write of 175. New that putting the control's `0x90d1[0]` into the mirror before entry still settles there.
   9. Confirms the T15i review correction 1: the strict no-hooks control cannot be opened by the current `runZone` path. Not re-run.

10. **Remaining uncertainties.** The function at `0x6041987e` writes 1 into `0x8b54[163]` with no firmware getter of that cell, or of `0x90d1`, earlier in the log. This run does not name the instruction that produces that 1. The candidate control was not continued through Down, so this task does not re-measure position returning from 19 to 58. Harness getter calls whose caller is the HLE sentinel `0xa2100007` have no captured return value.

11. **Recommended next actions.** The Up-edge value 1 is written into the working copy at `0x8b54[163]` and then into the mirror by the pose copier. Changing the mirror's `0x90d1[0]` before entry does not stop that. The hook change is out of scope here. A strict no-hooks control needs a session opener that can skip `attachPose` and `UIIN_ENTRIES.set` for `0x120b`; `runZone` has no such switch.

12. **Deviations from the brief.** `Tee-Object` and a shell-appended `LASTEXITCODE` line were rejected by the command runner before a process started. The `*-shell.txt` files are that same shell's redirection of the process output, not a reconstruction from the script logs, and they have no `LASTEXITCODE` line. `01-shell.txt` is stdout only; stderr is `01-stderr.txt`. Starts 02 and 03 use `2>&1`. The passthrough log hooks are disclosed on the candidate control; it is not named a no-hooks control. Question 4 was not run, because the static path cannot omit both `attachPose` and `0x120b` without changing the harness. The trial wrote the only differing slot from question 2.
