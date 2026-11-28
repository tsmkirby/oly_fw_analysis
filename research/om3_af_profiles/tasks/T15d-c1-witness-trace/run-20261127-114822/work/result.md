# T15d result

1. **Task identifier and brief version used:** T15d-c1-witness-trace, brief version 2026-11-27, including correction round section 4. `brief.md` sha256 `ef6b76da8e05fdfa4341abc965aeae1a0611b4df9fde60992b09812a34c7c0bf`. The round-1 manifest and `audit/manifest-in.json` record `4a8c32b0aafad02acf9eb31c0b9918cfe15ab51463f125f9bf9e9bc93b9009dc` for the brief of that round.

2. **Research baseline used:** `decision-run3.md` (the witness paragraph and the T15d decision); run `20261127-101437` harness `plan_v7.mjs`, `afon_hooks_v13.mjs`, `real_v14.mjs`, `exec_v11.mjs`, and `design_v5.md` §4 `c1`; `decision-design-v5.md`; T15b `leak-trace.md` and `layout-ui.json`; T15c `result.md` claim 11 and `readers.md`; setter listing `disasm-setter-b1.txt`; the retained `nvram-p-a-save.json` and `session-p-a-open.jsonl` line 11; the round-1 report read before this file was rewritten, and `audit/previous-review.md`. Input hashes match the pins: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. OM-Emu HEAD `4e4ec4ef084542a7e30eecce56970c7e09c123c9`, local diff `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702`. Session logs record the unpacked main block `…OE.0100.bin` at the same hash as input `00_0100`. They record the unpacked resource block `…OE.0101.bin` at `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`. That resource hash and the input `0106` hash are two different values (`work/out/hooked/session.jsonl` line 1, `resources`). No Ghidra launch.

3. **Work performed:**
   - Round 1, kept: dry imports `00a` (script-written exit 1), `00b` (script-written exit 1), `00` (script-written exit 0); counted sessions `01`, `03`, `04`, `05`. Each round-1 `work/out/cmd/NN-exit.txt` is the code `work/scripts/trace.mjs` wrote before `process.exit` (`trace.mjs` lines 47–54). Those files are the script's intended code. They are not a host capture of process termination.
   - Correction dry import `00c`: `node26 work/scripts/correct.mjs --dry`. Launcher-reported exit 1, stderr `nav count 19 vs 12`. No emulator session. The `00c` command, stdout, stderr, and exit files were stored from that launcher capture after the process ended.
   - Correction dry import `00d`: `cmd /c "node26 work/scripts/correct.mjs --dry > work\out\cmd\00d-stdout.txt 2> work\out\cmd\00d-stderr.txt"`. Launcher-reported exit 0. Script-intended exit 0 in `00d-script-exit.txt`. No emulator session. Navigation delivery fields match the eleven `p-a-open` C1 navigation ops.
   - Counted session `06`: `cmd /c "node26 work/scripts/correct.mjs stock-witness > work\out\cmd\06-stdout.txt 2> work\out\cmd\06-stderr.txt"`. The launching shell printed `$LASTEXITCODE=0`. That status is `work/out/cmd/06-exit.txt`. The script wrote `0` to `06-script-exit.txt` and then called `process.exit`. Stock witness, A = 5 then Assign then B = 10 then Recall.
   - Counted session `07`: the same launcher form with `loaded`. The launching shell printed `$LASTEXITCODE=0` (`07-exit.txt`). Script-intended exit 0 (`07-script-exit.txt`). Hooked session, NVRAM seed from `nvram-p-a-save.json`, then the same working-copy sequence.
   - Ledger: `work/out/cmd/ledger.md`.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, `audit/previous-review.md`; `decision-run3.md`; harness `plan_v7.mjs`, `afon_hooks_v13.mjs` (setter `0x60063431`, getter `0x60063380`, pose return `0x604193c7`, live `0x6295946c`), `real_v14.mjs`, `exec_v11.mjs`; `design_v5.md` lines 99–106; `disasm-setter-b1.txt` lines 103–136; T15c `result.md` and `readers.md`; T15b `layout-ui.json` lines 130–144 and `leak-trace.md`; T3b `stock-target-screen.md`; retained `session-p-a-open.jsonl` line 11 and `nvram-p-a-save.json`.

5. **Files created:** round-1 outputs remain under `work/out/hooked-unset/`, `work/out/hooked/`, `work/out/stock/`, `work/out/locate/`, `work/out/cmd/` prefixes `00` through `05`, `work/scripts/trace.mjs`, and `work/scripts/manifest.mjs`. This round adds `work/scripts/correct.mjs`; `work/out/cmd/` rows `00c`, `00d`, `06`, `07`; `work/out/stock-witness/`; `work/out/loaded/`; and the updated `work/out/c1-trace.md`, `work/out/stock-control.md`, `work/result.md`, and `work/evidence-manifest.json`. The manifest lists every other file under `work/`.

