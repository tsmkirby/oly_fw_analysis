# T34: stock edges, steps and portrait banks, against quick move (emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-03 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** The quick-move prototype (`ref\tasks\T30-v29-harness\dev\edge\fix\afon_hooks_qm.mjs`, driver
`qm_v1.mjs`; design in T29/T30) moves the AF-ON point as follows:
- by the live step `0x5871` (index 0 vertical, 1 horizontal);
- on the 39 × 27 grid;
- stopping only where the next step would leave the grid;
- in the bank given by `bank()` (landscape tested only).

The T29 decision carried three items into acceptance:
- stock's per-zone edge limits (bound-and-snap `0x603f42e5`, custom adjust `0x603f4223`);
- unequal C1–C4 steps, and which step applies when the standard and AF-ON zones differ;
- the portrait selector (the `0x1dc1[0]` gate, the UI `0x2c`/`0x3b69` bypass, saved versus change banks; T25).

This task measures stock and compares quick move. It does not change the prototype.

**Rules.**
- **Emulator: at most eight emulator process starts.**
  - Four raw files per start; keep the ledger.
  - `node26` by name.
  - Copy the prototype hook and driver into `work\scripts\`, unchanged, or with passthrough observers or new driver
    bodies added. Record every change.
  - Stock sessions use the pinned image (stills and P after the open).
  - Do not modify OM-Emu, the run-11 harness, the T30 dev files or `ref\`.
  - Label every trial write (zone, step, pose, orientation-link cells).
- **Static.** Ghidra read-only. Scripts under `work\scripts\`.
- **Labels.** `OBSERVED-EMU`, `STATIC`, `INFERRED` only.
- **Manifest.** Hash every compared source, the brief, the `0101` resource block, the candidate overlay, and every
  output.

## 1. Questions

1. **Stock edges per zone** (`OBSERVED-EMU`, `STATIC`). For each zone (Single, Small, Cross, Mid, Large, and one custom
   zone with a size other than 1 × 1), start the standard point near each edge and step toward it with free arrows.
   Record:
   - the last index reached and its column or row;
   - which code bounds it (`0x603f42e5` or `0x603f4223`, with probe evidence).

   State the per-zone limit rule, or the cases where it is open.
2. **Quick move at the same edges** (`OBSERVED-EMU`). With AF-ON's zone set to each of those zones (mirror seed,
   labelled), hold AF-ON and step toward each edge. Compare the stop with stock's from Q1, and list every mismatch.
3. **Steps** (`OBSERVED-EMU`).
   - With an unequal custom step (for example 1 × 2 or 3 × 1 on C1, set through the stock menu or a labelled trial
     write), record stock's free move in each axis.
   - Record quick move's move, with AF-ON on that custom zone, while the standard zone differs.
   - Report which step stock uses, which quick move uses, and whether the prototype's axes match.
4. **Portrait** (`OBSERVED-EMU`, `STATIC`). With Orientation Linked on (the T25 setting) and the pose stand-in set to
   EXIF 6 and EXIF 8 (labelled pose trial):
   - which bank stock's free arrow writes;
   - which bank `bank()` selects for quick move;
   - whether the published AF-ON point is that bank's.
   Include the `0x2c`/`0x3b69` bypass state.
5. **Conclusion** (`INFERRED`). Each mismatch with what would fix it, and what stays open. Take no design decision.

## 2. Records

`work\result.md`; `work\out\edges.md` (1–2), `work\out\steps.md` (3), `work\out\portrait.md` (4), `work\out\cmd\`,
`work\out\screens\`; `work\evidence-manifest.json`.

## 3. Out of scope

Changing the prototype, OM-Emu or the harness; acceptance; hardware.
