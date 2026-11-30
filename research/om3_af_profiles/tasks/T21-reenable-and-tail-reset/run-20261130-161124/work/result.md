# T21 result

1. **Task identifier and brief version used:** T21, brief version 2026-11-30. Section 0 was followed. Emulator only. Five process starts, all used.

2. **Research baseline used:** `brief.md`; `ref/tasks/T18-afon-outside-window-reads/decision.md` and run `run-20261130-073639` (the OK that clears `0x5a11[7]`) plus run `run-20261130-094730` (held edges, re-enable left the bit at 0); `ref/tasks/T20-new-key-feasibility` run `run-20261130-140316` (the 26-byte tail and the mirror address); `ref/tasks/T15e-reset-5b82-trace/decision.md` and `ref/tasks/T15f-reset-effect-control/decision.md`; run-11 harness `plan_v15.mjs`, `session_v5.mjs`, `afon_hooks_v14.mjs`, `codec_v3.mjs`, `real_v24.mjs`. Input hashes are in `work/evidence-manifest.json`.

3. **Work performed:** Scripts under `work/scripts/`. Each start is `node26 work/scripts/log-run.mjs <id> node26 work/scripts/<script>.mjs`, which writes the four raw files and refuses a sixth start. `OM_EMU_MODEL=E147` and `OM_EMU_NVRAM=off` are set before any OM-Emu import. `saveWitness` is false.
   - Start 01, `t21-reenable.mjs`. ENOENT on the E143 image. `LASTEXITCODE=1`.
   - Start 02, same script after the model fix. Candidate enabled edges and a native OK that cleared the C3 bit, then a CPU stop at `0x00008940` before the bit-0 edges. Stock enabled S1, then the same stop on the second mode-page entry. `LASTEXITCODE=1`.
   - Start 03, `t21-rest.mjs`. Candidate and stock re-enable attempts, then the tail write, the Initialize All Settings walk, and a second session. `LASTEXITCODE=1` because the stock re-entry stopped. The tail sessions completed.
   - Start 04, `t21-q1b.mjs`. Up-then-seven-Down landing missed the C3 row. `LASTEXITCODE=0`.
   - Start 05, same script. Row scan from the top missed C3 on the candidate. The hook-free control cleared C3, sampled S1, re-enabled C3, reselected zone 8, and sampled S1. `LASTEXITCODE=0`.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`. Harness files named above, plus `gate_v16.mjs` and `state_v1.mjs`. `ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs`. OM-Emu `emu/bin/session.mjs`, `emu/host/session.mjs`, `emu/src/fw/model.mjs`, `emu/src/lab/nvramdoc.mjs`. Live addresses read: consumer `0xa33ca384`, `0x5a11[7]` at `0x62920c1f`, tail `0x62959b65`, header `0x62920700`, mirror `0xA37366E5`, `0x5b82` through the getter, `0x8b54[163]` through the word getter. No disassembly was produced in this task.

5. **Files created:** Everything listed under `work/` in `work/evidence-manifest.json`, including `work/result.md`, `work/out/reenable.md`, `work/out/tail-reset.md`, `work/out/setup-writes.md`, `work/out/cmd/ledger.md`, the four-file captures `01` through `05`, and the JSON and screenshots those runs wrote.

6. **Findings:**
   1. `OBSERVED-EMU` — With C3 selected (zone 8) and `0x5a11[7]` = 1, the candidate's held AF-ON down publishes `19,0,7,0,3,0,3,0,0,0`. AF-ON up publishes `53,2,7,0,3,0,3,0,0,0`. S1 down on that screen publishes the up record, including when S1 is taken before AF-ON.
   2. `OBSERVED-EMU` — The hook-free S1 down on zone 8 with the bit at 1 publishes `19,0,7,0,3,0,3,0,0,0`, the same bytes as the candidate AF-ON down. After C3 is disabled the bit is 0, the zone is 2, and S1 down publishes `14,2,3,0,3,0,3,0,0,0`. After C3 is re-enabled and zone 8 is selected again, S1 down publishes `19,0,7,0,3,0,3,0,0,0` again.
   3. `OBSERVED-EMU` — Native OK on the labelled C3 row clears `0x5a11[7]` and moves the live zone from 8 to 2. Start 02 did this on the candidate and then stopped at `0x00008940` before a bit-0 edge. Start 05 did this on the hook-free control and sampled S1. The candidate's bit-0 AF-ON and S1 edges were not sampled, and neither were the candidate's edges after zone 8 was selected again.
   4. `OBSERVED-EMU` — Start 03, after the bit had been cleared and the Right / Menu / OK route had set it back to 1, the zone was still 2. S1 down published `14,2,3,0,3,0,3,0,0,0` and AF-ON down published `19,0,7,0,3,0,3,0,0,0`.
   5. `OBSERVED-EMU` — The 26-byte tail `0fa703620110210a892626ea82c4b61951280602041c04dfa700` was still those bytes after Initialize All Settings → Yes, after the following save, and in the second session, at `0x62959b65`, at mirror `0xA37366E5`, and at M-image `+0x39465`. Generation went 1 → 2 on the first save and 2 → 3 on the menu back after Yes. The low 16 bits of the M-image halfword sum are 0.
   6. `OBSERVED-EMU` — `0x8b54[163]` was planted from its fresh value 2 to 5 and Yes returned it to 2. The sixteen `0x5b82` words did not change. Cells 5, 12 and 13 stayed 3200. The other thirteen stayed 0.
   7. `STATIC` — T15f records that Yes returns `0x8b54[163]` to the fresh value and leaves `0x5b82` as it was, including named cells 5, 12 and 13 at 3200. T15e records the same `0x5b82` survival and had no changed setting to show that the reset had run.
   8. `INFERRED` — Initialize All Settings keeps this bank-7 tail. The witness change shows the reset ran, and the tail bytes are the same on both sides of it. The unchanged `0x5b82` words agree with what T15e and T15f found for that block. The candidate press after a finished re-enable on zone 8 was not measured, so finding 1 is the enabled-state comparison only.

7. **Evidence for each claim:**
   1. `work/out/cmd/05-stdout.txt` confirm at line 147 and the `en-s1-down` / `en-af-down` steps; `work/out/reenable/candidate.json` `enabled`. Same bytes in `work/out/cmd/02-stdout.txt` lines 148 and 150.
   2. `work/out/reenable/stock-a.json`, `stock-b.json`, `stock-c.json`. Confirm lines in `work/out/cmd/05-stdout.txt` (403, 518, 650). C3 row screenshot `work/out/reenable/stock-b/t21-stock-b-091-off-row-0-up.png`.
   3. `work/out/cmd/02-stdout.txt` lines 171 and 173. Screenshot `work/out/reenable-02/cand/t21-cand-142-off-ok-up.png`. Start 05 candidate `T21 BIT cand off want 0 live 1 how null` and `work/out/reenable/cand/t21-cand-172-off-row-0-up.png`.
   4. `work/out/cmd/03-stdout.txt` lines 302–307. Copies under `work/out/reenable-03/cand/`.
   5. `work/out/tail/s1/tail.json`, `work/out/tail/s2/tail.json`, `work/out/tail/s1-image.json`, `work/out/tail/s2-image.json`. Yes transition `work/out/cmd/03-stdout.txt` lines 476–481.
   6. The `words` and `witness` fields of those tail JSON files. Plant record in `writes` of `s1/tail.json`: fresh 2, value 5, readback 5.
   7. `ref/tasks/T15f-reset-effect-control/decision.md` adopted items on `0x8b54[163]` and `0x5b82`. `ref/tasks/T15e-reset-5b82-trace/decision.md` adopted item 3.
   8. Findings 5, 6 and 7 for the tail. Findings 1 through 4 for the limit on the candidate re-enable press.

8. **Tests and outcomes:**
   - Enabled AF-ON down against hook-free S1 down, zone 8, bit 1: PASS. Both are `19,0,7,0,3,0,3,0,0,0`.
   - Hook-free S1 at enabled, disabled, and re-enabled: PASS. Re-enabled matches enabled. Disabled is `14,2,3,0,3,0,3,0,0,0` on zone 2 with the bit at 0.
   - Candidate AF-ON and S1 while the bit is 0, and after zone 8 is selected again: BOUNDARY. The OK that clears the bit was observed. The edges were not, and the five starts are used.
   - Tail across the reset, the save, and the second session: PASS. The 26 bytes are unchanged and the witness returned to 2.

9. **New versus previously established:**
   - Finding 1: new. T18 had the enabled held AF-ON edge's shape; this run's bytes are the start-02 and start-05 measurement.
   - Finding 2: new for the disabled and re-enabled hook-free S1. The enabled `19,0,7` bytes confirm the stock S1 already seen on starts 02 and 03.
   - Finding 3: confirms T18 run 1, native OK clears `0x5a11[7]` and the zone moves 8 → 2. The held edges after re-enable on zone 8 remain the open item T18 left.
   - Finding 4: new, and it is a zone-2 sample, not the zone-8 re-enable sample.
   - Findings 5 and 6: new for the bank-7 tail. The `0x5b82` and `0x8b54[163]` behaviour confirms T15f and T15e's `0x5b82` result.
   - Finding 8: inferred from those, not a new measurement.

10. **Remaining uncertainties.** The candidate consumer while `0x5a11[7]` is 0 was not read. The candidate consumer after the bit is 1 and zone 8 is selected again was not read. Starts 03 and 05 show that, once the AF-ON editor has run, a later visit can open the mode list at the unlabelled top and Down does not reach the C3 row inside sixteen steps. A second mode-page OK in one hook-free boot stops at `0x00008940`. Whether that stop is why the candidate's exit on start 02 also stopped is not established.

11. **Recommended next actions.** One start whose candidate visit repeats the start-02 landing (no leading Ups, seven Downs, OK on the labelled C3 row), samples the three held edges while the bit is 0, sets the bit back with native OK, selects zone 8, confirms the bit is 1, and samples again. Keep the hook-free control as a separate boot for each mode-page entry.

12. **Deviations from the brief.** The candidate disabled edges and the candidate re-enabled edges on zone 8 are not in the record. Five starts were used, including the E143 ENOENT. The hook-free control was split into three sessions so each mode-page entry was the first of that boot. The tail measurement shared start 03 with a re-enable attempt. No acceptance decision is made.
