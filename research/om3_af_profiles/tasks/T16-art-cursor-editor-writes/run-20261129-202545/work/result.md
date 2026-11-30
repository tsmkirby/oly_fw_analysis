# T16 result

1. **Task identifier and brief version used:** T16, brief version 2026-11-29. What the stock type-3 cursor editors write in key `0x5b82`.

2. **Research baseline used:**
   - `ref/tasks/T2-cell-ownership/decision.md`, `ref/tasks/T2b-cell-ownership-gaps/decision.md`, and the T2 correction run `run-20261117-220544` (`work/result.md` claim 8, `work/out/af-profile-fields-v1.txt`, `work/out/c1-cycle-v21.txt`, `work/scripts/own_5b82_v21.mjs`).
   - `ref/tasks/T15-afon-persistence-stage/decision-run10.md`, `decision-owner-art.md`, `decision-close.md`.
   - Run-11 harness `plan_v15.mjs` (`artOps`), `real_v24.mjs`, `afon_hooks_v14.mjs`, `codec_v3.mjs`, and `work/out/t15r11-identity/identity.json` (`pas-presave`).
   - `ref/analysis/review/setting-name-candidates.json`. Existing listing under `ref/analysis/decompiled-main/` for `FUN_6041937f`, `FUN_60063431`, `FUN_6006398b`, `FUN_60063567`.
   - Image bytes checked in `inputs/00_0100_50000020.decoded.bin` (33554368 bytes) and resource names in `inputs/02_0106_458c0020.decoded.bin`. Hashes are in `work/evidence-manifest.json`.
   - OM-Emu was the pinned checkout `om-emu`, model E147, used read-only. No patch was applied by this task. `models.mjs` line 596 sets `touch: false` for E147.

3. **Work performed:**
   - `python -I work/scripts/scan_editors_v1.py` wrote `work/out/static-scan-v1.txt`.
   - `python -I work/scripts/extract_profile_a.py` wrote `work/out/profile-a-cells.json`.
   - `node26 work/scripts/probe_v1.mjs dry om-emu` (ledger 00, no session).
   - `node26 work/scripts/probe_v1.mjs discover om-emu` (ledger 01, two sessions).
   - `node26 work/scripts/probe_v1.mjs effect om-emu` (ledger 02, one session).
   - `node26 work/scripts/probe_v1.mjs color om-emu` (ledger 03, one session).
   - `node26 work/scripts/probe_v1.mjs commit om-emu` (ledger 04, one session).
   - `node26 work/scripts/probe_v1.mjs trial om-emu` (ledger 05, three sessions).
   - Eight `open_session` calls. Hooks were `lab.observe` passthrough on the indexed setter, the mapped setter, the whole-key default, and the span/copy helpers. Getter reads used `FUN_60063380` and `FUN_6041931e`. The only `FUN_60063431` calls were the labelled profile seed.

4. **Files examined:**
   - Main image map entries `0x606274e0`, `0x60627518`, `0x60627524`.
   - Widget bindings `0x6144147c`, `0x61440780`, `0x61444104` and lists `0x60376ffc`, `0x60376fbc`, `0x60377140`.
   - Descriptor table `0x6061912c` and link table `0x605b49d4`.
   - `FUN_6041937f`, `FUN_60063431`, `FUN_604193ca`, `FUN_60063962`, `FUN_6006398b`, `FUN_60063567`, `FUN_60063684`.
   - Resource name slots for ids 364, 657, 659, 2015–2017, 2029–2034.
   - `om-emu/emu/src/fw/models.mjs` creative dial (about line 659) and `touch: false` (line 596). `om-emu/emu/src/lab/play.mjs` `touch()` and `screen()`.

5. **Files created:** under `work/` only. The manifest lists each one. Principal files: `work/result.md`, `work/out/editors.md`, `work/out/static-scan-v1.txt`, `work/out/profile-a-cells.json`, `work/out/q3.jsonl`, `work/out/q3b.jsonl`, `work/out/q3c.jsonl`, `work/out/q3d.jsonl`, `work/out/q4.jsonl`, `work/out/cmd/ledger.md`, `work/out/screens/`, `work/scripts/`.

