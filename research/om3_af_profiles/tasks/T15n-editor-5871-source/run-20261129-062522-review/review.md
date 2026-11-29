# T15n-editor-5871-source review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, `work/evidence-manifest.json`, and the scripts and records under `work/`. I checked the T15m decision, review, alignment, and trial records, the T15l availability and movement findings, and the retained T15j candidate control. For run 7, I checked the zone and profile-B plans, session startup, hook routing, working-copy seed and restore, fixture B, and codec. I also checked the decoded firmware bytes and the archived isolation and launch records. The review used read-only inspection and calculations on saved data. No emulator, Ghidra, or task script was run.

3. **Hash verification:** All 94 manifest file hashes and all 76 output sizes matched. The separate `brief_sha256` field also matched.

   - `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - `brief.md`, `TASK.md`, and `templates/result.md` — each MATCH.
   - `ref/tasks/T15m-custom-editor-move/` — `decision.md`, `run-20261129-050440-review/review.md`, and `run-20261129-040437/work/out/move.md` — each MATCH.
   - `ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/cells.json` and `ref/analysis/review/setting-name-candidates.json` — each MATCH.
   - `ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/` — `plan_v13.mjs`, `afon_hooks_v13.mjs`, `codec_v3.mjs`, `real_v21.mjs`, `session_v4.mjs`, `state_v1.mjs`, and `fixtures/profile_b.json` — each MATCH.
   - `om-emu/emu/src/core/cpu.mjs` — MATCH.
   - `work/out/cmd/` — for each ID `00` through `04`, `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, and `-stdout.txt`. Also `run-00.cmd` through `run-04.cmd`, `ledger.md`, and `decode-window-run.txt` — each MATCH.
   - `work/out/` — `decode-windows.txt`, `pose-align.txt`, `pose-callers.txt`, `source.md`, and `static-key.json` — each MATCH.
   - `work/out/watch-pbs/`, `work/out/watch-cand/`, `work/out/trial-g/`, and `work/out/trial-g0/` — in each directory, `focus-setters.json`, `progress.txt`, `samples.jsonl`, `session.jsonl`, `setters.json`, `summary.json`, and `traffic.jsonl`. In each trial directory, also `edges.json` and `trial-write.json` — each MATCH.
   - `work/result.md` and `work/scripts/` — `align-pose.mjs`, `callers.mjs`, `decode-window.mjs`, `manifest.mjs`, `static.mjs`, and `trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **CONFIRMED.** All 130 hooked-watch samples agree between the getter and live memory at `3,3`. Both setter captures are empty. This window begins at `drive()`, after `open_session()` and the initial 1,200 ms idle in `session_v4.mjs`.
   2. **CONFIRMED.** The candidate replay has 77 samples at `3,3` and six at `1,1`. Its only two captured setters are on `seek-3-dial`, in order `[1] = 1`, `[0] = 1`, both firmware passthrough at `0x604193c7` with MODE 255. The retained T15j control agrees on live zone, kind, and position at z5, `seek-3-dial`, and `edit-open-down`. Its original traffic capture covers the editor edge.
   3. **CONFIRMED.** The firmware bytes at `0x604193c0` resolve to `call 0x60063431`, followed by `ret` at `0x604193c7`. The four listed direct call encodings resolve to `0x6041937f`. The runtime return address identifies the setter call site. The upstream caller on `seek-3-dial` remains unknown.
   4. **OVERSTATED.** The `STATIC` evidence confirms the bank-7 registration, two one-byte cells, ROM defaults `00 00`, UI IDs 1987 and 1988, and descriptor domains 1–5 and 1–8. Both 1 and 3 are listed vertical and horizontal step values. The four scanned UI maps contain two matching rows. The immediate scan tests selected `mov` forms and leaves other ways of supplying the key to a setter unresolved.
   5. **CONFIRMED** for the wrapper and harness routing. The firmware bytes show the getter call at `0x6041a1fb` and its return at `0x6041a202`. `LAYOUT` omits `0x5871`, the getter and setter pass it through, and `PAIRS` omits it. **SUPPORTED-NOT-INDEPENDENT** for the exact count of 52, which is the retained byte scan’s count of candidate direct call sites.
   6. **CONFIRMED.** Neither the hooked zone-candidate sequence nor the profile-B pair operations change the captured key. Both replays have live zone 1 and `3,3` after z5. The candidate control later reaches zone 10 on `seek-2-dial`, still at `3,3`, and reaches custom zone 6 on `seek-3-dial` as the two setters write `1,1`.
   7. **CONFIRMED** within the stated replay. The first post-idle sample already holds `3,3`, and the captured operations carry it forward. The evidence shows that the candidate control holds `3,3` in its last pre-custom zone and writes `1,1` while selecting custom. A zone-specific source for the initial `3,3` remains unestablished.
   8. **CONFIRMED.** Both trials start with a null NVRAM seed and an undecoded initial AF-ON load. The labelled availability writes precede entry. The `0x5871` writes follow entry and `seedWork`, yielding `1,1` in G and `1,3` in G0. Across all eight edges, the mirror position and current go 58 → 19 → 58 and the live values stay 58. I unpacked the final stored words, checked the full decode and CRC `0x7134`, and independently encoded fixture B. All 26 bytes match in both trials at OK-up and `pbs-presave`, including the last `afon-store` record.
   9. **CONFIRMED.** Both traces show Up writing `0x8b54[1338]` = 19 via passthrough at return `0x6041987e`, followed by mirror `0x5962[0]` and `0x88b2[0]` = 19 via `finish` at return `0x604193c7`. Down repeats the sequence with 58. The pair stays `1,1` across the labelled writes and the editor edges through OK-down. The existing hook restores it to `2,2` on OK-up.

5. **Contradictions with established findings:** None. T15m `decision.md`, “Accepted findings” and “Corrections” item 1, establishes the E/F comparison at pair `6,6` and leaves the hook’s `1,1` pair open. G and G0 cover that pair. T15l `decision.md`, “Accepted findings,” distinguishes the available hooked trial’s move to 175 from the candidate control’s 58 → 19 → 58. The new trials reproduce the latter movement under their labelled writes.

6. **Alternative explanations:** A native setter, a direct initialization write, or another pre-drive setup path could account for the initial `3,3`. The static scans leave indirect and table-driven writers open. G0 establishes that index 1 can stay at 3 in this setup. G and G0 share the availability write, and neither tests `3,3` with availability 1 and the hook pair at `1,1`. The outcome therefore leaves the necessity of changing index 0 unresolved.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. OM-Emu HEAD matches the pin, and the archived diff matches the pre-run hash after LF normalization. I found no task writes outside `work/`, changes to the harness or `ref/`, or answer substitutions by the added watch. The sessions applied the existing T8 overlay in memory. I found no new firmware image artifact or hardware recommendation. The archive and ledger show four session starts and one dry import with its own capture and no call to `runZone`. All five shell captures agree with the process-facing output and end with `LASTEXITCODE=0` from the same launching batch. The separate stdout files also retain the script’s JSON logging. Ghidra was unused, and the workspace audit records no provisioned Ghidra project.

8. **Required corrections** and **optional improvements**.

   1. Use “first post-idle sample” wherever the report means the watch’s start. In `result.md` §8 and `source.md` §1, describe the initial `3,3` as present by that sample and leave its write mechanism and writer unknown.
   2. In the static findings, scope the negative claims to the four scanned UI maps and the immediate forms tested. Describe 52 as candidate direct call sites from a byte scan. State that other menu or setter paths remain unresolved.
   3. In the zone comparison, distinguish z5 in the hooked sequence from the stock control’s actual last pre-custom zone, zone 10 after `seek-2-dial`. Both retain `3,3`. The records show no setter on either selection.
   4. Record the trial timing as a deviation in `result.md` §12. The brief places the `0x5871` writes just before `pbs-exit-enter`. Both trials made those writes after `gate.perform(pbs-exit-enter)` and `seedWork`, before Up. Keep the validated outcomes scoped to that timing.
   5. Add the exact `overlay-combined-t8.csv` named in the session records to the evidence manifest so it pins the overlay applied in all four starts.

   **Optional improvements.** Cite the initial `afon-load` and final `afon-store` rows directly in the trial findings. Update the capture account to show that the batch saves `%ERRORLEVEL%` in `CODE` before appending `LASTEXITCODE`.