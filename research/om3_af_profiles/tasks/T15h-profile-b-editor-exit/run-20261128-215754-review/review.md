# T15h-profile-b-editor-exit review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, `work/evidence-manifest.json`, the evidence under `work/out/`, and the scripts under `work/scripts/`. Research baseline: `decision-run7.md`, run 7’s `pbs-*` rows at lines 760–895, the harness paths for profile A, profile B, and K1e, the fixture relations, the hook’s entry, setter, exit, and persistence paths, the codec and capture code, the T15g trace and manifest scripts, and the T15h pins and isolation audit. I used retained records and did not start the emulator or run task scripts.

3. **Hash verification:** All 59 manifest file entries MATCH. This is the corrected count: 2 inputs, 16 sources, and 41 outputs. The separate `brief_sha256` field also MATCHES `brief.md`.

   - `inputs/`: `00_0100_50000020.decoded.bin`, `02_0106_458c0020.decoded.bin` — both MATCH.
   - Workspace sources: `brief.md`, `TASK.md`, `templates/result.md` — each MATCH.
   - Research decisions and pins: `decision-run7.md`, T15h `pins.txt` — both MATCH.
   - Run 7 `work/harness/`: `plan_v13.mjs`, `afon_hooks_v13.mjs`, `real_v21.mjs`, `codec_v3.mjs`, `relations_t15_v8.mjs`, `session_v4.mjs`, `state_v1.mjs`, `fixtures/profile_b.json` — each MATCH.
   - Run 7 `work/out/t15r7-identity/log.jsonl` — MATCH.
   - T15g `work/scripts/`: `trace.mjs`, `manifest.mjs` — both MATCH.
   - `work/out/cmd/`: `ledger.md` and every `00`–`03` entry with suffix `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, or `-stdout.txt` — each MATCH.
   - `work/out/editor-exit.md` — MATCH.
   - `work/out/hooked/`: `digest.txt`, `persist.json`, `progress.txt`, `report-rows.json`, `session.jsonl`, `steps.jsonl`, `summary.json`, `trial.json` — each MATCH.
   - `work/out/stock/`: `cells.json`, `persist.json`, `progress.txt`, `session.jsonl`, `steps.jsonl`, `summary.json` — each MATCH.
   - `work/result.md` — MATCH.
   - `work/scripts/`: `digest.mjs`, `manifest.mjs`, `report-rows.mjs`, `trace.mjs` — each MATCH.

4. **Claim-by-claim:**

   1. **CONFIRMED.** The raw 71-byte mirror equals fixture B from flag-clear through `pbs-exit-enter`. The first difference is at `pbs-exit-open-down`, at offsets 0, 22, 23, and 32.
   2. **CONFIRMED.** Those offsets change the zone, first two dimensions, and kind. Down changes the position and current to 175. The settled OK-up sample and `pbs-presave` contain the same record, which I repacked from the raw cells and matched to run 7 line 895.
   3. **CONFIRMED.** The raw samples and run 7 rows agree on the screen, flag, and both 10-byte targets.
   4. **CONFIRMED.** I unpacked the 13 unnamed cells and checked both record checksums. The position and current move from 58 to 175 at the OK-up store, and priority moves from 1 to 0. Named cells stay at 3200. The event log shows one load and seven stores at the reported operations.
   5. **CONFIRMED.** The watch rows show five JavaScript writes on Up down and two on Down down, with zero CPU watch hits. The `0xa031eed4` write repeats the existing auxiliary value of 1.
   6. **CONFIRMED.** The stacks and `LAYOUT` identify the combined setter hook at `afon_hooks_v13.mjs:563` and `:562`. The store reads the mirror at lines 369–372 and runs from the settle at line 695.
   7. **OVERSTATED.** `OBSERVED-EMU` for the candidate-image control. It starts in landscape with the same custom target and receives the same Up, Down, and OK edges. Its position goes 58 → 19 → 58, and it retains zone 6 and kind 7. The combined AF-ON hook is absent, but the overlay and base candidate hooks are active. `stock/session.jsonl` records both, and `session_v4.mjs:347–356` shows the hook installation.
   8. **CONFIRMED.** `real_v21.mjs:320` requires the combined hook for `enter`. The control opens Direct with Up, and its flag byte stays 255.
   9. **CONFIRMED.** After the same-session mirror restore and mode clear, the alternate sequence ends at `scp` with flag 1, seven stores, and the previous record still in the cells. The captured mirror still equals fixture B.
   10. **OVERSTATED.** `INFERRED` for this path. Encoding the entry snapshot would yield fixture B’s record in this case. One Enter/OK trial does not establish that every plan-only sequence fails or that the hook change is uniquely minimal. The Direct-exit observer explains this result. The same hook also has a menu-size exit path at lines 600–603.
   11. **OVERSTATED.** `INFERRED` as a design proposal for this custom-zone path. The trace establishes that the store persists the single-target mirror while the sampled live target stays custom. It does not establish a general rule for which editor changes the AF-ON profile should commit.

5. **Contradictions with established findings:** The trace agrees with `decision-run7.md`, “What the stored record is” and “The cause, as far as the records go.” The proposed entry-snapshot rule would conflict with the established Profile A behavior if applied to every exit. `decision-run7.md`, “No profile A step did this,” records that its EXIF 8 edit committed `encode(A')`. Separately, `work/result.md` §8 incorrectly attributes fixture B’s encoding to §2, which lists the failed run-7 `got` record.

6. **Alternative explanations:** The hooked exit’s work-seed row carries zone 1 into working-copy cells 163 and 240. That seed, the redirected getter answers, or both may explain why Up emits single-target setter traffic. The trace identifies the writer without isolating the trigger. The Enter/OK trial also inherits the completed exit’s working state and persisted record, so a clean replay with alternate keys remains untested.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The archived OM-Emu diff matches the input pin after LF normalization. The scripts show no edits to OM-Emu, the harness, or `ref`, and no changed hook answers. The trial explicitly writes emulator RAM and clears mode after the primary trace. Both controls load the existing T8 overlay into the emulator. I found no new firmware image artifact or hardware recommendation. The ledger accounts for three recorded starts and one dry import, within the cap of five. The command files, status summaries, and reconstructed `*-shell.txt` files agree on `0, 0, 1, 0`. The launching shell’s original status output was not preserved in those files.

8. **Required corrections:**

   1. Call start 01 the **candidate-image control without the combined AF-ON hook** throughout. Record the requested no-hooks stock control as outstanding, and limit the stock-behavior conclusion to the observed candidate configuration.
   2. Scope the entry-snapshot proposal to the traced custom-zone case and label it untested. Explain that a blanket rule would discard valid edits such as Profile A’s EXIF 8 change. State what happens to the in-memory mirror if the proposal changes only the bytes sent to storage. Limit the alternate-sequence conclusion to the same-session Enter/OK trial.
   3. Describe the `*-shell.txt` files as reconstructed status records wherever their provenance matters. If the original shell output is available, cite it. Otherwise, retain the transcript requirement as an unmet evidence item.
   4. Fix §8’s byte-array reference and distinguish successful trace capture from the failed `storedFixture` comparison at `pbs-presave`. In the per-step report, include the full decoded fields or point directly to them, including the persisted priority change from 1 to 0.

   **Optional improvements:** Include the overlay CSV in the manifest and add a compact raw mirror diff beside the decoded per-step report.