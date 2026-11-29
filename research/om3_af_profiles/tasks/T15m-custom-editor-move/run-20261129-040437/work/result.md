# T15m result

1. **Task identifier and brief version used:** T15m-custom-editor-move, brief version 2026-11-29. `brief.md` section 0 was followed ahead of the other sections.

2. **Research baseline used:** T15l decision `ref/tasks/T15l-custom-available-editor/decision.md` and review `ref/tasks/T15l-custom-available-editor/run-20261129-035545-review/review.md`; T15l run `run-20261129-025342`, trial C traffic and `available.md`; T15j run `run-20261129-002735`, candidate `cand/traffic.jsonl`, `cells.json`, and `area-type.md`; T15i run `run-20261128-230930`, `zone-seed.md`; run-7 harness `afon_hooks_v13.mjs`, `plan_v13.mjs`, `codec_v3.mjs`, `real_v21.mjs`, `session_v4.mjs`, `state_v1.mjs`, `fixtures/profile_b.json`. Input hashes are computed in `work/evidence-manifest.json` and checked there against the T15l manifest values for `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin`.

3. **Work performed:**
   - `node26 work/scripts/compare-up.mjs` aligned the retained Up-edge traffic. No `runZone`.
   - `cmd /c work\out\cmd\run-00.cmd` once failed at import (`readGetterWord` was not declared) and was retried after that declaration. The retained 00 files are the retry. Neither call started a session.
   - `cmd /c work\out\cmd\run-01.cmd`: `node26 work/scripts/trace.mjs trial-e 01`.
   - `cmd /c work\out\cmd\run-02.cmd`: `node26 work/scripts/trace.mjs trial-f 02`.
   - `cmd /c work\out\cmd\run-03.cmd`: `node26 work/scripts/trace.mjs live-only 03`.
   The three sessions are the only emulator starts. Capture is described in `work/out/cmd/ledger.md`.

4. **Files examined:** The traffic and documents in section 2. Hook source `afon_hooks_v13.mjs` lines 28, 51, 58–59, 78–89, 217, 296–310, 499–524, 536, 560–568. Plan `plan_v13.mjs` lines 169 and 418. No new disassembly. Pose-copier return `0x604193c7` is `STATIC` at `afon_hooks_v13.mjs` 217.

5. **Files created:** Under `work/` only. Principal files: `work/result.md`, `work/evidence-manifest.json`, `work/out/move.md`, `work/out/q1-align.json`, `work/out/cmd/ledger.md`, `work/scripts/compare-up.mjs`, `work/scripts/trace.mjs`, `work/scripts/manifest.mjs`, and the `trial-e`, `trial-f`, `live-only`, and `cmd` records. Every file except the manifest itself is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. `OBSERVED-EMU` The paired Up-edge firmware getters, through the control's first `0x5962[0]` = 19 setter at call 1843, differ only at `0x5871[0]` and `[1]`: control 1, trial C 3, both passthrough, return `0x6041a202`, eleven calls each.
   2. `OBSERVED-EMU` Those `0x5871` answers are passthrough of a live cell. The key is not in `LAYOUT`, so they are not mirror answers and they are not `0x8b54`.
   3. `OBSERVED-EMU` Before that setter the control also reads `0x8b54[1338]` = 19 (call 1812) and `0x88b2[0]` = 58 (call 1793). Trial C's Up edge does not. Trial C reads `0x4e8a` and `0x4efa` after the sequences split; the control reads those keys only after call 1843. `0x90d1`, `0x8b54[163]` and `[240]` are unread in both windows.
   4. `OBSERVED-EMU` Trial E, with live and mirror `0x5a11[5]` = 1 and then `0x8b54[163]` and `[240]` = 6, keeps zone 6, kind 7, 3×3. Up sets no position. Down sets mirror position and current 175. The stored record is not `encode(fixture B)`. CRC `0x922d`. The position does not go 58 → 19 → 58.
   5. `OBSERVED-EMU` Trial F adds live `0x5871[0]` = 1 and `[1]` = 1. Up then writes mirror position and current 19, and Down writes 58. The stored record is `encode(fixture B)`, CRC `0x7134`. Mirror position goes 58 → 19 → 58. Live position stays 58.
   6. `OBSERVED-EMU` On trial F's Up edge the firmware itself writes `0x8b54[1338]` = 19 (call 2823, return `0x6041987e`) and reads it back (call 2851) before the position setter. It does not read `[163]` or `[240]`. Trial E's Up edge, where `0x5871` stays 3, does not touch `[1338]`.
   7. `INFERRED` The `0x5871` answers are what select that position path. The `[163]` / `[240]` = 6 write is present in both E and F and is not read on either Up edge.
   8. `OBSERVED-EMU` Live-only availability leaves the mirror at 0. Up call 1476 returns 0 from the mirror at `0x6041a202` while the live byte is 1. The mirror becomes zone 1, kind 0, 1×1, then position 175. The stored record is that single target, CRC `0x0c8f`, not `encode(fixture B)`. The live cells stay zone 6.