6. **Findings:**
   1. `OBSERVED-EMU` In session 03, `pao-c1-v1` stores 5, and `pao-c1-v2` stores 10, into the live byte `0x6295946c` and its alias `0xa295946c`.
   2. `OBSERVED-EMU` Those two calls leave `0x8b54[163]` at 2 and leave indexes 240, 1338, 1646, and 1648 unchanged.
   3. `STATIC` The `0x99a1` setter takes the width-1 path `0x60063546`–`0x60063550` (`disasm-setter-b1.txt` lines 128–133).
   4. `OBSERVED-EMU` In session 03, Assign reads `0x8b54` through getter load `0x60063a58`. Index 163 is 2 while the live byte is 5.
   5. `OBSERVED-EMU` Session 05 stores 7 at `0x62954dc0` (`0x8b64[163]`) and at `0x629258dc` (`0x85d4[4675]`). Session 06 stores 5 at `0x629258dc`. Session 06 also enters setter `0x8b64[163]` with 5, and the dword at `0x62954dc0` stays 2.
   6. `STATIC` `0x8b64` at `0x62954b14` and `0x85d4` at `0x62920fd0` are the sibling keys in T15b `layout-ui.json` lines 130–144.
   7. `INFERRED` `0x85d4` index 4675 is bank 2, cell 163. The scan bases in `locate/scans.jsonl` line 1 are spaced by 9024 bytes on 22 of 24 successive gaps, and `9024 / 4 = 2256`, so `2 * 2256 + 163 = 4675`.
   8. `OBSERVED-EMU` Recall calls setter `0x8b54[163]` with the value Assign took from the working copy, return `0x6041987e`. Sessions 03 and 05 already hold that value, so the store is skipped. Session 06 holds 10 and the store writes 5.
   9. `OBSERVED-EMU` Recall writes live `0x99a1[0]` from the pose copier, return `0x604193c7`. On the live-key poke path the argument is 2, including in session 05 where the slot holds 7. On session 06 the argument is 5 and the live byte becomes 5.
   10. `OBSERVED-EMU` Session 04, stock image, `hooks: false`, no candidate overlay, recalls live 2 for the live-key poke.
   11. `OBSERVED-EMU` In the fresh sessions 03 and 04 the `0x5b82` cells stay `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]` and the 71-byte mirror stays `0xff` across Assign and Recall. This claim is that fresh unset sample.
   12. `OBSERVED-EMU` Session 06 writes `0x8b54[163]` to 5 through setter key `0x8b54` and reads 5 back, Assign saves 5 at `0x629258dc`, the same cell is then written to 10 and reads 10 back, and Recall restores 5 in `0x8b54[163]`. The live getter then reads 5.
   13. `OBSERVED-EMU` Session 07 loads the stored profile. The `0x5b82` cells are `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]` with `decoded: true`. The mirror changes from 71 bytes of `0xff` at the load to the profile mirror. That cell list and that mirror are unchanged before Assign, after Assign, and after Recall.
   14. `INFERRED` The profile-cell and mirror checks are independent of the live-key witness failure. They hold on the fresh sample and on this loaded profile. A direct live `0x99a1[0]` poke is not a stock C1 witness. Setter key `0x8b54` index 163 is a stock C1 witness for values 5 and 10 on this boot.

7. **Evidence for each claim:**
   1. `work/out/hooked/calls.jsonl` lines 1 and 11; `hits.jsonl` lines 1–3 and 11–13; `ops.jsonl` lines 14 and 24.
   2. `work/out/hooked/ops.jsonl` lines 14 and 24.
   3. `disasm-setter-b1.txt` lines 128–133; `afon_hooks_v13.mjs` line 79.
   4. `work/out/hooked/calls.jsonl` lines 4–8; `hits.jsonl` lines 6–9.
   5. `work/out/locate/hits.jsonl` lines 10 and 13; `work/out/stock-witness/witness.jsonl` lines 15–20 and 48; `points.json` `assign.after.slot8b64` 2 and `slot85d4` 5, and `final.slot8b64` 2.
   6. T15b `layout-ui.json` lines 130–144.
   7. `work/out/locate/scans.jsonl` line 1. Bases begin at `0x62920fd0`. Twenty-two successive gaps are 9024. `0x62920fd0 + 2 * 9024 + 163 * 4 = 0x629258dc`.
   8. `work/out/hooked/calls.jsonl` line 13; `work/out/locate/calls.jsonl` line 14; `work/out/stock-witness/witness.jsonl` lines 51–54.
   9. `work/out/hooked/calls.jsonl` line 20; `work/out/locate/calls.jsonl` line 21; `work/out/stock-witness/witness.jsonl` lines 59–62. Return named in `afon_hooks_v13.mjs` lines 28 and 217.
   10. `work/out/stock/ops.jsonl` line 26; `calls.jsonl` lines 13 and 20.
   11. `work/out/hooked/ops.jsonl` lines 22 and 26; `work/out/stock/ops.jsonl` lines 22 and 26.
   12. `work/out/stock-control.md` session 06; `witness.jsonl` lines 1–5, 30–40, 46–54, 59–69; `points.json` `afterA`, `afterB`, `final`. Steps 3–5 call counts in `calls.jsonl`: 53, 52, 430, 21872, 52. `summary.json` `callDrop` 0 and `hitDrop` 0.
   13. `work/out/loaded/session.jsonl` line 11; `points.json` `afterLoad`, `assign`, `afterAssign`, `recall`, `final`. Retained comparison: `session-p-a-open.jsonl` line 11.
   14. Claims 10–13. Detail in `work/out/c1-trace.md` and `work/out/stock-control.md`.

