# T13h result

1. **Task identifier and brief version used:** T13h, brief version 2026-11-24. Section 0 overrides the rest of the brief. Diagnosis only. Emulator records and static bytes. No harness change, no acceptance decision, no hardware.

2. **Research baseline used:** `brief.md` section 0; `TASK.md`; `templates/result.md`; `ref/tasks/T13d-display-proof/decision-run3.md` (CLOSED-PARTIAL, freeze `80e9f493e3631dc4500387f3bc532bd3bd4b97a0fb4f7e069f439cdd0a812a49`); `ref/tasks/T13d-display-proof/run-20261124-161518/work/result.md` (the retained identity run, problem histogram, end row); `ref/tasks/T13c-display-sample-audit/decision.md` findings 3 and 4. Input hashes are in `work/evidence-manifest.json`. The main image is `inputs/00_0100_50000020.decoded.bin`. The second decoded image is `inputs/02_0106_458c0020.decoded.bin`. OM-Emu was read and not modified. The call-site decode uses the main image with the T6 overlay applied in memory (`ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv`, 3,262 bytes). `E147` `IMAGE_BASE` is `0x60021020`.

3. **Work performed:** Read the retained `refresh-disp-seed-a.jsonl`, `log.jsonl` and `session-disp-seed-a.jsonl`, the harness sources named in section 0, and the HLE stub implementations. Classified every record from those files. No observation process was started: the retained record, the patched bytes and the hook source answer the four questions. Commands, from the workspace root, each exit 0. Stdout and stderr are under `work/out/cmd/`.

```
node26 work/scripts/analyze-refresh.mjs
node26 work/scripts/summarize-calls.mjs
node26 work/scripts/decode-targets.mjs
node26 work/scripts/decode-patched.mjs
node26 work/scripts/breakdown.mjs
node26 work/scripts/report-tables.mjs
node26 work/scripts/orphan-sites.mjs
```

`analyze-refresh.mjs` imports `OUTSIDE` from the retained `refresh_v4.mjs` and writes the record census. `decode-targets.mjs` reads the stock image. `decode-patched.mjs`, `breakdown.mjs`, `report-tables.mjs` and `orphan-sites.mjs` apply the T6 overlay first. `summarize-calls.mjs` prints the stock-image census; the patched scripts supersede its `reaches` column.

4. **Files examined:**

- Retained run: `ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/refresh-disp-seed-a.jsonl`, `log.jsonl`, `session-disp-seed-a.jsonl`.
- Harness, read-only: `refresh_v4.mjs`, `afon_hooks_v7.mjs` (getter hook lines 228–328, display substitutions lines 544–583), `real_v7.mjs` (lines 128, 175–222, 265–323, 353–359), `exec_v5.mjs`, `plan_v2.mjs` (lines 1–30, 64–67, 204–231), `gate_v3.mjs` (lines 41–78).
- OM-Emu, read-only: `om-emu/emu/src/lab/hle.mjs` (lines 16, 59, 96–105, 140–154, 270, 282–310), `om-emu/emu/src/fw/ports.mjs` lines 7–12, `om-emu/emu/src/fw/model.mjs` lines 27–31, `om-emu/emu/src/fw/models.mjs` `flash_core_id` `0x3FFE18E0`.
- Firmware bytes: `inputs/00_0100_50000020.decoded.bin` at runtime `0x6041a1fb` (`dd8591c4ffc00c`), `0x6041935b` (`cd9e0e0004`), and `0x60a8f715` (stock `0xFF`, patched `dd6b3c5dffc00c`). No Ghidra.

5. **Files created:** under `work/` only. The manifest lists each one. Primary products: `work/result.md`, `work/out/orphans.md`, `work/out/nulls.md`, `work/out/options.md`, `work/out/orphan-triples.csv`, `work/out/orphan-by-site.csv`, `work/out/sites.csv`, `work/out/analysis.json`, `work/out/breakdown.json`, `work/out/tables.json`, `work/scripts/*.mjs`, `work/out/cmd/*`. `sites.csv` column `reaches` is the stock-image decode. Overlay sites are `0xFF` in the stock file, so that column is wrong there. The patched class is `orphan-by-site.csv` and `tables.json`.

6. **Findings:**

