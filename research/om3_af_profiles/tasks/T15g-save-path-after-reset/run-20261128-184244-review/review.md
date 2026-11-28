# T15g-save-path-after-reset review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, `work/evidence-manifest.json`, the scripts and records under `work/`, and the isolation audit. I checked `decision-run6.md` (“What failed,” “What passed,” and “The cause”), the retained identity log, the three retained session logs and seed, the T15e trace, and the cited plan, key delivery, screen capture, persistence relations, and menu-memory code. I used read-only file checks and record comparisons. I did not run the trace, harness, or emulator.

3. **Hash verification:** All 69 SHA-256 entries matched, including the two entries for `brief.md`. All 52 output sizes matched, and every file under `work/` except the manifest itself is listed.

   - **MATCH** — `brief_sha256` and `sources/brief.md` (path `brief.md`), `TASK.md`, `templates/result.md`.
   - **MATCH** — `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin`.
   - **MATCH** — Under `ref/tasks/T15-afon-persistence-stage/`, `decision-run6.md` and, under `run-20261128-163354/work/`, `harness/plan_v11.mjs`, `harness/real_v19.mjs`, `harness/relations_t15_v8.mjs`, `harness/session_v4.mjs`, `harness/gate_v12.mjs`, `harness/exec_v16.mjs`, and `out/t15r6-identity/nvram-p-a-save.json`.
   - **MATCH** — `ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs`, `om-emu/emu/src/lab/menu.mjs`, `om-emu/emu/src/fw/facts.mjs`.
   - **MATCH** — `work/result.md`, `work/out/save-path.md`, `work/out/screen-digest.json`, `work/out/cmd/ledger.md`.
   - **MATCH** — Under `work/out/cmd/`, each of `00`, `01`, `02`, `03`, and `04` matched for all five suffixes `-command.txt`, `-script-exit.txt`, `-shell.txt`, `-stderr.txt`, and `-stdout.txt`.
   - **MATCH** — Under each of `work/out/pao/`, `work/out/pas/`, `work/out/pk2/`, and `work/out/trial/`, `ops.jsonl`, `screens.jsonl`, `session.jsonl`, and `summary.json`.
   - **MATCH** — Under `work/scripts/`, `cmp_nav.py`, `digest.py`, `manifest.mjs`, `print_digest.py`, `trace.mjs`, `ups.py`, and `write_save_path.py`.

4. **Claim-by-claim:**

   1. **CONFIRMED.** The raw `pao` records show the `6.` / `Reset/Initialize Settings` open at x=34, row 0. Twenty settled Left presses lead to `7.MF` / `MF Assist`, with the texts quoted in the retained run-6 failure. The later records show `nav4` exits to shooting and `cp4` highlights `MF Clutch`.
   2. **CONFIRMED.** All 37 settled screens match in title, highlight, and ordered texts between `pk2` and `pas`. Both reach `2.AF` on press 20 and highlight `@A040@AF Target Mode` at `cp2` and `cp4`. K2 is the AF-ON-hooks-off control on the candidate image with the existing T8 overlay, as in retained run 6.
   3. **CONFIRMED.** `pao-sv-left4-up` matches the fresh open in title, highlight, and text content, with a different text order. The next 15 settled screens match the fresh Left sequence in order. `pao` reaches `7.MF` on physical press 20, while the fresh paths reach it on physical press 15 (`left14`).
   4. **OVERSTATED.** The getter values and posted M events are observed. The two settings read `7/1` at load, `1/1` after reset confirmation, and `7/6` after `pao-rs-back`. `facts.mjs` 336–359 statically identifies the remembered tab and page inputs. The account that closing the reset page determines this particular reopen is supported by both. The exact write site and the general rule for when those values are saved are inferred from samples at operation boundaries. The row-2 reopen is observed, and `menu.mjs` 172–178 and 198–205 identify per-page cursor memory, whose values the trace did not sample.
   5. **CONFIRMED.** The full E mirror digest is identical across the sampled transitions in all four sessions. M’s sampled digest changes across each reported posted M-save transition.
   6. **SUPPORTED-NOT-INDEPENDENT.** The tab/page values changing alongside M and stable E support the stated M inference. The trace does not identify the bytes carrying those values or establish where the row cursor is stored. `relations_t15_v8.mjs` 208–232 confirms that a final M difference outside the permitted offsets would fail the comparison. The trace did not run that comparison.
   7. **CONFIRMED.** `saveOps` uses a blind 20-Left walk, and the two token-only regexes hit earlier pages. Replacing that walk with a bounded `2.AF` stop is a localized change that covers both recorded opening pages with the existing navigation.
   8. **CONFIRMED.** The used-menu trial issued 25 Left pairs. Its arrival matches K2 `cp1` in title, highlight, texts, GUI state, and recorded lists. The trial uses that arrival as the `cp1` comparison, then performs the original navigation through `cp4`. The subsequent settled screens match K2, including GUI state at `cp2`–`cp4`.
   9. **CONFIRMED.** The two fresh traces first satisfy the proposed stop condition on Left 20 and supply matching navigation records through `cp4`. Applying the stop rule to those records is an inference. The used-menu path was the sole loop trial.

5. **Contradictions with established findings:** none. The retained controls passed, and the retained `pao` run stopped at the same `7.MF` screen. See `decision-run6.md`, “What failed” and “The cause.”

6. **Alternative explanations** not excluded by the evidence. A posted M save can coincide with a live setting change while M changes for another reason, such as bank-generation metadata. The row-2 reopen is also compatible with cursor state retained in the running session. The records do not distinguish that from restoring the cursor from a persisted store.

7. **Scope and safety:** The isolation audit reports zero violations, and the current OM-Emu HEAD and four-file local diff agree with the retained baseline records. I found no changes to the harness, `ref/`, or hook answers. The existing harness assembled the candidate image in memory from the retained overlay. I found no new firmware image artifact or hardware recommendation. The ledger, four distinct successful session records, and dry-import branch support four counted starts and one dry import. The exit records agree on zero, with the limitation that `00`–`04-shell.txt` are follow-up records of `$LASTEXITCODE`. The retained material does not include the launching shell’s own transcript or an independent process inventory that would rule out an unlogged failed start.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   1. Describe `00`–`04-shell.txt` as follow-up exit-status records wherever they are cited as shell evidence. Supply contemporaneous launching-shell transcripts if retained. If unavailable, record that requirement as unmet without rerunning. List the commands in ledger order in `result.md` §3.
   2. Split the observed getter values, mirror changes, and reopen screens from the inference about what the close wrote to M. Limit the M inference to tab/page memory and leave the row’s backing store unresolved.
   3. Qualify the statement that every Left landed on row 0. The private walker did not resolve a row cursor on Image Stabilizer or AF Illuminator, although the harness highlighted a row. Mark cursor location as undetermined where neither the lists nor the screen type establish it. The raw `place` field is unreliable for this distinction.
   4. Specify how the proposed bounded loop handles exhaustion and retain the formal `cp1` check in the proposed harness path. The trial compared the arrival with K2 and skipped performing `cp1`. Its `i < 40` loop can send a 40th press without checking the landing after that press. Label the fresh-session stops as inferred consistently in `save-path.md`.

   **Optional improvements.** Cite the ledger and raw trace operation IDs directly from each finding. For a smaller plan change, the recorded approaches also support checking whether the existing bounded `seek` on exact `Subject Detection`, followed by the existing `cp1` title check, is sufficient. That variant was not trialed.