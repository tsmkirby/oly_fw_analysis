# T29 result

1. **Task identifier and brief version used:** T29-quick-move-link-prototype. Brief version 2026-12-02, file `brief.md`. Section 0 was followed: the two prototype files were copied unchanged, hashed before any start, and not edited. OM-Emu, the run-11 harness and `ref\` were not modified. Three `node26` starts, no fourth, no retry.

2. **Research baseline used:** `brief.md`; `ref/tasks/T29-quick-move-link-prototype/design.md`; the prototype sources `prototype/afon_hooks_qm.mjs`, `prototype/qm_v1.mjs` and `prototype/afon_hooks_qm.diff`; Opus's `prototype/out/q06-cand/qm-steps.json`, `q05-cand/qm-steps.json` and the two `summary.json` files; T28 stock hold in `ref/tasks/T28-arrow-event-hook-site/run-20261202-021730/work/out/r2/held.md` and `04-stdout.txt`; the 39-column index in `ref/tasks/T25-quick-move-and-link-mechanisms/run-20261202-002024/work/out/arrow-path.md` line 5; the published mark positions in `ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/sealed-r1/display.md` lines 48, 69, 71 and 77. Copy hashes before the first start: `afon_hooks_qm.mjs` sha256 `9ae2b93339488ef1ad3c8188b7dbe95949933d7778dffe80497c681ac1eca34e` (42400 bytes), `qm_v1.mjs` sha256 `ea167257ad6f9e5fb724876070629efb0da0f18b5aa47796b33f87ce0c718b0f` (21988 bytes), both identical to the files under `ref`. Input hashes are in `work/evidence-manifest.json` (main `0100`, resource `0101`, resource `0106`).

3. **Work performed:**
   - Copied the two prototype files into `work/scripts` and compared sha256 with the `ref` originals before any start.
   - `node26 work/scripts/qm_v1.mjs cand q11` with `QM_LINK` unset. Exit 0. Stderr empty.
   - `node26 work/scripts/qm_v1.mjs cand q12` with `QM_LINK=1`. Exit 0. Stderr empty.
   - `node26 work/scripts/qm_v1.mjs stock q13` with `QM_LINK` unset. Exit 0. Stderr empty.
   - Compared the step files, the session move rows, the wrapper hits and the four screenshots. No further emulator start.

4. **Files examined:** the brief, `design.md`, the copied hook and driver, the run-11 modules the driver loads (`plan_v15.mjs`, `session_v5.mjs`, `real_v24.mjs`, `afon_hooks_v14.mjs`), Opus's `q05` and `q06` step files, T28 `held.md` and session 04 stdout, T25 `arrow-path.md`, T9d `display.md`. Addresses used as named in the hook and the hits: call sites `0x61081e41` and `0x61081e59`, wrapper `0x610c7fa9`, owner byte `0xa031ed04`. No new disassembly.

5. **Files created:** everything under `work/`, listed in `work/evidence-manifest.json`. The required records are `work/result.md`, `work/evidence-manifest.json`, `work/out/reproduce.md`, `work/out/stock.md`, `work/out/claims.md`, `work/out/cmd/ledger.md`, and the driver tree `work/out/qm/`.

6. **Findings:**
   1. OBSERVED-EMU. `q11`'s 17 QM rows match Opus's `q06` on every field. There is no difference in consumer position, mirror position, live position, owner or screen. Neither file carries the ten consumer bytes.
   2. OBSERVED-EMU. `q12`'s 13 QM rows match Opus's `q05` on every field, including the ten consumer bytes. There is no difference.
   3. OBSERVED-EMU. In `q13` the four held arrows leave live at 529, the screen on shooting, and the GUI at `0x0108` `SS_COMMON/ID_ST_CA_REQ_DISP`. Owner stays 255. `pressed` stays `["afon"]` until AF-ON up.
   4. OBSERVED-EMU. Those `q13` rows match T28 stock session 04, including the free Right first (526 → 529, screen `direct`) that leaves the hold at 529. Hit count 408 and sample count 16 match. Elapsed time does not (11554 ms against 11521 ms).
   5. OBSERVED-EMU. In `q13` each held press and each held release enters the wrapper twice with `*A1` 1. The direction codes are `0x100000a` / `0x100000b`, `0x100000e` / `0x100000f`, `0x1000012` / `0x1000013`, `0x1000016` / `0x1000017`. The screen does not become `direct` on those presses. The free Right down uses `0x1000016` with `*A1` `0x9f` then `0xaf` and does open `direct`.
   6. OBSERVED-EMU. `q11` session moves, bank 0, step `[3, 3]`: 400→403, 403→406, 406→523, 523→406, 406→403, 403→400, 400→397, 397→394, 394→391. The last two Lefts stay at 391 and have no move row.
   7. OBSERVED-EMU. `q12` session moves: linked 526→529, then bank 0, step `[3, 3]`, 400→397. The linked row does not carry bank or the step pair.
   8. OBSERVED-EMU. In `q11` and `q12`, no held window delivers an arrow press code or an arrow release code to the wrapper. The held windows still run the front end. Wrapper hits inside those windows are `D0` `0x3000065` with `*A1` `0xb0` or 1, which is not an arrow code. The free Right, owner 0 on the QM step, does deliver `0x1000016` (`*A1` `0x9f`, `0xaf`) and release `0x1000017`, moves the live point, and writes no quick-move row.
   9. OBSERVED-EMU. `q12` `a2-held-left`, owner 2, runs the front end on the down and on the up and has no `wrap_entry` and no `send`. The own point moves 400→397, live stays 532, and the screen stays shooting.
   10. OBSERVED-EMU. The four named screenshots are byte-identical to Opus's. `a1-held` (index 526) centre (449.5, 299.5), four 8×9, 168 pixels, the published 526 centre and the published Single shape. `a2-held` (index 400) centre (634, 232.5). `after-moves` and `afon-held2` (index 391) share centre (818.5, 232.5) and the same four boxes. Those x positions are the published 526 centre plus 20.5 pixels per column toward the right as the column falls. A higher column is further left.
   11. STATIC. The hook claims an arrow press or release at `0x61081e41` and `0x61081e59` only while the owner byte is 2 and MODE is not 1, records the press once at the first site, and does not write that log anywhere the driver saves.
   12. INFERRED. The runs reproduce Opus's step lists and `design.md`'s stated results. The release codes were claimed while the owner byte was 2, and no arrow claim ran while it was not, by the wrapper evidence plus the hook source. The saved session does not contain each claim's site, D0 and `*A1`. Nothing in these sessions behaves differently from the results `design.md` records. The prototype does not persist `qm.log`, and the unlinked move emit stores the step pair in the field named `step`, so the name `qm-move` is not in the session row.

7. **Evidence for each claim:**
   1. `work/out/qm/q11-cand/qm-steps.json` and `ref/tasks/T29-quick-move-link-prototype/prototype/out/q06-cand/qm-steps.json`. Table in `work/out/reproduce.md`.
   2. `work/out/qm/q12-cand/qm-steps.json` and `prototype/out/q05-cand/qm-steps.json`. Table in `work/out/reproduce.md`.
   3. `work/out/qm/q13-stock/samples.json` rows `held-up-before` through `held-right-after`; `work/out/cmd/q13-stdout.txt` lines 23–41.
   4. T28 `held.md` lines 9–18 and `04-stdout.txt` lines 23–43; `q13` summary and the same stdout lines.
   5. `work/out/qm/q13-stock/hits.json` `wrap_entry` rows listed in `work/out/stock.md`.
   6. `work/out/qm/q11-cand/session.jsonl` lines 14, 16, 18, 20, 22, 24, 26, 28, 30. Hook return without an emit: `work/scripts/afon_hooks_qm.mjs` line 849.
   7. `work/out/qm/q12-cand/session.jsonl` lines 14 and 17. Emits: `afon_hooks_qm.mjs` lines 856 and 866.
   8. `wrap_entry` rows in `work/out/qm/q11-cand/hits.json` and `q12-cand/hits.json`, set beside the `q13` rows. Owner on the free-Right QM steps: `qm-steps.json` row `free-right`.
   9. `q12-cand/hits.json` operations `a2-held-left-down` and `a2-held-left-up`; `qm-steps.json` row `a2-held-left`.
   10. PNGs `work/out/qm/screens/t28r2-q11-after-moves.png`, `t28r2-q11-afon-held2.png`, `t28r2-q12-a1-held.png`, `t28r2-q12-a2-held.png`, each matching the Opus PNG of that shot. Published anchors: T9d `display.md` lines 71 and 77. Grid: T25 `arrow-path.md` line 5. Boxes in `work/out/reproduce.md`.
   11. `work/scripts/afon_hooks_qm.mjs` lines 821–831 and 871. `work/scripts/qm_v1.mjs` has no call to `qmLog`.
   12. The rows above, read against `design.md` lines 37–57. The missing claim triples are the absence of `event: claim` in both `session.jsonl` files.

8. **Tests and outcomes:**
   - PASS. `q11` reproduces `q06` step for step.
   - PASS. `q12` reproduces `q05` step for step, including the consumer bytes.
   - PASS. `q13` reproduces the T28 stock hold: live 529, shooting, `0x0108`, `*A1` 1 on the held arrows.
   - PASS. The four named frames sit on the published index, and the PNGs match Opus's.
   - BOUNDARY. The saved session does not list site, D0 and `*A1` for each claim. The release-code and owner-byte conclusions are the wrapper absence plus the hook source, not a dumped `qm.log`.
   - BOUNDARY. `q13` does not set the standard zone to All, so the prototype's sentence about stock All opening the direct editor is not re-tested. `q12` shows the candidate hold in that state staying on shooting.
   - Summary elapsed times differ from Opus by a few hundred milliseconds. Hit counts and sample counts match. Not a step failure.

9. **New versus previously established:**
   - Finding 1 confirms `design.md` unlinked results (the 400…391 walk, the edge stop, live 526, free Right 526→529 onto `direct`).
   - Finding 2 confirms `design.md` linked results, including the quoted bytes `14,2,0,0,255,0,255,0` at 526 and the own-point move 400→397 with live staying 532.
   - Findings 3–5 confirm T28's stock held result and the point-zone half of `design.md` lines 24–26.
   - Findings 6–9 are new for this run's session files. They are the same moves `design.md` states.
   - Finding 10 confirms `design.md`'s display sentence: the AF-ON frame follows the published point, and a higher column is drawn further left. The Single 8×9 shape at the 526 centre is the published Single inventory, not the Small marks.
   - Finding 11 is the hook source, new as a record of what this driver does not save.
   - Finding 12 confirms the results section of `design.md`. The missing persisted claim log is new as a limit of the driver, not a contradiction of those results.

10. **Remaining uncertainties.** The word `*A1` at the moment of each candidate claim was read by the hook and not saved. Stock shows `*A1` 1 for the same codes in the point zone. The All hold in `q12` never reached the wrapper, so this run does not record whether that word would have been `0x9f` / `0xaf`. The four dials leave the consumer bytes unchanged; the evidence that the standard zone became All is the following AF-ON down publishing the own point 400, which is what `design.md` says happens for All. Portrait banks, C1–C4 steps and profile persistence were not in these sessions. `design.md` already lists them as open.

11. **Recommended next actions.** A later harness can call `qmLog()` at the end of the session and write it next to `qm-steps.json`, so a review can list site, D0 and `*A1` without inferring them from the wrapper. Acceptance sessions are the list already in `design.md`: each direction, edges per zone size, C1–C4, linked and unlinked through All, S1 with AF-ON, and persistence across a reopen.

12. **Deviations from the brief:** none.
