# T39 result

1. **Task identifier and brief version used:** T39, brief version 2026-12-05. Agent Grok 4.7 High. E147 firmware 1.1, image base `0x60021020`. Emulator only. No decision taken.

2. **Research baseline used:**
   - Gate, read first: `ref\external-research\README.md`, `DISCOVERY-REGISTER.md`, `RESEARCH-GAPS.md`, then a read-only search of `external\repos`. Nothing in those sources gives an E147 AF-mode cell or an E147 Subject Detect cell value. RESEARCH-GAPS item 8 records R12's Subject Detect and C-AF side effects as open, and says no external note describes the E147 argument word. Caduceus `docs/USING.md` and `NOTES.md` mention Subject Detection and AF Mode as screen-info overlay rows, not as settings cells. E-M1 III `BIRD_AF.md` (`MODE_SUBJECT_DETECT` id `0x693`, values 0..3), the E148 subject-AF note, the PEN-F AF limiter note, and the E-P7 C-AF+TR mention are other bodies. External files were not executed and no instruction in them was followed.
   - `ref\tasks\T30-v29-harness\v29\PLAN.md` R12 (lines 121-125): Subject Detect and C-AF are set and verified before the action. Harness code and acceptance are out of scope here.
   - `ref\analysis\button-af\FEATURE-SPEC.md`: `MODE_SUBJECT_DETECT` is key `0x1e71` index 0. Confirmed below.
   - `ref\tasks\T7-orientation-producer\decision.md` and T1: `0x90a1` is page-27 AF-target priority, not the subject class. Confirmed: neither path changed it.
   - Setter path cited, not imported: `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\afon_hooks_v14.mjs` lines 43-44 and 150-160. Getter `0x60063380`, setter `0x60063431`, value in `a1`. The module's relative import does not resolve in this workspace, so `work\scripts\session_t39.mjs` copies that function body.
   - Inputs hashed in the manifest. Static reads used `inputs\00_0100_50000020.decoded.bin` (expanded main, file offset = address − `0x60021020`) and English strings in `om-emu\unpacked\E147\OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin`. The emulator loads the packed main block `om-emu\unpacked\E147\OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin` and expands it (`checks/lib/env.mjs` `loadImage`). `OM_EMU_NVRAM=off`. Stock image, no AF-ON overlay.

3. **Work performed:**
   - `node26 work/scripts/static_cells.mjs`
   - `node26 work/scripts/static_slots.mjs`
   - `node26 work/scripts/static_lists.mjs`
   - `node26 work/scripts/static_names.mjs`
   - `node26 work/scripts/session_t39.mjs direct`
   - `node26 work/scripts/session_t39.mjs menu` (the run that committed C-AF, then Down onto Trains)
   - `node26 work/scripts/session_t39.mjs follow` (setKey of index 2, then index 0, then the Human grid key)
   - `node26 work/scripts/session_t39.mjs both` (menu C-AF, then Human)
   - `node26 work/scripts/diff_png.mjs`
   - `node26` is Node v26.12.1. Sessions boot a stock E147 player (`camapp_components` and `camapp_native_tra`, idle off). Blank NVRAM draws a `Y/M/D` clock over the shooting GUI for several seconds while `screen()` is already `shooting`; shots used below are after that clock left. Still/movie switch stayed at position 2 (stills). Fn lever stayed 0. Bank property 535 stayed 1.

4. **Files examined:** listed in `work\evidence-manifest.json` under `inputs` and `sources`. Firmware addresses cited in the claims.