6. **Findings:**

   1. DATA. UI 2017, 2031, and 2034 are the type-3 cursor settings of Toy Photo, Vintage, and Partial Color, on key `0x5b82` indices 5, 12, and 13.
   2. STATIC. Those three ids are absent from the 20-byte descriptor table and from the `0x605b49d4` link table.
   3. DATA. Each id has one `0x8003` widget. The axis fields `m0` and `m1` are 15. No code immediate points at the widget-list bases.
   4. OBSERVED-EMU. A stock session's first read of the 16 cells is zeros in the unnamed indices and 3200 in indices 5, 12, and 13. The mapped getter of 2017, 2031, and 2034 returns 3200.
   5. OBSERVED-EMU. Creative dial position 3 opens the ART direct page on Pop Art I. The main dial reaches Pin Hole III at 10 detents (on-screen ART 6 III), Vintage III at 24 (ART 13 III), and Partial Color III at 27 (ART 14 III). The log glyphs `@A029@`, `@A02A@`, `@A02B@` are drawn as I, II, and III.
   6. OBSERVED-EMU. Up on Pin Hole III and Vintage III opens Add Effects (frame and filter overlays). Up on Partial Color III opens a surface the compositor reports as `PLANC_UNOBSERVED` channel 2 offset `0x0624` value `0x1100`. OK on the Super Control Panel's ART 14 III cell opens that same surface.
   7. OBSERVED-EMU. Across runs 01–04, the passthrough hooks recorded no `0x5b82` indexed write, no mapped write of 2017/2031/2034, and no whole-key or span copy. The 16 cells stayed at the fresh pattern after every step, including on the uncomposed Partial Color surface and after menu-close saves. The second session of run 01 loaded M and E and read that same pattern.
   8. OBSERVED-EMU. Touch input returns `touch is off (--touch off)`. E147's model sets `touch: false`.
   9. OBSERVED-EMU. The labelled seed wrote profile A's 13 unnamed cells and left indices 5, 12, and 13 at 3200. One menu-close posted an M save. The next session booted those cells. `codec_v3.decode` matched the seed decode. The art route then ran, found no editor, and left every cell unchanged. The third session decoded to the same profile.
   10. HYPOTHESIS. `0x0C80` can be read as Y=12, X=8 with each axis in 0..15, matching `m0 = m1 = 15`. No move was observed, so the packing is not established.
   11. INFERRED. The on-screen name Pin Hole is the body of internal Toy Photo (UI 2017). Vintage and Partial Color keep their names. This agrees with the T15 review that ART 6 III is Pin Hole III.

7. **Evidence for each claim:**
   1. `work/out/static-scan-v1.txt` lines 27–29; image bytes `82 5b 05 00`, `82 5b 0c 00`, `82 5b 0d 00` at `0x606274e0`, `0x60627518`, `0x60627524`.
   2. `work/out/static-scan-v1.txt` "missing from descriptor table" and "target keys present []".
   3. `work/out/static-scan-v1.txt` binding section, lines 278–316; image bytes `03 80 e1 07`, `03 80 ef 07`, `03 80 f2 07`.
   4. `work/out/q3.jsonl` step `stock-boot-cells`; the same named triple on the first cell read of `q3b`, `q3c`, `q3d`, and `q4`.
   5. `work/out/q3.jsonl` steps `art-open`, `main-10`, `main-24`, `main-27`; screenshots `q3-0005-art-open.png`, `q3-0016-main-10.png`, `q3b-0015-pinhole-iii-landed.png`, `q3b-0050-vintage-iii-landed.png`, `q3b-0074-partial-iii-landed.png`.
   6. `work/out/q3b.jsonl` steps `pinhole-iii-effect`, `vintage-iii-effect-dial-2`; `work/out/q3d.jsonl` steps `partial-up`, `scp-ok`, `shotError` text `PLANC_UNOBSERVED`.
   7. Setter counts over the five jsonl files: key `0x5b82` writes are 0 in runs 01–04 and 13 in run 05, all inside `seed-profile-a`. Mapped calls of 2017/2031/2034: 0. Bulk copies: 0. `q3.jsonl` step `q3-session-2` cells.
   8. `work/out/q3b.jsonl` step `input-error`; `om-emu/emu/src/fw/models.mjs` line 596.
   9. `work/out/q4.jsonl` steps `seed-profile-a`, `seed-check`, `trial-session-2-boot`, `trial-boot-compare`, `navigate-done`, `trial-session-3`. Decode object in section 6 claim 9's evidence file, field `decoded`.
   10. Widget `m0`/`m1` in `static-scan-v1.txt`; fresh value 3200 in claim 4. No changed value exists to test the packing.
   11. Screenshot `q3-0016-main-10.png` (ART 6 III, title Pin Hole) together with the resource name of UI 2017. T15 `decision-close.md` / the run-11 review already corrected ART 6 III to Pin Hole III.

