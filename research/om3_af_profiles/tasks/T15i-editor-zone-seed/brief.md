# T15i: the zone cells the AF-ON editor is seeded with (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-28 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15h-profile-b-editor-exit\decision.md` and the T15h run
  `ref\tasks\T15h-profile-b-editor-exit\run-20261128-204637\`, including `work\out\hooked\session.jsonl` (the `work-seed` and
  `work-restore` rows) and `work\scripts\trace.mjs`, which you may adapt;
- the T15h review `ref\tasks\T15h-profile-b-editor-exit\run-20261128-215754-review\review.md`;
- the run-7 harness `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\work\harness\`:
  - `afon_hooks_v13.mjs`: `seedWork`, `restoreWork`, `flushWork`, `WORK_SEED`, `WORK_CARRY`, `WORK_STOCK`, the
    setter and getter routing, and `LAYOUT`;
  - `plan_v13.mjs`: `zoneCandSession`, `p-b-save`, `c1Ops`;
  - `codec_v3.mjs`;
- `ref\tasks\T15c-afon-editor-cursor-cells\` (why the zone cells are carried) and `ref\tasks\T15f-reset-effect-control\decision-owner.md`
  (`0x8b54[163]`).

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and dry import, counted or not.
  - **The shell transcript.** For each start, keep the launching shell's own output, not a reconstruction, as
    `work\out\cmd\<nn>-shell.txt`. Run the command and then `echo $LASTEXITCODE` in the same shell, and save that
    shell's printed output. If your tool cannot capture it, say so in the ledger.
  - Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - Use passthrough instrumentation only. The one exception is the trial in question 4, which may write the two
    working-copy cells at the editor entry; label it as a trial.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **Stock values per zone.** Run two controls, each with the direct editor opened by Up:
   - a **no-hooks** stock control (base image, no overlay, no hooks), as the T15h brief asked;
   - the candidate-image control without the combined hook.

   For each AF target that the zone-candidate sequence uses (`z0`–`z5` and the custom zone), report `0x8b54[163]`
   and `[240]` (both aliases) and the live zone cells (`0x99a1`, `0x84d1`, `0x1dd1`), at two points: while the target
   is active in shooting, and after the direct editor opens. If the no-hooks image cannot select a zone the sequence
   uses, say which one and why.
2. **The mapping.** From question 1, give the mapping from the profile's landscape fields (zone `0x99a1[0]`, kind
   `0x84d1[0]`, dimensions) to the values of `[163]` and `[240]`. Say whether it is a function of the mirror alone. If
   it needs more than the mirror, name what else.
3. **The hooked carry.** In a hooked replay of `p-b-save`, report the `workCarry` values at every `work-restore` and
   `work-seed` row, with the operation each falls in. Mark where the carry and the mirror's zone disagree.
4. **Trial.** In a hooked replay of `p-b-save` from a clean session start, at `pbs-exit-enter` write `[163]`/`[240]` with
   the values question 2 gives for fixture B (after `seedWork` has run). Then deliver Up, Down and OK as the plan does.
   Report the mirror after each edge and the stored record after the settle. Is it `encode(fixture B)`, with the
   position going 58 → 19 → 58 as in the controls? Report any other changed field.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\zone-seed.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
