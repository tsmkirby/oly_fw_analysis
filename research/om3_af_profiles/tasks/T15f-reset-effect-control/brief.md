# T15f: does Initialize All Settings take effect in the emulator? (positive control, reboot, static)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-28 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** T15e (`ref\tasks\T15e-reset-5b82-trace\decision.md`) found that `Initialize All Settings
→ Yes` leaves the `0x5b82` cells unchanged, on stock and on the candidate, and that `FUN_6006398b` is not entered.
But no setting changed at all across the reset: the 63 live slots were identical before and after. T8c's
"reset equals fresh" (Q2) compared a fresh boot with a reset of that same boot. So it is not known whether the
emulator's reset does anything. This task finds out, before any conclusion about the stock camera is drawn.

Read these first:
- `ref\tasks\T15e-reset-5b82-trace\decision.md`, and its run `run-20261128-113402\work\` (`result.md`,
  `out\reset-trace.md`, `scripts\trace.mjs`), which you may adapt;
- T8c `run-20261119-163743\work\result.md` Q2 and `scripts\observe_q2b.mjs` lines 180–235;
- T10 `run-20261119-163743\work\result.md` lines 8 and 62 (`FUN_6006398b`);
- T15d `ref\tasks\T15d-c1-witness-trace\decision.md`. A setter write of the live key `0x99a1[0]` alone is not a
  valid witness. The working copy `0x8b54[163]` is.
- How the harness models a power cycle: a second boot from the first boot's saved NVRAM. See
  `ref\tasks\T15-afon-persistence-stage\run-20261128-103646\work\harness\session_v4.mjs` and `real_v17.mjs`.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Analyse first.** Do the static part (question 3) before starting any emulator session. Write your own scripts
  under `work\scripts\`, importing the harness modules read-only. Ghidra runs read-only through the launcher.
- **At most five emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. Ghidra runs and dry imports that start no emulator session do not count.
  - Keep a start ledger in `work\out\cmd\ledger.md` listing **every** start and dry import, counted or not.
  - Capture each start's exit status in the launching shell, and save that shell's own transcript for the start as
    `work\out\cmd\<nn>-shell.txt`, the command line and the printed `$LASTEXITCODE`. Record each start's command,
    stdout and stderr in separate files.
  - Use `node26` by name.
  - Use only the stock image without the AF-ON hook and without the candidate overlay. Use passthrough
    instrumentation only, and change no setting except the test plants in question 1.
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.

## 1. Questions

1. **Positive control, one boot (stock).** Fresh stock boot, as in T15e session 02. Then plant three values, each
   through the setter `0x60063431` and each read back:
   - `0x8b54[163]` set to a value different from its fresh value;
   - one further ordinary setting that `Initialize All Settings` should reset by its menu text, changed through native
     key presses in the menu where practical. Name it and give its key and index.
   - `0x5b82` cell 0 = 5605.

   Run the T15e reset path (`Reset/Initialize Settings` → `Initialize All Settings` → `Yes`). Report each planted
   value, the 16 `0x5b82` cells and the 63 live slots at `Yes` + 1,500 ms and `Yes` + 5,000 ms, and after back. Also
   report every write that watches catch to the three planted locations (PC, address, size, value).
2. **Deferred effect (stock).** After question 1's back, end the session the way the harness ends the first boot of a
   persistence session, so that NVRAM is saved. Record that NVRAM document's sha256. Second boot from it, and report
   the same planted values and cells. As a control, do the same with no reset: a separate session that plants the same
   values, ends, and reboots. That shows which values the reboot alone preserves.
3. **Static: the `Yes` handler.** In `ref\analysis\decompiled-main\` and the Ghidra project, find the code run by
   `Yes` in the `Initialize All Settings` dialog. Use the menu tables, the UI ids T8c found, and the callers of
   `FUN_6006398b` and of any other "reset all" routine. Report:
   - whether `Yes` calls `FUN_6006398b` directly, posts a message or event to another task, sets a flag processed at
     shutdown or boot, or does something else;
   - which task processes it, and whether the emulator runs that task (cite the session's task list, or `INFERRED`);
   - whether the routine that does the reset touches `0x5b82`.

   If you can confirm from question 3 a short read-only observation in question 1's sessions (a breakpoint or call
   observer on that handler, or the posted message), add it there.
4. **The answer (description only).** Say which applies:
   - **(a)** the emulator's reset takes effect, in one boot or after the reboot, and resets `0x5b82` (give the values);
   - **(b)** it takes effect and leaves `0x5b82` (give the values);
   - **(c)** it does not take effect in the emulator: give where it stops, and whether a minimal, documented
     emulator-side step could make it run. Do not implement that step.

   Do not implement anything.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\reset-effect.md` (questions 1–3) and `work\out\cmd\` (the ledger and each start's records).
- `work\evidence-manifest.json`, including the T15e records and the NVRAM documents you rely on.

## 3. Out of scope

Changing the hook, the plan, the harness or OM-Emu; any acceptance or product decision; hardware.
