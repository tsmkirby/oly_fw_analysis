# T27 result

1. **Task identifier and brief version used:** T27, the cursor-editor gate with E147 touch. Brief version 2026-12-01. Agent Grok 4.7 High. Section 0 limits labels to `OBSERVED-EMU`, `STATIC`, and `INFERRED`. No acceptance decision is made.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/tasks/T24-e147-touch-scope/decision.md`; `ref/tasks/T16-art-cursor-editor-writes/decision.md`; `ref/tasks/T16b-cursor-widget-write-set/decision.md` and that run's `work/scripts/watch_v1.mjs`; T16 `probe_v1.mjs` for the route shape; `ref/tasks/OWNER-2026-12-01/decision-owner.md` item 3; `ref/tasks/T27-e147-touch-gate/om-emu-touch.patch`. Profile A is identity row `…701816:p-a-save:pas-presave` in the T15 run `work/out/t15r11-identity/identity.json`, decoded with that run's `codec_v3.mjs`.

   Input hashes, recomputed:
   - Main `inputs/00_0100_50000020.decoded.bin`, 33554368 bytes, sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`. `STATIC` this equals E147 `rom_sha256` at `om-emu/emu/src/fw/models.mjs` line 581.
   - Resource `inputs/02_0106_458c0020.decoded.bin`, 143523776 bytes, sha256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. `STATIC` E147 `res_sha256` (line 584) is the digest of `resPrefix` of that file, not of the whole file (`env.mjs` `checkBlock`). Every start that called `loadBlock` returned from a check that throws on a mismatch.
   - No container file is present under `inputs/`.
   - Patch sha256 `ef2af4e05c72daea0dc0b2ba11a2a9824311f9713b71d0dbfc634a5561eb0734` (10831 bytes). Brief sha256 `ae4a9e1734e1a353d63f1017f46f4b55b37a621aa61bbdf1fc08e4730ff632ca`.

3. **Work performed:** Scripts under `work/scripts/` import the trees read-only. `python -I work/scripts/diff_trees.py` wrote `work/out/tree-diff.txt`. Emulator launches, in order, each via `python -I` with `OM_EMU_NVRAM=off` and `OM_EMU_MODEL=E147`:
   - `python -I work/scripts/launch.py dry dry` — dry import, no `Player`.
   - `python -I work/scripts/launch.py q1 q1` — `touchSession`.
   - `python -I work/scripts/launch.py q2-stock q2 om-emu`
   - `python -I work/scripts/launch.py q2-touch q2 om-emu-touch`
   - `python -I work/scripts/launch.py q3 q3 om-emu-touch` — three sessions.
   - `python -I work/scripts/launch_af.py af-stock om-emu`
   - `python -I work/scripts/launch_af.py af-touch om-emu-touch`
   - `python -I work/scripts/launch_af.py af2-stock om-emu af_v2.mjs`
   - `python -I work/scripts/launch_af.py af2-touch om-emu-touch af_v2.mjs`

   Eight process starts, ten session opens, one dry import. The ledger is `work/out/cmd/ledger.md`. Reports: `work/out/touch-check.md`, `regression.md`, `editor-route.md`, `editor-writes.md`.

4. **Files examined:** both trees' `emu/src/fw/models.mjs` (E147 touch key, stock line 596), `emu/bin/run.mjs` (stock line 42, touch lines 2 and 43), `emu/test/test_touch.mjs` (lines 28–42 and 75–123), `emu/src/lab/play.mjs` touch path as used by `touchSession`, `emu/checks/lib/env.mjs` `checkImage` / `checkBlock`. Addresses: indexed setter `0x60063431`, commit `0x600634ee`, store inside commit `0x60063534`, mapped setter `0x6041937f`, key storage `0x62920CA6` and alias `0xA2920CA6`, pointer B `0xA32AC6D0`. T24 rectangles as given in the brief. The patch file. Identity and `codec_v3.mjs` were imported by `gate_v1.mjs`.

5. **Files created:** everything under `work/scripts/` and `work/out/`, plus `work/result.md` and `work/evidence-manifest.json`. The manifest lists each file with its sha256.

