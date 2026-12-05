# X1 result

1. **Task identifier and brief version used:** X1-external-same-camera. Brief version 2026-12-05, file `brief.md` (section 0 overrides). Discovery prefix `X1`. No emulator, Ghidra, or external build was run. The workspace has no `om-emu/` checkout and no `projects/` tree; the T27 comparison uses the delivered patch under `ref/`.

2. **Research baseline used:** `ref/PROJECT-STATE.md` (Now line and the task table, first 200 lines plus the decisions below). `ref/analysis/button-af/FEATURE-SPEC.md` (requirement, not the November prototype narrative). Decisions: T22, T23, T26 (packaging); T31, T32, T36 (menus; T37 is the open title, recorded in T36 and in `ref/tasks/T30-v29-harness/README.md`); T25 and T28 are the quick-move mechanism behind T33, read from PROJECT-STATE rather than re-opened; T15 close and T19 (persistence and myset); T24/T27 decision and `om-emu-touch-r2.patch` (touch). `ref/tasks/T30-v29-harness/README.md`. Prior external note `ref/tooling/om-emu/analysis/caduceus-om3/README.md` (study of an older tree, `4e829b0` / v0.29), used only so this audit would not repeat it. Input image hashes were not re-verified: this task did not open `inputs/`. The E147 `rom_sha256` quoted by upstream `models.mjs` is `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, the same digest the older Caduceus study recorded.

3. **Work performed:**
   - Read `TASK.md`, `brief.md`, and `templates/result.md`.
   - Read the baseline documents in item 2.
   - Read `external/MANIFEST.tsv` and the precomputed gitinfo for Caduceus forks, OM-Emu `since-our-pin.log.txt` / `forks.txt`, the minigame log, and the Atlas log. `git` was not used.
   - Read, and did not execute, pinned sources: Caduceus `README.md`, `NOTICE`, `LICENSE`, `editor.ld`, `editor.s` (hooks, `pm_list`, `st_get`, button block, store-M block), `hrrow.s`, `crop.s` (`hook_crs`), `build.py` (section-6 end), `docs/FORMATS.md`, `docs/FILM_SIMULATION_ROADMAP.md` (via search). Minigame `README.md`, `LICENSE`, `docs/STATUS.md`, `shutter_sound/build_native.py`, `tools/diagnostics/probe_games_row.s`, `native/games_menu.s`, `native/build_combined.py`. OM-Emu `README.md`, `LICENSE`, `emu/src/fw/models.mjs` (E147 touch), and the `12a1f298` message in `since-our-pin.log.txt`. Atlas `README.md`, `views/cameras/om3.md`, `views/projects/caduceus-om3.md`, `views/projects/index.md`, `views/research/om3.md`, `records/reference/hazards-om3.yaml`, and project/source URL fields. Forks that diverge were read from their tip commit messages, not from full diffs.
   - Extracted every `github.com/owner/name` under the Atlas `records/` tree and compared it with `external/repos`.
   - Counted `^commit <40 hex>` headers in the OM-Emu since-pin log (324).
   - Wrote `work/out/projects.md`, `discoveries.md`, `areas.md`, `task-impact.md`, `to-fetch.md`, this file, and `work/evidence-manifest.json`.
   - Instructions inside external trees (`AGENTS.md`, `CLAUDE.md`, Atlas agent prompts, build recipes) were not followed. No script, binary, or test from those trees was run.

4. **Files examined:** listed in item 3 and in `work/evidence-manifest.json`. No disassembly pass, so no new address ranges were decoded here. Addresses in the findings are the ones printed in the external sources, or the ones already in our T-decisions.

5. **Files created:**
   - `work/result.md`
   - `work/evidence-manifest.json`
   - `work/out/projects.md`
   - `work/out/discoveries.md`
   - `work/out/areas.md`
   - `work/out/task-impact.md`
   - `work/out/to-fetch.md`

6. **Findings:**

   1. `E2` Caduceus on E147 1.1 adds Picture Mode rows by hooking `GetString` at `0x610f56a6` and pointing the column builder at a private item list whose titles are private string ids. (X1-D01)
   2. `E2` The same tree raises section 6's loader immediate at `0x60045e9c` from `0x60f49800` toward `0x6103f000` and links `.ext11`–`.ext15` in that gap. Camera loading of that gap is their report (`E0`), not a measurement made here. (X1-D02)
   3. `E2` Films persist in store M at image `+0x3A000` (`0x6295a700`, magic `OM3U`). The stock save writes them after dirty byte `0xa32bfb32` is set. This is not `0x5b82`. (X1-D03)
   4. `E2` Arrow Button Function mode replaces Direct Function, including the AF-area arrow mode, with assignable functions. It is not an AF-ON profile and not a hold-to-move. (X1-D04)
   5. `E0` Their notebook, via the Atlas, says an OSD picture descriptor in a code tail blanked the OM-3 menu and a heap descriptor did not, and that OM-Emu draws both. (X1-D05)
   6. `E2` The minigame, on a Caduceus v0.26.2 image, appends an ES-sound row to Setup > Information Record by retargeting a 3-entry list to a 4-entry list, and claims Picture Mode keys only while Games is open. (X1-D06, X1-D07)
   7. `E2` Upstream OM-Emu commit `12a1f298` (after pin `4e4ec4ef`) removes E147 `touch: false` and adds `chain_sleeps` for the touch-close wait. Our T27 r2 patch removes the flag and does not add `chain_sleeps`. (X1-D08)
   8. `E1` No file read in this scope adds an independent AF-ON zone, position, or Subject Detect policy. (X1-D09)
   9. `E1` The Atlas's current OM-3 Caduceus line is v0.41-beta7 at `aa3b17b`, 171 commits ahead of `origin/main`, with no camera test recorded for that release. The Atlas does not list WaltNara/om3-minigame. Five named repositories are not cloned. (X1-D10)
   10. `INFERRED` from T26 and T31, compared with finding 2: our section-10 end immediate is a different instruction (`0x60045ecb`) from their section-6 immediate, and our page-27 recipe sits in the tail their `.ext1` uses (`0x6031e920`). The two patches cannot share that tail.

7. **Evidence for each claim:**
   1. `firmware/src/editor.s` lines 100–102 (`hook_str`), 2618–2631 (`pm_color` / `pm_list`), 3005–3012 (`st_get`); `firmware/src/hrrow.s` lines 16–27 and 63–71; `editor.ld` lines 43–48.
   2. `editor.ld` lines 79–83; `firmware/build.py` lines 159–164, 425–427, and 923–929 (`0x60045e9c`, `vf_end <= 0x6103f000`). Camera sentences: `docs/FILM_SIMULATION_ROADMAP.md` entries dated 2026-11-07 and 2026-11-10, as searched, plus the `build.py` comments.
   3. `editor.s` lines 19997–20025; `docs/FORMATS.md` lines 51–71; `crop.s` lines 710–712 for the store-write hook.
   4. `editor.s` lines 16612–16651.
   5. `records/reference/hazards-om3.yaml` lines 34–58, citing Caduceus NOTES at `e32363a` (older than the pin; the hazard text was read from the Atlas, not re-found in the current NOTES).
   6. `shutter_sound/build_native.py` lines 142–170; `tools/diagnostics/probe_games_row.s` lines 9–20 and 37–75; `native/build_combined.py` line 30; `docs/STATUS.md` lines 3–20.
   7. `since-our-pin.log.txt` commit `12a1f298` (message at the 2026-11-14 21:15 entry); head `models.mjs` lines 705–718; `om-emu-touch-r2.patch` models.mjs hunk.
   8. Caduceus `docs/USING.md` stock-item list as searched; Atlas `views/cameras/om3.md`; fork tips in `work/out/projects.md`. `research/NOTES.md` was not read through, so this is bounded to the files searched.
   9. `views/cameras/om3.md` lines 20–31; `views/research/om3.md` lines 13–20; `forks.txt` line for `MasonStilwell/try/v0.41-beta7` (171 ahead, `aa3b17b`); Atlas URL extraction against `MANIFEST.tsv`.
   10. T26 decision (section-10 immediate `0x60045ecb`, gap below `0x61aad000`); T31 decision (recipe at `0x6031E928`); Caduceus `editor.ld` line 14 (`.ext1` at `0x6031e920`).

8. **Tests and outcomes:** No test was run. BOUNDARY on every camera sentence and every upstream emulator sentence in the external trees: they are reports, not results of this task. PASS/FAIL do not apply.

9. **New versus previously established:**
   - Finding 1: new relative to the November Caduceus study, which stopped at v0.29 and did not document the current private-id title rows. Confirms T36's getter address as the site they hook. Does not confirm that our chooser title uses that hook (T36 correction 2 stands).
   - Finding 2: confirms the November study's section-6 end word, and is new in how far the current tree raises it (`0x6103f000`, `.ext13`–`.ext15`). Does not confirm T26's section-10 route.
   - Finding 3: new relative to T15/T19 (different slot in the same store). Does not contradict T19's myset result.
   - Finding 4: new. Does not contradict T28.
   - Finding 5: new as a hazard for icon descriptors. Does not contradict T36's string pointers.
   - Finding 6: new. Same list-retarget pattern T31 already uses, on a different page.
   - Finding 7: new relative to T27. Confirms the flag removal; adds `chain_sleeps`, which r2 does not have.
   - Finding 8: new (negative search).
   - Finding 9: new.
   - Finding 10: confirms T26's choice of section 10 and T31's use of the section-1 tail, by showing both are occupied or different in Caduceus.

10. **Remaining uncertainties.**
    - Caduceus camera probes and the minigame owner report were not checked against logs, photos, or a re-run.
    - `research/NOTES.md` and the fork patch bodies (aperture ring, focus-stack unlock, buburun film sets) were not read in full. A feature under an unexpected name could have been missed (finding 8).
    - Whether v0.41-beta7's firmware bytes are absent from main, or only its commit SHAs, was not diffed. The ahead count says the tip is not contained in main.
    - Reset, C1 recall, and myset behaviour of the `OM3U` tail were not traced.
    - How far `.ext10` at `0x61aa4300` extends was not measured.
    - There was no `om-emu/` checkout here, so r2 versus upstream is the patch file against the published tree, not a three-way diff of a local pin.
    - The five uncloned Atlas repositories were not read.

11. **Recommended next actions.**
    - Keep the T30 harness, T33, and the portrait bypass on their current plans (`work/out/task-impact.md`).
    - Shorten T37 to the id the chooser title passes to `GetString`.
    - Keep the section-10 packaging probe; use the section-6 reports only as prior art for the end-word technique.
    - On any OM-Emu pin move, take upstream's E147 touch close-wait and `chain_sleeps`, drop r2 as a second implementation, and re-run the sealed sessions plus the T27b shooting-screen check.
    - Fetch `fernandezk26/camera-stuff` before treating the Atlas "nothing to install" line as complete. The other four uncloned repositories are out of this camera's AF-ON path.
    - Do not copy Caduceus or minigame sources. Both are Apache-2.0 with attribution requirements, and the minigame vendors Caduceus v0.26.2.

12. **Deviations from the brief:** none. External trees were read only. Writes are under `work/`. The missing `om-emu/` checkout is a property of this workspace, recorded in item 2, not a skipped comparison: the delivered r2 patch was read.
