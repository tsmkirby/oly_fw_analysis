# T15j-editor-area-type-read review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the evidence manifest, the records under `work/out/`, the three scripts under `work/scripts/`, and the isolation audit. Research checked included the T15i decision, review, and archived zone-seed report §§2–4 and trace, the T15h decision’s accepted findings and trigger, run 7’s `pbs-presave` result, and the AF-ON menu research §1. I checked the run-7 harness source for the plan, session startup, live-cell capture, getter and setter routing, fixture B, record encoding, and pose installation. I did not run the emulator or the task scripts.

3. **Hash verification:** All 61 file entries and the separate `brief_sha256` field matched. All 45 recorded output sizes matched.

   - Manifest `brief_sha256` — MATCH.
   - `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - `brief.md`, `TASK.md`, `templates/result.md` — each MATCH.
   - `ref/tasks/T15i-editor-zone-seed/`: `decision.md`, `run-20261129-001827-review/review.md`, `run-20261128-230930/work/scripts/trace.mjs` — each MATCH.
   - `ref/tasks/T15h-profile-b-editor-exit/decision.md` — MATCH.
   - `ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/`: `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `session_v4.mjs`, `fixtures/profile_b.json` — each MATCH.
   - `ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs` — MATCH.
   - `work/out/area-type.md`, `work/out/trial-slots.json` — each MATCH.
   - `work/out/cand/`: `bank0-diff.json`, `cells.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl` — each MATCH.
   - `work/out/cmd/`: for each ID `00`, `01`, `02`, and `03`, the five files ending in `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, and `-stdout.txt` — each MATCH. `ledger.md` — MATCH.
   - `work/out/hooked/`: `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl` — each MATCH.
   - `work/out/trial/`: `progress.txt`, `samples.jsonl`, `session.jsonl`, `summary.json`, `traffic.jsonl`, `trial-write.json` — each MATCH.
   - `work/result.md`, `work/scripts/manifest.mjs`, `work/scripts/peek.mjs`, `work/scripts/trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **OVERSTATED.** Independent comparison of `cand/samples.jsonl:80` with fixture B’s `mirror71` confirms the eight `0x90d1` values and the sole difference among the 17 slots selected by `bank0Rows`. Across all 63 mapped slots there is one additional difference, `0x5a11[5]`, live `1` versus fixture `0`. This is the shared custom-target availability flag set by `offer-custom` (`plan_v13.mjs:169`, AF-ON menu research §1). It is read during the landscape Up edge.
   2. **CONFIRMED.** All 2,027 candidate traffic rows are sequential and marked passthrough. There is no `0x90d1` call. Calls 1843 and 1853 write position and current 19 from `0x604193c7`. Sample 82 shows live zone 6, kind 7, dimensions 3×3, and position 19. The sampled mirror profile fields read unset.
   3. **CONFIRMED.** Hooked calls 1504, 1527, 1533, and 1538 carry `0x99a1[0]=1`, `0x84d1[0]=0`, `0x1dd1[1]=1`, and `0x1dd1[0]=1` respectively, all from `0x604193c7` in MODE 1. `afon_hooks_v13.mjs:560–568` routes these writes to the mirror.
   4. **CONFIRMED** for the reads of the affected fields and the `0x90d1` sequence. The last zone getter before call 1504 returns 6 at call 1502. Calls 1526, 1532, and 1537 return the old kind and dimensions immediately before their respective setters. Call 1825 is the only `0x90d1` access in the window and follows setter `0x8b54[240]=1`. The preceding reads also include `0x5a11[5]=0` from the mirror at call 1476. The candidate control reads `1` for that key and index, including at call 437.
   5. **CONFIRMED.** Calls 1502–1504 are the mirror getter `0x99a1[0]=6`, the passthrough setter `0x8b54[163]=1` with return address `0x6041987e`, and the mirror setter `0x99a1[0]=1`, in that order.
   6. **SUPPORTED-NOT-INDEPENDENT.** The copier’s data source is `INFERRED` from the adjacent calls. The MODE 1 destination is `STATIC` in `afon_hooks_v13.mjs:560–568`. The retained traffic does not show the copier’s load instruction.
   7. **CONFIRMED** for the actual write. The trial opens with a null NVRAM seed and an undecoded initial AF-ON load. Its first 128 samples match the hooked replay. The two 71-byte before/after comparisons differ only at offset `0x24`, from 1 to 6 in both aliases. The source places that write before `pbs-exit-enter`, and sample 129 shows zone 6, kind 7, and aux 6.
   8. **CONFIRMED** for the outcome, with an incomplete reported decode. Up changes the mirror to zone 1, kind 0, dimensions 1×1, aux 1, and position 58. Down sets position and current to 175. Live zone, kind, and position stay 6, 7, and 58 through settle. I unpacked the last `afon-store` row, verified the CRCs, and matched the settled bytes to run 7. Relative to the record already stored at entry, exactly three decoded fields change: landscape position `58 → 175`, current `58 → 175`, and priority `1 → 0`. Relative to fixture B, the settled record differs in landscape zone, landscape position, kind, dimensions 0 and 1, and current.
   9. **CONFIRMED** for the supplied harness path. `real_v21.mjs:141–143,281,316` installs `attachPose` for these roles and requires the pose API for the plan’s boot pose operation. `pose.mjs:83–108` supplies the device stand-ins and invokes native initialization. `session_v4.mjs:271–278` installs the `0x120b` override unconditionally. The ledger and retained sessions show no strict no-hooks start.

