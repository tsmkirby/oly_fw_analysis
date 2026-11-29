# T15k result

1. **Task identifier and brief version used:** T15k-custom-availability-trial, brief version 2026-11-29. Section 0 was followed: emulator only, no OM-Emu or harness edits, at most four starts, three used.

2. **Research baseline used:** T15j decision `ref/tasks/T15j-editor-area-type-read/decision.md` (ACCEPTED-WITH-CORRECTIONS; the editor reads mirror `0x5a11[5]` = 0 at call 1476; the settled record is zones `[1, 2, 2]`, positions `[175, 526, 526]`, not `encode(fixture B)`). T15j review `run-20261129-013642-review/review.md` (the extra slot is live 1 versus fixture 0 at `0x5a11[5]`, from the candidate control). T15j run `run-20261129-002735`, including `work/scripts/trace.mjs` (adapted) and `work/out/cand/cells.json` (the `valueFrom` table). Run-7 harness `afon_hooks_v13.mjs`, `plan_v13.mjs`, `codec_v3.mjs`, `real_v21.mjs`, `session_v4.mjs`, `fixtures/profile_b.json`, and `lib_map_c1.mjs`. Input hashes checked by `work/scripts/manifest.mjs`: main `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, resource `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Start 01's helper hash of `om-emu/emu/src/fw/model.mjs` is `f080e7e9c91bf3baa5136c7b8aeb6b0e0c4c8378d89f361a47e87aac4e902a44`, the same hash as the T15j hooked session. OM-Emu was not modified.

3. **Work performed:** Read the decision, the review, the T15j trace, and the run-7 hook, plan and codec. Wrote `work/scripts/trace.mjs`. Dry-imported the harness (`node26 work/scripts/trace.mjs --dry`), which does not call `runZone`. Start 01: `node26 work/scripts/trace.mjs hooked 01`, clean hooked `p-b-save` through `pbs-exit-enter`. Start 02: `node26 work/scripts/trace.mjs trial-a 02`, the mirror write, through `pbs-presave`. Start 03: `node26 work/scripts/trace.mjs trial-b 03`, the getter passthrough, through `pbs-presave`. Then `node26 work/scripts/compare.mjs`, which starts no session. Commands and shell transcripts are in `work/out/cmd/ledger.md`.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, the T15j decision, review, trace and candidate cells, `afon_hooks_v13.mjs` (LAYOUT `0x5a11` at line 86, `mirrorOf` at 115–136, `initMirror` at 235–243, getter at 428–525), `plan_v13.mjs` (`PAIRS` 62–71, `offer-custom` 169, `p-b-save` 412–419), `codec_v3.mjs` (`encode` 166–170, `decode` 173–238), `state_v1.mjs` line 14, `lib_map_c1.mjs` lines 25 and 61–69, `fixtures/profile_b.json`. No new disassembly.

5. **Files created:** under `work/` only. `work/result.md`, `work/out/availability.md`, `work/out/cmd/ledger.md`, the start records in `work/out/cmd/`, `work/out/hooked/`, `work/out/trial-a/`, `work/out/trial-b/`, `work/out/compare.json`, `work/scripts/trace.mjs`, `work/scripts/compare.mjs`, `work/scripts/manifest.mjs`, and `work/evidence-manifest.json`. Every file is listed in the manifest.

6. **Findings:**
   1. `OBSERVED-EMU` In the clean hooked replay, mirror `0x5a11[0..10]`, the cached alias, and live `0x5a11[0..10]` are `[1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1]` at `pbs-custom-flag-clear` and at `pbs-exit-enter`. Index 5 is 0 on both sides.
   2. `STATIC` Each of those eleven mirror bytes is the FACTORY slot applied by `initMirror` to a `0xFF` byte. `p-b-save` has no plan write of `0x5a11`. `mirrorOf` does not apply FACTORY on the undecoded load.
   3. `OBSERVED-EMU` Trial A wrote mirror `0x5a11[5]` = the live byte, 0, on both aliases, before `pbs-exit-enter`. The byte was already 0.
   4. `OBSERVED-EMU` On Up, call 1476 is getter `0x5a11[5]` = 0 from the mirror. The pose copier then writes zone 1, kind 0 and dimensions 1×1. Down sets the mirror position to 175. The position does not go 58 → 19 → 58.
   5. `OBSERVED-EMU` The settled record is not `encode(fixture B)`. Its decode is zones `[1, 2, 2]`, positions `[175, 526, 526]`, size 0, dimensions `[1, 1, 3, 3, 3, 3, 3, 3, 3, 3]`, steps all 1, kind 0, priority 0, aux 1, current 175.
   6. `OBSERVED-EMU` Trial B's getter passthrough of `0x5a11` returns the same bytes the mirror answer would have returned. Call 1476 is still 0, now `via` passthrough. The setters and the settled record match trial A.
   7. `OBSERVED-EMU` No earlier `pbs-*` row changes. Against the T15j hooked replay, screen, flag, live cells, mirror profile and stored record match for all 130 overlapping ops. Targets are absent from that archive; against this task's clean replay, target, half-target and the eleven availability bytes also match.