8. **Tests and outcomes:**
   - PASS. Questions 1–3 are answered from sessions 03 and 05, and question 4 from session 04.
   - PASS. Stock session 04 reads the live-key poke back as 2, so that relation is not a valid witness on the stock firmware. The hook is absent in that session.
   - PASS. Stock session 06 restores working-copy value 5 after the cell was changed to 10, and the live getter reads 5. Question 5 is answered for setter key `0x8b54` index 163 and values 5 and 10. `ok: true` means `runZone` finished. It is not the executor's persistence-relation result.
   - PASS. Session 07 keeps the loaded profile cells and the 71-byte mirror in place across Assign and Recall. Sessions 03 and 04 show the same for the fresh unset cells and the all-`ff` mirror.
   - BOUNDARY. Session 03's Assign store into the slot is an equal-value skip. Session 05 shows the addresses with a planted 7. Session 06 shows a store of a changed value on stock.
   - BOUNDARY. Session 06 enters setter `0x8b64[163]` with 5 and leaves `0x62954dc0` at 2. The saved value that Recall reads back is the dword at `0x629258dc`.
   - BOUNDARY. The traced C1 sequences boot and then run the C1 steps. They are not the full `p-a-open` prefix of presses. Session 07 does load the `p-a-save` NVRAM seed.
   - The mode byte is 255 at these ops. The hook passthroughs, because it diverts when the byte is 1.

9. **New versus previously established:**
   - Claims 1–2 confirm `decision-run3.md` lines 21–25.
   - Claim 3 confirms T15c `readers.md` and the setter listing.
   - Claims 4–8 confirm the likely reading in `decision-run3.md` lines 24–25. Claim 5 adds the stock session's single observed slot store at `0x629258dc`.
   - Claim 9: the pose copier writes 2 on the live-poke path and writes 5 on the working-copy path in session 06.
   - Claim 10 answers `decision-run3.md` lines 28–29 for the live-key relation.
   - Claim 11 confirms `design_v5.md` lines 99–106 for the fresh unset sample only.
   - Claim 12 is new. It is the stock demonstration the review required: A restored after a distinct B.
   - Claim 13 is new. It is one loaded profile, the retained `p-a-save` seed.
   - Claim 14: the profile and mirror requirement's intent is unaffected. The live-key witness assumption in `decision-design-v5.md` and design §4 is the part the stock result rejects.
   - The mode byte 255 contradicts the wording "MODE is 0" in `decision-run3.md` line 21. The byte at these ops is 255. Behaviour matches "not editor mode".

10. **Remaining uncertainties.** Session 06 does not show a store of 5 at `0x62954dc0` even though setter `0x8b64[163]` is entered with 5. The working-copy index 240 dword changes from 2 to 5 during Recall, while the recorded setter entries for index 240 carry 2 (`calls.jsonl` lines 13769 and 22914). The pose copier's own load is not a watched read; the evidence is the setter argument and return `0x604193c7`. NVRAM image M is posted at shutdown, so this trace does not say which sibling a later boot reloads. The bank label "2" is the index arithmetic from the 9024-byte scan spacing. One value pair and one loaded profile were run.

11. **Recommended next actions.** The owner can point the C1 witness at setter key `0x8b54` index 163, using values inside the zone domain, and read that cell back after Recall. Session 06 is the stock evidence for values 5 and 10. Leave the direct live `0x99a1[0]` poke out of the relation. Keep the profile `0x5b82` and mirror checks: they held on the fresh sample and on the loaded profile in session 07. Any change that weakens the relation goes to the owner. No harness change is included here.

12. **Deviations from the brief.**
    - Round-1 deviations stand: dry imports `00a` and `00b`, counted session `01` with the omitted set value, fresh boot plus `c1Ops` rather than the whole `p-a-open` prefix, stock image rather than harness `p-k2-save`'s candidate image, and session `05`'s plant of 7, which is outside `c1Ops`.
    - Round-1 `NN-exit.txt` values are script-intended codes. Host process status was captured for the correction starts: `00d`, `06`, and `07` stdout and stderr are the `cmd` redirection, and `06-exit.txt` and `07-exit.txt` are the launching shell's `$LASTEXITCODE`. `NN-script-exit.txt` is the code the script passed to `process.exit`. For these three, the two codes agree. `00c` was not redirected; its exit file is the launcher-reported status 1.
    - Correction sessions `06` and `07` are the two allowed extra emulator sessions. Dry imports `00c` and `00d` start no emulator session.
    - Session `07` loads the profile from the retained `nvram-p-a-save.json` and then runs the working-copy C1 sequence. It does not replay the `p-a-open` AF-ON presses.
    - OM-Emu, the harness, and `ref\` were not modified.
