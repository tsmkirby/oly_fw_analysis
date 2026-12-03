# T35 result

1. **Task identifier and brief version used:** T35-v29-dev-consolidation, brief version 2026-12-03 (`brief.md`).

2. **Research baseline used:** `brief.md` section 0; `ref/tasks/T30-v29-harness/README.md` (what the reference runs are); the comparison files named in the brief (`q60-cand`, `q61-cand`, `q62-cand` `qm-steps.json`, `q72-cand/qm-moves.txt`, and `dev/row/r2/out/{knoseed,kseed,s2}/result.txt`). The seven bundle `.mjs` files were copied and matched `SHA256SUMS` before any run. Main `inputs/00_0100_50000020.decoded.bin`, resource `inputs/02_0106_458c0020.decoded.bin`, the `0101` block, and the T8 candidate overlay are hashed in `work/evidence-manifest.json`. OM-Emu was not modified. The absolute imports in `codec_v4.test.mjs` and `afon_hooks_qm.mjs` (`C:\Dev\OM3-research\...`) hash-equal the workspace `ref` copies of `codec_v3.mjs`, `state_v1.mjs`, `predicates_v3.mjs`, and `lib_map_c1.mjs`.

3. **Work performed:**
   - Copied the seven bundle `.mjs` files into `work/scripts/` and checked each sha256 against `ref/tasks/T35-v29-dev-consolidation/bundle/SHA256SUMS` (`work/out/cmd/copy-hashes.txt`). All matched. The scripts were not edited.
   - Ran, from the workspace root, with `node26`:
     1. `node26 work/scripts/codec_v4.test.mjs`
     2. `node26 work/scripts/qm_v1.mjs cand q01`
     3. `QM_LINK=1` then `node26 work/scripts/qm_v1.mjs cand q02`
     4. `QM_EDGE=1` then `node26 work/scripts/qm_v1.mjs cand q03`
     5. `node26 work/scripts/qm_row_v1.mjs r04`
     6. `QM_SEED=1 QM_QMSAVE=1 QM_LINKOFF=1` then `node26 work/scripts/qm_row_v1.mjs r05`
     7. `node26 work/scripts/t34.mjs cand q06 rest`
   - Each run has command, stdout, stderr, and same-shell exit files under `work/out/cmd/`. The ledger is `work/out/cmd/ledger.md`. No run failed, so there was no retry.

4. **Files examined:** the copied scripts; run-11 harness modules the drivers import (`plan_v15.mjs`, `session_v5.mjs`, `real_v24.mjs`, `afon_hooks_v14.mjs`, and the modules those load: `table_v2.mjs`, `check_table_v3.mjs`, `gate_v16.mjs`, `refresh_v5.mjs`, `navtitle_v1.mjs`, `state_v1.mjs`, `predicates_v3.mjs`, `codec_v3.mjs`); `lib_map_c1.mjs`; the OM-Emu entry points imported by `session_v5.mjs` / `session_v6dev.mjs` and by the drivers (`model.mjs`, `menu.mjs`, `display.mjs`, `player.mjs`, `play.mjs`, `menuwalk.mjs`, `nvramdoc.mjs`, `board.mjs`, `cpu.mjs`, `interp.mjs`, `env.mjs`, `png.mjs`, `vsc.mjs`, `vsccompose.mjs`, `vsccompose2.mjs`, `session_replay.mjs`, `host/nvram.mjs`); the T8 overlay; the `0101` block. Comparison outputs listed in section 2. No disassembly addresses were required for the comparison. The hook log shape cited below is `work/scripts/afon_hooks_qm.mjs` line 913.

5. **Files created:** `work/result.md`, `work/out/reproduce.md`, `work/out/cmd/` (ledger, four raw files per run, batch files, `copy-hashes.txt`), driver outputs under `work/out/qm/` and `work/out/row/` and `work/out/screens/`, and the helper scripts `work/scripts/copy_and_hash.py`, `write_runners.py`, `compare_runs.py`. Every file is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. Recorded by the pure test, not an emulator session. `codec_v4.test.mjs` printed `codec_v4: 28/28` and exited 0. No `FAIL` line.
   2. OBSERVED-EMU. Run 2's 17 `QM` steps equal `q60-cand/qm-steps.json` in every field. Run 3's 13 steps, including `cons`, equal `q61-cand`. Run 4's 14 steps, including `gui`, equal `q62-cand`.
   3. OBSERVED-EMU. Run 4's final free Right (`c-free-right`) opens screen `direct` (`0x0405 SS_MENU_LV/ID_ST_MENU_DIRECT`) and moves live 529 to 532. Consumer stays 529, mirror0 stays 406, owner stays 0.
   4. OBSERVED-EMU. Page 27 has four rows (`pageCount` 4, ids `0x86a`, `0x86b`, `0x3d6f`, `0x3d70`). The cursor path is Priority, Priority, AF Target Mode, then `C-AF/C-AF+TR`. OK opens the EVF Auto Switch chooser (Off / On). Right and OK commit On: the page texts include `On`, the highlight is `C-AF/C-AF+TR`, and the link value at confirm is true.
   5. OBSERVED-EMU. With no profile (r04), confirm does not store (`profileValid` false, `stores` 0, `decoded` null). Clearing the RAM link and calling `load()` leaves the link false.
   6. OBSERVED-EMU. With the seeded profile (r05), confirm stores once. The record decodes as version 4, link true. Reload after the RAM link is cleared returns link true.
   7. OBSERVED-EMU. r05 then turns the link off and quick-moves. Stores go from 2 to 3. The stored v4 record is link false, landscape 403. Reload reads landscape 403 and link false. The move is bank 0, 400 to 403, step `[3, 3]`, on screen `shooting`.
   8. OBSERVED-EMU. Run 7's eight `qm-move` events equal `q72-cand/qm-moves.txt` in order: bank 0 moves 526→528 and 526→487 at step `[2, 1]`; 97→58, 509→508, 955→994, and 543→544 at step `[1, 1]`; bank 4 moves 800→803 and bank 2 moves 610→613 at step `[3, 3]`.
   9. STATIC. `afon_hooks_qm.mjs` line 913 pushes `zone` and `preset` onto the unlinked move log. The r05 `QMSAVE` line includes `"zone":1,"preset":true`. s2's `QMSAVE` move object does not have those keys. No other field of that line differs.
   10. INFERRED. The consolidated build reproduces the reference behaviour. The only difference in the compared records is the two extra log keys in finding 9. They describe the same move s2 recorded.

