# T15i-editor-zone-seed result

1. **Task identifier and brief version used:** T15i-editor-zone-seed, brief version 2026-11-28. Emulator trace of the zone cells the AF-ON editor is seeded with. Agent Grok 4.7 High.

2. **Research baseline used:** `ref/tasks/T15h-profile-b-editor-exit/decision.md` (accepted with corrections; the no-hooks stock control was outstanding; `seedWork` writes `[163]` and `[240]` from `workCarry`, here 1, while the mirror zone is 6). T15h review `run-20261128-215754-review/review.md`. T15h run `run-20261128-204637`, including `work/scripts/trace.mjs` (adapted) and the retained `work-seed` / `work-restore` rows. Run-7 harness `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `state_v1.mjs`, `fixtures/profile_b.json`. T15c decision identities for indexes 163 and 240. T15f `decision-owner.md` for the `0x8b54[163]` witness. Input hashes, verified by `work/scripts/manifest.mjs` and by start 02 `session.jsonl` line 1: main `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes, same hash as the unpacked E147 main); resource `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Node `v26.12.1`.

3. **Work performed:** Analysed the retained T15h records and the harness, then wrote `work/scripts/trace.mjs`. Dry import, then four counted starts. Commands, each followed in the same shell by `Write-Output LASTEXITCODE=$LASTEXITCODE`:
   - `node26 work/scripts/trace.mjs --dry` (twice; exit 0; no `runZone`)
   - `node26 work/scripts/trace.mjs nohook 01` (exit 1)
   - `node26 work/scripts/trace.mjs nohook 02` (exit 0, 33480 ms)
   - `node26 work/scripts/trace.mjs cand 03` (exit 0, 41638 ms)
   - `node26 work/scripts/trace.mjs trial 04 6 6` (exit 0, 39497 ms)
   Later, `node26 work/scripts/shell-copy.mjs`, `node26 work/scripts/peek.mjs`, and `node26 work/scripts/manifest.mjs`. Those three start no emulator session.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`. `ref/tasks/T15h-profile-b-editor-exit/decision.md`, `brief.md`, `run-20261128-215754-review/review.md`, `run-20261128-204637/work/scripts/trace.mjs`, and that run's hooked session rows. Harness `afon_hooks_v13.mjs` (working copy `0x62952724` line 51; `aliasOf` lines 197–202; `seedWork` lines 296–311; `restoreWork` lines 323–343; setter lines 560–568), `plan_v13.mjs` (`zoneK1eSession` lines 159–185; `p-b-save` lines 412–419), `session_v4.mjs` lines 272–277 (`0x120b`), `state_v1.mjs` lines 7–13, `codec_v3.mjs`, `fixtures/profile_b.json`. T15c `decision.md` lines 33–34. T15f `decision-owner.md`. Addresses: `[163]` at `0x629529b0` / alias `0xa29529b0`; `[240]` at `0x62952ae4` / alias `0xa2952ae4`; live `0x99a1` at `0x6295946c`, `0x84d1` at `0x62920fa5`, `0x1dd1` at `0x62920982`, `0x90d1` at `0x62959355`.

5. **Files created:** Everything under `work/` listed in `work/evidence-manifest.json`. The report is `work/out/zone-seed.md`. The ledger is `work/out/cmd/ledger.md`. Samples are `work/out/nohook/`, `work/out/cand/`, and `work/out/trial/`.

