# T15m-custom-editor-move review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, the manifest, and the scripts and retained records under `work/`. I checked the T15l decision, review, and trial C/D records, the T15j candidate control’s Up edge and installed hooks, and the T15i candidate’s 6/6 working-copy pair and position sequence. For run 7, I checked the `p-b-save` plan, session setup, mirror layout, getter and setter routing, working-copy seed and restore, fixture B, and codec. I also checked the isolation audit and the agent transcript’s launch commands. I used read-only inspection and calculations on saved data. No emulator or task script was run.

3. **Hash verification:** All 80 manifest file hashes, all 58 output sizes, and the separate `brief_sha256` field matched.

   - Manifest `brief_sha256` — MATCH.
   - `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - `brief.md`, `TASK.md`, and `templates/result.md` — each MATCH.
   - `ref/tasks/T15l-custom-available-editor/` — `decision.md`, `run-20261129-035545-review/review.md`, and, under `run-20261129-025342/work/`, `out/available.md`, `out/trial-c/traffic.jsonl`, and `scripts/trace.mjs` — each MATCH.
   - `ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/` — `area-type.md`, `cand/traffic.jsonl`, and `cand/cells.json` — each MATCH.
   - `ref/tasks/T15i-editor-zone-seed/run-20261128-230930/work/out/zone-seed.md` — MATCH.
   - `ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/` — `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `state_v1.mjs`, and `fixtures/profile_b.json` — each MATCH.
   - `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs` — MATCH.
   - `work/out/cmd/` — for each ID `00` through `03`, `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, and `-stdout.txt`. Also `ledger.md` and `run-00.cmd` through `run-03.cmd` — each MATCH.
   - `work/out/live-only/`, `work/out/trial-e/`, and `work/out/trial-f/` — in each directory, `availability.json`, `edges.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl`, `trial-write.json`, and `up-focus.json` — each MATCH.
   - `work/out/move.md`, `work/out/q1-align.json`, `work/result.md`, `work/scripts/compare-up.mjs`, `work/scripts/manifest.mjs`, and `work/scripts/trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **CONFIRMED.** From the raw traffic, I independently matched 221 firmware getters, skipped the control’s inserted `0xc999[0]` at call 225, and matched another 1,554 by key, index, and return address. The 1,775 pairs contain exactly 22 value differences. `0x5871[0]` and `[1]` each differ eleven times, with control 1 and trial C 3, both passthrough at `0x6041a202`. The remaining 62 control getters and 25 trial C getters belong to the diverging tails.
   2. **CONFIRMED.** Both traces mark the differing reads as passthrough. `afon_hooks_v13.mjs` lines 78–89 and 499–524 establish that `0x5871` is outside the mirror layout and follows the native getter path.
   3. **CONFIRMED.** The complete firmware getter key and index differences are control-only `0x88b2[0]` = 58 at call 1793 and `0x8b54[1338]` = 19 at call 1812, and trial-C-only `0x4e8a[0]` = 49152 and `0x4efa[29]` = 8192 at calls 2840–2843. The control reads the latter pair at calls 2025–2026, after cutoff 1843. Neither window contains a getter for `0x90d1`, `0x8b54[163]`, or `0x8b54[240]`.
   4. **CONFIRMED.** Trial E starts with a null NVRAM seed and an undecoded initial profile load. The script and readbacks show the live and both mirror availability writes before entry and the 6/6 write after `seedWork`. The eight edge samples preserve custom zone 6, kind 7, and 3×3 dimensions. Up leaves the mirror at 58. Down writes position and current 175 at calls 3807 and 3817. I unpacked the final `0x5b82` words and checked the full decode and CRC `0x922d`. The bytes match trial C and differ from fixture B.
   5. **CONFIRMED.** Trial F starts with a null NVRAM seed and an undecoded initial profile load. Its additional writes are the two native `0x5871` setters after `seedWork`, with readback 3/3 → 1/1. Up sets mirror position and current 19 at calls 2882 and 2892. Down restores both to 58 at calls 4030 and 4040. Live position and current stay 58. I unpacked the final `0x5b82` words, checked the full decode and CRC `0x7134`, and independently encoded fixture B. The 26 bytes match.
   6. **CONFIRMED.** Trial F’s raw Up traffic shows the firmware setter `0x8b54[1338]` = 19 at call 2823, return `0x6041987e`, followed by its getter at call 2851 and then the mirror position setter. Trial E’s Up has no `[1338]` call. Neither E nor F has a firmware Up getter for `[163]` or `[240]`.
   7. **OVERSTATED.** `INFERRED` is the right class. With availability and the 6/6 pair held fixed, the E/F comparison supports the joint `0x5871` change as a contributor to the movement path. It leaves the individual roles of the two indices and the effect of leaving the pair at 1/1 unresolved.
   8. **CONFIRMED.** The live-only branch makes one labelled trial write to live `0x5a11[5]` in MODE 0. The wrapper delegates to the original getter, and both mirror aliases retain 0 at index 5. Up call 1476 returns mirror 0 at `0x6041a202` with the live byte at 1. The mirror goes to zone 1, kind 0, and 1×1 on Up, then position and current 175 on Down. Live zone stays 6. The final `0x5b82` words match the session’s last `afon-store`, and the independently checked decode and CRC `0x0c8f` match the report.

5. **Contradictions with established findings:** None in the measured outcomes. T15l’s “Accepted findings” establish that the available hooked trial C retained the custom zone and moved to 175. T15i’s “What is kept” establishes the 6/6 pair and the candidate’s 58 → 19 → 58 sequence. T15j’s “Corrections,” item 3, gives the same settled single-target decode as the live-only trial.

6. **Alternative explanations:** Either `0x5871` index may be sufficient, or the firmware may use them together. The 6/6 working-copy pair may still contribute through another access path or edge. The traces establish the order of the `0x8b54[1338]` write, readback, and pose-copier write. The exact data dependency remains inferred. The live-only trace also leaves open which of the availability reads governs the fallback.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The OM-Emu HEAD matches the pin, and the archived post-run diff, normalized to LF, matches the pre-run SHA-256. I found no task writes outside `work/`, changes to the harness or `ref/`, or getter answer substitutions beyond those induced by the labelled state writes. The sessions applied the existing T8 overlay in memory. I found no new firmware image artifact or hardware recommendation. The ledger and agent transcript identify three counted launches and two dry-import attempts. The three counted shell files agree with the process-facing output and end with `LASTEXITCODE=0`. The successful dry import is retained. The failed dry import is separately listed, but its original capture was overwritten, so its reported error and exit code remain supported by the author’s account.

8. **Required corrections** and **optional improvements**.

   1. Scope `result.md` finding 7 and §11 to the E/F setup, where availability was 1 and the working-copy pair was 6/6. Describe the proposed hook behavior as an emulator follow-up whose sufficiency still needs verification.
   2. Add the archived T15l trial C `samples.jsonl` to the manifest and cite its `pbs-presave` row for the byte-for-byte stored-record comparison.
   3. For dry import `00a`, cite the archived invocation and attach the original capture if recoverable. If it is unavailable, mark the error text and exit code as author-reported in the ledger and retain the explicit capture gap.

   **Optional improvements.** Name the T15j control’s T3a value and face-record hooks alongside its pose hooks and `0x120b` override. Add the exact T8 overlay CSV to the manifest.