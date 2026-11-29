# T15k-custom-availability-trial review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, the manifest, the records under `work/out/`, the three scripts under `work/scripts/`, and the isolation audit. Research checked included the T15j decision, review findings 1, 4, 7, and 8, the archived candidate cells and hooked replay, and run 7’s `pbs-presave` failure. I checked the run-7 harness’s plan, session startup, live-cell capture, mirror initialization, getter and setter routing, fixture B, and codec. The review used read-only inspection and independent calculations from saved records. No emulator or task script was run.

3. **Hash verification:** All 65 file entries and the separate `brief_sha256` field matched. All 48 recorded output sizes matched.

   - Manifest `brief_sha256` — MATCH.
   - `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - `brief.md`, `TASK.md`, `templates/result.md` — each MATCH.
   - `ref/tasks/T15j-editor-area-type-read/` — `decision.md`, `run-20261129-013642-review/review.md`, `run-20261129-002735/work/scripts/trace.mjs`, `run-20261129-002735/work/out/cand/cells.json` — each MATCH.
   - `ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/` — `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `state_v1.mjs`, `fixtures/profile_b.json` — each MATCH.
   - `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs` — MATCH.
   - `work/out/availability.md`, `work/out/compare.json`, `work/out/cmd/ledger.md` — each MATCH.
   - `work/out/cmd/` — for each ID `00`, `01`, `02`, and `03`, the files ending in `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, and `-stdout.txt` — each MATCH.
   - `work/out/hooked/` — `availability.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl` — each MATCH.
   - `work/out/trial-a/` — `availability.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl`, `trial-write.json`, `up-focus.json` — each MATCH.
   - `work/out/trial-b/` — `availability.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl`, `up-focus.json` — each MATCH.
   - `work/result.md`, `work/scripts/compare.mjs`, `work/scripts/manifest.mjs`, `work/scripts/trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **CONFIRMED.** Clean samples 118 and 129 show `[1,1,1,0,1,0,0,0,0,1,1]` in both mirror aliases and in the directly read live cells. Index 5 is zero at both points.
   2. **CONFIRMED.** Clean samples 13 and 14 show all eleven mirror bytes moving from `0xFF` to the factory row. The initial load is undecoded. `afon_hooks_v13.mjs:115–124,235–243` and `lib_map_c1.mjs:25,61–69` establish the initialization path. `plan_v13.mjs:62–71,159–185,412–419` places `offer-custom` in `zk1e` and supplies no `0x5a11` write in `p-b-save`.
   3. **CONFIRMED.** Trial A has a null NVRAM seed and an undecoded initial load. The labelled write runs immediately before `pbs-exit-enter` and writes only `0x5a11[5]` at `0xa031eee1` and `0x6031eee1`. The live value, both prior mirror values, and both readbacks are all zero.
   4. **CONFIRMED.** The raw Up trace records call 1476 returning mirror zero. Call 1503 writes working-copy zone 1. Calls 1504, 1527, 1533, and 1538 route zone 1, kind 0, and dimensions 1×1 into the mirror. Position and current stay 58 through Up and both become 175 on Down. Live position stays 58.
   5. **CONFIRMED.** I unpacked the final `afon-store` cells, verified CRC `0x0c8f`, and reproduced the `pbs-presave` decode. Zones are `[1,2,2]`, positions `[175,526,526]`, size 0, dimensions `[1,1,3,3,3,3,3,3,3,3]`, eight steps of 1, kind 0, priority 0, aux 1, and current 175. The bytes differ from the fixture B encoding and match run 7’s stored record.
   6. **OVERSTATED.** The source limits rerouting to eligible `0x5a11` getter calls from hook installation. I matched all 7,732 traffic rows between the trials. The 58 logged diversions are the only routing differences, and every one returns its intercepted mirror value, including zero at call 1476. The sampled states and settled records are identical. The other 260 diversions contribute to the total count without recording their actual return values.
   7. **CONFIRMED** for the shared fields, with a coverage limit. All 128 earlier rows and both overlapping exit rows match T15j on screen, flag, live cells, decoded mirror profile, and stored record. Trial B also matches the clean T15k replay on all 129 shared sampled states, including target, half-target, availability, and raw stored cells. The T15j hooked archive lacks target, half-target, and raw mirror arrays, so those historical comparisons remain unverified.

5. **Contradictions with established findings:** None. T15j’s decision, “Sol’s finding,” reports live `0x5a11[5]=1` in the `zk1e` control after `offer-custom`. The T15k `p-b-save` replay has live zero. The settled record agrees with the T15j decision’s correction 3 and run 7’s finding 5.

6. **Alternative explanations:** The availability flag, the seeded working-copy state, and the editor’s own Up handling could each contribute to the zone change. Both trials present zero at call 1476, so the experiment leaves the effect of a live value of 1 unresolved. The setter sequence supports the inferred copier dependency. The trace does not expose the copier’s load instruction.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The checkout matches the pinned commit, and its four pre-existing file differences match the archived audit diff. The archived diff also matches the input pin after LF normalization. I found no task writes outside `work/`, harness or `ref` edits, new firmware image artifact, or hardware recommendation. The sessions apply the existing T8 overlay in memory. Three starts are supported by the retained records, within the cap of four. The ledger groups multiple dry imports under `00` and retains only the last. The shell files match the script’s console output after filtering and end in `LASTEXITCODE=0`, consistent with the ledger’s redirection account. The saved files cannot independently establish the launching shell’s capture provenance, including the reported start 01 lock message.

8. **Required corrections** and **optional improvements**.

   1. Itemize each dry import in the ledger from the available run records, and reconcile the ledger, manifest, and result. If the exact count cannot be recovered, record that gap explicitly. Describe the `*-stdout.txt` files as script-side captures that include JSON lines filtered from the launching shell.
   2. Limit the equal-return claim to the 58 logged Trial B diversions. State the unchanged earlier sample fields and the missing T15j target, half-target, and raw mirror coverage wherever the result summarizes the comparison.
   3. Add mirror current to the edge report. It stays 58 through Up and becomes 175 on Down in both trials.

   Optional improvement: Add the archived T15j hooked `samples.jsonl` to the manifest as a comparison input and cite the final `afon-store` events alongside the settled decode.