# T15e: what Initialize All Settings does to the 0x5b82 cells (emulator trace)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-28 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`

## 0. Context and rules

Read these first:
- `ref\tasks\T15-afon-persistence-stage\decision-run5.md`;
- the run record `ref\tasks\T15-afon-persistence-stage\run-20261128-103646\`: `work\out\t15r5-identity\log.jsonl`
  (the `pao-rs-*` rows), `session-p-a-open.jsonl`, and the seed `nvram-p-a-save.json`;
- the harness in that record's `work\harness\`:
  - `plan_v9.mjs` (`resetOps`, `p-a-open`);
  - `real_v17.mjs` (`walk`, `seek` and `home`);
  - `relations_t15_v6.mjs` (`resetCells` and `unset`);
  - `afon_hooks_v13.mjs` (whether the hook writes `0x5b82` after a reset: the store, the reload and the
    `reloadIfChanged` path);
- T10's static finding that `FUN_6006398b` zeroes the whole key on reset, and its failed reset attempt:
  `ref\tasks\T10-afon-profile-storage-5b82\run-20261119-163743\work\result.md`, lines 8 and 62;
- T8c's accepted reset path: `ref\tasks\T8c-afon-bank-and-init-reconcile\run-20261119-163743\work\scripts\observe_q2b.mjs`
  lines 190–235;
- your earlier traces (T15b, T15c, T15d) and their scripts, which you may adapt.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse the retained records first.** Write your own scripts under `work\scripts\`, importing the harness modules
  read-only.
- **At most five process starts in total**, counting every start, including failed imports and wrong-argument runs.
  - A dry import that starts no emulator session does not count. Keep its capture.
  - Keep a start ledger in `work\out\cmd\ledger.md`.
  - Capture each start's exit status in the launching shell (for example `$LASTEXITCODE`), separately from anything
    your script writes. Record each start's command, stdout and stderr in separate files.
  - Each start runs one session with read-only instrumentation: memory watches on the 16 `0x5b82` cells and their
    store, calls of `FUN_6006398b` and of the setter `0x60063431` for key `0x5b82`, screen texts after every key
    press, and return-address capture.
  - Do not change any hook answer, and use passthrough semantics only.
  - Use `node26` by name.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **The reset path in the candidate.** Replay `p-a-open` (hooked, seeded from the retained `nvram-p-a-save.json`)
   through `pao-rs-yes`, and continue for at least 5,000 ms of emulator time, then through `pao-rs-back`. Report:
   - the screen texts and highlight after each reset key press, including any further confirmation or progress
     screen after `Yes`;
   - whether and when `FUN_6006398b` (or any other writer of `0x5b82`) runs, with the operation, the elapsed time
     after `Yes`, and the return chain;
   - the 16 `0x5b82` cells, the 71-byte mirror and the live slots at `Yes` + 800 ms, at `Yes` + 1,500 ms, at the end
     of the wait, and after `pao-rs-back`;
   - whether the hook writes `0x5b82` (store or reload) at any point after `Yes`.
2. **The stock control.** On the stock image without the AF-ON hook, fresh boot, write a nonzero value into one
   unnamed `0x5b82` cell through the setter. Run the same reset path, and report the 16 cells and the timing as in
   question 1. Does the stock reset zero the whole key, including the named cells 5, 12 and 13?
3. **The answer for the relation (description only).** From questions 1–2, say which applies:
   - the reset zeroes `0x5b82`, but later than 800 ms or after another step: give the minimal plan change, that is
     the step, the wait or the check point;
   - it does not zero `0x5b82` in stock: give the stock values after the reset;
   - the hook rewrites the cells after the reset: give where.

   Do not implement anything.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\reset-trace.md` (questions 1–2) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware.