7. **Evidence for each claim:**
   1. `work/out/cmd/01-stdout.txt` line 1; `work/out/cmd/01-exit.txt` is `0`; `work/out/cmd/01-stderr.txt` is empty.
   2. `work/out/qm/q01-cand/qm-steps.json`, `q02-cand/qm-steps.json`, `q03-cand/qm-steps.json`, equal to `ref/tasks/T30-v29-harness/dev/t34fix/out/q60-cand/qm-steps.json`, `q61-cand/qm-steps.json`, and `q62-cand/qm-steps.json`. Stdout `QM ` lines equal those files (`work/out/cmd/02-stdout.txt`, `03-stdout.txt`, `04-stdout.txt`).
   3. `work/out/qm/q03-cand/qm-steps.json` lines 110–127 (`c-afon-up` live 529, screen `shooting`; `c-free-right` live 532, screen `direct`).
   4. `work/out/row/r04/session-r04.jsonl` line 19 (four rows), line 44 (open-page texts and cursor), line 48 (chooser Off/On), line 51 (On committed, link true). r05 confirm: `work/out/row/r05/session-r05.jsonl` line 53. `ROW` steps: `work/out/cmd/05-stdout.txt` line 58 and `06-stdout.txt` line 60.
   5. `work/out/cmd/05-stdout.txt` lines 56 and 58. Session reload: `work/out/row/r04/session-r04.jsonl` line 53 (`linkForgotten` false, `linkAfterReload` false, `reload` false). Identical to `ref/tasks/T30-v29-harness/dev/row/r2/out/knoseed/result.txt`.
   6. `work/out/cmd/06-stdout.txt` lines 58 and 60. Session: `work/out/row/r05/session-r05.jsonl` line 55 (reload restores link true) and line 56 (decoded version 4, link true, `stores` 1). Identical to `kseed/result.txt`.
   7. `work/out/cmd/06-stdout.txt` line 74. Session `qm-save`: `work/out/row/r05/session-r05.jsonl` line 69. Reference `s2/result.txt` `QMSAVE` line, apart from finding 9.
   8. `work/out/cmd/07-stdout.txt` lines 19, 26, 33, 43, 53, 63, 73, 81. Reference `ref/tasks/T30-v29-harness/dev/t34fix/out/q72-cand/qm-moves.txt` lines 1–8.
   9. `work/scripts/afon_hooks_qm.mjs` line 913. The two `QMSAVE` lines in finding 7.
   10. Findings 2–9. Detail in `work/out/reproduce.md`.

8. **Tests and outcomes:** PASS. Codec 28/28, exit 0. Runs 2–7 each reported `ok: true` and exited 0 (`work/out/cmd/02-stdout.txt` line 121, `03-stdout.txt` line 66, `04-stdout.txt` line 68, `07-stdout.txt` line 86; r04 and r05 exit 0 with the `ROW` lines above). No failure and no boundary.

9. **New versus previously established:** Findings 2–8 confirm `ref/tasks/T30-v29-harness/README.md` (the q60–q62 regressions, the knoseed/kseed/s2 row results, and the q72 quick-move events) and the files named in the brief. Finding 9 is new relative to the saved s2 line: the consolidated hook's move log carries `zone` and `preset`, and the numbers those fields sit on match s2. Finding 10 confirms that this build reproduces those runs.

10. **Remaining uncertainties.** The s2 text does not say whether Opus's earlier logger omitted `zone` and `preset` or a later edit of the hook added them. This run shows the current hook writes both, and the move underneath is the one s2 recorded. Nothing in the seven runs was left uncompared against the files the brief names.

11. **Recommended next actions.** The sealed v29 harness can be built from this bundle. The s2 comparison should treat `zone` and `preset` as log fields the consolidated hook adds, not as a different move.

12. **Deviations from the brief:** none.
