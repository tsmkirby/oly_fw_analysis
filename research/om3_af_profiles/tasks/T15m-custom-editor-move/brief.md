# T15m: how the hooked AF-ON editor moves an available custom zone (emulator trace and trials)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-29 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15l-custom-available-editor\decision.md`, its review `ref\tasks\T15l-custom-available-editor\run-20261129-035545-review\review.md`,
  and the T15l run `ref\tasks\T15l-custom-available-editor\run-20261129-025342\` (trial C and D records, scripts you may adapt);
- the T15j run `ref\tasks\T15j-editor-area-type-read\run-20261129-002735\`: the candidate control `work\out\cand\` (its Up edge,
  traffic and samples);
- the T15i run `ref\tasks\T15i-editor-zone-seed\run-20261128-230930\`: the stock per-zone `0x8b54[163]`/`[240]` values and the 6/6
  trial;
- the run-7 harness `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\work\harness\`: `afon_hooks_v13.mjs`
  (`LAYOUT`, `FACTORY`, `initMirror`, `seedWork`, `restoreWork`, `WORK_CARRY`, the getter and setter hooks),
  `plan_v13.mjs`, `codec_v3.mjs`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Question 1 needs no emulator start.
- **At most four emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and each dry import separately, with its records.
  - For each start keep the launching shell's output as `work\out\cmd\<nn>-shell.txt`, with `LASTEXITCODE=` appended
    from the same shell, and say how it was captured. Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - The trial writes below are the only departures from passthrough. Label each as a trial.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.
- **Control names.** Name each run by what was installed.
- **Records.** Keep the mirror (both aliases, raw and decoded), the live cells, `0x8b54[163]`/`[240]`, the targets and the
  stored cells at every sample, and every getter and setter call on the editor edges.

## 1. Questions

1. **The Up edge compared (records only).** Compare T15l trial C's Up down-edge with the T15j candidate control's
   `edit-open-down`, both with availability 1. Align the getter calls up to the control's first position setter (`0x5962[0]`
   = 19, call 1843) and to the matching point in trial C.
   - List every getter (key, index) whose answer differs, with both values, the `via` and the return address.
   - List every key read in one run and not the other.
   - Say which of the differing answers come from the mirror, from passthrough of a live cell that differs, or from the
     working copy `0x8b54`.
2. **Trial E: available, stock zone pair.** In a clean hooked replay of `p-b-save`, just before `pbs-exit-enter`, write
   live and mirror `0x5a11[5]` = 1 as trial C did. After `seedWork` has run at the entry, write `0x8b54[163]` and `[240]` =
   6 (the stock custom-zone pair, T15i). Deliver Up, Down and OK. Report the mirror and live cells per edge, the Up and
   Down position setters, and the stored record with its full decode. Is it `encode(fixture B)`, with 58 → 19 → 58?
3. **Trial F: what question 1 finds.** If question 1 names differing answers other than `[163]`/`[240]`, run one trial
   that also makes those answers equal the control's (state exactly what was written, where and when). Report the same
   items. If question 1 names none, or trial E already gives `encode(fixture B)`, use this start for question 4 or not at
   all.
4. **Live-only availability.** In a clean hooked replay, write only live `0x5a11[5]` = 1 (as `offer-custom` does) before
   `pbs-exit-enter`, with the getter unchanged. Report the Up read of `[5]` and whether the zone stays custom, and the
   stored record.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\move.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`, including every compared input from `ref\`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
