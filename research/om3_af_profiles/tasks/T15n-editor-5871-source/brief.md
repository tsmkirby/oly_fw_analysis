# T15n: where the AF-ON editor's `0x5871` comes from (emulator trace, static, trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-29 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

Read these first:
- `ref\tasks\T15m-custom-editor-move\decision.md`, its review `ref\tasks\T15m-custom-editor-move\run-20261129-050440-review\review.md`,
  and the T15m run `ref\tasks\T15m-custom-editor-move\run-20261129-040437\` (`work\out\move.md`, `q1-align.json`, the trial records,
  and `work\scripts\`, which you may adapt);
- the T15l run `ref\tasks\T15l-custom-available-editor\run-20261129-025342\` and the T15j candidate control
  `ref\tasks\T15j-editor-area-type-read\run-20261129-002735\work\out\cand\`;
- the run-7 harness `ref\tasks\T15-afon-persistence-stage\run-20261128-193013\work\harness\`: `plan_v13.mjs`
  (`zoneK1eSession`, `zoneCandSession`, `pairOps`, `PAIRS`, `p-b-save`), `afon_hooks_v13.mjs` (`LAYOUT`, the getter and
  setter hooks, `seedWork`, `restoreWork`), `codec_v3.mjs`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Ghidra use is read-only (`-readOnly -noanalysis`, via the launcher).
- **At most four emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and each dry import separately, with its records.
    Do not overwrite a capture; give each attempt its own files.
  - For each start keep the launching shell's output as `work\out\cmd\<nn>-shell.txt`, with `LASTEXITCODE=` appended
    from the same shell, and say how it was captured. Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
  - Use passthrough instrumentation only, apart from the labelled trial writes in question 4.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.
- **Control names.** Name each run by what was installed.

## 1. Questions

1. **The writers of `0x5871`.** Report every setter of `0x5871` (index, value, `via`, return address, op, MODE) and the
   live `0x5871[0..1]` at every sample:
   - in a hooked replay of `p-b-save` from the session start through `pbs-exit-enter`;
   - in the T15j candidate control from its start through `edit-open-down`.

   Use the retained records where they cover it; otherwise one passthrough watch start per session. Name the op at which
   each session's value is set, and say whether the writer is a plan `set` op, a stock routine (address), or a hook path
   (file and line).
2. **What `0x5871` is** (`STATIC`). From the firmware (getter/setter key table, the callers at `0x6041a202` and of the
   writers found in question 1), say what the key holds and what 1 and 3 mean, as far as the code shows. Also say whether
   any other key or menu path sets it.
3. **The zone sequence.** Say which op of the zone-candidate sequence (or the plan's construction of profile B) leaves
   `0x5871` at 3 in `p-b-save`, and what the stock `zk1e` sequence has at the same point. Is 3 the stock value for the
   last zone the sequence selected before the custom zone?
4. **Trial G: the hook's pair.** In a clean hooked replay of `p-b-save`, just before `pbs-exit-enter`, write live and
   mirror `0x5a11[5]` = 1 as T15m's trials did, and live `0x5871[0..1]` = 1. Leave `[163]`/`[240]` as `seedWork` writes
   them. Deliver Up, Down and OK. Report the mirror and live cells per edge, the Up and Down position setters, and the stored
   record with its full decode. Is it `encode(fixture B)`, with 58 → 19 → 58? If starts remain, run one trial with only
   `0x5871[0]` = 1 and report the same.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\source.md` (questions 1–4) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`, including every compared input from `ref\`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
