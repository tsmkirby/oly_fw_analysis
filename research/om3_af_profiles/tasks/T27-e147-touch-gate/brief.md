# T27: the cursor-editor gate with E147 touch (emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-01 · Workspace: `om-emu\` (pinned OM-Emu), `om-emu-touch\` (the E147 touch variant), `ref\`,
`inputs\`

## 0. Context and rules

**Why this task exists.** The last gate before hardware is the cursor-editor BOUNDARY (T15 close, T16, T16b): do the
stock type-3 cursor editors for `0x5b82`'s named cells (UI ids 2017, 2031, 2034; indices 5, 12, 13) write only their
own cell? T16/T16b could not enter them because E147 touch was not modelled. The owner approved adding it
(`ref\tasks\OWNER-2026-12-01\decision-owner.md` item 3).

**What Opus changed** (`ref\tasks\T27-e147-touch-gate\om-emu-touch.patch`, the full diff of `om-emu-touch\` against
commit `4e4ec4e`; it contains the pinned local patch plus the touch change):
- `emu/src/fw/models.mjs`: E147's `touch: false` removed (T24 decision).
- `emu/bin/run.mjs`: the Windows path fix the pinned patch already made in `checks/lib/env.mjs` and `host/blobs.mjs`.
- `emu/test/test_touch.mjs`: E147 in `TOUCH_ICON` at (35, 465); `START_SWITCHES` (still, mode dial P) and
  `FRAME_MASK` (the ISO Auto readout, which alternates without input) for E147.

Opus's own runs (scratch, not evidence) saw: touch on; the init returns; the driver reads slave `0x70` at `0x501f3254`;
HFW gets PRESS and CLICK at the tapped pixel; on the ART page a tap at (590, 556) selected the ART 6 II tile; the
touch-mode icon cycles; `test_touch.mjs`'s `touchSession` passes 7/7 on E147. T24's three rectangles (UI 2017 x 586
y 525 w 8 h 62; 2031 x 586 y 461 w 306 h 62; 2034 x 586 y 141 w 306 h 62) are **not** on the ART selection page; where
the `0x8003` widgets are drawn is unknown.

Read first: `ref\tasks\T24-e147-touch-scope\decision.md`, `ref\tasks\T16-art-cursor-editor-writes\decision.md`,
`ref\tasks\T16b-cursor-widget-write-set\decision.md`, and T16b's `watch_v1.mjs`
(`ref\tasks\T16b-cursor-widget-write-set\run-20261130-004025\work\scripts\`), which has the range watch on
`0x62920CA6`/`0xA2920CA6` and the hook on commit `0x600634ee`. T16's `probe_v1.mjs` has the route helpers (switches,
dials, keys, touch through `pl.run_input`).

**Rules.**
- **Do not modify** `om-emu\`, `om-emu-touch\`, any harness file, or anything under `ref\`. Write scripts under
  `work\scripts\`, importing the OM-Emu trees read-only by path. `test_touch.mjs`'s own main guard does not match
  Windows paths; import its exported `touchSession` from a runner.
- **Emulator: at most ten emulator process starts in total**, counted as in earlier tasks:
  - count every start, including failed imports; count session opens separately; list dry imports separately;
  - keep `work\out\cmd\ledger.md`;
  - save four raw files per start (command, stdout, stderr, same-shell exit status), and check the exit file is well
    formed;
  - invoke `node26` by name; keep every script revision.
- Model `OM_EMU_MODEL=E147`. Instrumentation is passthrough only. No trial writes to `0x5b82` except a seed copied from
  T16b's profile A procedure, labelled with address, bytes and reason.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source (both OM-Emu trees' files you import, the patch, the brief), and every
  output.

## 1. Questions

1. **The touch model as delivered** (`OBSERVED-EMU`).
   - Run `touchSession` from `om-emu-touch\emu\test\test_touch.mjs` on E147 and record each check.
   - Confirm from `om-emu-touch\`'s diff against `om-emu\` that the change is exactly the patch above (list any
     difference).
2. **No regression for key input** (`OBSERVED-EMU`). Run one key-and-dial route on both trees (`om-emu\` touch off,
   `om-emu-touch\` touch on): still, mode dial P, creative dial 3, main dial to Pin Hole III, Up (Add Effects), back,
   and the Menu › AF page 27 route of T15 run 11 if it can be reached by keys. Compare GUI state, screen texts and the
   `0x5b82` 32 bytes at each step. Report every difference.
3. **Where the cursor editors are** (`OBSERVED-EMU`, `STATIC` as support). Using touch on `om-emu-touch\`, find the
   screen on which each of UI 2017, 2031 and 2034 is drawn and can be entered. Candidates, in order:
   - taps on the ART page's left column (Effect tile, about (55, 185)), the art-filter icon at bottom right (about
     (865, 478)), and the filter name;
   - Up on each filter (Add Effects), then taps on its rows;
   - Partial Color III's surface (Up, and the SCP OK route), noting whether `PLANC_UNOBSERVED` still blocks it;
   - T24's rectangles on any screen where they are drawn.
   Record each tap's coordinate, the HFW gesture, the GUI state and name before and after, texts, and a screenshot.
4. **What the editors write** (`OBSERVED-EMU`), for every editor entered in question 3, with T16b's watch armed from
   before the entry (range watch on both addresses of the 32 bytes, hook on `0x600634ee`, and the indexed and mapped
   setters):
   - move (arrows, dial, drag), confirm (OK or tap), cancel (Back/Menu), and reset if offered;
   - every write to the 32 bytes and every call to the commit and setters, with caller and values;
   - with profile A's 13 unnamed words seeded and saved first (T16b procedure): whether they survive each action and a
     reopen, and the decode (CRC `0xa237` expected).
5. **Conclusion** (`INFERRED`). For each of 2017, 2031 and 2034: entered or not, and if entered, whether it wrote only
   its own index (5, 12, 13), with the evidence. State what stays open. Take no acceptance decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\touch-check.md` (question 1), `work\out\regression.md` (2), `work\out\editor-route.md` (3),
  `work\out\editor-writes.md` (4), `work\out\screens\`, `work\out\cmd\`, `work\out\nvram\` if used.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing either OM-Emu tree; designing the AF-ON code; any acceptance decision; hardware.