5. **Contradictions with established findings:** None.

6. **Alternative explanations:** The editor could consume the shared `0x5a11[5]` availability flag, use previously seeded working-copy state, or recompute the area type during Up. The run shows the differing availability read and the entry seed of `1/1`, but does not isolate either as the cause. It rules out the specific T15i lead of a native `0x90d1` getter returning the stale mirror byte in the captured window. An earlier read or a direct memory load remains possible.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The archived OM-Emu diff matches the input pin after LF normalization. The scripts preserve the existing hook answers, and the added RAM write is confined to the labelled trial byte and its aliases. The runs use the existing T8 overlay in memory. I found no new image artifact, harness or `ref` change, or hardware recommendation. The ledger accounts for three starts and two dry imports, within the five-start cap on the available evidence. The `*-shell.txt` contents match the script’s console output after its source-level filtering, consistent with the ledger’s PowerShell-redirection account. The saved files alone cannot independently establish their capture provenance. Start 01’s shell file covers stdout, with a separate empty stderr file.

8. **Required corrections** and **optional improvements**.

   1. Complete the landscape layout comparison. Report the index-0 results, both active dimension bytes, and the shared `0x5a11[5]` difference. Cite hooked and trial call 1476 as a differing read before the zone setter. Describe start 03 as the `0x90d1[0]`-only trial and leave the effect of matching the shared custom-target flag outstanding.
   2. Add the session’s T3a value and face-record hooks to the candidate control inventory (`cand/session.jsonl:8–9`, `session_v4.mjs:347–381`). Distinguish the two unresolved harness getter values in the candidate log and the 72 in the hooked log from the firmware calls, all of which have captured values.
   3. Add the full settled decode and both comparison baselines. The settled record has zones `[1,2,2]` and positions `[175,526,526]` in landscape, EXIF 6, EXIF 8 order, size 0, dimensions `[1,1,3,3,3,3,3,3,3,3]`, eight step values of 1, kind 0, priority 0, aux 1, and current 175. Explicitly list the three stored-field changes from entry. For the trial’s `0x5b82` setters, use the full `raw` word when reporting stored values. For example, call 6537 records `raw=42767` and the logger’s byte-masked `value=15`.
   4. Keep the copier’s data dependency `INFERRED` in `result.md` §11, consistent with finding 6. Identify `0x6041987e` as the setter’s caller return address.

   Optional improvement: Link the final `afon-store` event directly and include its entry and settled CRCs, `0x5797` and `0x0c8f`, alongside the decoded comparison.