1. `OBSERVED-EMU` The record is 33 windows, 779 in-window calls, 1,754 outside calls, 63,967 orphans, 220 samples. Recomputed `problems()` is 84,904 strings: 63,967 `orphan`, 19,851 `null-orphan`, 552 `null-outside`, 534 in-window nulls. Unclosed 0. Unstamped 0. `refusedReturn` rows 0.
2. `OBSERVED-EMU` All 33 windows have `tEnd` set, `unclosed` false, and `sampleT` set. All 33 have `tEntry === tEnd`. `r0` is phase `seed` at `4432000000` (55 calls, 46 null). `r1`–`r32` are phase `edges`.
3. `OBSERVED-EMU` + `STATIC` 40,305 orphan records, 60 return sites, 348 `(back, key, index)` triples, have a preceding `CALL d32` to `0x60063380` on the T6-patched image, and 0 of them have a null return. 34,266 of them return to `0x6041a202`, the return address of the `CALL d32` at `0x6041a1fb` (bytes `dd8591c4ffc00c`). That is also the return site of all 173 real getter calls inside the windows.
4. `OBSERVED-EMU` + `STATIC` The other 23,662 orphans are calls to memcpy `0x50002909` (8,945), memset `0x50002a15` (8,835), free `0x60024018` (871), malloc `0x60023fe6` (861), core-id `0x50002900` (618, all with a return), or 29 other targets (3,532, of which 339 have a null return). Per-site rows are `work/out/orphan-by-site.csv`.
5. `STATIC` Those four library addresses are `runtime(A(...))` for E147 memcpy, memset, malloc and free (`hle.mjs` lines 16 and 59, `ports.mjs` lines 8 and 12, `IMAGE_BASE` `0x60021020`). core-id is `runtime(0x3FFE18E0) = 0x50002900`.
6. `INFERRED` The 23,662 rows exist because `afon_hooks_v7.mjs` lines 229–242 replace `h.finish` on the shared HLE object (`hle.mjs` line 270). Every later stub `finish` is recorded as a getter call. memcpy, memset, malloc and free finish without `d0` (`hle.mjs` lines 292–308), so `ret` stays null. core-id finishes with `d0`, so its `ret` is set.
7. `OBSERVED-EMU` + `INFERRED` Orphan times are `4689872420`–`12046996040`. Seed-category rows end at `4673189600`, before the first orphan. Setup, plants, links and the seed mirror run before `install` attaches the recorder (`plan_v2.mjs` lines 4–6 and 204–222). From `prepare`'s assignment `phase = 'edges'` onward, every orphan falls in an edge settle (`idle(25)` + `frame('boundary')`) or in the key delivery before the next settle. The interval table is `work/out/orphans.md`. Assert reads are the 28 assert-category rows, not orphans.
8. `OBSERVED-EMU` Against the windows: 0 orphans before the first, 49,259 share a window timestamp, 14,600 lie strictly between windows, 108 are after `r32` at `11872000000`. Strictly-inside is 0 because every window has duration 0.
9. `OBSERVED-EMU` 114 orphans use keys `0x1dd1` (38), `0x1e01` (31) or `0x1e71` (45). All 114 are in the getter class and all have a return. Backs are listed in `work/out/orphans.md`. 38 of the `0x1e71` rows use `0x6041a202`.
10. `OBSERVED-EMU` All 20,937 null returns are cause (d). Counts for (a), (b) and (c) are 0. Class split: window 534 (memcpy 390, memset 144), outside 552 (memcpy 247, memset 259, malloc 18, free 18, other 10), orphan 19,851. `r0`'s 46 null sites and keys are in `work/out/nulls.md`. The same four memset sites (key `0x0`, indexes 6, 4, 4, 4) occur in every window.
11. `OBSERVED-EMU` 40 records have `substituted: true`, and all 40 have a return. Six are inside windows `r7`, `r13` and `r21`: key `0x1dd1` indexes 0 and 1, `back` `0x60419360`, `ret` 3. Thirty-four are orphans: 17 of `0x99a1` ret 2 and 17 of `0x88b2` ret 529, `back` `0x6041934a`.
12. `STATIC` The six in-window substitutions are the size hook at `0x6041a1fb` (`afon_hooks_v7.mjs` lines 572–583), which writes `ret` itself. `back` `0x60419360` is `r.mdr` at that hook. The bytes at `0x6041935b` are `cd9e0e0004`, `CALL d16` to `0x6041a1f9`.
13. `INFERRED` The 40,305 getter orphans deserve a declared category. They are non-sentinel firmware getter calls during advancing harness steps (T13c findings 3 and 4), and `outsideCategory()` is null for the whole edges phase. The 23,662 stub rows do not deserve a getter category.
14. `INFERRED` Live firmware can meet the `refresh_v4` intent if two rules change together, as `work/out/options.md` describes: give `phase === 'edges'` a category `frame`, and stop replacing the shared `h.finish`. Causes (a) and (c) do not apply, so a return-hook change would leave the null rows in place.

7. **Evidence for each claim:**

