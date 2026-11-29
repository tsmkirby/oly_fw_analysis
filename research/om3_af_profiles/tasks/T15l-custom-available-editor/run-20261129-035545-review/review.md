# T15l-custom-available-editor review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, the manifest, and the scripts and records under `work/`. I checked the T15k decision, review, and archived replay, the T15j decision, candidate script and cells, and the run-7 plan, session setup, getter and setter routing, mirror layout, fixture B, and codec. I also checked the isolation audit and the T15i decision’s position sequence. The review used read-only inspection and calculations on saved data. No emulator or task script was run.

3. **Hash verification:** All 91 file hashes, all 72 recorded output sizes, and the separate `brief_sha256` field matched.

   - Manifest `brief_sha256` — MATCH.
   - `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - `brief.md`, `TASK.md`, `templates/result.md` — each MATCH.
   - `ref/tasks/T15k-custom-availability-trial/` — `decision.md`, `run-20261129-024458-review/review.md`, `run-20261129-014538/work/scripts/trace.mjs` — each MATCH.
   - `ref/tasks/T15j-editor-area-type-read/` — `decision.md`, `run-20261129-002735/work/scripts/trace.mjs`, `run-20261129-002735/work/out/cand/cells.json` — each MATCH.
   - `ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/` — `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `state_v1.mjs`, `fixtures/profile_b.json` — each MATCH.
   - `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs` — MATCH.
   - `work/out/available.md`, `work/out/compare.json` — each MATCH.
   - `work/out/cmd/` — for IDs `00` through `05`, every `-command.txt`, `-script-exit.txt`, `-stderr.txt`, and `-stdout.txt` — each MATCH. `00-shell-command.txt`, `01-shell.txt` through `05-shell.txt`, `echo-test.txt`, `ledger.md`, `run-01.cmd` through `run-05.cmd`, and `run-echo-test.cmd` — each MATCH.
   - `work/out/control/`, `work/out/trial-c/`, and `work/out/trial-d/` — in each directory, `availability.json`, `edges.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl`, `trial-write.json`, and `up-focus.json` — each MATCH. `work/out/trial-d/diverts.jsonl` — MATCH.
   - `work/result.md`, `work/scripts/manifest.mjs`, `work/scripts/peek.mjs`, `work/scripts/trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **CONFIRMED.** Trial C records a null NVRAM seed and an undecoded initial load. The script writes live index 5 through the setter in MODE 0 and writes byte offset `0x31` on both mirror aliases immediately before `pbs-exit-enter`. The readbacks show 0 → 1, and the live and decoded mirror pose fields retain zone 6, kind 7, dimensions 3×3, position 58, and current 58.
   2. **CONFIRMED.** Trial C’s raw traffic shows call 1476 returning 1 via the mirror at `0x6041a202`. The Up press and release have no firmware zone, kind, dimension, or position setters. The samples confirm the unchanged live and mirror state.
   3. **CONFIRMED.** On Down, calls 3807 and 3817 from `0x604193c7` write mirror position and current 175. Zone, kind, and dimensions stay 6, 7, and 3×3. Live position and current stay 58 through OK and settle.
   4. **CONFIRMED.** I unpacked the raw `0x5b82` words, matched them to the last `afon-store`, and recomputed CRC `0x922d`. The decode is zones `[6,2,2]`, positions `[175,526,526]`, size 0, ten dimensions of 3, eight steps of 1, kind 7, priority 0, aux 1, and current 175. Independently encoding fixture B gives six differing bytes at zero-based offsets 5, 6, 21, 22, 23, and 24.
   5. **CONFIRMED.** Trial D’s only added write is to the live byte. Both mirror aliases retain 0 at index 5. All 321 distinct diversions are `0x5a11` getter calls with return-hook values matching the live read, including 260 outside the editor window. Nine returned 1 in place of mirror 0, including call 1476. Across all 7,480 paired C/D window rows, call signatures and values match, and the only routing differences are the 61 `0x5a11` getter diversions. The final stored words match.
   6. **CONFIRMED.** The control uses the T15j candidate configuration without the combined AF-ON hook. All 81 setup and selection samples match the archived candidate on live cells, target, screen, and flag. The labelled write changes live availability from 1 to 0 with zone 6 still selected. Up reads 0 at call 437 and sets zone 1, kind 0, and dimensions 1×1 at position 58. Down sets position and current to 175, and OK preserves those values. This is observed firmware behavior in the candidate control with the listed harness hooks.
   7. **OVERSTATED.** `INFERRED` is the right label for the hooked explanation. The paired records support the inference that the mirror’s zero answer contributes to the single-target outcome in the T15k replay. Trial D shows that a mirror byte of 0 can coexist with a retained custom target when the getter returns live 1. The runs do not establish that the mirror answer is necessary, or that call 1476 alone decides the outcome.

5. **Contradictions with established findings:** None in the measured outcomes. T15j’s decision, “Accepted findings,” establishes 58 → 19 on the candidate Up edge with availability 1. The complete 58 → 19 → 58 sequence comes from the T15i decision. T15k’s decision, “Accepted findings,” describes availability 0 and a different settled record, consistent with the new cases.

6. **Alternative explanations:** The hooked comparisons vary the live byte and the getter result together relative to T15k. A direct dependency on the live byte elsewhere in the editor, or a dependency on multiple availability reads, remains possible. The control isolates the live write in the candidate setup, while the trace leaves the copier’s exact dependency unresolved. Reloading a stored unavailable custom zone remains untested.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The OM-Emu checkout matches the pinned commit and the archived pre-existing diff. I found no evidence of task writes outside `work/` or changes to `ref` or the harness. Script inspection found the labelled trial writes, the Trial D getter diversion, and passthrough instrumentation. The sessions used the existing T8 overlay in memory. I found no new firmware image artifact or hardware recommendation. The ledger itemizes three counted starts and three dry imports. The counted shell files match the process-facing lines and end with `LASTEXITCODE=0`, consistent with the saved batch files. Dry 00 lacks a shell file, and dry 04 and 05 lack an appended exit line, as disclosed. The retained records support three starts within the four-start cap.

8. **Required corrections** and **optional improvements**.

   1. Scope finding 7 and `available.md` §4 to the observed candidate control and the inferred contribution of the mirror’s zero answer in the tested hooked replay. State the missing comparison explicitly: live 1 with the unmodified getter still returning mirror 0.
   2. Correct `result.md` §11. Trial C demonstrated a combined live-and-mirror update. `offer-custom` writes only the live byte, so Trial C cannot establish that adding that live-only plan operation is sufficient while the getter still reads the mirror.
   3. Add the archived T15k hooked `session.jsonl` to the manifest sources and cite its helper-hash row for the comparison already reported in `result.md` §2.

   **Optional improvements.** Attribute the full 58 → 19 → 58 sequence to T15i wherever the report names its precedent. Cite the T15k trial-A raw Up record alongside the decision when describing the earlier zero-answer case.