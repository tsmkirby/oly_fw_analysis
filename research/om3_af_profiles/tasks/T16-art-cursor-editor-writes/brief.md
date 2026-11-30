# T16: what the stock type-3 cursor editors write in `0x5b82` (static, emulator trace, trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-29 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The AF-ON profile (T15, accepted on the emulator) is stored in the 13 unnamed cells of key
`0x5b82`. The other three cells, indices 5, 12 and 13, belong to stock: UI ids 2017, 2031 and 2034, the type-3 cursors
of Toy Photo, Vintage and Partial Color (value 3200 = `0x0C80` on a fresh boot). T2 showed that the mapped setter
`0x6041937f` writes only its own index when it is called directly. **No task has ever opened the stock cursor editors
themselves**, so it is not known whether the UI path writes only that one cell. This gap must be closed before any
hardware use.

Read these first:
- `ref\tasks\T2-cell-ownership\decision.md`, `ref\tasks\T2b-cell-ownership-gaps\decision.md`, and the T2 correction run
  `ref\tasks\T2-cell-ownership\run-20261117-220544\` (`work\result.md` claim 8, `work\out\af-profile-fields-v1.txt`,
  `work\out\c1-cycle-v21.txt`, and `work\scripts\own_5b82_v*.mjs`, which you may adapt);
- `ref\tasks\T15-afon-persistence-stage\decision-run10.md`, `decision-owner-art.md` and `decision-close.md`;
- the run-11 harness `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`: `plan_v15.mjs`
  (`artOps`, line 384, which steps the art selector but never opens a cursor editor), `real_v24.mjs` (how the 16 cells
  are read), `afon_hooks_v14.mjs` and `codec_v3.mjs`;
- the run-11 identity `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\out\t15r11-identity\identity.json`
  (`pas-presave` holds profile A's 16 cells, used in question 4).

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`.
- **Static work first.** Ghidra use is read-only (`-readOnly -noanalysis`, via the launcher).
- **At most eight emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. A dry import that starts no session does not count.
  - Keep a ledger in `work\out\cmd\ledger.md` listing every start and each dry import separately, with its records.
    Do not overwrite a capture; give each attempt its own files.
  - For each start keep the launching shell's output as `work\out\cmd\<nn>-shell.txt`, with `LASTEXITCODE=` appended
    from the same shell, and say how it was captured. Save the command, stdout and stderr in separate files.
  - Use `node26` by name.
- **Native inputs only** for reaching and operating the editors: key, dial and button events the emulator delivers as a
  user would. No direct call of the setter, no write to a cell, and no forced screen or state, apart from the labelled
  seed write in question 4. Instrumentation is passthrough (it records and returns the stock answer).
- **Labels.** Label every claim `OBSERVED-EMU`, `STATIC` (file and line, or address), or `INFERRED`.
- **Screens.** Keep a screenshot for every navigation step, named by step, so the route can be checked.

## 1. Questions

1. **Where the editors are** (`STATIC`).
   - Find the screens and handlers that read or write UI ids 2017, 2031 and 2034: their descriptors, the code that
     calls the mapped getter and setter with them, and what opens that code.
   - Say what the value encodes (for example a packed two-coordinate position; 3200 = `0x0C80`), its range, and which
     inputs change it.
   - Give the native route to each editor from the shooting screen, including its preconditions (mode, art filter and
     type selected, live view, menu settings).
2. **Reaching them** (`OBSERVED-EMU`). From a stock boot with no candidate code, follow the route to each of the
   three editors. If a route cannot be reached in OM-Emu, say exactly where it stops (screen, input, the code that
   refuses or the emulator gap) and what was tried. Do not use the setter to stand in for an editor.
3. **What each editor writes** (`OBSERVED-EMU`), for every editor reached.
   - Record every `0x5b82` setter call (index, value, return address, op) and **every write to the key's whole
     16-word storage** (including span copies and whole-key defaults), and the 16 cells after each step.
   - Operate each editor: move the cursor in each direction at least once, then confirm; open it again, move, and
     cancel; then reset the effect if the editor offers it.
   - After the confirm, save as stock does (menu close or power cycle; follow T2's C1 cycle for how a save posts) and
     read the cells in a second session.
   - Report whether any write touched an index other than the editor's own (5, 12 or 13), and whether any other key
     was written by the same code.
4. **With a profile present** (trial, `OBSERVED-EMU`). Start clean. Before the navigation, write profile A's 13
   unnamed cells (`pas-presave` `cells5b82` in the run-11 identity; indices 5, 12 and 13 left at 3200) with one
   labelled seed write, then save so that the second session boots with them. Repeat question 3's operations on every
   editor reached. Report the 13 unnamed cells after every step and in the second session, and decode the record with
   `codec_v3` (read-only import). Does it still decode to profile A?

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\editors.md` (questions 1–4), `work\out\screens\` (the screenshots) and `work\out\cmd\` (the ledger and each
  start's records).
- `work\evidence-manifest.json`, including every compared input from `ref\`.

## 3. Out of scope

Changing the hook, the plan or the harness; any acceptance decision; hardware; keys other than `0x5b82`, except to
report another key written by the editor code.