7. **Evidence for each claim:**
   1. `work/out/hooked/availability.json` `points`; `work/out/cmd/01-shell.txt` lines 118 and 129.
   2. `lib_map_c1.mjs` line 25; `afon_hooks_v13.mjs` lines 115–116 and 235–243; `plan_v13.mjs` lines 62–71 and 169; `work/out/hooked/session.jsonl` line 15; `01-shell.txt` lines 13–14 (mirror `0x5a11[5]` goes 255 → 0 at the first editor entry). No `0x5a11` setter in `availability.json`.
   3. `work/out/trial-a/trial-write.json` lines 1–6 and 116–128. Aliases `0xa031eee1` and `0x6031eee1`.
   4. `work/out/trial-a/up-focus.json` calls 1476, 1503, 1504, 1527, 1533, 1538. `work/out/cmd/02-shell.txt` lines 129–136. Back `0x6041a202`, `0x6041987e`, `0x604193c7`.
   5. `work/out/trial-a/samples.jsonl` at `pbs-presave`; `work/out/compare.json` `trialAEdges`. Dry `encode(fixture B)` is `00-shell.txt` line 5.
   6. `work/out/trial-b/up-focus.json` call 1476 (`via` passthrough, `divertedFrom` 0). `work/out/compare.json` `trialBDivertInWindow` (58 window diverts, 0 mismatches) and `trialAVersusTrialBDiffs` (empty).
   7. `work/out/compare.json` `earlierDiffs`, `overlapDiffs`, and `trialBVersusCleanHookedDiffs`, all empty. T15j samples have no `target` field (`t15jHasTarget` false).

8. **Tests and outcomes:**
   - Report the eleven mirror and live bytes, and the static source of each: PASS.
   - Trial A produces `encode(fixture B)`: FAIL. The settled bytes differ from the dry-import encoding.
   - Trial A position goes 58 → 19 → 58: FAIL. Mirror position stays 58 on Up and becomes 175 on Down. Live position stays 58.
   - Trial B leaves earlier `pbs-*` rows unchanged: PASS for every field the T15j hooked samples retain, and for target and `0x5a11` against the clean replay.
   - Whether a live availability of 1 would keep the custom zone: BOUNDARY. This replay's live `0x5a11[5]` is 0, so neither trial presented 1.

9. **New versus previously established:**
   1. Confirms the T15j decision: the mirror availability row is the FACTORY slots and index 5 is 0.
   2. New that, in `p-b-save`, the live row is the same FACTORY row. The live 1 in the T15j review is the `zk1e` session after `offer-custom`, which `p-b-save` does not run.
   3. Confirms T15j finding 8 and the decision's settled decode. New that equating the mirror byte to this replay's live byte, and passing `0x5a11` through, leave that record in place.

10. **Remaining uncertainties.** The editor's response to availability 1 is not measured. `offer-custom` is not part of `p-b-save`, and the live cell here is already 0, so both trials still show the editor a 0 at call 1476. The copier's choice of zone 1 remains the T15j inference.

11. **Recommended next actions.** A later hook change can try mirror `0x5a11[5]` = 1, the `offer-custom` value, as a separate trial. This brief's trial A uses the live value of the `p-b-save` replay, which is 0.

12. **Deviations from the brief:** none. The shell transcript is PowerShell redirection rather than `Tee-Object`; the runner rejected `Tee-Object` and `Add-Content`. The ledger records that, and each shell file ends with `LASTEXITCODE=`.
