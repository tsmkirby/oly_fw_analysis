# T15j: what the AF-ON direct editor reads on Up (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-29 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15i-editor-zone-seed\decision.md`, the T15i review
  `ref\tasks\T15i-editor-zone-seed\run-20261129-001827-review\review.md`, and the T15i run `ref\tasks\T15i-editor-zone-seed\run-20261128-230930\`,
  including its `work\scripts\`, which you may adapt;
- `ref\tasks\T15h-profile-b-editor-exit\decision.md`;
- the run-7 harness `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\work\harness\`:
  - `afon_hooks_v13.mjs`: the getter and setter routing (`LAYOUT`, the getter hook, the setter hook at 526–568);
  - `plan_v13.mjs`: `PAIRS`, `pairOps`, `zoneCandSession`, `p-b-save`;
  - `real_v21.mjs` (`attachPose`, image and hook installation);
  - `codec_v3.mjs`;
  - `fixtures\profile_b.json`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and dry import, counted or not.
  - **The shell transcript.** For each start, keep the launching shell's own output, not a reconstruction, as
    `work\out\cmd\<nn>-shell.txt`.
    - One way is `node26 … 2>&1 | Tee-Object work\out\cmd\<nn>-shell.txt; "LASTEXITCODE=$LASTEXITCODE" | Add-Content
      work\out\cmd\<nn>-shell.txt`, from the same shell.
    - If your tool cannot capture it, say so in the ledger and do not write a reconstructed file under that name.
  - Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - Use passthrough instrumentation only. The exception is the trial in question 3, which may write the named mirror
    bytes before the editor entry. Label it as a trial.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.
- **Control names.** Name each control by what was installed (image, overlay, which hooks). Do not call a control
  "no-hooks" if any hook is installed.

## 1. Questions

1. **The traffic on Up, hooked.** Replay `p-b-save` from a clean session start through `pbs-exit-enter` and Up's
   down edge. From the editor entry to the end of that edge, log every call of the native getter (`0x60063380`) and
   setter, in order, with:
   - key and index;
   - the answered or written value;
   - whether the hook answered it from the mirror or passed it through;
   - the caller's return address.

   Name the read or reads that precede the setter write of zone 1 (`0x99a1[0]`), kind 0 and the 1 × 1 dimensions.
2. **The same traffic in a control.** Log it for the candidate-image control without the combined hook, from the
   same custom target, on the same Up edge. Also report the live `0x90d1[0..7]` and the other `LAYOUT` cells of
   bank 0 at `custom-s1-down`. Compare them, byte by byte, with fixture B's mirror (`fixtures\profile_b.json`) and
   list every slot that differs.
3. **Trial.** In a clean hooked replay of `p-b-save`, just before `pbs-exit-enter`, write into the mirror the bytes of
   the slots from question 2 that differ, `0x90d1` first, using the control's values. Then deliver Up, Down and OK as
   the plan does.
   - Report the mirror after each edge, and the stored record after the settle with its decode.
   - Does Up keep zone 6 and kind 7, and does the position go 58 → 19 → 58?
   - If question 1 shows a single slot to be responsible, you may instead write only that slot. Say which you did.
4. **A strict no-hooks control.** From `real_v21.mjs` and `pose.mjs`, say whether a session can boot and reach the
   direct editor without `attachPose` and without the `0x120b` override (`STATIC`).
   - If it can, and the cap allows, run Up from the custom zone in such a session and report the zone, kind, dimensions
     and position.
   - If it cannot, say why, citing file and line.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\area-type.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