1. `refresh-disp-seed-a.jsonl` end row; `work/out/analysis.json` `kinds`, `problems`, `problemHist`.
2. `work/out/breakdown.json` `wins` (`stamped`, `closed`, `span`, `phase`); `analysis.json` `windowSpans`.
3. `work/out/orphan-by-site.csv` class `getter`; `work/out/tables.json` `at` and `decoded` for `0x6041a202`; `tables.json` `sharedBoth` first row.
4. `work/out/orphan-by-site.csv` rollup printed by `orphan-sites.mjs`; `work/out/breakdown.json` `tally.orphan`.
5. `hle.mjs` lines 16, 59, 292–310; `ports.mjs` lines 8 and 12; `models.mjs` `flash_core_id`.
6. `afon_hooks_v7.mjs` lines 229–242; `hle.mjs` line 270. The partition in claim 3 is the observation that matches this source: 0 nulls on getter sites, all memcpy and memset records null.
7. `analysis.json` `outsideByCat` and `orphans.tMin`; `plan_v2.mjs` lines 4–6 and 204–222; `real_v7.mjs` lines 128, 232–235, 271–278, 298–323; `gate_v3.mjs` lines 51–70; `tables.json` `edge`.
8. `analysis.json` `orphans.place`; `breakdown.json` `wins` `r32.t`.
9. `analysis.json` `displayKeys`; `tables.json` `dispBacks`.
10. `breakdown.json` `tally`; `nulls.md` for the `r0` table; `real_v7.mjs` lines 201–204 and the empty `refusedReturn` set.
11. `tables.json` `subst`.
12. `afon_hooks_v7.mjs` lines 544–583; `tables.json` `at` `0x6041935b` and `decoded` `0x60419360`.
13. T13c `decision.md` findings 3 and 4; `real_v7.mjs` lines 185–198 and 128.
14. `work/out/options.md`.

8. **Tests and outcomes:**

- Retained check `disp-seed-a-refresh`: FAIL. This diagnosis recomputed the same 84,904 problem strings. Confirms `decision-run3.md`.
- Unclosed and unstamped: the recomputed counts are 0. Those two `problems()` strings do not fire.
- Direct getter returns: 41,475 calls, 0 nulls. The one-shot path filled them.
- No new emulator process. BOUNDARY: section 0 allows an observation process only where the retained record cannot answer. These four questions are answered from the record, the patched bytes and the hook source.

9. **New versus previously established:**

1. Confirms `decision-run3.md` and the run-3 `result.md` end row and histogram.
2. New. The run-3 report did not say that every window is closed, stamped, and of duration 0.
3. New. The run-3 report counted 63,967 orphans as firmware getter calls. 40,305 are. 23,662 are stub finishes.
4. New.
5. New, as applied to this record. The port table itself is pre-existing.
6. New.
7. New. The phase machine is pre-existing (`real_v7.mjs`, T13c finding 4). The placement of these timestamps onto it is new.
8. New.
9. New. The run-3 report did not separate display keys.
10. New. The run-3 report left the null cause open and noted that no return hook was refused. That note is confirmed (cause (b) count 0) and is not the cause of the nulls.
11. New.
12. Confirms the display-hook source. The `back` values in this record are new.
13. Confirms T13c findings 3 and 4, and applies them to this record. The split between a category for the getter orphans and no category for the stub rows is new.
14. New. `decision-run3.md` asked for the rule description. No rule was changed.

10. **Remaining uncertainties.**

- The 349 nulls at targets other than memcpy, memset, malloc and free (`0x6129278a`, `0x60068a54`, `0x60023deb`, plus 10 outside rows) were not given stub names. They have the same shape: a `CALL` to that target and a null `ret`. Naming the function would not change the cause.
- No second emulator run watched `h.finish` fire. The cause is the source of the wrapper together with the partition of this record (0 nulls on every direct getter site; every memcpy and memset record null; the library addresses equal the call targets). A passthrough observer would confirm the same partition and was not required to answer the brief.
- Which of `r7`, `r13` and `r21` corresponds to which edge was not needed for the substitution question. Their timestamps are in `work/out/breakdown.json`.

11. **Recommended next actions.**

- A later task can implement the pair in `work/out/options.md`: category `frame` for getters while `phase` is `edges` and no window is open, and the shared-`finish` change described in `work/out/nulls.md`. This task does not implement either.
- Any relaxation of what fails a display acceptance stays with the owner, as `decision-run3.md` says. The risk to state with that decision is the 114 out-of-window display-key reads, which would be recorded and would not fail.

12. **Deviations from the brief:** none. Zero observation processes, inside the section 0 limit of four. No file outside `work/` was written. OM-Emu, the harness and `ref/` were not modified.
