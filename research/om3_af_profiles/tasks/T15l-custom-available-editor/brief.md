# T15l: the AF-ON editor with the custom target available (emulator trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-29 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15k-custom-availability-trial\decision.md`, its review `ref\tasks\T15k-custom-availability-trial\run-20261129-024458-review\review.md`,
  and the T15k run `ref\tasks\T15k-custom-availability-trial\run-20261129-014538\`, including its `work\scripts\`, which you may adapt;
- the T15j run `ref\tasks\T15j-editor-area-type-read\run-20261129-002735\`: the candidate control (`work\out\cand\`) and its script;
- the run-7 harness `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\work\harness\`:
  - `afon_hooks_v13.mjs`: `LAYOUT`, `FACTORY`, `initMirror`, the getter and setter hooks;
  - `plan_v13.mjs`: `zoneK1eSession` (`offer-custom`, line 169), `zoneCandSession`, `pairOps`, `p-b-save`;
  - `codec_v3.mjs`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **At most four emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and **each** dry import separately, counted or not,
    with its own records.
  - For each start keep the launching shell's output as `work\out\cmd\<nn>-shell.txt`, with `LASTEXITCODE=` appended
    from the same shell, and say how it was captured. Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - The trial writes below are the only departures from passthrough. Label each as a trial.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.
- **Control names.** Name each run by what was installed.
- **Records.** Keep the mirror (both aliases, raw and decoded), the live cells, the targets and the stored cells at every
  sample, so later comparisons need no re-run.

## 1. Questions

1. **Trial C: available, mirror at 1.** In a clean hooked replay of `p-b-save`, just before `pbs-exit-enter`, write live
   `0x5a11[5]` = 1 (as `offer-custom` does) and the mirror's `0x5a11[5]` = 1 (both aliases). Deliver Up, Down and OK as the
   plan does. Report:
   - the mirror (zone, position, current, kind, dimensions) and the live cells after each edge;
   - the getter call that reads `0x5a11[5]` on Up (its value, `via`, return) and the zone, kind, dimension and position
     setters on Up and Down;
   - the stored record after the settle, with its full decode.

   Is it `encode(fixture B)`? Does the position go 58 → 19 → 58, as in the T15j candidate control?
2. **Trial D: available, passthrough.** In a separate clean hooked replay, write only live `0x5a11[5]` = 1 at the same point,
   and make the getter pass `0x5a11` (all indices) through to the live cells from hook installation, as T15k's trial B did.
   Report the same items. Log the returned value of every diverted call, not only those in the window.
3. **Control: unavailable.** In the T15j candidate control (no combined hook, with its other hooks listed), with the custom
   zone selected as that control selects it, write live `0x5a11[5]` = 0 just before the editor is opened, then deliver the
   same Up, Down and OK. Report the live zone, kind, dimensions and position after each edge. Does the stock editor turn an
   unavailable custom target into a single target? If the control cannot reach that state, say why.
4. **Summary.** From 1–3, say which of these the records support (`INFERRED` where so): the single target is stock behaviour
   for an unavailable custom target; the hook's mirror answer for `0x5a11` is needed for it; both; neither.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\available.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`, including every compared input from `ref\`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
