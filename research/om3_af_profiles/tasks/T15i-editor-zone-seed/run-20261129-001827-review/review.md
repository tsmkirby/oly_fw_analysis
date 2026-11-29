# T15i-editor-zone-seed review (Codex Sol, read-only)

1. **Verdict:** REJECT. Start 02 used the base image without an overlay or AF-ON hooks, but it installed six behavior-changing accelerometer hooks. The required no-hooks control remains outstanding. The candidate control, carry trace, and post-seed trial are supported by the retained records.

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, `work/evidence-manifest.json`, the records under `work/out/`, the scripts under `work/scripts/`, and the isolation audit. Research checked included the T15h brief, decision, review, trace, and retained seed/restore rows, T15c’s cell identities and carry decision, T15f’s reset witness, and T15 run 7’s stored-record finding. I checked the harness paths for image loading, pose setup, zone navigation, entry, getter/setter routing, restoration, and record encoding. I used read-only inspection and did not run the emulator or task scripts.

3. **Hash verification:** All 66 file entries and the separate `brief_sha256` field matched. All recorded output sizes also matched.

   - Manifest `brief_sha256` — MATCH.
   - `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - `brief.md`, `TASK.md`, `templates/result.md` — each MATCH.
   - `ref/tasks/T15h-profile-b-editor-exit/`: `decision.md`, `brief.md`, `run-20261128-215754-review/review.md`, `run-20261128-204637/work/scripts/trace.mjs` — each MATCH.
   - `ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/`: `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `state_v1.mjs`, `fixtures/profile_b.json` — each MATCH.
   - `ref/tasks/T15c-afon-editor-cursor-cells/decision.md`, `ref/tasks/T15f-reset-effect-control/decision-owner.md` — each MATCH.
   - `work/out/cand/`: `cells.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json` — each MATCH.
   - `work/out/cmd/`: for each ID `00`, `01`, `02`, `03`, and `04`, the five files ending in `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, and `-stdout.txt` — each MATCH. `ledger.md` — MATCH.
   - `work/out/nohook/`: `cells.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json` — each MATCH.
   - `work/out/trial/`: `carry.jsonl`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `trial-write.json` — each MATCH.
   - `work/out/zone-seed.md`, `work/result.md` — each MATCH.
   - `work/scripts/manifest.mjs`, `work/scripts/peek.mjs`, `work/scripts/shell-copy.mjs`, `work/scripts/trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **WRONG.** Start 02 had no overlay, no T3a hooks, and no combined AF-ON hook. Its `hooks: false` flag controls only the combined hook. `real_v21.mjs:140–143,280–281` still calls `attachPose`, whose six hooks skip pin setup, substitute bus operations, and supply register data (`pose.mjs:83–100`). The separately disclosed `0x120b` matrix override was also active.
   2. **CONFIRMED.** In the instrumented base-image run, the live cells reach all seven targets. At custom, the live zone is 6, kind 7, dimensions all 3, position 58, and both working words are 6. The shared plan enables the custom choice through `offer-custom`, a native setter call for `0x5a11[5]`.
   3. **CONFIRMED.** All 87 operation, action, key, and edge rows match across the two controls. Both aliases and the getter agree at the reported editor and shooting samples. The pairs are `2/2`, `3/3`, `5/5`, `10/10`, `0/10`, `1/1`, and `6/6`. Direct re-entry with each target already selected also confirms those pairs at lines 19, 26, 33, 40, 47, 54, and 82 in both sample files.
   4. **CONFIRMED.** At `custom-s1-down`, line 80, the base-image target slot contains `[14,2,2,0,27,0,39,0,0,0]`. The candidate slot contains `[58,0,7,0,3,0,3,0,0,0]`. The live cells agree.
   5. **OVERSTATED.** `OBSERVED-EMU` for both controls’ live position and current sequence of 58 → 19 → 58, with both working words at 6. The retained mirror profile fields read unset. The samples preserve the projection from `profileOf`, so they do not establish that every byte of the 71-byte mirror stayed `0xFF`.
   6. **OVERSTATED.** `STATIC` for the cell identities in T15c decision §4. `OBSERVED-EMU` for `[163]` matching live `0x99a1[0]` and `[240]` matching live `0x90d1[0]` at the sampled points, including `0/10` at z4. `INFERRED` for the general mapping beyond this walk. The same unset mirror profile fields accompany different pairs. The record supports `6/6` as the observed custom-target pair. At trial entry, fixture B’s mirror `aux90d1` is 1 and its live `0x90d1[0]` is 2, so that pair is not a literal readout of either state at hooked entry. The walk does not isolate a general rule for when the save byte retains its previous value.
   7. **CONFIRMED.** I checked all 16 carry rows against the trial session and `seedWork`/`restoreWork`. The first seed has no carry. Rows 10–11 show `0/10` against mirror zone 0. Rows 14–15 show `1/1` against mirror zone 6. Row 16 is the post-trial restore and shows `1/1` against mirror zone 1.
   8. **CONFIRMED.** Start 04 opens a fresh session with `seedSha256: null` and an undecoded initial AF-ON load. The trace writes only the two working words through their two aliases after `pbs-exit-enter` returns, and both read back as 6 before Up. By the Up down-edge both read 1, and the mirror profile shows zone 1, kind 0, and dimensions 1/1 in the first two slots. Down changes mirror position and current to 175. The sampled live target stays custom at position 58.
   9. **CONFIRMED.** I unpacked the final `afon-store` row and verified both record CRCs. The settled bytes match run 7 and differ from `encode(fixture B)`. The mirror position goes 58 → 175. Relative to the already-stored record at entry, position and current go 58 → 175 and stored priority goes 1 → 0. Mirror priority is already 0 at entry.
   10. **CONFIRMED.** The code places the write after `enter()` returns. The retained samples bound the return to `1/1` between the immediate readback and the first Up down-edge sample. They do not identify the instruction that restored the words or establish when the editor first consumed them.