7. **Evidence for each claim:**
   1. `work/out/q1-align.json`; `work/out/move.md` section 1; control traffic call 1843; trial C traffic calls listed in that section.
   2. `afon_hooks_v13.mjs` 78–89 and 499–524; `via` `passthrough` on every differing row in `q1-align.json`.
   3. Control traffic calls 1793 and 1812; trial C calls 2840–2843; `move.md` section 1.
   4. `work/out/cmd/01-shell.txt` 129–137; `work/out/trial-e/up-focus.json` calls 3807 and 3817; `work/out/trial-e/samples.jsonl` line 136, record and `recordEqualsEncodeB` false.
   5. `work/out/cmd/02-shell.txt` 129–137; `work/out/trial-f/up-focus.json` calls 2882, 2892, 4030, 4040; `work/out/trial-f/samples.jsonl` line 136, record equal to the dry-import `encode(fixture B)`.
   6. `work/out/trial-f/traffic.jsonl` calls 2823 and 2851 on `pbs-exit-open-down`; trial E traffic on that edge has `0x5871` = 3 and no `0x8b54[1338]` call.
   7. The E/F pair in claims 4–6, together with the unread `[163]` / `[240]` cells.
   8. `work/out/cmd/03-shell.txt` 129–136; `work/out/live-only/up-focus.json` calls 1476, 1504, 1527, 1533, 1538, 4059, 4069; `work/out/live-only/samples.jsonl` line 136.

8. **Tests and outcomes:**
   - Question 1, record alignment: PASS as a comparison. It names `0x5871[0]` and `[1]`, not `[163]` / `[240]`.
   - Trial E, stock zone pair: BOUNDARY. The writes landed and the custom zone stayed, and the stored record is not `encode(fixture B)`.
   - Trial F, `0x5871` set to the control's answers: PASS. `encode(fixture B)`, mirror 58 → 19 → 58.
   - Live-only availability: PASS as the requested observation. The Up read of `[5]` is 0, and the custom zone does not stay in the mirror or the stored record.

9. **New versus previously established:**
   1. New. T15l did not compare trial C's Up getters with the T15j available control.
   2. New. Confirms the hook rule in `afon_hooks_v13.mjs` 499–524 for a key outside `LAYOUT`.
   3. New. The working-copy cell read on the stock move is `[1338]`, not the `[163]` / `[240]` pair T15i measured at zone selection.
   4. Confirms T15l decision, accepted findings: availability 1 keeps the custom zone and does not move it 58 → 19 → 58. The stored bytes match trial C.
   5. New. With `0x5871` equal to the available control, the hooked editor does store `encode(fixture B)`.
   6. New. The 19 written to `[1338]` is a firmware setter on that path, not the trial's zone-pair write.
   7. `INFERRED` from 4–6. It does not contradict T15i: `[163]` and `[240]` are still the stock pair at the custom zone. They are not the Up-edge reads that differ.
   8. New, and it is the comparison T15l decision correction 1 said was not yet run. It confirms that a live 1 is not enough while the getter still answers the mirror's 0. The single-target record matches the T15i and T15j hooked settles.

10. **Remaining uncertainties.** Trial F included both the zone-pair write and the `0x5871` write. The pair was not read on the Up edge, and trial E shows the pair alone does not produce the move, but a run with `0x5871` = 1 and the carry left at 1, 1 was not started. Where the live `0x5871` bytes are set to 1 in the candidate control, and to 3 in `p-b-save`, was not located. The control-only `0xc999` insertion was not chased past the signature alignment.

11. **Recommended next actions.** One hook change can answer `0x5a11` from the live byte the plan writes, and can present `0x5871[0]` and `[1]` as 1 at the custom zone, which is what trial F showed the editor uses for 58 → 19 → 58. The `[163]` / `[240]` carry is a separate question and was not the Up-edge difference.

12. **Deviations from the brief:** The first dry import failed before `runZone` because `readGetterWord` was undeclared. It was retried, and the retry replaced the 00 files. Both are in the ledger. Neither is a counted start. The samples also record `0x8b54[1338]`, the cell question 1 found, in addition to `[163]` and `[240]`.
