# T15k: the custom-target availability in the AF-ON editor (emulator trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-29 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15j-editor-area-type-read\decision.md`, its review
  `ref\tasks\T15j-editor-area-type-read\run-20261129-013642-review\review.md`, and the T15j run
  `ref\tasks\T15j-editor-area-type-read\run-20261129-002735\`, including its `work\scripts\`, which you may adapt;
- the run-7 harness `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\work\harness\`:
  - `afon_hooks_v13.mjs`: `LAYOUT`, `FACTORY`, `mirrorOf`, `initMirror`, the getter hook (≈480–525), the setter hook;
  - `plan_v13.mjs`: `offer-custom` and `p-b-save`;
  - `codec_v3.mjs`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **At most four emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and dry import, counted or not.
  - **The shell transcript.** For each start, keep the launching shell's own output as `work\out\cmd\<nn>-shell.txt`, for
    example with `Tee-Object` and a `LASTEXITCODE=` line appended from the same shell. If you cannot, say so in the
    ledger.
  - Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - The two trial writes below are the only departures from passthrough. Label each as a trial.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.
- **Control names.** Name each run by what was installed.

## 1. Questions

1. **The mirror's availability bytes.** Report the mirror's `0x5a11[0..10]` and the live `0x5a11[0..10]` at
   `pbs-custom-flag-clear` and at `pbs-exit-enter` in a clean hooked replay of `p-b-save`. Give the `STATIC` source of
   each mirror byte: the FACTORY slot, `initMirror`, or a plan write.
2. **Trial A: mirror write.** In a clean hooked replay of `p-b-save`, just before `pbs-exit-enter`, write the mirror's
   `0x5a11[5]` = the live value (both aliases). Deliver Up, Down and OK as the plan does. Report:
   - the mirror after each edge;
   - getter call 1476's counterpart (`0x5a11[5]`) and the zone, kind and dimension setters on Up;
   - the stored record after the settle, with its full decode.

   Is it `encode(fixture B)`? Does the position go 58 → 19 → 58?
3. **Trial B: passthrough.** In a separate clean hooked replay, make the getter pass `0x5a11` (all indices) through to
   the live cells instead of answering from the mirror, from the session start, as a trial wrapper around the hook.
   Leave every other answer unchanged.
   - Report the same items as trial A through `pbs-presave`.
   - Also report whether any earlier `pbs-*` row would change: compare the mirror, cells and targets at each earlier
     sample with the T15j hooked replay, and list every difference.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\availability.md` (questions 1–3) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