5. **Contradictions with established findings:** None in the measured carry, custom-editor behavior, or settled record. T15h decision correction 1 left a no-hooks control outstanding. Start 02 removes the overlay and AF-ON hooks, but the pose hooks leave that requirement open.

6. **Alternative explanations:** Entry may consume the stale `1/1` values before the trial writes `6/6`. Processing Up may instead reload or recompute the values before the editor uses them. The retained samples cannot distinguish those paths. The effect of the shared pose hooks and harness setup on the base-image control was not isolated.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The archived OM-Emu diff matches the input pin after LF normalization. Inspection found no task changes to harness files, `ref`, OM-Emu, or hook answers. The trial’s added RAM writes are confined to the two labelled words and their aliases. The candidate and trial use the existing overlay in memory. I found no new firmware image artifact or hardware recommendation. The ledger accounts for four starts, including the failed start 01, and two dry imports, within the cap of five on the available evidence. There is no independent process census. The ledger attributes 00–01 to runner capture. For 02–04, I reproduced each `*-shell.txt` from the script stdout copy with `{"hook":...}` lines removed and `LASTEXITCODE=0` appended. Those files are reconstructions, and the original launching-shell transcripts for those starts are absent from the review evidence.

8. **Required corrections** and **optional improvements**.

   1. Relabel start 02 as a base-image control with no overlay or AF-ON hooks and with the pose hooks and `0x120b` override active. Mark question 1’s strict no-hooks control as outstanding. Closing it requires a qualifying control within the authorized start cap.
   2. Limit the mapping to the observed correspondence with the two live bytes. Distinguish the custom-target `6/6` reference from fixture B’s mirror byte and the hooked entry’s live save byte. Limit the mirror comparison to the retained profile fields.
   3. Correct the ledger and result to identify 02–04 as reconstructed from the script logs and to state explicitly that the launching-shell transcripts are absent.

   Optional improvement: Cite the existing direct re-entry rows alongside the dial rows so the reader can verify each target immediately after Up.