6. **Findings:**
   1. `OBSERVED-EMU` Start 02 is the no-hooks stock control: base image, no overlay, `hooks` false, `candidate` false. `session_v4.mjs` still installs the harness `0x120b` UIIN entry.
   2. `OBSERVED-EMU` That image selects every zone the sequence uses, in the live cells the brief names, including custom: zone 6, kind 7, dimensions all 3, position 58, `[163]` 6, `[240]` 6.
   3. `OBSERVED-EMU` On both controls, both aliases and the `0x8b54` getter agree. The pair is z0 2/2, z1 3/3, z2 5/5, z3 10/10, z4 0/10, z5 1/1, custom 6/6, at the editor step that shows the target and at S1-down.
   4. `OBSERVED-EMU` The 10-byte `target` field differs between the two images. At `custom-s1-down` the base image still holds `[14,2,2,0,27,0,39,0,0,0]` and the candidate image holds `[58,0,7,0,3,0,3,0,0,0]`.
   5. `OBSERVED-EMU` Reopening the direct editor on the custom live cells moves position and current 58 → 19 on Up and back to 58 on Down. `[163]` and `[240]` stay 6. The mirror stays `0xFF` on both controls.
   6. `OBSERVED-EMU` `[163]` equals `0x99a1[0]`. `[240]` equals `0x90d1[0]`. Kind and dimensions do not add a separate term. The pair is not a function of the mirror: both controls leave the mirror at `0xFF`. At z4, `[240]` stays 10 while the zone byte is 0, so `[240]` also depends on the previous area-type save byte. Fixture B's stock pair is 6 and 6.
   7. `OBSERVED-EMU` In the hooked replay, `workCarry` follows the zone dial, including the z4 split (163 = 0, 240 = 10). At `pbs-exit-enter` the carry is 1 and 1 while the mirror zone is 6.
   8. `OBSERVED-EMU` After `seedWork` at `pbs-exit-enter` the cells are 1 and 1 and the mirror equals fixture B. The labelled trial write sets both aliases and the getter to 6. The following Up down-edge puts the cells back to 1 and writes the mirror to zone 1, kind 0, first two dimensions 1. Down then sets mirror position and current to 175. The live cells stay zone 6, kind 7, dimensions all 3, position 58.
   9. `OBSERVED-EMU` The settled record is `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`. `encode(fixture B)` is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`. The settled record is the run-7 record. Mirror position goes 58 → 175. It does not go 58 → 19 → 58. Relative to the record already stored at entry, the settle changes position 58 → 175, current 58 → 175, and priority 1 → 0.
   10. `INFERRED` The trial write is after `enter()` returns. The cells are 6 before Up is delivered and 1 after the Up down-edge. This run did not watch the instruction that stored 1, so the sample times the change to that edge and does not name a new writer.

7. **Evidence for each claim:**
   1. `work/out/nohook/summary.json`; `work/out/nohook/session.jsonl` lines 1, 2, and 7. `STATIC` `session_v4.mjs` 272–277.
   2. `work/out/nohook/samples.jsonl` line 77 (`seek-3-dial`) and line 80 (`custom-s1-down`).
   3. `work/out/nohook/samples.jsonl` and `work/out/cand/samples.jsonl` lines 13, 17, 21, 24, 28, 31, 35, 38, 42, 45, 49, 52, 77, 80. Both aliases `same: true` on each of those rows. Cross-check `work/scripts/peek.mjs`.
   4. `work/scripts/peek.mjs` output for `custom-s1-down`; the two `samples.jsonl` files at line 80.
   5. `work/out/nohook/samples.jsonl` lines 82, 84, and 87, matched on the candidate file at the same lines. Shell log `mir 255/65535/255`.
   6. `work/scripts/shell-copy.mjs` (`bad 0` on the no-hooks rows) and `work/out/nohook/samples.jsonl` line 42: `[163]` 0, `[240]` 10, `k99a1[0]` 0, `k90d1[0]` 10. `STATIC` T15c `decision.md` lines 33–34 names those live cells.
   7. `work/out/trial/carry.jsonl` lines 1–16. Disagreements are lines 10, 11, 14, and 15. `STATIC` `afon_hooks_v13.mjs` 304–307 and 327–334.
   8. `work/out/trial/trial-write.json` (before 1/1, mirror zone 6; after 6/6). `work/out/trial/samples.jsonl` lines 129–136.
   9. Same samples, lines 129, 132, 135, and 136. `encode(fixture B)` is `work/out/cmd/00-stdout.txt` line 2. `recordEqualsEncodeB` is false on line 136.
   10. `trial-write.json` is taken before the next key. Line 130 is the first sample after Up down.

8. **Tests and outcomes:**
   - Dry import: PASS. Exit 0. No session.
   - Start 01, no-hooks: FAIL. Exit 1. `sim.read` returns a byte array; the script called `readUInt32LE`. Counted. The helper was fixed and the control was re-run as start 02.
   - Start 02, no-hooks stock control: PASS. Exit 0. All seven targets appear in the live zone cells.
   - Start 03, candidate image without the combined hook: PASS. Exit 0.
   - Start 04, hooked trial: PASS as a measurement. Exit 0.
   - The proposition that the settled record is `encode(fixture B)` and the position goes 58 → 19 → 58: FAIL. The record and the mirror position are the single-target exit.

9. **New versus previously established:**
   1. New. T15h decision correction 1 left this control outstanding.
   2. New for the base image. The candidate-image zone bytes confirm T15c and the T15h zk1e walk.
   3. New as the per-zone stock pair. The z4 split confirms T15c (163 = 0, 240 stays 10).
   4. New.
   5. Confirms T15h decision, "The candidate-image control", and shows the same 58 → 19 → 58 path on the base image.
   6. Confirms T15c decision §4. New that the pair tracks the live cells while the mirror is unset.
   7. Confirms T15h decision, "Why that value is stale", on this run's own `carry.jsonl`.
   8. New. The Up and Down mirror writes confirm T15h decision, "Up" and "Down".
   9. Confirms the run-7 `got` record and T15h correction 4 (priority 1 → 0). New that writing 6 and 6 after `seedWork` returns still settles to that record.
   10. New, inferred from the sample times.

10. **Remaining uncertainties.** This run has no watch on the instruction that stores 1 during Up, so it does not show whether the editor sampled the cells during `enter()` while they were still 1. The base image's 10-byte `target` slot does not follow the zone dial; the live zone cells do. This report treats the live cells as the values the brief asked for.

11. **Recommended next actions.** The stock pair for fixture B is 6 and 6. A write of that pair after `enter()` has returned does not keep the mirror on fixture B. The z4 row still needs `[240]` to remain 10 while `[163]` is 0, so both cells cannot be taken from the current landscape zone byte on every zone. The hook change is out of scope here.

12. **Deviations from the brief.** Start 01 is a counted failed start; the read helper was fixed and the control is start 02. In-shell redirection into `*-shell.txt` was rejected before a process started. Starts 00 and 01 were copied from the runner capture. Starts 02–04 are the script's simultaneous stdout copy, which is the same `writeSync` stream, plus the echoed `LASTEXITCODE`. The ledger says so. `session_v4.mjs` installs harness `0x120b` on every `runZone`, including the no-hooks control; the harness was not modified. The trial write is the labelled exception to passthrough reads.
