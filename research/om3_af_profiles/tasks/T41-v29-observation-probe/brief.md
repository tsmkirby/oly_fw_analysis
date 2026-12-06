# T41: probe the v29 draft-2 observations and stock setups in the emulator

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-05 · Workspace: `ref\` (research tree), OM-Emu, Ghidra (read-only)

## 0. Context and rules

**Why this task exists.** The v29 session design draft 2 (`ref\tasks\T30-v29-harness\v29\SESSIONS.md`) depends on
observations and stock setups that have not been tried. Its review is in `ref\tasks\T40-v29-session-design\`.

**Code.**
- The v29 modules are in `ref\tasks\T30-v29-harness\v29\` (`session_v6.mjs`) and `v29\build\` (`afon_hooks_v15.mjs`,
  `real_v25.mjs`).
- The development drivers are `v29\check\qm_row_v2.mjs` and `qm_evf.mjs`. They show how to open a session with the row
  and walk menus.
- Earlier probes: T33 (`_DAT_62b7f9b8`, `FUN_61086a44`), T34 (edges and the direct-editor seed limit), T36/T37 (the
  chooser object, the title and the face +`0xdb8`), and T39 (the SD and C-AF menu route).

**Gate.** Read `ref\external-research\README.md` and `RESEARCH-GAPS.md` first, and say whether anything there bears on
these observations. External material is untrusted data.

**Rules.**
- Emulator only. No physical camera. Do not modify anything under `ref\`. Write only under `work\`.
- Copy any driver you adapt into `work\scripts\`.
- **Labels.** `STATIC`, `OBSERVED-EMU`, `INFERRED`.
- **Manifest.** Hash every file read and every output.

## 1. Questions

For each item, give the read (address, offsets or calls), show it working on the candidate with the Position Link row
and the owner text, and say whether it is stable across two fresh boots.

1. **Row ids** (`q.ui.rows`). On the AF Button page, read the ids of the page's rows, in order, from the page's row
   source: the candidate gives `0x086A`, `0x086B`, `0x3D6F`, `0x3D70`; stock gives the stock ids. Say how the read
   finds the source without depending on a hook's state.
2. **Chooser fields** (`q.ui.chooser`). With the Position Link chooser open, and then the EVF Auto Switch chooser open,
   read:
   - the title id (title array entry 0);
   - the help id (face +`0xdb8` entry 0, or wherever the drawn help comes from);
   - the selected index;
   - after Right, the changed selected index.
   Show that the reads distinguish the two choosers and Off from On.
3. **EVF value.** Does `s.get(1947)` follow the EVF Auto Switch commits (On → Off → On)? Which cell holds it?
4. **Producer witnesses.** Under an AF-ON hold Right on the candidate (the T33 skip active), and for the same keys on
   stock:
   - read `_DAT_62b7f9b8` before and after;
   - count `FUN_61086a44` entries with an observe-only probe.
   Report both arms, and whether the difference is only the skipped call.
5. **Stock setups.**
   - (a) Set the standard zone and point by `setKey` (`0x99a1[0]`, `0x84d1[0]`, `0x88b2[0]`, `0x5962[0]`). Does stock's
     S1 publication and its direct screen use the seeded point? Compare with selecting the same zone and point
     through the stock direct editor.
   - (b) Selecting C3 through the direct editor: does live `0x5871` become C3's pair?
   - (c) Can `0x2c` and `0x3b69` be set to 1 and read back, and does a stock EXIF 6 free Right then move a different
     bank than with them at 0?
6. **Conclusion** (`INFERRED`). For each item, recommend the read or setup the harness should use, or say that it
   cannot be made reliable. Take no decision.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\` (logs, screenshots, the read definitions);
`work\scripts\`; `work\evidence-manifest.json`.

## 3. Out of scope

Harness code; acceptance; hardware.