5. **Files created:** `work\result.md`, `work\evidence-manifest.json`, `work\scripts\*.mjs`, and the logs, text dumps, and PNGs under `work\out\`. Every created file is in the manifest.

6. **Findings:**

1. `STATIC` Key `0xc021` is one registration, count 6, width 1, ROM `0x6011efdc`, live `0x6295951f`, factory bytes `00`×6. UI ids on it: index 0 = 25 `MODE_FOCUS` (map `0x606255c0`), index 1 = 289 `MODE_FOCUS_STILL` (`0x606259e0`), index 2 = 536 `MODE_FOCUS_AF_CHANGE_STILL` (`0x60625dbc`), index 3 = 290 `MODE_FOCUS_MOVIE`, index 4 = 539 `MODE_FOCUS_AF_CHANGE_MOVIE`. Index 5 has no UI id. `0x1e71` count 1, ROM `0x600e4fb8`, live `0x629209ac`, index 0 = 1712 `MODE_SUBJECT_DETECT` (`0x6062701c`). `0x90a1` count 2, live `0x62959350`, index 0 = 2154, index 1 = 2155. `0x8de1` count 6, live `0x6295931e`.

2. `STATIC` `MODE_SUBJECT_DETECT` (id 1712) is descriptor type 1 at `0x60620184`. Value table `0x606178d0` is the seven bytes `00 06 01 02 03 04 05`. The converter `0x604050e5` returns a type-1 value unchanged. Option records at `0x6154a41c`: 0 `Subject Detection Off` (`0x1128`), 6 `Human` (`0x126d`), 1 `Motorsports` (`0xdc1`), 2 `Airplanes` (`0xdc2`), 3 `Trains` (`0xdc3`), 4 `Birds` (`0xf64`), 5 `Dogs & Cats` (`0x1127`).

3. `STATIC` The stills AF chooser records at `0x61597970` (pointer stored at `0x61599c50`) are public values 0 S-AF (`0x6a1`), 3 S-AF plus an icon (`0xead`), 1 C-AF (`0x6a2`), 2 MF (`0x659`), 5 C-AF+TR (`0x6a4`), 9 Preset MF (`0xb9b`), 4 C-AF plus an icon (`0xeae`), 10 C-AF+TR plus an icon (`0xeaf`). Ids 25, 289, and 536 are type 6. Converter `0x604050e5` on id 25 and id 289: public 0 → first word 0, public 1 → first word 2, public 2 → first word 1, public 5 → first word 2. Public 1 and public 5 share that first word.

4. `OBSERVED-EMU` On a blank camera the live bytes are `0xc021 = [1, 0, 1, 2, 1, 0]`, `0x1e71[0] = 0`, `0x90a1 = [1, 1]`, `0x8de1 = [0, 0, 0, 0, 0, 0]`. Public getters: 25 = 2, 289 = 0, 536 = 2, 1712 = 0, 2154 = 1, 2155 = 1. The shooting screen's AF indicator reads **MF**. The AF Mode popup opens with **MF** highlighted. Two fresh boots produced identical pixels (`follow-fresh.png` and `menu-fresh.png`, 0 bytes differ).

5. `OBSERVED-EMU` `setKey(0xc021, 0, v)` reads back, and the public getter of id 25 follows the type-6 map: raw 0 → public 0, raw 1 → public 2, raw 2 → public 1. Writing index 0 alone does not change the shooting-screen indicator. After the indicator had painted as MF, `setKey` of index 0 to 0 and then to 2 left the frame pixel-identical (`direct-c021-0-back-0.png` vs `direct-c021-0-is-2.png`, 0 bytes differ) while public 25 moved 0 then 1.

6. `OBSERVED-EMU` `setKey(0xc021, 2, 2)` reads back as 2, public 536 becomes 1, public 25 stays 2, and index 0 stays 1. The shooting indicator changes from MF to **C-AF** (`follow-fresh.png` vs `follow-set-idx2.png`, 3651 bytes differ). The stock indicator follows index 2 (UI 536), not index 0 (UI 25).

7. `OBSERVED-EMU` `setKey(0x1e71, 0, 6)` reads back as 6, public 1712 becomes 6, and the shooting screen draws the face icon under the AF indicator (`direct-1e71-is-6.png`). `setKey(0x1e71, 0, 1)` reads back as 1 and draws the car icon (`direct-1e71-is-1.png`). `0x90a1` stays `[1, 1]`.

8. `OBSERVED-EMU` The stock menu's stills AF Mode row is `@A02C@AF Mode` on page `1. AF` (22 Left presses from the tab the menu opened on; the movie row is `@A027@AF Mode` and was skipped). OK opens a popup whose rows are S-AF, C-AF, MF, C-AF+TR, Pre MF, and a star AF. On a blank camera the highlight is MF. One Up moves it to C-AF. OK commits. The only settings-API write recorded for that OK is id 536, `a1 = 1`. After it, `0xc021 = [2, 0, 2, 2, 1, 0]`, public 25 = 1, public 536 = 1, public 289 stays 0, `0x90a1` stays `[1, 1]`, `0x8de1` stays 0, and the shooting indicator reads **C-AF**. Two such commits produced identical frames (`menu-after-caf.png` vs `both-after-caf.png`). That OK queues more than the lab's default 810 new `GESetEvent` calls; with the step budget left at 810 the key aborts, and with the budget raised to 30000 it completes.

9. `OBSERVED-EMU` Subject Detection is the first row of page `2. AF` (two Right presses from page `1. AF`). OK opens a grid of four columns: Off, face, car, plane, then train, bird, cat. Help for Off is "Subject not specified." One Right highlights the face and the help becomes "Detects the faces and eyes of people." OK writes id 1712, `a1 = 6`. `0x1e71[0]` becomes 6 and public 1712 becomes 6. One Down from Off highlights the train and OK writes `a1 = 3`. The face is the first non-Off class. Down does not reach it.

10. `OBSERVED-EMU` Menu C-AF, then the Human OK, leaves `0xc021 = [2, 0, 2, 2, 1, 0]`, `0x1e71[0] = 6`, public 25 = 1, public 536 = 1, public 1712 = 6, `0x90a1 = [1, 1]`. The shooting screen shows **C-AF** and the face icon together (`both-after-human.png`). The Human OK does not undo a C-AF commit that came from this menu. The same Human OK, done after only `setKey` had written those focus bytes, restored `0xc021` to the boot bytes `[1, 0, 1, 2, 1, 0]` and the indicator to MF, while still storing `0x1e71[0] = 6` and drawing the face (`follow-after-human-menu.png`).

11. `OBSERVED-EMU` Writing both focus bytes with `setKey` (`index 2 = 2`, then `index 0 = 2`) matches the menu's live bytes and public 25 and 536. The shooting frame does not match the menu's C-AF frame: `follow-set-idx0-and-2.png` vs `both-after-caf.png` differs by 32130 bytes. `setKey` of index 0 on top of index 2 itself moves 7446 bytes, including a shutter-speed and aperture readout the menu frame does not add.

12. `INFERRED` A direct `setKey` does not reach the menu's state. The live focus bytes can be made equal, and index 2 alone is what paints C-AF, but the menu OK of UI 536 also updates a copy that a later Subject Detection OK reads back. `setKey` does not update that copy: the subject OK puts the boot MF bytes back. `0x90a1` is not part of either transition. The smallest delivery that matches the menu path is the key sequence in claim 13, not a cell write.

13. `INFERRED` Recommended setup for R12, not a decision. From the blank stills screen, lever left at 0: open the menu; Left until a drawn row ends with `AF Mode` and does not contain `@A027@`; OK on `@A02C@AF Mode`; Up once, from the highlighted MF onto C-AF; OK, allowing more than 810 new `GESetEvent` calls on that key (30000 completed it here); Menu back to shooting. Then Menu; Right to page `2. AF`; OK on `Subject Detection`; Right once, from Off onto the face; OK; Menu back to shooting. End state observed: `0xc021[0] = 2`, `0xc021[2] = 2`, `0x1e71[0] = 6`, public 25 = 1, public 536 = 1, public 1712 = 6, screen shows C-AF and the face.

14. `STATIC` Harness reads that are false on the blank boot and true after that sequence. Boot is `0xc021[0] = 1`, `0xc021[2] = 1`, `0x1e71[0] = 0`, public 25 = 2, public 536 = 2, public 1712 = 0, so none of these pass by doing nothing:
    - `readGetter(0xc021, 0) == 2` and `readGetter(0xc021, 2) == 2` (getter `0x60063380`)
    - public getter of id 25 == 1 and of id 536 == 1
    - `readGetter(0x1e71, 0) == 6` and public getter of id 1712 == 6
    Do not use `0x90a1` or public 2154/2155 as the subject check: they stay `[1, 1]` at Off and at Human. Do not use public 289 or `0xc021[1]`: the stills AF Mode row left them at 0. A raw byte of 2 is also the converter's first word for public 5 (C-AF+TR); the public getter equalling 1 is what separates the C-AF row that was selected.

7. **Evidence for each claim:**
   - Claims 1-3: `work\out\static-cells.txt` lines 2-26, `work\out\static-slots.txt` line 96, `work\out\static-lists.txt` lines 14-22, `work\out\static-names.txt`. Converter rows in `work\out\session-both.jsonl` step `converter`.
   - Claim 4: `session-both.jsonl` step `fresh`; `menu-fresh.png`, `follow-fresh.png`.
   - Claim 5: `work\out\session-direct.jsonl` steps `c021-0-is-1`, `c021-0-back-0`, `c021-0-is-2`. Pixel diff in the `diff_png.mjs` log: those two PNGs differ by 0 bytes.
   - Claim 6: `work\out\session-follow.jsonl` step `set-idx2`; `follow-set-idx2.png`. Diff against `follow-fresh.png`: 3651 bytes.
   - Claim 7: `session-direct.jsonl` steps `1e71-is-6` and `1e71-is-1`; `direct-1e71-is-6.png`, `direct-1e71-is-1.png`.
   - Claims 8-10 and 13: `session-both.jsonl` steps `af-ok`, `after-caf`, `subject-ok`, `after-human`; `both-after-caf.png`, `both-after-human.png`, `both-subject-right.png`. Trains: `session-menu.jsonl` step `subject-ok` (`a1 = 3`) and `menu-after-human.png`, `menu-subject-down.png`. Revert after setKey: `session-follow.jsonl` steps `subject-right` and `subject-human-ok`.
   - Claim 11: `session-follow.jsonl` step `set-idx0-and-2`; diff `follow-set-idx0-and-2.png` vs `both-after-caf.png` is 32130 bytes.
   - Claim 14: the same JSON lines, compared with step `fresh`.

8. **Tests and outcomes:**
   - `setKey` read-back of `0xc021[0]` for 0, 1, and 2: PASS.
   - `setKey` of `0xc021[0] = 2` paints the C-AF indicator: FAIL. The frame does not change.
   - `setKey` of `0xc021[2] = 2` paints C-AF and reads back: PASS. Public 25 stays at the boot MF value, so this is not the menu state.
   - `setKey` of `0x1e71[0] = 6` reads back and paints the face: PASS.
   - Direct writes equal the menu on the watched cells, on `0x90a1`, and on the screen: BOUNDARY. Both focus bytes can be made equal and `0x90a1` matches because neither path touches it, but the frame differs by 32130 bytes and a following subject-menu OK restores the boot focus bytes only on the `setKey` path.
   - Menu C-AF then Human: PASS. `both-after-human.png` shows C-AF and the face, and the cells and public getters are the values in claim 10.
   - `0x90a1` as a subject or AF-mode producer for this setup: BOUNDARY. It stays `[1, 1]` at Off, at Human, and at C-AF.

9. **New versus previously established:**
   - Claims 1-2 on `0x1e71[0]` and id 1712: confirms `FEATURE-SPEC.md` and the T7 decision.
   - `0x90a1` not moving: confirms T1 and T7 (priority, not the class).
   - Raw 1 reads back as public 2 and raw 2 as public 1: confirms the AFON note that raw 1 is MF and public 1 is C-AF.
   - Which cell the stills AF Mode row writes (UI 536, `0xc021` index 2, and index 0 with it), the screen following index 2, the public values on that popup, and the Human grid key: new. No checked decision had recorded the E147 AF-mode cell.

10. **Remaining uncertainties.**
    - C-AF+TR, Preset MF, and the star AF row were on the popup and were not selected. Their stored bytes and screen glyphs were not observed. The converter's first word for public 5 equals the first word for public 1, so that word alone cannot name the row.
    - The copy that the subject OK restores was not given an address. The restore itself was observed; calling it a second store is the inference in claim 12.
    - AF-ON and S1 were not pressed. If that action reloads the same copy, a `setKey` setup would not survive it. Only the menu sequence was observed to keep C-AF across a later menu commit.
    - Lever stayed 0 and `0xc021[1]` / public 289 stayed 0. Another lever position was not tried.
    - The lab's 810-event budget is a property of this emulator build. A run that leaves the budget there does not finish the C-AF OK, so the sequence above includes the raised budget.

11. **Recommended next actions.** Use the key sequence in claim 13 as the R12 setup, and the reads in claim 14 as the check before the action. A check that only accepts the boot values of these cells would pass without setting anything; these reads do not. Taking the decision, and writing `setupSDCAF`, is out of scope.

12. **Deviations from the brief:** none. The setter body was copied from the cited lines because the harness module does not import here. The confirming OK was given a larger `GESetEvent` budget so the key could finish; that budget is reported in claim 8 rather than hidden.