6. **Findings:**
   1. `OBSERVED-EMU` `touchSession` on E147 passed 7 of 7. `bad` is empty. The seven conditions are the ones at `test_touch.mjs` lines 88–106, including touch on, a 500 ms hold, a driver read containing a non-zero hex nibble, HFW `PRESS` and `CLICK` or `LIFTOFF` at (35, 465), an unchanged GUI state, and a changed masked frame.
   2. `STATIC` The byte diff of `om-emu-touch` against `om-emu` is exactly three files: `models.mjs` (E147 `touch: false` removed), `run.mjs` (`fileURLToPath`), and `test_touch.mjs` (E147 icon, switches, and frame mask). The patch against `4e4ec4e` also contains the pinned local patch, and those files are identical in the two trees.
   3. `OBSERVED-EMU` On the key-and-dial route, GUI id and name, screen, texts, the masked frame digest, and the 32 bytes at `0x5b82` match at every paired step. `touch_on` is false on `om-emu` and true on `om-emu-touch`. The cells stay `[0, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]`.
   4. `OBSERVED-EMU` Pin Hole III is main-dial detent 10, text `Pin Hole@A02B@`. Up draws `Add Effects` on the ART GUI. One Menu press from Add Effects opens settings at `1.` `Card Formatting`.
   5. `OBSERVED-EMU` Both trees reach the menu page whose texts begin `2.` `AF` after 20 Left presses from that settings page. One Down then OK opens the C-AF Setting page. Two Downs then OK open the page whose texts are `@A066@ Priority` and `@A02C@@A065@AF Button`. Cells stay the fresh pattern. The two trees match except `touch_on`.
   6. `INFERRED` The Priority / AF Button page is the Menu › AF page 27 of the T15 route. The firmware page index was not read. The Priority chooser one OK further was not opened.
   7. `OBSERVED-EMU` No screen produced a draw rect equal to the T24 rectangle of UI 2017, 2031, or 2034. Overlap counts come from full-frame rects.
   8. `OBSERVED-EMU` Taps at the candidate points delivered HFW `PRESS` and `CLICK` at the requested pixel. (55, 185) opens Add Effects. (590, 556) changes the selected art filter and stays on the ART GUI. (865, 478), (450, 477), and (739, 172) leave the ART GUI for `SS_COMMON/ID_ST_CA_REQ_DISP` with empty texts. None of these taps wrote the 32 bytes.
   9. `OBSERVED-EMU` Up and SCP OK on Partial Color III keep the ART GUI id and `frame()` raises `PLANC_UNOBSERVED` channel 2 offset `0x0624` value `0x1100`. HFW still receives the taps. Up from the SCP-OK surface does compose Add Effects.
   10. `OBSERVED-EMU` UI 2017, 2031, and 2034 were not entered. The mapped setter was called 7002 times and never with `d0` 2017, 2031, or 2034.
   11. `OBSERVED-EMU` The labelled profile A seed, 13 unnamed words through setter `0x60063431`, reason `T16b profile A unnamed word, pas-presave`, produced CRC `0xa237` and the T16b decode (zones 2/2/2, positions 292/409/526, kind 3, priority 1, current 526). Those words survived every later action and the session-3 reopen. Named indices stayed 3200. No other write to the 32 bytes was observed after the arm.
   12. `INFERRED` Because the three editors were not entered, this run does not show whether an entered editor writes only its own index. What stays open is listed in section 10.

7. **Evidence for each claim:**
   1. `work/out/cmd/q1.stdout`; `test_touch.mjs` lines 88–106; `work/out/cmd/q1.exit`.
   2. `work/out/tree-diff.txt`; stock `models.mjs` line 596; touch `models.mjs` lines 595–598; `work/out/cmd/dry.stdout`.
   3. `work/out/q2-stock.jsonl` and `work/out/q2-touch.jsonl`, 110 paired rows, 61 with cells and a digest.
   4. Those logs, steps `pinhole-dial-10`, `land-check`, `add-effects`, `back`. Shots `work/out/screens/q2-*-0007-add-effects.png`.
   5. `work/out/af-stock.jsonl`, `af-touch.jsonl` (27 rows), `af2-stock.jsonl`, `af2-touch.jsonl` (28 rows). Shots `af-*-0022-left-20.png`, `af-*-0024-ok.png`, `af2-*-0025-ok.png`.
   6. The af2 OK texts, read against the T15 description of that page. No page-index read in the logs.
   7. `draws.hit.*.exact` false throughout `q2-*.jsonl` and `q3.jsonl`. Scanner: `work/scripts/gate_v1.mjs` `widgetDraws`.
   8. `work/out/q3.jsonl` tap rows; the table in `work/out/editor-route.md`; shots under `work/out/screens/q3-*.png`.
   9. `q3.jsonl` steps `partial-up`, `scp-ok`, `scp-up`. The PLANC string is the `shotError` on those rows.
   10. `q3.jsonl` has no entry observation whose cells change. Mapped-setter rows: 7002, `d0` absent for the three ids, `mdr` `0x6041937c` on every stored row.
   11. `q3.jsonl` steps `seed-profile-a`, `seed-check`, `q3-session-2-boot`, `q3-session-3`. Store `pc` `0x50042514`, value `0xa70f` at `0x62920CA6`. Commit `mdr` `0x600634eb`. 26 hits, 13 commits, 13 indexed sets, `dropped` 0.
   12. Claims 7–11.

