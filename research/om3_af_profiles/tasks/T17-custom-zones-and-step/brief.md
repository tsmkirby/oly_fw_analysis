# T17: custom AF zones C1–C4 and the AF-area step `0x5871` in the AF-ON profile (static, emulator trace, trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The AF-ON profile (T15, accepted on the emulator) stores a zone, size, position and related
fields in codec v3. T15 tested one custom zone (profile B, built in the landscape bank). T15n found that the AF-area step
`0x5871` (UI 1987/1988, vertical 1–5, horizontal 1–8) is a **live camera setting outside the profile**, written 1,1 by
the stock custom-zone selection, and noted: "a custom-zone AF-ON profile edited while the shooting setting's step
differs would move by the shooting step". The other custom zones (C2–C4) were never exercised. This task establishes,
on the emulator, how stock handles C1–C4 and how the AF-ON profile behaves with each.

Read these first:
- `ref\tasks\T15n-editor-5871-source\decision.md` and its run `run-20261129-051350\` (`work\out\source.md`,
  `static-key.json`, the trials, and `work\scripts\`, which you may adapt);
- `ref\tasks\T15m-custom-editor-move\decision.md` and its run `run-20261129-040437\` (scripts, `move.md`);
- `ref\tasks\T15-afon-persistence-stage\decision-close.md`;
- the run-11 harness `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`: `plan_v15.mjs`
  (`zoneK1eSession`, `zoneCandSession`, `pairOps`, `p-b-save`), `afon_hooks_v14.mjs` (`LAYOUT`, getters and setters,
  `seedWork`, `restoreWork`, `profileOf`), `codec_v3.mjs`, `real_v24.mjs`; you may import these read-only;
- `ref\analysis\button-af\FEATURE-SPEC.md` (items 2 and 3).

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`. Write your own
  scripts under `work\scripts\`.
- **Ghidra is read-only** (`-readOnly -noanalysis`, via the launcher).
- **At most eight emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. Count session opens separately. List dry imports separately, each with its own raw capture.
  - Keep a ledger in `work\out\cmd\ledger.md`, with each attempt's files kept apart and never overwritten.
  - For each start save the command, stdout and stderr as separate raw files, with `LASTEXITCODE=` from the same shell.
    Do not reassemble or re-encode them.
  - Use `node26` by name.
- **Stock controls** use native inputs and passthrough instrumentation only. **Candidate sessions** use the run-11
  hook (`afon_hooks_v14`) unchanged. Label every other write as a trial write, with its reason.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source you used, and the brief you ran on.

## 1. Questions

1. **The stock custom zones** (`STATIC` and `OBSERVED-EMU`).
   - Which keys and indices hold C1–C4: each zone's value in the zone keys (`0x99a1`, `0x90d1`), its size (the
     `MODE_AF_AREA_SIZE_*_CUSTOM_*` keys), its availability (`0x5a11` indices), and the step `0x5871`. Is the step one
     setting for all custom zones, or per zone?
   - In a stock session, select each of C1, C2, C3 and C4 in the stock AF target editor with native inputs, move it once
     each way, and confirm. Report every setter (key, index, value, return address) and the live keys after each step.
2. **The profile's domain** (`STATIC`, from `codec_v3` and `afon_hooks_v14`). Can the record represent each of C1–C4
   (zone value, size, position, availability) in each bank? Which custom fields come from the record and which are read
   live (for example the size and the step)? Cite the lines.
3. **The AF-ON editor with each custom zone** (`OBSERVED-EMU`, candidate). With the hook, open the AF-ON editor, select
   each of C1–C4 as stock does (native inputs), move it, and exit so the profile stores. Reopen in a second session.
   For each zone report the stored record (decoded), the live keys, and whether the AF-ON press uses that zone, size and
   position. Compare each with the stock control of question 1 for the same zone.
4. **The step mismatch** (trial). Make the shooting setting's custom zone and step differ from the profile's: for
   example shooting on C1 with the step left as its selection writes it, then the AF-ON profile on C3. Edit the AF-ON
   target and report how far each press moves it, against the stock movement for C3 in question 1. Then change the
   stock C3 size in the stock editor and report whether the stored AF-ON profile's C3 target changes.
5. **Conclusion.** For each of C1–C4: does the AF-ON profile behave like stock? Where it does not, say what differs
   (step, size, availability), and whether the cause is a live setting outside the profile or a hook or codec field.
   List the design choices this leaves for the feature (for example: store the step in the profile, or follow the
   shooting setting).

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\zones.md` (questions 1–5), `work\out\screens\` (a screenshot per navigation step), `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the codec, the plan or the harness; any acceptance decision or design choice; hardware.

## 4. Correction round (Opus, after Sol's review `run-20261130-050549-review`: REJECT)

Read Sol's review `ref/tasks/T17-custom-zones-and-step/run-20261130-050549-review/review.md` first. Keep run 1's records; write new
records under `work/out/r2/` and do not overwrite earlier files. The §0 rules still hold, with these changes:
- **At most six further emulator process starts** in this round, counted as §0 says.
- **The stock control.** Build it as the run-11 harness builds its stock control sessions (`zoneK1eSession` in
  `plan_v15.mjs` and its session setup), which T15 accepted as stock: the candidate hook is **not** installed. Every
  direct setup write it makes (outside native inputs) is listed in `work/out/r2/setup-writes.md` with its key, index,
  value and reason. No other non-native write in a stock control.
- **Records.** For every start keep raw command, stdout and stderr as separate files, and the exit status from the same
  shell in its own file. Fix the malformed `LASTEXITCODE` lines of starts 00 and 01 by noting them, not by editing.

Make Sol's required corrections (review §8):
1. **The stock control** as above, rerun for what the corrected claims need: C1–C4 selection, movement at step `1,1`,
   and C3 movement **with C3 still selected** through confirm.
2. **Reopen each of the four candidate records** (C1, C2, C3, C4) in its own later session. For each, report the
   decoded record, the AF-down consumer bytes (in decimal only), the release, and the live state, and compare with the
   same-zone stock control on the fields the writer publishes.
3. **The C3 size edit.** Complete a stock C3 size change through the custom-size editor (menu state `0x0b02`; see
   `ref/tasks/T3m-afon-editor-state-leak/run-20261119-112342/work/out/design.md`, "Exit handling"), verify the change in `0x1dd1[6–7]`, then compare the stored
   AF-ON record before and after and check the next AF-ON press. Run the step-mismatch trial for **C3** (profile on C3,
   shooting on C1, live step `3,3` by one labelled write) and report the vertical **and** horizontal moves.
4. **Correct the claims.** The position claim (finding 13: say only what the samples show; identify the read that
   supplied the starting position if the new records show it, otherwise leave it open), the trial metadata (C2, not
   C3), and the step conclusion. Report as a finding that selecting C1 in the AF-ON editor writes the live shooting step
   `0x5871` (`3,3` → `1,1`) and that it survives the editor exit; give the stock behaviour for comparison.
5. **The manifest.** Add the omitted compared sources (`setting-name-candidates.json`, T15n `source.md`, `static.mjs`,
   `trace.mjs`, and the T3m design you use), and the brief with this section.

Update `work/result.md` and `work/out/zones.md` in place for the corrected claims, citing the r2 records.