8. **Tests and outcomes:**
   - Static map of the three ids: PASS.
   - Reach Pin Hole III, Vintage III, and Partial Color III from the shooting screen by the creative dial and the main dial: PASS.
   - Open a cursor editor that writes `0x5b82`: BOUNDARY. The Partial Color surface is entered and then refused by the compositor; keys and dials on it do not write the key. Touch is off for E147.
   - Editor write set, confirm/cancel/reset, and a second-session read of an editor write: BOUNDARY. There was no editor write to save. The menu-close save and the second session were still run (run 01) and kept the fresh cells.
   - Profile A seed, save, second-session boot, `codec_v3` decode, route repeated, third-session decode: PASS. The record still decodes to profile A.

9. **New versus previously established:**
   - Claim 1 confirms T2 `af-profile-fields-v1.txt` and the setting-name table.
   - Claim 2 is new as a checked absence for this task; it agrees with T2's menu walk, which found no Toy Photo, Vintage, or Partial Color row.
   - Claim 3 is new.
   - Claim 4 confirms T2's fresh-boot value 3200.
   - Claim 5 is new as an observed route. It confirms the T15 review that the art screen opens on Pop Art and that ART 6 III is Pin Hole III, and it confirms `decision-run10` that `artOps` does not open a cursor editor.
   - Claims 6, 7, and 8 are new. They are the boundary T2 and T15 left open.
   - Claim 9 confirms T15 `decision-owner-art`: a stock write of a named cell is the only way the art UI could disturb the profile, and no such write occurred. The decode match is new evidence for this route.
   - Claim 10 is a hypothesis, new.
   - Claim 11 confirms the T15 review.

10. **Remaining uncertainties:**
    - The function that opens the `0x8003` lists was not found. The lists have no immediate xref.
    - Whether `0x0C80` is a packed coordinate is untested.
    - The Partial Color surface's pixels were not captured (`PLANC_UNOBSERVED`). The firmware still took the keys, and the key did not change.
    - Hooks were installed after `open_session` returned, so a boot-time writer of the initial 3200 was not in the hook log. The value was already present at the first read.
    - Type settings 364, 657, and 659 stayed at 1 while the screen showed type III and after ART 6 III was on the shooting screen. Which stored setting holds that roman numeral was not identified.

11. **Recommended next actions:**
    - On a body whose touch model is on, press the touch mark beside Pin Hole III, Vintage III, and Partial Color III, with the same passthrough hooks.
    - For the Partial Color surface, record the plane at channel 2 offset `0x0624` or teach the compositor the unobserved plane, then repeat Up, the arrow keys, and OK.
    - When a setter call appears, keep its return address and disassemble that caller. That is the editor handler these sessions did not reach.

12. **Deviations from the brief:** none. Ghidra was not started. The map bytes, widget bytes, and the existing listing were enough for the static half, and the rule is that Ghidra, if used, is read-only. Eight sessions were opened. The profile seed is the only non-native write.