8. **Tests and outcomes:**
   - `touchSession` on E147: PASS (7/7, exit 0).
   - Key-and-dial comparison, touch off against touch on: PASS for GUI, texts, masked digest, and the 32 bytes. The draw-log clear index differs by 2 or 3; the rectangles collected after it match, and `exact` is false on both.
   - Menu page `2.` `AF`, and the AF Button page reached by two Downs and OK: PASS as a same-state comparison. The single-Down OK opens C-AF Setting on both trees.
   - Entering UI 2017, 2031, and 2034: BOUNDARY. The candidate taps were delivered and none entered an editor.
   - Write set of an entered editor: BOUNDARY. The editors were not entered. The actions that did run wrote none of the 32 bytes.
   - Profile A seed, CRC `0xa237`, and survival across the actions and a reopen: PASS for the route that was run.

9. **New versus previously established:**
   - Claim 1 is new evidence. It confirms the brief's scratch note that `touchSession` passes 7/7 on E147.
   - Claim 2 is new. It confirms the brief's description of the three-file touch change.
   - Claims 3 and 4 confirm the T16 route (creative dial 3, Pin Hole at detent 10, Add Effects on Up) and add the touch-on comparison.
   - Claim 5 is new for this pair of trees. The `2.` `AF` page and the AF Button page are reachable by keys with touch on and with touch off.
   - Claim 8's (590, 556) filter change confirms the brief's scratch note that this point selects an ART tile.
   - Claim 9 confirms T16/T24: Partial Color Up and SCP OK still stop the composite on channel 2 offset `0x0624` value `0x1100`.
   - Claim 11 confirms T16b's profile A decode and CRC.
   - Claims 7, 10, and 12 are the same open boundary T16 and T16b left, now with touch delivered and the candidate points tapped.

10. **Remaining uncertainties.**
    - The gesture and the screen that enter the type-3 cursor editors for UI 2017, 2031, and 2034.
    - Whether those widgets are drawn by bitmaps or text that this rect scan does not isolate.
    - Whether an entered editor writes only its own index (5, 12, or 13).
    - T16b's unbounded indirect calls, the instruction that copies the 32 bytes into the save image, and boot writes that happen before the arm.
    - The identity of the `SS_MENU_LV/ID_ST_MENU_DIRECT` state the false path reaches, which has empty texts.
    - Distinct rows inside Add Effects. The log has the single text `Add Effects` and the tap (450, 477).
    - The Priority chooser on the AF Button page. One more OK was not pressed.
    - The q2 `draws.from` index is 2 or 3 lower with touch on. The rectangles after that index match. The cause of the index shift was not isolated.

11. **Recommended next actions.** Look for the draw of the `0x8003` widgets by something other than an exact rect match before spending more taps on the ART page. Treat a GUI change to `ID_ST_CA_REQ_DISP` with empty texts as a leave, not as editor entry. If the Priority chooser is required, press OK once on the AF Button page already reached here. Hardware and an acceptance decision stay out of scope.

12. **Deviations from the brief.** The q2 walker required the contiguous string `2.AF`, so it walked past the page whose texts are `2.` and `AF`; `af_v1.mjs` and `af_v2.mjs` then stopped on those two strings. `af_v1` pressed OK after one Down and opened C-AF Setting; `af_v2` pressed two Downs and opened the AF Button page. The script's editor heuristic ran the move/confirm/cancel set on GUI-name changes that were not the editors; those actions are logged and wrote nothing to the key. `textBoxes` were not written to the jsonl. A passing `touchSession` does not return the raw gesture JSON. The reports state each of these. No tree, harness file, or `ref` file was modified.
